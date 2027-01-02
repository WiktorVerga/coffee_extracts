/* run by build.py in the page: what the eye would catch, measured on every frame */
() => {
  const errors = [], warnings = [], seen = {}, R = window.RIG, total = window.__timelines.main.duration();
  const say = (list, key, text) => { const k = key + Math.floor((seen.t || 0) * 2); if (!seen[k]) { seen[k] = 1; list.push(text); } };
  for (const [id, a, b] of R.stages) {
    const act = R.actors[id], puts = act.pos.filter(p => p.k === "put").map(p => p.t); let p = null, v = null;
    if (!puts.some(t => t <= a + .06)) errors.push(`${id} is on stage from ${a.toFixed(2)} but has no position then: use .at(t, x, dir) at that moment`);
    for (let t = Math.max(a, 0) + .02; t < Math.min(b, total); t += 1 / 30) {
      seen.t = t; const q = act.solve(t), o = {}, cut = puts.some(u => u > t - 1 / 30 - 1e-6 && u <= t + 1e-6), turning = Math.abs(Math.abs(q.dir) - 1) > .001;
      for (const k of ["P", "T", "N", "HF", "HB", "AF", "AB"]) o[k] = [q.x + q.dir * q[k][0] * act.s, q[k][1] * act.s];
      if (Object.values(o).some(c => !isFinite(c[0] + c[1]))) { errors.push(`${id} has a broken pose at ${t.toFixed(2)}`); break; }
      if (p && !cut && !turning) { const n = {}; for (const k in o) { n[k] = [o[k][0] - p[k][0], o[k][1] - p[k][1]];
        const name = { P: "hips", T: "chest", N: "head", HF: "front hand", HB: "back hand", AF: "front foot", AB: "back foot" }[k];
        if (v && v[k]) { const j = Math.hypot(n[k][0] - v[k][0], n[k][1] - v[k][1]), lim = k[0] === "H" ? 55 : k[0] === "A" ? 60 : 34; if (j > lim * 1.8) say(errors, id + k, `${id}: the ${name} jumps at ${t.toFixed(2)}s (two gestures too close, or too fast)`); else if (j > lim) say(warnings, id + k, `${id}, ${name}, quick move at ${t.toFixed(2)}s`); } } v = n; } else v = null;
      if (q.miss > 40) say(warnings, id + "m", `${id}'s hand can't reach its target at ${t.toFixed(2)}s (${Math.round(q.miss)} units short)`);
      p = o;
    }
  }
  document.querySelectorAll(".cap").forEach(c => { if (c.offsetHeight > 260) errors.push(`caption too tall (more than 3 lines): "${c.textContent}"`); });
  return { errors, warnings: warnings.slice(0, 25) };
}
