/* Quote form: posts to Cloudflare Pages Function /api/lead, with zero-backend fallback. */
(function(){
  var FALLBACK_EMAIL = ""; // optional: set to a public contact email to enable mailto fallback on static hosts without Functions
  var ENDPOINT = document.documentElement.getAttribute("data-lead-endpoint") || "/api/lead";
  function summary(d){
    return ["Name: " + d.name, "Phone: " + d.phone, "Email: " + d.email, "Town: " + d.town, "Service: " + d.service, "Urgency: " + d.urgency, "Details: " + (d.notes || "")].join("\n");
  }
  function show(msg, cls, text){ msg.className = "form-msg " + cls; msg.textContent = text; }
  document.querySelectorAll("form[data-lead-form]").forEach(function(form){
    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      var msg = form.querySelector(".form-msg");
      if (!form.reportValidity()) return;
      var fd = new FormData(form), d = {};
      fd.forEach(function(v, k){ d[k] = String(v).trim(); });
      var btn = form.querySelector("button[type=submit]"); btn.disabled = true;
      show(msg, "ok", "Sending your request…");
      fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(d) })
        .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ return { ok: r.ok && j.ok !== false, status: r.status, j: j }; }); })
        .then(function(res){
          if (res.ok) { form.reset(); show(msg, "ok", "Thanks! Your request was received. A local septic provider will follow up, usually the same or next business day."); }
          else if (res.status === 400) { show(msg, "err", (res.j && res.j.error) || "Please check the form and try again."); }
          else { fallback(d, msg); }
        })
        .catch(function(){ fallback(d, msg); })
        .finally(function(){ btn.disabled = false; });
    });
  });
  function fallback(d, msg){
    if (FALLBACK_EMAIL) {
      window.location.href = "mailto:" + FALLBACK_EMAIL + "?subject=" + encodeURIComponent("Septic quote request - " + d.town) + "&body=" + encodeURIComponent(summary(d));
      show(msg, "ok", "Opening your email app with your request filled in. Please press send to submit it.");
    } else {
      msg.className = "form-msg err";
      msg.innerHTML = "";
      var p = document.createElement("p"); p.textContent = "Online submission is not available right now. Copy your request below so you can send it once the form is connected:";
      var t = document.createElement("textarea"); t.readOnly = true; t.rows = 7; t.value = summary(d);
      msg.appendChild(p); msg.appendChild(t);
    }
  }
})();
