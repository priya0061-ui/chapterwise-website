// The 3D molecule on the opening page.

const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- The 3D molecule ----------

(() => {
  const canvas = document.getElementById("molecule");
  const pen = canvas.getContext("2d");
  const buttons = document.getElementById("molecule-buttons");
  const caption = document.getElementById("molecule-name");

  // Each atom has a size and three shades: light, normal, dark
  const ATOMS = {
    H: [0.25, "#ffffff", "#dfe4f5", "#8089ab"], C: [0.4, "#b9c1dc", "#66708f", "#262c44"],
    O: [0.36, "#ffb3ab", "#ef5b50", "#7d1c1a"], B: [0.38, "#ffd9c2", "#f0a07a", "#8a4526"],
    F: [0.3, "#d3ffe1", "#62d08d", "#1b6a3d"], P: [0.43, "#ffdca6", "#f59a36", "#8a4708"],
    Cl: [0.36, "#e9ffc0", "#a4d84a", "#4a6d12"], S: [0.43, "#fff2b8", "#f2c14e", "#8d6510"],
  };
  const t = 1 / Math.sqrt(3), e = Math.sqrt(3) / 2;
  const up = [0, 1, 0], down = [0, -1, 0], left = [-1, 0, 0], right = [1, 0, 0], front = [0, 0, 1], back = [0, 0, -1];
  const MOLECULES = [
    { name: "CO₂", shape: "Linear", angle: "180°", double: true, middle: "C", outer: "O", at: [left, right] },
    { name: "BF₃", shape: "Trigonal planar", angle: "120°", middle: "B", outer: "F", at: [up, [e, -0.5, 0], [-e, -0.5, 0]] },
    { name: "CH₄", shape: "Tetrahedral", angle: "109.5°", middle: "C", outer: "H", at: [[t, t, t], [-t, -t, t], [-t, t, -t], [t, -t, -t]] },
    { name: "PCl₅", shape: "Trigonal bipyramidal", angle: "90° and 120°", arc: "90°", middle: "P", outer: "Cl", at: [up, right, [-0.5, 0, e], [-0.5, 0, -e], down] },
    { name: "SF₆", shape: "Octahedral", angle: "90°", middle: "S", outer: "F", at: [up, right, front, left, back, down] },
  ];

  let now = MOLECULES[2];
  // Where the six outer atoms are right now. The ones a molecule doesn't need shrink to nothing.
  const balls = Array.from({ length: 6 }, (_, i) => ({ at: [...(now.at[i] || [0, 0, 0])], size: i < now.at.length ? 1 : 0 }));
  let turnX = -0.35, turnY = 0.6, zoom = 1, held = null, visible = false, running = false, before = 0, settled = 1;

  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const times = (a, n) => a.map((x) => x * n);
  const plus = (a, b) => a.map((x, i) => x + b[i]);
  const unit = (a) => times(a, 1 / (Math.hypot(...a) || 1));

  function turn([x, y, z]) {
    const x1 = x * Math.cos(turnY) + z * Math.sin(turnY), z1 = z * Math.cos(turnY) - x * Math.sin(turnY);
    return [x1, y * Math.cos(turnX) - z1 * Math.sin(turnX), y * Math.sin(turnX) + z1 * Math.cos(turnX)];
  }

  function paint() {
    const wide = canvas.clientWidth, high = canvas.clientHeight, sharp = Math.min(matchMedia("(pointer: coarse)").matches ? 1.5 : 2, devicePixelRatio || 1);
    if (canvas.width !== Math.round(wide * sharp) || canvas.height !== Math.round(high * sharp)) {
      canvas.width = Math.round(wide * sharp);
      canvas.height = Math.round(high * sharp);
    }
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.clearRect(0, 0, wide, high);
    const scale = Math.min(wide, high) * 0.285 * zoom;
    // Things nearer to you are drawn bigger
    const spot = (p) => { const near = 5.5 / (5.5 - p[2]); return { x: wide / 2 + p[0] * scale * near, y: high / 2 - p[1] * scale * near, near }; };
    const line = (points, colour, width) => {
      pen.strokeStyle = colour;
      pen.lineWidth = width;
      pen.beginPath();
      points.forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y)));
      pen.stroke();
    };
    pen.lineCap = "round";

    const seen = balls.map((b) => ({ ...b, p: turn(times(b.at, 1.42)) })).filter((b) => b.size > 0.02);

    // The faint glass shape around the molecule
    const next = (a, b) => dot(unit(a.at), unit(b.at)) > -0.6;
    if (settled > 0.5) {
      pen.globalAlpha = (settled - 0.5) * 2;
      for (let a = 0; a < seen.length; a++) for (let b = a + 1; b < seen.length; b++) {
        if (!next(seen[a], seen[b])) continue;
        line([spot(seen[a].p), spot(seen[b].p)], angleColour() + "40", 1.2);
        for (let c = b + 1; c < seen.length; c++) {
          if (!next(seen[a], seen[c]) || !next(seen[b], seen[c])) continue;
          pen.fillStyle = angleColour() + "0f";
          pen.beginPath();
          [seen[a], seen[b], seen[c]].map((s) => spot(s.p)).forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y)));
          pen.fill();
        }
      }
      pen.globalAlpha = 1;
    }

    // Bonds and atoms, the far ones first
    const things = [{ z: 0, draw: () => atom(now.middle, [0, 0, 0], 1) }];
    for (const ball of seen) {
      things.push({ z: ball.p[2], draw: () => atom(now.outer, ball.p, ball.size) });
      const from = spot(times(ball.p, 0.2)), half = spot(times(ball.p, 0.55)), to = spot(times(ball.p, 0.97 - ATOMS[now.outer][0] / 1.42));
      things.push({ z: ball.p[2] * 0.5, draw: () => {
        const thick = scale * (now.double ? 0.1 : 0.17) * half.near * ball.size;
        // A double bond is two thin sticks side by side
        const long = Math.hypot(to.x - from.x, to.y - from.y) || 1, gap = now.double ? scale * 0.085 : 0;
        const shift = (p, way) => ({ x: p.x - ((to.y - from.y) / long) * gap * way, y: p.y + ((to.x - from.x) / long) * gap * way });
        for (const way of now.double ? [-1, 1] : [0]) for (const [start, end, kind] of [[half, to, now.outer], [from, half, now.middle]]) {
          const a = shift(start, way), b = shift(end, way);
          line([a, b], ATOMS[kind][3], thick);
          line([a, b], ATOMS[kind][2], thick * 0.68);
          line([a, b], ATOMS[kind][1], thick * 0.2);
        }
      } });
    }
    things.sort((a, b) => a.z - b.z).forEach((thing) => thing.draw());

    function atom(kind, p, size) {
      const [radius, light, normal, dark] = ATOMS[kind];
      const s = spot(p), r = radius * scale * s.near * size;
      const shade = pen.createRadialGradient(s.x - r * 0.35, s.y - r * 0.4, r * 0.05, s.x, s.y, r);
      shade.addColorStop(0, "#fff");
      shade.addColorStop(0.18, light);
      shade.addColorStop(0.6, normal);
      shade.addColorStop(1, dark);
      pen.fillStyle = shade;
      pen.beginPath();
      pen.arc(s.x, s.y, r, 0, Math.PI * 2);
      pen.fill();
      if (size < 0.6) return;
      pen.fillStyle = kind === "C" || kind === "O" ? "#fff" : "#0e1120";
      pen.font = `700 ${r * 0.8}px Fredoka, sans-serif`;
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      pen.fillText(kind, s.x, s.y + r * 0.05);
    }

    // The angle between the first two bonds
    if (settled > 0.9 && seen.length > 1) {
      const a = unit(seen[0].p), b = unit(seen[1].p);
      let side = plus(b, times(a, -dot(a, b)));
      if (Math.hypot(...side) < 0.05) side = turn([0, 1, 0]); // a straight line: go over the top
      side = unit(side);
      const whole = Math.acos(Math.max(-1, Math.min(1, dot(a, b))));
      const on = (k, far) => spot(times(plus(times(a, Math.cos(whole * k)), times(side, Math.sin(whole * k))), far));
      line(Array.from({ length: 25 }, (_, i) => on(i / 24, 0.72)), angleColour(), 2.5);
      const label = on(0.5, 1.12), words = now.arc || now.angle;
      pen.font = "700 14px Nunito, sans-serif";
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      const room = pen.measureText(words).width + 16;
      pen.fillStyle = angleColour();
      pen.beginPath();
      pen.roundRect(label.x - room / 2, label.y - 12, room, 24, 12);
      pen.fill();
      pen.fillStyle = getComputedStyle(document.body).getPropertyValue("--on-c").trim() || "#2b2140";
      pen.fillText(words, label.x, label.y + 1);
    }
  }

  // On a phone it is drawn 30 times a second, and it waits while the page is being scrolled, so scrolling stays smooth
  const phone = matchMedia("(pointer: coarse)").matches;
  let scrolled = -1e3;
  addEventListener("scroll", () => { scrolled = performance.now(); }, { passive: true });

  function step(time) {
    if (phone && !held && visible && !lessMotion && (time - before < 30 || performance.now() - scrolled < 160)) { requestAnimationFrame(step); return; }
    const seconds = Math.min(0.05, (time - before) / 1000);
    before = time;
    const ease = lessMotion ? 1 : 1 - Math.exp(-seconds * 7);
    let far = 0;
    balls.forEach((ball, i) => {
      const goal = now.at[i] || [0, 0, 0], size = i < now.at.length ? 1 : 0;
      ball.at = plus(ball.at, times(plus(goal, times(ball.at, -1)), ease));
      ball.size += (size - ball.size) * ease;
      far = Math.max(far, Math.abs(size - ball.size), ...goal.map((x, n) => Math.abs(x - ball.at[n])));
    });
    zoom += ((now.at.length > 4 ? 0.86 : 1) - zoom) * ease; // the big ones need more room
    settled = Math.max(0, 1 - far * 4);
    if (!held && !lessMotion) turnY += seconds * 0.45;
    paint();
    running = visible && !lessMotion;
    if (running) requestAnimationFrame(step);
  }
  function wake() {
    if (running) return;
    running = true;
    before = performance.now();
    requestAnimationFrame(step);
  }

  function choose(molecule) {
    now = molecule;
    [...buttons.children].forEach((b, i) => b.setAttribute("aria-pressed", String(MOLECULES[i] === molecule)));
    caption.replaceChildren(Object.assign(document.createElement("b"), { textContent: molecule.shape }), `bond angle ${molecule.angle}`);
    wake();
  }
  buttons.append(...MOLECULES.map((m) => {
    const button = Object.assign(document.createElement("button"), { textContent: m.name, onclick: () => choose(m) });
    button.setAttribute("aria-label", `${m.name}, ${m.shape}`);
    return button;
  }));
  choose(now);

  // Drag to turn it. On a phone, moving your finger up and down still scrolls the page.
  canvas.onpointerdown = (event) => { held = [event.clientX, event.clientY]; canvas.setPointerCapture(event.pointerId); };
  canvas.onpointermove = (event) => {
    if (!held) return;
    turnY += (event.clientX - held[0]) * 0.011;
    turnX = Math.max(-1.4, Math.min(1.4, turnX + (event.clientY - held[1]) * 0.011));
    held = [event.clientX, event.clientY];
    wake();
  };
  canvas.onpointerup = canvas.onpointercancel = () => { held = null; };
  canvas.onkeydown = (event) => {
    const move = { ArrowLeft: [0, -0.2], ArrowRight: [0, 0.2], ArrowUp: [-0.2, 0], ArrowDown: [0.2, 0] }[event.key];
    if (!move) return;
    event.preventDefault();
    turnX = Math.max(-1.4, Math.min(1.4, turnX + move[0]));
    turnY += move[1];
    wake();
  };

  // It only moves while you can see it
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }).observe(canvas);
  new ResizeObserver(wake).observe(canvas);
})();

// The colour of the bond angle. It is the main colour of the page.
function angleColour() { return getComputedStyle(document.body).getPropertyValue("--c").trim() || "#ffe1a6"; }
