// DEMO walkthrough page: step list, Previous/Next, arrow keys, #step-N links, enlarge on click.
{
  const STEPS = [{"stage": 1, "title": "Home screen: DEMO", "lead": "The DEMO workspace brings databases, observability, workload and failover into one console. Nothing is deployed yet.", "shots": [{"src": "assets/demo/01-home-screen-demo.webp", "label": "", "alt": "RunShore DEMO workspace home screen with nothing deployed"}]}, {"stage": 1, "title": "Deploy PostgreSQL", "lead": "Choose PostgreSQL and press Deploy. Every action asks for confirmation before it runs.", "shots": [{"src": "assets/demo/02-deploy-postgresql.webp", "label": "", "alt": "Pipeline authorization dialog confirming deploy of PostgreSQL to Kubernetes"}]}, {"stage": 1, "title": "CNPG system", "lead": "The CloudNativePG operator starts first. The Containers feed shows each pod as it comes up.", "shots": [{"src": "assets/demo/03-cnpg-system.webp", "label": "", "alt": "Containers discovery feed showing the cnpg-system operator pod being created"}]}, {"stage": 1, "title": "PostgreSQL containers", "lead": "The Operations Console follows the rollout live: nodes, pods, restarts and resource use.", "shots": [{"src": "assets/demo/04-postgresql-containers.webp", "label": "", "alt": "Operations Console Kubernetes monitor during the PostgreSQL rollout"}]}, {"stage": 1, "title": "PostgreSQL deployed", "lead": "Three PostgreSQL instances, platform-postgres-1 to 3, running with MinIO object storage.", "shots": [{"src": "assets/demo/05-postgresql-deployed.webp", "label": "", "alt": "Operations Console showing platform-postgres-1, 2 and 3 running"}]}, {"stage": 2, "title": "Deploy PMM", "lead": "Pick PMM (Percona Monitoring and Management) and deploy it. RunShore warns when the local cluster is already busy.", "shots": [{"src": "assets/demo/06-deploy-pmm.webp", "label": "Choose PMM", "alt": "DEMO workspace with PMM chosen as the observability tool"}, {"src": "assets/demo/07-deploy-pmm-confirm.webp", "label": "Confirm", "alt": "Deploy confirmation for PMM with a local-cluster capacity warning"}]}, {"stage": 2, "title": "PMM containers starting", "lead": "pmm-0 shows as Pending while its image is pulled.", "shots": [{"src": "assets/demo/08-pmm-containers-starting.webp", "label": "", "alt": "Operations Console with pmm-0 pending"}]}, {"stage": 2, "title": "PMM containers running", "lead": "The PMM server and its client run alongside PostgreSQL.", "shots": [{"src": "assets/demo/09-pmm-containers-running.webp", "label": "", "alt": "Operations Console with pmm-0 and pmm-client running"}]}, {"stage": 2, "title": "Register PostgreSQL to PMM", "lead": "Register, confirm, and follow each step in the Activity feed.", "shots": [{"src": "assets/demo/10-register-postgresql-to-pmm.webp", "label": "Register", "alt": "PMM deployed with Register button"}, {"src": "assets/demo/11-register-postgresql-to-pmm-confirm.webp", "label": "Confirm", "alt": "Register confirmation dialog for PMM"}, {"src": "assets/demo/12-register-postgresql-to-pmm-running.webp", "label": "Activity log", "alt": "Activity feed showing PMM registration steps"}]}, {"stage": 2, "title": "PostgreSQL registered to PMM", "lead": "Platform status confirms it: PostgreSQL running, observed by PMM, registration Yes.", "shots": [{"src": "assets/demo/13-postgresql-registered-to-pmm.webp", "label": "", "alt": "Platform status panel showing PostgreSQL registered with PMM"}]}, {"stage": 3, "title": "Deploy New Relic", "lead": "Switch the tool to New Relic and deploy. The flow is the same as for PMM.", "shots": [{"src": "assets/demo/14-deploy-new-relic.webp", "label": "Choose New Relic", "alt": "Workload view with New Relic chosen"}, {"src": "assets/demo/15-deploy-new-relic-confirm.webp", "label": "Confirm", "alt": "Deploy confirmation for New Relic with a capacity warning"}]}, {"stage": 3, "title": "New Relic containers starting", "lead": "The New Relic Kubernetes bundle rolls out its agents in the newrelic namespace.", "shots": [{"src": "assets/demo/16-new-relic-containers-starting.webp", "label": "", "alt": "Operations Console with New Relic agent pods pending"}]}, {"stage": 3, "title": "New Relic containers running", "lead": "All New Relic agents are running. PMM and PostgreSQL carry on unaffected.", "shots": [{"src": "assets/demo/17-new-relic-containers-running.webp", "label": "", "alt": "Operations Console with all New Relic pods running"}]}, {"stage": 3, "title": "Register PostgreSQL to New Relic", "lead": "Register and confirm, exactly as for PMM.", "shots": [{"src": "assets/demo/18-register-postgresql-to-new-relic.webp", "label": "Register", "alt": "New Relic deployed with Register button"}, {"src": "assets/demo/19-register-postgresql-to-new-relic-confirm.webp", "label": "Confirm", "alt": "Register confirmation dialog for New Relic"}]}, {"stage": 3, "title": "PostgreSQL registered to New Relic", "lead": "Done in 13 seconds: the PostgreSQL integration and its telemetry secret are in place.", "shots": [{"src": "assets/demo/20-postgresql-registered-to-new-relic.webp", "label": "", "alt": "Activity log: PostgreSQL registered into New Relic, execution complete"}]}, {"stage": 4, "title": "Deploy Splunk", "lead": "Deploy Splunk Enterprise. The warning lists what is already running.", "shots": [{"src": "assets/demo/21-deploy-splunk.webp", "label": "", "alt": "Deploy confirmation for Splunk with a capacity warning"}]}, {"stage": 4, "title": "Splunk containers starting", "lead": "The Splunk Operator starts first, then the standalone Splunk instance.", "shots": [{"src": "assets/demo/22-splunk-containers-starting.webp", "label": "", "alt": "Operations Console with the Splunk operator pod pending"}]}, {"stage": 4, "title": "Splunk containers running", "lead": "The Splunk standalone instance (s1) and its operator are running.", "shots": [{"src": "assets/demo/23-splunk-containers-running.webp", "label": "", "alt": "Operations Console with splunk-s1-standalone-0 running"}]}, {"stage": 4, "title": "Register PostgreSQL to Splunk", "lead": "RunShore creates the HEC token and secret, then applies access rules, all shown live.", "shots": [{"src": "assets/demo/24-register-postgresql-to-splunk.webp", "label": "Register", "alt": "Splunk deployed with Register button"}, {"src": "assets/demo/25-register-postgresql-to-splunk-confirm.webp", "label": "Confirm", "alt": "Register confirmation dialog for Splunk"}, {"src": "assets/demo/26-register-postgresql-to-splunk-running.webp", "label": "Activity log", "alt": "Activity feed showing Splunk HEC token and secret steps"}]}, {"stage": 4, "title": "PostgreSQL registered to Splunk", "lead": "A registration event is confirmed inside Splunk: end-to-end delivery proven, not just pipeline health.", "shots": [{"src": "assets/demo/27-postgresql-registered-to-splunk.webp", "label": "", "alt": "Activity log: Postgres to Splunk registration complete"}]}, {"stage": 5, "title": "Start the Django application", "lead": "Start Customer Orders from the Apps panel. RunShore sets up its Python environment.", "shots": [{"src": "assets/demo/28-start-django-application.webp", "label": "", "alt": "Apps panel starting Django with its activity log"}]}, {"stage": 5, "title": "Open the Django app", "lead": "The Django admin for Customer Orders, running on RunShore’s PostgreSQL.", "shots": [{"src": "assets/demo/29-open-the-django-app.webp", "label": "", "alt": "Django admin site for Customer Orders"}]}, {"stage": 5, "title": "Start the Django workload", "lead": "A timed five-minute run that drives application traffic, then stops by itself.", "shots": [{"src": "assets/demo/30-start-django-workload.webp", "label": "", "alt": "Activity log: Django workload started for five minutes"}]}, {"stage": 5, "title": "Start the database workload", "lead": "The workload runs against PostgreSQL. Run Diagnostics shows the pods behind it.", "shots": [{"src": "assets/demo/31-start-database-workload.webp", "label": "", "alt": "Workload running with Run Diagnostics showing PostgreSQL pods"}]}, {"stage": 6, "title": "Open the Splunk dashboard", "lead": "Connect lists each tool’s address, hidden credentials and dashboard links.", "shots": [{"src": "assets/demo/32-open-splunk-dashboard.webp", "label": "", "alt": "Connection Info panel for Splunk with dashboard links"}]}, {"stage": 6, "title": "Log in to Splunk", "lead": "Sign in to Splunk Enterprise as admin.", "shots": [{"src": "assets/demo/33-log-in-to-splunk.webp", "label": "", "alt": "Splunk Enterprise sign-in page"}]}, {"stage": 6, "title": "Splunk workload dashboard", "lead": "Workload – PostgreSQL: about 1,092 ops/sec, 4 ms latency, 0 errors, 7 connections.", "shots": [{"src": "assets/demo/34-splunk-workload-dashboard.webp", "label": "", "alt": "Splunk Workload PostgreSQL dashboard with throughput, latency and resource charts"}]}, {"stage": 6, "title": "Open the PMM dashboard", "lead": "Connect shows PMM’s local address and that its tunnel is running.", "shots": [{"src": "assets/demo/35-open-pmm-dashboard.webp", "label": "", "alt": "Connection Info panel for PMM with tunnel running"}]}, {"stage": 6, "title": "Log in to PMM", "lead": "PMM uses a self-signed certificate: accept the browser warning, then sign in.", "shots": [{"src": "assets/demo/36-log-in-to-pmm-certificate.webp", "label": "Certificate warning", "alt": "Browser certificate warning for the local PMM address"}, {"src": "assets/demo/37-log-in-to-pmm.webp", "label": "Sign in", "alt": "PMM sign-in page"}]}, {"stage": 6, "title": "PMM workload dashboard", "lead": "The same layout in PMM: about 906 ops/sec and 10 connections.", "shots": [{"src": "assets/demo/38-pmm-workload-dashboard.webp", "label": "", "alt": "PMM Workload PostgreSQL dashboard"}]}, {"stage": 6, "title": "Open the New Relic dashboard", "lead": "New Relic is a cloud service: Connect links straight to its dashboards.", "shots": [{"src": "assets/demo/39-open-new-relic-dashboard.webp", "label": "", "alt": "Connection Info panel for New Relic with dashboard links"}]}, {"stage": 6, "title": "Log in to New Relic", "lead": "Sign in with your own New Relic account.", "shots": [{"src": "assets/demo/40-log-in-to-new-relic.webp", "label": "", "alt": "New Relic sign-in page"}]}, {"stage": 6, "title": "New Relic workload dashboard", "lead": "The same dashboard in New Relic: about 803 ops/sec and 9 connections.", "shots": [{"src": "assets/demo/41-new-relic-workload-dashboard.webp", "label": "", "alt": "New Relic Workload PostgreSQL dashboard"}]}, {"stage": 7, "title": "Home screen: INHOUSE", "lead": "RunShore-owned copies restored from customer dumps. The customer’s own databases are never touched.", "shots": [{"src": "assets/demo/42-home-screen-inhouse.webp", "label": "", "alt": "INHOUSE workspace home screen"}]}, {"stage": 7, "title": "Home screen: CUSTOMER", "lead": "Register customer databases. RunShore never changes customer data.", "shots": [{"src": "assets/demo/43-home-screen-customer.webp", "label": "", "alt": "CUSTOMER workspace home screen"}]}];
  const STAGES = ["PostgreSQL", "PMM", "New Relic", "Splunk", "Django and workload", "Dashboards", "Other workspaces"];
  const $ = (id) => document.getElementById(id);
  let cur = 0;

  const list = $("wt-steps");
  let last = 0;
  STEPS.forEach((s, i) => {
    if (s.stage !== last) {
      const h = document.createElement("div");
      h.className = "wt-stagehead";
      h.textContent = s.stage + " · " + STAGES[s.stage - 1];
      list.appendChild(h);
      last = s.stage;
    }
    const b = document.createElement("button");
    b.type = "button"; b.className = "wt-step";
    const n = document.createElement("span"); n.textContent = String(i + 1).padStart(2, "0");
    b.append(n, document.createTextNode(s.title));
    b.addEventListener("click", () => show(i));
    list.appendChild(b);
  });
  const buttons = list.querySelectorAll(".wt-step");

  function openLb(sh) {
    $("wt-lbimg").src = sh.src; $("wt-lbimg").alt = sh.alt; $("wt-lbcap").textContent = sh.alt;
    $("wt-lightbox").classList.add("open"); $("wt-close").focus();
  }
  function closeLb() { $("wt-lightbox").classList.remove("open"); }

  function show(i) {
    cur = Math.max(0, Math.min(STEPS.length - 1, i));
    const s = STEPS[cur];
    $("wt-stagename").textContent = s.stage + " · " + STAGES[s.stage - 1];
    $("wt-title").textContent = s.title;
    $("wt-lead").textContent = s.lead;
    const box = $("wt-shots");
    box.className = "wt-shots n" + s.shots.length;
    box.replaceChildren();
    s.shots.forEach((sh, k) => {
      const fig = document.createElement("figure");
      const btn = document.createElement("button"); btn.type = "button";
      btn.setAttribute("aria-label", "Enlarge: " + sh.alt);
      const img = document.createElement("img"); img.src = sh.src; img.alt = sh.alt; img.loading = "lazy";
      btn.appendChild(img); btn.addEventListener("click", () => openLb(sh));
      fig.appendChild(btn);
      if (sh.label) { const c = document.createElement("figcaption"); c.textContent = (k + 1) + " · " + sh.label; fig.appendChild(c); }
      box.appendChild(fig);
    });
    buttons.forEach((b, k) => k === cur ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"));
    const b = buttons[cur];
    if (b.offsetTop < list.scrollTop || b.offsetTop + b.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = b.offsetTop - list.clientHeight / 2;
    $("wt-count").textContent = "Step " + (cur + 1) + " of " + STEPS.length;
    $("wt-prev").disabled = cur === 0;
    $("wt-next").disabled = cur === STEPS.length - 1;
    try { history.replaceState(null, "", "#step-" + (cur + 1)); } catch (e) {}
    (STEPS[cur + 1]?.shots || []).forEach(sh => { const p = new Image(); p.src = sh.src; });
  }

  $("wt-prev").addEventListener("click", () => show(cur - 1));
  $("wt-next").addEventListener("click", () => show(cur + 1));
  $("wt-close").addEventListener("click", closeLb);
  $("wt-lightbox").addEventListener("click", (e) => { if (e.target.id === "wt-lightbox") closeLb(); });
  document.addEventListener("keydown", (e) => {
    if ($("wt-lightbox").classList.contains("open")) { if (e.key === "Escape") closeLb(); return; }
    const r = $("walkthrough").getBoundingClientRect();
    if (r.top > innerHeight || r.bottom < 0) return;
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });
  const fromHash = () => { const m = location.hash.match(/^#step-(\d+)$/); return m ? Number(m[1]) - 1 : null; };
  addEventListener("hashchange", () => { const i = fromHash(); if (i !== null && i !== cur) { show(i); $("walkthrough").scrollIntoView(); } });
  const start = fromHash();
  if (start !== null) { show(start); $("walkthrough").scrollIntoView(); } else { cur = 0; show(0); history.replaceState(null, "", location.pathname); }
}
