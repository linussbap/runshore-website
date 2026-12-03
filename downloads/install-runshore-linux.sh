#!/usr/bin/env bash
###############################################################################
# RunShore customer installer module -- Linux host entry point
# Version: 1.0.0
#
# Purpose
#   Verify an authorised RunShore release archive, install it into the current
#   user's home directory, run the supported Linux host deployment workflow,
#   and finish with the read-only validation check.
#
# This helper does NOT contain the RunShore application source. The customer
# must receive the release archive and its SHA-256 file separately through an
# authorised distribution channel.
#
# Supported hosts
#   Ubuntu 24.04 / 22.04 or Debian 12, with systemd enabled.
#   Run as a normal user with sudo available; never run this script as root.
#
# Usage
#   bash install-runshore-linux.sh /path/to/database-assessment-platform-vX.Y.Z.tar.gz
#   bash install-runshore-linux.sh --check-only /path/to/database-assessment-platform-vX.Y.Z.tar.gz
#
# The checksum file defaults to <archive>.sha256. An alternate path may be
# supplied as the third argument after --check-only, or second otherwise.
#
# Safety
#   - verifies the archive hash before extraction;
#   - rejects path traversal and unexpected top-level archive paths;
#   - never overwrites an existing extracted release directory;
#   - stores the release under ~/RunShore/releases/;
#   - delegates all installation work to the release's own linux_host.sh;
#   - runs linux_host.sh validate after deployment; it does not deploy cloud
#     infrastructure or create cloud resources by itself.
###############################################################################
set -Eeuo pipefail

MODULE_VERSION="1.0.0"
CHECK_ONLY="no"

usage() {
    cat <<'USAGE'
RunShore customer installer module (Linux)

Usage:
  bash install-runshore-linux.sh [--check-only] RELEASE.tar.gz [CHECKSUM.sha256]

The matching checksum file defaults to RELEASE.tar.gz.sha256.
The release archive must be supplied separately by RunShore.
USAGE
}

fail() {
    printf '[FAIL] %s\n' "$*" >&2
    exit 1
}

info() { printf '[INFO] %s\n' "$*"; }
ok()   { printf '[PASS] %s\n' "$*"; }

# ---- 1. Parse the small, deliberately fixed command-line interface.
if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
    usage
    exit 0
fi
if [[ "${1:-}" == "--check-only" ]]; then
    CHECK_ONLY="yes"
    shift
fi
[[ $# -ge 1 && $# -le 2 ]] || { usage >&2; exit 2; }

ARCHIVE_INPUT="$1"
CHECKSUM_INPUT="${2:-${ARCHIVE_INPUT}.sha256}"
[[ -f "$ARCHIVE_INPUT" ]] || fail "release archive not found: $ARCHIVE_INPUT"
[[ -f "$CHECKSUM_INPUT" ]] || fail "checksum file not found: $CHECKSUM_INPUT"

ARCHIVE="$(cd "$(dirname "$ARCHIVE_INPUT")" && pwd)/$(basename "$ARCHIVE_INPUT")"
CHECKSUM="$(cd "$(dirname "$CHECKSUM_INPUT")" && pwd)/$(basename "$CHECKSUM_INPUT")"
ARCHIVE_NAME="$(basename "$ARCHIVE")"

# ---- 2. Verify the release filename and package identity.
[[ "$ARCHIVE_NAME" =~ ^database-assessment-platform-v[0-9]+\.[0-9]+\.[0-9]+\.tar\.gz$ ]] \
    || fail "unexpected release filename '$ARCHIVE_NAME' (expected database-assessment-platform-vX.Y.Z.tar.gz)"
PACKAGE_NAME="${ARCHIVE_NAME%.tar.gz}"

# ---- 3. Check the host before extracting or installing anything.
[[ "$(id -u)" -ne 0 ]] || fail "run as your normal Linux user, not root; the installer requests sudo when required"
command -v bash       >/dev/null 2>&1 || fail "bash is required"
command -v tar        >/dev/null 2>&1 || fail "tar is required"
command -v gzip       >/dev/null 2>&1 || fail "gzip is required"
command -v sha256sum  >/dev/null 2>&1 || fail "sha256sum is required"
command -v sudo       >/dev/null 2>&1 || fail "sudo is required"

[[ -r /etc/os-release ]] || fail "/etc/os-release is missing; cannot identify this Linux host"
# shellcheck disable=SC1091
. /etc/os-release
case "${ID:-}:${VERSION_ID:-}" in
    ubuntu:24.04|ubuntu:22.04|debian:12) ok "supported OS: ${PRETTY_NAME:-unknown}" ;;
    *) fail "unsupported OS '${PRETTY_NAME:-unknown}'; use Ubuntu 24.04/22.04 or Debian 12" ;;
esac
[[ -d /run/systemd/system ]] || fail "systemd is not running; RunShore's k3s service requires systemd"

CPU_COUNT="$(getconf _NPROCESSORS_ONLN 2>/dev/null || printf '0')"
MEMORY_GB="$(awk '/^MemTotal:/{printf "%d", ($2/1048576)+0.5}' /proc/meminfo)"
FREE_GB="$(df -Pk "$HOME" | awk 'NR==2{printf "%d", $4/1048576}')"
[[ "$CPU_COUNT" -ge 4 ]] && ok "CPU capacity: $CPU_COUNT" || info "only $CPU_COUNT CPU(s); 4 or more are recommended"
[[ "$MEMORY_GB" -ge 8 ]] && ok "memory: ${MEMORY_GB} GB" || info "only ${MEMORY_GB} GB RAM; 8 GB minimum is recommended (12 GB for the full platform)"
[[ "$FREE_GB" -ge 20 ]] && ok "free disk: ${FREE_GB} GB" || info "only ${FREE_GB} GB free; 20 GB or more is recommended"

# ---- 4. Verify the supplied SHA-256 checksum without trusting its filename.
EXPECTED_HASH="$(awk 'NF {print $1; exit}' "$CHECKSUM")"
[[ "$EXPECTED_HASH" =~ ^[A-Fa-f0-9]{64}$ ]] || fail "checksum file does not begin with a valid SHA-256 digest"
ACTUAL_HASH="$(sha256sum "$ARCHIVE" | awk '{print $1}')"
[[ "${ACTUAL_HASH,,}" == "${EXPECTED_HASH,,}" ]] || fail "SHA-256 mismatch; do not install this archive"
ok "SHA-256 verified for $ARCHIVE_NAME"
gzip -t "$ARCHIVE" || fail "archive integrity check failed (gzip -t)"

# ---- 5. Reject unsafe paths before extraction.
# Every entry must live below the expected release directory. Absolute paths,
# parent-directory traversal and unexpected top-level names are rejected.
while IFS= read -r entry; do
    entry="${entry#./}"
    [[ -n "$entry" ]] || continue
    [[ "$entry" != /* ]] || fail "archive contains an absolute path: $entry"
    [[ "$entry" != *'../'* && "$entry" != ../* && "$entry" != */.. && "$entry" != '..' ]] \
        || fail "archive contains parent-directory traversal: $entry"
    top="${entry%%/*}"
    [[ "$top" == "$PACKAGE_NAME" ]] || fail "unexpected top-level archive path: $entry"
done < <(tar -tzf "$ARCHIVE")
ok "archive paths are safe and confined to $PACKAGE_NAME/"

# Confirm the archive actually contains the installation entry points before
# extraction. This also makes --check-only a genuine no-write operation.
TAR_MEMBERS="$(tar -tzf "$ARCHIVE")"
for required in \
    "scripts/install/linux_host.sh" \
    "scripts/install/check_prereqs.sh" \
    "scripts/install/windows/prepare_windows_host.ps1" \
    "setup/setup.sh"; do
    grep -Fxq "$PACKAGE_NAME/$required" <<< "$TAR_MEMBERS" \
        || fail "release archive is missing required installation file: $required"
done
ok "archive contains the required Linux, Windows and setup entry points"

# Check-only performs all host, checksum and archive checks, but makes no changes.
if [[ "$CHECK_ONLY" == yes ]]; then
    echo
    ok "CHECK ONLY complete; no files were extracted and no installation was started"
    echo "  Release: $ARCHIVE_NAME"
    echo "  Target : $HOME/RunShore/releases/$PACKAGE_NAME"
    exit 0
fi

# ---- 6. Extract atomically into a version-specific directory.
RELEASES_DIR="$HOME/RunShore/releases"
INSTALL_DIR="$RELEASES_DIR/$PACKAGE_NAME"
MARKER="$INSTALL_DIR/.runshore-release-sha256"
mkdir -p "$RELEASES_DIR"

if [[ -e "$INSTALL_DIR" ]]; then
    [[ -d "$INSTALL_DIR" && -f "$MARKER" ]] \
        || fail "target already exists but is not a verified RunShore release: $INSTALL_DIR"
    INSTALLED_HASH="$(cat "$MARKER")"
    [[ "${INSTALLED_HASH,,}" == "${ACTUAL_HASH,,}" ]] \
        || fail "target $INSTALL_DIR contains a different archive; move it aside before retrying"
    ok "using previously extracted, hash-matched release: $INSTALL_DIR"
else
    TEMP_DIR="$(mktemp -d "$RELEASES_DIR/.${PACKAGE_NAME}.XXXXXX")"
    cleanup() { [[ -n "${TEMP_DIR:-}" && -d "$TEMP_DIR" ]] && rm -rf -- "$TEMP_DIR"; }
    trap cleanup EXIT
    tar --no-same-owner -xzf "$ARCHIVE" -C "$TEMP_DIR" || fail "could not extract release archive"
    [[ -d "$TEMP_DIR/$PACKAGE_NAME" ]] || fail "archive did not produce the expected directory: $PACKAGE_NAME"
    printf '%s\n' "$ACTUAL_HASH" > "$TEMP_DIR/$PACKAGE_NAME/.runshore-release-sha256"
    mv "$TEMP_DIR/$PACKAGE_NAME" "$INSTALL_DIR" || fail "could not move release into place"
    rm -rf -- "$TEMP_DIR"
    TEMP_DIR=""
    trap - EXIT
    ok "release extracted to $INSTALL_DIR"
fi

# ---- 7. Confirm that the release contains the supported installation entry points.
for required in \
    "scripts/install/linux_host.sh" \
    "scripts/install/check_prereqs.sh" \
    "scripts/install/windows/prepare_windows_host.ps1" \
    "setup/setup.sh"; do
    [[ -f "$INSTALL_DIR/$required" ]] || fail "release is missing required installer file: $required"
done
ok "release contains the Linux, Windows and setup entry points"

# ---- 8. Deploy using the release's own orchestrator.
# linux_host.sh owns prerequisite installation, setup wizard and service setup.
# This wrapper deliberately does not duplicate those operations.
echo
echo "==== RunShore deployment"
echo "  Release: $PACKAGE_NAME"
echo "  Host   : $(hostname)"
echo "  User   : $(id -un)"
echo "  Target : $INSTALL_DIR"
echo
echo "The next command installs missing prerequisites and runs the interactive"
echo "RunShore setup wizard. Review each prompt before accepting changes."

if (cd "$INSTALL_DIR" && bash scripts/install/linux_host.sh deploy); then
    :
else
    rc=$?
    fail "RunShore deployment did not complete successfully (exit $rc); review the installer output and logs before retrying"
fi

# ---- 9. Run the read-only validation gate after deployment.
echo
echo "==== RunShore validation"
if (cd "$INSTALL_DIR" && bash scripts/install/linux_host.sh validate); then
    :
else
    rc=$?
    fail "deployment finished but validation failed (exit $rc); inspect the validation output before using the platform"
fi

# ---- 10. Final handover.
echo
echo "[PASS] RunShore installation and validation completed."
echo "  Release directory: $INSTALL_DIR"
echo "  Open locally:     http://127.0.0.1:5173/"
echo "  Validate again:   bash '$INSTALL_DIR/scripts/install/linux_host.sh' validate"
echo "  Remove later:     bash '$INSTALL_DIR/scripts/install/linux_host.sh' destroy"
