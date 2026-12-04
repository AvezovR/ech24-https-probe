(() => {
  "use strict";
  const set = (id, value) => { document.getElementById(id).textContent = value; };
  const endpoints = [
    ["main", "https://ech24-max-intake.rustik-avezov.workers.dev/health"],
    ["pilot", "https://ech24-surname-pilot.rustik-avezov.workers.dev/health"]
  ];
  async function check(id, url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(url, {method:"GET", mode:"cors", credentials:"omit", cache:"no-store", redirect:"error", referrerPolicy:"no-referrer", signal:controller.signal});
      set(id, "HTTP " + response.status + (response.ok ? " — OK" : " — error"));
    } catch (error) {
      set(id, error.name === "AbortError" ? "Timeout (10 s)" : "Blocked: network / TLS / CORS");
    } finally { clearTimeout(timer); }
  }
  async function bridge() {
    const script = document.createElement("script");
    script.src = "https://st.max.ru/js/max-web-app.js";
    script.referrerPolicy = "no-referrer";
    script.onload = () => set("script", "Loaded");
    script.onerror = () => set("script", "Load failed");
    document.head.append(script);
    const deadline = Date.now() + 10000;
    while (Date.now() < deadline) {
      if (window.WebApp) {
        set("bridge", "Present");
        if (typeof window.WebApp.initData === "string" && window.WebApp.initData.length > 0) {
          set("init", "Present (not displayed or transmitted)");
          return;
        }
      }
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    if (!window.WebApp) set("bridge", "Not detected");
    set("init", "Not detected within 10 s");
    if (document.getElementById("script").textContent === "Pending") set("script", "No result within 10 s");
  }
  document.getElementById("run").addEventListener("click", async () => {
    document.getElementById("run").disabled = true;
    await Promise.all([bridge(), ...endpoints.map(([id,url]) => check(id,url))]);
    document.getElementById("done").textContent = "Checks finished. No authentication request sent.";
  }, {once:true});
})();
