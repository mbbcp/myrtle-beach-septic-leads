/* Horry County Septic Cost & Pumping-Interval Calculator (client-side, no data sent) */
(function(){
  var PUMP = { "750":[200,300], "1000":[275,375], "1250":[325,425], "1500":[350,475], "unknown":[250,425] };
  var BEDS_TO_TANK = { "1":"750", "2":"750", "3":"1000", "4":"1250", "5":"1500" };
  function money(n){ return "$" + Math.round(n).toLocaleString("en-US"); }
  function interval(tank, people, disposal){
    // Baseline: EPA/SCDES guidance of roughly every 3-5 years for a typical household.
    var lo = 3, hi = 5;
    var t = parseInt(tank, 10);
    if (!isNaN(t)) {
      var ratio = t / Math.max(people, 1); // gallons per person
      if (ratio >= 450) { lo = 4; hi = 6; }
      else if (ratio >= 240) { lo = 3; hi = 5; }
      else if (ratio >= 180) { lo = 2; hi = 3; }
      else { lo = 1; hi = 2; }
    } else {
      if (people <= 2) { lo = 4; hi = 6; } else if (people <= 4) { lo = 3; hi = 5; } else if (people <= 6) { lo = 2; hi = 3; } else { lo = 1; hi = 2; }
    }
    if (disposal) { lo = Math.max(1, lo - 1); hi = Math.max(lo, hi - 1); }
    return [lo, hi];
  }
  function estimate(v){
    var tank = v.tank === "beds" ? (BEDS_TO_TANK[v.beds] || "unknown") : v.tank;
    var p = PUMP[tank] || PUMP.unknown;
    var r, label, notes = [];
    switch (v.service) {
      case "pumping": r = [p[0], p[1]]; label = "Routine septic tank pumping"; break;
      case "inspection": r = [300, 600]; label = "Septic inspection (pump + inspect or real-estate inspection)"; break;
      case "emergency": r = [Math.round(p[0]*1.25), Math.round(p[1]*1.75) + 100]; label = "Emergency / after-hours pump-out or unclog"; notes.push("After-hours, weekend, and holiday calls often carry a surcharge; ask for the total price before dispatch."); break;
      case "repair": r = [150, 5000]; label = "Septic repair (baffles, lids/risers, distribution box, line repairs)"; notes.push("Small fixes such as baffles ($150–$400) or risers ($200–$400) are at the low end; pipe and distribution-box work costs more."); break;
      case "drainfield": r = [5400, 22300]; label = "Drain field replacement"; notes.push("Range reflects published Myrtle Beach-area drain field replacement estimates; high water table or engineered designs push costs up."); break;
      case "installation": r = [4500, 18000]; label = "New septic system installation"; notes.push("Conventional Coastal Plain systems are often about $4,500–$7,000; mound or advanced treatment systems for high water tables can run $10,000–$25,000. SCDES permit fees are extra."); break;
      default: r = [p[0], p[1]]; label = "Septic service";
    }
    var iv = interval(tank, v.people, v.disposal);
    if (v.urgency === "emergency") notes.push("For sewage backing up into the home or surfacing in the yard, stop using water and request same-day service.");
    return { tank: tank, low: r[0], high: r[1], label: label, intervalLow: iv[0], intervalHigh: iv[1], notes: notes };
  }
  function read(form){
    var f = new FormData(form);
    return { tank: f.get("tank"), beds: f.get("beds"), people: parseInt(f.get("people"),10) || 1, service: f.get("service"), urgency: f.get("urgency"), disposal: f.get("disposal") === "yes" };
  }
  function render(form){
    var v = read(form), e = estimate(v);
    var out = form.querySelector("[data-calc-result]");
    var tankTxt = e.tank === "unknown" ? "unknown tank size" : e.tank.toLocaleString("en-US") + "-gallon tank";
    out.innerHTML = "<p><strong>" + e.label + "</strong> · " + tankTxt + "</p>" +
      "<p class=\"big\">" + money(e.low) + " – " + money(e.high) + "</p>" +
      "<p><strong>Recommended pumping interval:</strong> about every " + e.intervalLow + "–" + e.intervalHigh + " years for " + v.people + (v.people === 1 ? " person" : " people") + (v.disposal ? " with a garbage disposal" : "") + ". Have the tank inspected at least every 3 years.</p>" +
      e.notes.map(function(n){ return "<p>" + n + "</p>"; }).join("") +
      "<p style=\"font-size:.85rem;opacity:.85\">Estimates only, based on published South Carolina cost ranges. Actual quotes depend on access, lid depth, tank condition, and the provider.</p>" +
      "<p><a class=\"btn\" href=\"#quote\">Get free local quotes</a></p>";
    out.hidden = false;
  }
  function init(){
    document.querySelectorAll("form[data-calculator]").forEach(function(form){
      var tankSel = form.querySelector("[name=tank]"), bedsWrap = form.querySelector("[data-beds]");
      function sync(){ if (bedsWrap) bedsWrap.hidden = tankSel.value !== "beds"; }
      tankSel.addEventListener("change", sync); sync();
      form.addEventListener("submit", function(ev){ ev.preventDefault(); render(form); });
      form.addEventListener("change", function(){ if (!form.querySelector("[data-calc-result]").hidden) render(form); });
    });
  }
  if (typeof document !== "undefined") { if (document.readyState !== "loading") init(); else document.addEventListener("DOMContentLoaded", init); }
  if (typeof module !== "undefined") module.exports = { estimate: estimate, interval: interval };
})();
