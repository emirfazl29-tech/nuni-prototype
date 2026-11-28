/* NUNI Pals 3D — six original mascots sharing one style (three.js r149, global THREE).
   Each pal has a glowing "lampu" that can show the Tiga Lampu colours.
   const m = NuniPals3D.create(canvas, { type: 'lumi'|'kubo'|'puffi'|'spark'|'tunas'|'bubu', width, height, interactive, animate, preserve });
   m.setExpression(e) m.setAccessory(a) m.setLight('warm'|'green'|'yellow'|'red') m.jump() m.wave() m.wiggle() m.look(x,y) m.setYaw(r) m.renderOnce() m.dispose() */
(function () {
  const LIGHTS = { warm: 0xffd84d, green: 0x3ddc84, yellow: 0xffc21f, red: 0xff4d4d };
  const BASE = { ink: 0x2b1d5c, white: 0xffffff, cheek: 0xff8fb1, mouth: 0xff5c87, tongue: 0xffb3c4, tear: 0x8bd9ff, hp: 0xff9ebb, star: 0xffd84d, cap: 0x2a1b5e };

  // ---------- per-type body builders ----------
  // each returns { faceZ, eyeY, eyeX, cheekX, armX, armY, footX, footY, headTop, headR, lightPos }
  const TYPES = {
    // Lumi: kunang-kunang (firefly) — glowing tail is the lamp
    lumi(T, add, M, sph, at, P) {
      add(at(sph(1, M.main, 1.0, 0.96, 0.92), 0, 0, 0));
      add(at(sph(1, M.belly, 0.6, 0.5, 0.3), 0, -0.42, 0.72));
      [-1, 1].forEach((s) => { const w = sph(0.62, M.wing, 0.5, 1, 0.12, 32); at(w, s * 0.62, 0.72, -0.55); w.rotation.z = -s * 0.55; w.rotation.x = -0.35; w.castShadow = false; add(w);
        const w2 = sph(0.42, M.wing, 0.5, 1, 0.12, 32); at(w2, s * 0.86, 0.3, -0.62); w2.rotation.z = -s * 1.0; w2.castShadow = false; add(w2);
        add(P.tube([[s * 0.22, 0.86, 0.3], [s * 0.3, 1.18, 0.34], [s * 0.46, 1.36, 0.3]], 0.03, M.dark)); add(at(sph(0.08, M.dark, 1, 1, 1, 16), s * 0.47, 1.38, 0.3)); });
      add(at(sph(1, M.dark, 0.5, 0.14, 0.5), 0, 0.58, 0.55));
      return { faceZ: 0.88, eyeY: 0.1, eyeX: 0.34, cheekX: 0.6, cheekZ: 0.78, mouthY: -0.1, armX: 0.96, armY: -0.2, footX: 0.38, footY: -0.94, footZ: 0.34, headTop: 0.96, headR: 0.98, lightPos: [0.0, -0.5, -0.86], lightR: 0.26, earFlower: [-0.5, 0.82, 0.48] };
    },
    // Kubo: robot kecil — antenna lamp + Tiga Lampu chest buttons
    kubo(T, add, M, sph, at, P) {
      const g = new T.SphereGeometry(1, 64, 48); const p = g.attributes.position; const v = new T.Vector3();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = (c) => Math.sign(c) * Math.pow(Math.abs(c), 0.42); p.setXYZ(i, f(v.x) * 1.0, f(v.y) * 0.92, f(v.z) * 0.84); }
      g.computeVertexNormals(); const box = new T.Mesh(g, M.main); box.castShadow = true; add(box);
      const fg = new T.SphereGeometry(1, 48, 36); const fp = fg.attributes.position;
      for (let i = 0; i < fp.count; i++) { v.fromBufferAttribute(fp, i); const f = (c) => Math.sign(c) * Math.pow(Math.abs(c), 0.35); fp.setXYZ(i, f(v.x) * 0.72, f(v.y) * 0.42, f(v.z) * 0.08); }
      fg.computeVertexNormals(); const face = new T.Mesh(fg, M.belly); at(face, 0, 0.08, 0.82); add(face);
      [-1, 1].forEach((s) => { const bolt = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 0.12, 24), M.dark); bolt.rotation.z = Math.PI / 2; at(bolt, s * 1.04, 0.12, 0); add(bolt); const nub = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 0.1, 16), M.accent); nub.rotation.z = Math.PI / 2; at(nub, s * 1.14, 0.12, 0); add(nub); });
      add(at(new T.Mesh(new T.CylinderGeometry(0.04, 0.05, 0.36, 12), M.dark), 0, 1.06, 0));
      add(at(new T.Mesh(new T.CylinderGeometry(0.16, 0.2, 0.08, 24), M.dark), 0, 0.9, 0));
      const panel = new T.Mesh(new T.BoxGeometry(0.62, 0.22, 0.06), M.dark); at(panel, 0, -0.52, 0.8); add(panel);
      [[0x3ddc84, -0.18], [0xffc21f, 0], [0xff4d4d, 0.18]].forEach(([c, x]) => { const bt = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, 0.05, 20), new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.3 })); bt.rotation.x = Math.PI / 2; at(bt, x, -0.52, 0.84); add(bt); });
      return { faceZ: 0.86, eyeY: 0.12, eyeX: 0.3, cheekX: 0.54, cheekZ: 0.86, mouthY: -0.1, armX: 1.0, armY: -0.32, footX: 0.42, footY: -0.92, footZ: 0.22, headTop: 0.92, headR: 1.02, lightPos: [0, 1.32, 0], lightR: 0.16, earFlower: [-0.62, 0.8, 0.5], boxFeet: true };
    },
    // Puffi: awan — flat bottom, big puffs on top
    puffi(T, add, M, sph, at, P) {
      add(at(sph(1, M.main, 1.28, 0.7, 0.86), 0, -0.3, 0));
      [[-0.62, 0.22, 0.05, 0.56], [0.08, 0.42, 0.02, 0.68], [0.74, 0.16, 0.05, 0.5], [-1.08, -0.3, 0.0, 0.42], [1.1, -0.32, 0.0, 0.4]].forEach(([x, y, z, r]) => add(at(sph(r, M.main), x, y, z)));
      const flat = new T.Mesh(new T.CylinderGeometry(1.15, 1.15, 0.12, 48), M.dark); flat.scale.set(1, 1, 0.68); at(flat, 0, -0.92, 0); add(flat);
      [[-0.9, 1.0], [0.95, 0.75]].forEach(([x, y]) => { const d = sph(0.07, M.accent, 1, 1.4, 1, 16); at(d, x, y, 0.3); add(d); });
      return { faceZ: 0.8, eyeY: -0.12, eyeX: 0.36, cheekX: 0.66, cheekZ: 0.72, mouthY: -0.34, armX: 1.26, armY: -0.46, footX: 0.4, footY: -1.0, footZ: 0.36, headTop: 1.08, headR: 1.2, lightPos: [0.55, 1.05, 0.2], lightR: 0.14, earFlower: [-0.6, 0.66, 0.5], noFeet: true };
    },
    // Spark: bintang — crisp 5 points, no extra limbs
    spark(T, add, M, sph, at, P) {
      const s = new T.Shape();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.55 : 1.22, a = Math.PI / 2 + (i * Math.PI) / 5; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); }
      s.closePath();
      const geo = new T.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.14, bevelSegments: 8, curveSegments: 12 });
      geo.translate(0, 0, -0.21); const star = new T.Mesh(geo, M.main); star.castShadow = true; at(star, 0, 0.05, 0); add(star);
      return { faceZ: 0.44, eyeY: 0.16, eyeX: 0.24, cheekX: 0.42, cheekZ: 0.42, mouthY: -0.06, armX: 0.98, armY: 0.05, footX: 0.5, footY: -0.92, footZ: 0.18, headTop: 1.27, headR: 0.7, lightPos: [0, 1.36, 0.1], lightR: 0.12, earFlower: [-0.5, 0.42, 0.42], noArms: true, noFeet: true, groundY: -1.04 };
    },
    // Tunas: tanaman dalam pot
    tunas(T, add, M, sph, at, P) {
      const pot = new T.Mesh(new T.CylinderGeometry(0.78, 0.56, 0.78, 48), M.pot); pot.castShadow = true; at(pot, 0, -0.62, 0); add(pot);
      const rim = new T.Mesh(new T.CylinderGeometry(0.86, 0.86, 0.18, 48), M.potDark); rim.castShadow = true; at(rim, 0, -0.18, 0); add(rim);
      add(at(sph(1, M.main, 0.8, 0.74, 0.76), 0, 0.42, 0));
      add(P.tube([[0, 1.08, 0], [0.02, 1.28, 0], [0, 1.44, 0]], 0.05, M.dark));
      [-1, 1].forEach((s) => { const lf = sph(0.34, M.accent, 1, 0.4, 0.62, 32); at(lf, s * 0.32, 1.36, 0); lf.rotation.z = s * 0.5; add(lf); });
      add(at(sph(1, M.belly, 0.38, 0.06, 0.38), 0, -0.1, 0.0));
      return { faceZ: 0.72, eyeY: 0.44, eyeX: 0.28, cheekX: 0.5, cheekZ: 0.64, mouthY: 0.24, armX: 0.84, armY: 0.3, footX: 0.4, footY: -1.0, footZ: 0.3, headTop: 1.16, headR: 0.82, lightPos: [0, 1.52, 0], lightR: 0.14, earFlower: [-0.5, 0.96, 0.4], noFeet: true, leafArms: true };
    },
    // Bubu: jamur — coral cap with dots
    bubu(T, add, M, sph, at, P) {
      add(at(sph(1, M.belly, 0.76, 0.86, 0.7), 0, -0.34, 0));
      const cap = sph(1, M.main, 1.28, 0.72, 1.14); at(cap, 0, 0.5, 0); add(cap);
      const under = new T.Mesh(new T.CylinderGeometry(1.08, 0.7, 0.16, 48), M.accent); under.scale.set(1, 1, 0.9); at(under, 0, 0.2, 0); add(under);
      [[-0.62, 0.86, 0.62, 0.17], [0.5, 0.96, 0.64, 0.14], [-0.05, 1.12, 0.48, 0.13], [0.95, 0.6, 0.48, 0.12], [-1.02, 0.52, 0.36, 0.13], [0.3, 1.18, -0.2, 0.12], [-0.6, 1.0, -0.5, 0.14]].forEach(([x, y, z, r]) => { const d = sph(r, M.dot, 1, 0.5, 1, 24); at(d, x, y, z); d.lookAt(x * 2, y * 2 - 0.5, z * 2); add(d); });
      return { faceZ: 0.68, eyeY: -0.22, eyeX: 0.28, cheekX: 0.5, cheekZ: 0.6, mouthY: -0.42, armX: 0.74, armY: -0.48, footX: 0.36, footY: -1.08, footZ: 0.26, headTop: 1.22, headR: 1.18, lightPos: [0.0, 1.26, 0.18], lightR: 0.13, earFlower: [0.7, 1.0, 0.5] };
    },
  };

  // ---------- NUNI Friends: chibi animals (big head + small body), star = lampu ----------
  function chibi(T, add, M, sph, at, P, o) {
    o = o || {}; const hy = 0.24;
    if (!o.noHead) add(at(sph(0.86, o.headMat || M.main, 1.06, 0.92, 0.9), 0, hy, 0));
    add(at(sph(0.56, o.bodyMat || M.main, 1, 0.92, 0.86), 0, -0.56, 0));
    if (!o.noBelly) add(at(sph(0.4, M.belly, 1, 0.98, 0.5), 0, -0.6, 0.27));
    return Object.assign({ hy, faceZ: 0.72, eyeY: hy - 0.02, eyeX: 0.3, cheekX: 0.52, cheekZ: 0.64, mouthY: hy - 0.25, armX: 0.5, armY: -0.36, footX: 0.27, footY: -1.0, footZ: 0.16, headTop: hy + 0.79, headR: 0.92, lightPos: [0, -0.5, 0.54], lightR: 0.17, starLamp: true, earFlower: [-0.52, hy + 0.6, 0.5] }, o.L || {});
  }
  const FRIENDS = {
    astro(T, add, M, sph, at, P) {
      const L = chibi(T, add, M, sph, at, P, { L: { faceZ: 0.9, eyeY: 0.22, mouthY: 0.0, cheekZ: 0.86, cheekX: 0.42 } });
      const visor = sph(1, M.visor, 0.66, 0.5, 0.3); at(visor, 0, 0.18, 0.62); add(visor);
      add(at(sph(0.06, M.white, 1.6, 1, 0.4, 16), -0.36, 0.46, 0.86));
      [-1, 1].forEach((s) => { const e = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.16, 32), M.dark); e.rotation.z = Math.PI / 2; at(e, s * 0.9, 0.22, 0); add(e);
        const st = P.star(0.12, 0.04, M.star); st.rotation.y = s * Math.PI / 2; at(st, s * 1.0, 0.22, 0); add(st); });
      const pack = new T.Mesh(new T.BoxGeometry(0.7, 0.66, 0.36), M.dark); at(pack, 0, -0.5, -0.5); add(pack);
      const belt = new T.Mesh(new T.TorusGeometry(0.5, 0.06, 12, 48), M.dark); belt.rotation.x = Math.PI / 2; belt.scale.set(1, 0.86, 1); at(belt, 0, -0.82, 0); add(belt);
      return Object.assign(L, { darkArms: true });
    },
    foxy(T, add, M, sph, at, P) {
      const L = chibi(T, add, M, sph, at, P, {}); const hy = L.hy;
      add(at(sph(0.5, M.belly, 1.12, 0.6, 0.55), 0, hy - 0.26, 0.44));
      add(at(sph(0.07, M.ink, 1.3, 0.9, 0.9, 16), 0, hy - 0.14, 0.76));
      [-1, 1].forEach((s) => { const e = new T.Mesh(new T.ConeGeometry(0.3, 0.62, 32), M.main); e.scale.z = 0.55; at(e, s * 0.5, hy + 0.8, -0.05); e.rotation.z = -s * 0.32; e.castShadow = true; add(e);
        const i = new T.Mesh(new T.ConeGeometry(0.17, 0.4, 24), M.inner); i.scale.z = 0.4; at(i, s * 0.47, hy + 0.76, 0.08); i.rotation.z = -s * 0.32; add(i);
        const tip = new T.Mesh(new T.ConeGeometry(0.12, 0.2, 24), M.dark); tip.scale.z = 0.6; at(tip, s * 0.63, hy + 1.06, -0.05); tip.rotation.z = -s * 0.32; add(tip); });
      const band = new T.Mesh(new T.TorusGeometry(0.8, 0.06, 12, 64), M.strap); band.rotation.x = Math.PI / 2 - 0.25; band.scale.set(1, 0.88, 1); at(band, 0, hy + 0.4, -0.04); add(band);
      [-1, 1].forEach((s) => { const g = new T.Group(); g.add(new T.Mesh(new T.TorusGeometry(0.18, 0.06, 16, 40), M.star)); g.add(sph(0.16, M.lens, 1, 1, 0.4, 24)); g.add(at(sph(0.04, M.white, 1, 1, 0.4, 12), -0.06, 0.06, 0.06)); at(g, s * 0.24, hy + 0.5, 0.6); g.rotation.x = -0.55; g.rotation.y = s * 0.2; add(g); });
      { const sc = new T.Mesh(new T.TorusGeometry(0.46, 0.11, 16, 48), M.scarf); sc.rotation.x = Math.PI / 2; sc.scale.set(1, 0.9, 1); at(sc, 0, -0.2, 0); sc.castShadow = true; add(sc); }
      const tail = sph(0.46, M.main, 0.8, 1.6, 0.8); at(tail, 0.86, -0.38, -0.42); tail.rotation.set(-0.3, 0, -0.55); add(tail);
      const tt = sph(0.3, M.belly, 1, 1.1, 1); at(tt, 1.26, 0.16, -0.55); add(tt);
      return L;
    },
    owly(T, add, M, sph, at, P) {
      const L = chibi(T, add, M, sph, at, P, { L: { mouthY: 0.24 - 0.33, lightPos: [0, -0.5, 0.74], lightR: 0.13, eyeX: 0.31 } }); const hy = L.hy;
      add(at(sph(0.58, M.belly, 1.2, 0.72, 0.4), 0, hy - 0.02, 0.5));
      [-1, 1].forEach((s) => { const g = new T.Mesh(new T.TorusGeometry(0.25, 0.035, 12, 48), M.star); at(g, s * L.eyeX, L.eyeY, 0.8); add(g);
        const t = new T.Mesh(new T.ConeGeometry(0.16, 0.38, 24), M.dark); t.scale.z = 0.6; at(t, s * 0.56, hy + 0.78, 0); t.rotation.z = -s * 0.5; add(t); });
      add(P.tube([[-0.07, L.eyeY + 0.03, 0.82], [0, L.eyeY + 0.08, 0.86], [0.07, L.eyeY + 0.03, 0.82]], 0.03, M.star));
      const beak = new T.Mesh(new T.ConeGeometry(0.09, 0.2, 20), M.beak); beak.rotation.x = Math.PI + 0.35; at(beak, 0, hy - 0.18, 0.8); add(beak);
      { const sc = new T.Mesh(new T.TorusGeometry(0.46, 0.1, 16, 48), M.scarf); sc.rotation.x = Math.PI / 2; sc.scale.set(1, 0.9, 1); at(sc, 0, -0.2, 0); add(sc); }
      const book = new T.Group(); book.add(new T.Mesh(new T.BoxGeometry(0.66, 0.5, 0.12), M.dark)); book.add(at(new T.Mesh(new T.BoxGeometry(0.6, 0.44, 0.1), M.white), 0, 0, -0.03));
      at(book, 0, -0.5, 0.6); book.rotation.x = -0.15; book.traverse((q) => { if (q.isMesh) q.castShadow = true; }); add(book);
      return Object.assign(L, { wingArms: true, armX: 0.6, armY: -0.24 });
    },
    otter(T, add, M, sph, at, P) {
      const L = chibi(T, add, M, sph, at, P, { L: { eyeY: 0.3, mouthY: 0.0, lightPos: [0, -0.46, 0.66], lightR: 0.3, cheekX: 0.56 } }); const hy = L.hy;
      add(at(sph(0.42, M.belly, 1.3, 0.75, 0.6), 0, hy - 0.2, 0.52));
      add(at(sph(0.09, M.noseB, 1.4, 0.9, 0.9, 16), 0, hy - 0.08, 0.83));
      [-1, 1].forEach((s) => { add(at(sph(0.16, M.dark, 1, 1, 0.6, 24), s * 0.66, hy + 0.5, 0)); add(at(sph(0.08, M.inner, 1, 1, 0.5, 16), s * 0.66, hy + 0.5, 0.08));
        [0.03, -0.05].forEach((dy) => add(P.tube([[s * 0.2, hy - 0.1 + dy, 0.78], [s * 0.42, hy - 0.08 + dy * 1.6, 0.74], [s * 0.6, hy - 0.04 + dy * 2.2, 0.6]], 0.01, M.ink))); });
      const tail = sph(0.3, M.dark, 0.7, 0.45, 1.6); at(tail, 0.35, -0.92, -0.72); tail.rotation.y = 0.5; add(tail);
      return Object.assign(L, { holdArms: true, padFeet: true });
    },
    bunny(T, add, M, sph, at, P) {
      const L = chibi(T, add, M, sph, at, P, { L: { defaultAcc: 'headphone' } }); const hy = L.hy;
      add(at(sph(0.3, M.belly, 1.3, 0.72, 0.55), 0, hy - 0.22, 0.6));
      add(at(sph(0.065, M.inner, 1.3, 0.9, 0.8, 16), 0, hy - 0.12, 0.8));
      [-1, 1].forEach((s) => { const e = sph(0.21, M.main, 1, 2.6, 0.55); at(e, s * 0.3, hy + 1.18, -0.06); e.rotation.z = -s * 0.16; add(e);
        const i = sph(0.13, M.inner, 1, 2.4, 0.4); at(i, s * 0.31, hy + 1.16, 0.02); i.rotation.z = -s * 0.16; add(i); });
      const tail = sph(0.2, M.belly); at(tail, 0, -0.76, -0.5); add(tail);
      return Object.assign(L, { padFeet: true });
    },
    drake(T, add, M, sph, at, P) {
      const L = chibi(T, add, M, sph, at, P, { L: { lightPos: [0, 0.82, 0.56], lightR: 0.13, lightTilt: -0.6 } }); const hy = L.hy;
      add(at(sph(0.42, M.belly, 1.25, 0.66, 0.55), 0, hy - 0.24, 0.5));
      [-1, 1].forEach((s) => { add(at(sph(0.04, M.ink, 1.4, 1, 1, 12), s * 0.1, hy - 0.12, 0.78));
        const h = new T.Mesh(new T.ConeGeometry(0.13, 0.5, 24), M.star); at(h, s * 0.42, hy + 0.84, -0.1); h.rotation.z = -s * 0.45; h.rotation.x = -0.35; h.castShadow = true; add(h);
        const fin = sph(0.2, M.dark, 0.4, 1.0, 0.25, 24); at(fin, s * 0.84, hy + 0.2, -0.08); fin.rotation.z = -s * 0.8; add(fin);
        const ws = new T.Shape(); ws.moveTo(0, 0); ws.lineTo(0.7, 0.5); ws.quadraticCurveTo(0.62, 0.22, 0.78, 0.08); ws.quadraticCurveTo(0.56, 0.02, 0.6, -0.18); ws.quadraticCurveTo(0.38, -0.12, 0.36, -0.3); ws.quadraticCurveTo(0.2, -0.12, 0, 0);
        const wg = new T.Mesh(new T.ExtrudeGeometry(ws, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }), M.membrane); wg.scale.x = s; wg.scale.multiplyScalar(1.35); wg.rotation.y = -s * 0.35; at(wg, s * 0.42, -0.3, -0.38); wg.castShadow = true; add(wg); });
      [[0, hy + 0.62, -0.62], [0, hy + 0.2, -0.82], [0, -0.3, -0.5], [0, -0.62, -0.5]].forEach(([x, y, z], i) => { const c = new T.Mesh(new T.ConeGeometry(0.09, 0.2, 16), M.star); at(c, x, y, z); c.rotation.x = -1.2 - i * 0.2; add(c); });
      add(P.tube([[0.2, -0.88, -0.38], [0.55, -0.96, -0.72], [0.9, -0.78, -0.86]], 0.11, M.main));
      const tip = new T.Mesh(new T.ConeGeometry(0.12, 0.26, 16), M.star); at(tip, 0.98, -0.7, -0.9); tip.rotation.z = -0.9; add(tip);
      [-0.42, -0.6, -0.78].forEach((y) => add(at(sph(0.3, M.beltLine, 1.15, 0.06, 0.4), 0, y, 0.36)));
      return L;
    },
  };
  Object.assign(TYPES, FRIENDS);

  // ---------- BOX style (rounded cube, no sharp parts) ----------
  const BOX = {
    foxbox(T, add, M, sph, at, P) {
      add(at(P.rbox(1.8, 1.86, 1.36, 0.46, 0.3, M.main), 0, -0.02, 0));
      // face mask (cream, fox cheeks) — soft M-shaped top
      const mask = P.rbox(1.1, 0.5, 0.05, 0.25, 0.025, M.belly); at(mask, 0, -0.03, 0.69); add(mask);
      add(at(P.rbox(0.2, 0.13, 0.12, 0.06, 0.05, M.noseB), 0, 0.04, 0.74));
      // ears — rounded triangles, soft tips
      [-1, 1].forEach((s) => { const e = P.soft([[-0.28, 0], [0.28, 0], [0.02, 0.5]], 0.16, 0.12, 0.09, M.main); e.rotation.z = -s * 0.18; at(e, s * 0.52, 0.84, -0.05); add(e);
        const i = P.soft([[-0.16, 0], [0.16, 0], [0.01, 0.3]], 0.1, 0.02, 0.03, M.inner); i.rotation.z = -s * 0.18; at(i, s * 0.53, 0.9, 0.15); add(i); });
      // belly patch + star lamp
      add(at(P.rbox(0.86, 0.5, 0.06, 0.2, 0.03, M.belly), 0, -0.6, 0.68));
      // tail — rounded box with cream tip
      const tail = new T.Group(); tail.add(at(P.rbox(0.54, 0.92, 0.48, 0.24, 0.18, M.main), 0, 0, 0)); tail.add(at(P.rbox(0.5, 0.34, 0.44, 0.2, 0.16, M.belly), 0, 0.56, 0));
      at(tail, 0.98, -0.42, -0.42); tail.rotation.z = -0.62; tail.traverse((q) => { if (q.isMesh) q.castShadow = true; }); add(tail);
      return { faceZ: 0.74, mouthZ: 0.74, eyeY: 0.28, eyeX: 0.32, eyeScale: 0.82, cheekX: 0.58, cheekZ: 0.72, mouthY: -0.06, mouthW: true, mouthScale: 0.7, armX: 0.92, armY: -0.18, footX: 0.42, footY: -1.03, footZ: 0.12,
        headTop: 0.92, headR: 0.98, lightPos: [0, -0.6, 0.74], lightR: 0.17, roundStar: true, earFlower: [-0.6, 0.62, 0.7], groundY: -1.15,
        makeArm: (s) => { const a = P.rbox(0.28, 0.56, 0.3, 0.13, 0.12, M.dark); at(a, s * 0.06, -0.22, 0); a.rotation.z = s * 0.2; return a; },
        makeFoot: () => P.rbox(0.5, 0.22, 0.56, 0.1, 0.1, M.foot) };
    },
    owlbox(T, add, M, sph, at, P) {
      add(at(P.rbox(1.8, 1.86, 1.36, 0.46, 0.3, M.main), 0, -0.02, 0));
      add(at(P.rbox(1.38, 0.64, 0.05, 0.3, 0.025, M.belly), 0, 0.27, 0.69));
      [-1, 1].forEach((s) => { const g = new T.Mesh(new T.TorusGeometry(0.21, 0.032, 14, 48), M.star); g.castShadow = true; at(g, s * 0.32, 0.28, 0.75); add(g);
        const t = P.soft([[-0.2, 0], [0.2, 0], [0.1, 0.32]], 0.12, 0.1, 0.07, M.dark); t.scale.x = s; t.rotation.z = -s * 0.25; at(t, s * 0.58, 0.86, -0.05); add(t); });
      add(at(P.rbox(0.16, 0.05, 0.05, 0.02, 0.02, M.star), 0, 0.3, 0.75));
      const beak = P.soft([[-0.12, 0.06], [0.12, 0.06], [0, -0.14]], 0.06, 0.06, 0.035, M.beak); at(beak, 0, 0.1, 0.74); add(beak);
      add(at(P.rbox(0.92, 0.62, 0.05, 0.26, 0.025, M.chest), 0, -0.56, 0.69));
      return { faceZ: 0.75, eyeY: 0.28, eyeX: 0.32, eyeScale: 0.82, cheekX: 0.56, cheekZ: 0.72, mouthY: -0.06, noMouth: true, browY: 0.56,
        headTop: 0.92, headR: 0.98, lightPos: [0, -0.56, 0.74], lightR: 0.17, roundStar: true, earFlower: [-0.6, 0.62, 0.7], groundY: -1.15, footX: 0.42, footY: -1.03, footZ: 0.12, armX: 0.92, armY: -0.12,
        makeArm: (s) => { const a = P.rbox(0.24, 0.74, 0.52, 0.11, 0.1, M.dark); at(a, s * 0.04, -0.28, -0.04); a.rotation.z = s * 0.14; return a; },
        makeFoot: () => P.rbox(0.44, 0.2, 0.5, 0.09, 0.09, M.foot) };
    },
    owlbell(T, add, M, sph, at, P) {
      const W0 = 0.74, TOP = 1.12, MID = 0.3, H = TOP - MID, BC = 0.2;
      const R = (y) => y > MID ? W0 * Math.sqrt(Math.max(0, 1 - Math.pow((y - MID) / H, 2))) : y > -1 + BC ? W0 + 0.025 * (MID - y) : (W0 + 0.025 * (MID + 1 - BC) - BC) + Math.sqrt(Math.max(0, BC * BC - Math.pow(y + 1 - BC, 2)));
      const pts = [new T.Vector2(0, -1)]; for (let i = 0; i <= 110; i++) { const y = -1 + ((TOP + 1) * i) / 110; pts.push(new T.Vector2(Math.max(0.0001, R(y)), y)); } pts.push(new T.Vector2(0, TOP));
      const ZS = 0.9; const body = new T.Mesh(new T.LatheGeometry(pts, 96), M.main); body.scale.z = ZS; body.castShadow = true; add(body);
      const sz = (x, y) => ZS * Math.sqrt(Math.max(0, R(y) * R(y) - x * x));
      const deco = (m, x, y, push) => { const a = Math.asin(Math.min(0.95, x / R(y))); at(m, x, y, sz(x, y) + (push || 0)); m.rotation.y = a; add(m); return m; };
      const EY = 0.42, EX = 0.25;
      [-1, 1].forEach((s) => { deco(sph(0.27, M.belly, 1, 1, 0.12), s * EX, EY, 0.0);
        const g = new T.Mesh(new T.TorusGeometry(0.18, 0.026, 14, 48), M.star); g.castShadow = true; deco(g, s * EX, EY, 0.065);
        const t = P.soft([[-0.17, 0], [0.17, 0], [0.07, 0.3]], 0.1, 0.09, 0.06, M.dark); t.scale.x = s; t.rotation.z = -s * 0.4; at(t, s * 0.4, 0.92, 0); add(t); });
      add(at(P.rbox(0.12, 0.04, 0.04, 0.018, 0.016, M.star), 0, EY + 0.02, sz(0, EY) + 0.04));
      const beak = P.soft([[-0.095, 0.05], [0.095, 0.05], [0, -0.11]], 0.05, 0.045, 0.028, M.beak); at(beak, 0, EY - 0.18, sz(0, EY - 0.18) + 0.03); add(beak);
      deco(sph(0.36, M.chest, 1.0, 1.0, 0.2), 0, -0.3, -0.04);
      return { faceZ: sz(EX, EY) + 0.05, eyeY: EY, eyeX: EX, eyeScale: 0.7, cheekX: 0.44, cheekZ: sz(0.44, EY - 0.2) + 0.02, mouthY: 0, noMouth: true, browY: EY + 0.3, browZ: sz(EX, EY + 0.3) + 0.04,
        headTop: TOP, headR: 0.74, lightPos: [0, -0.3, sz(0, -0.3) + 0.05], lightR: 0.14, roundStar: true, earFlower: [-0.45, 0.78, 0.5], groundY: -1.1,
        armX: 0.73, armY: -0.02, footX: 0.28, footY: -1.0, footZ: 0.42,
        makeArm: (s) => { const a = sph(0.26, M.dark, 0.4, 1.1, 0.8); at(a, s * 0.03, -0.24, -0.05); a.rotation.z = s * 0.2; return a; },
        makeFoot: () => sph(0.16, M.foot, 1.25, 0.5, 1.3) };
    },
    owlpilot(T, add, M, sph, at, P) {
      const cp = [[0.0, -1.0], [0.5, -0.99], [0.76, -0.88], [0.86, -0.62], [0.84, -0.34], [0.79, -0.06], [0.88, 0.25], [0.94, 0.5], [0.85, 0.8], [0.6, 1.03], [0.3, 1.14], [0.0, 1.17]];
      const curve = new T.SplineCurve(cp.map((q) => new T.Vector2(q[0], q[1]))); const prof = curve.getSpacedPoints(260); prof[0].x = 0; prof[prof.length - 1].x = 0;
      const R = (y) => { let best = 0; for (let i = 1; i < prof.length; i++) { const a = prof[i - 1], b = prof[i]; if ((y >= a.y && y <= b.y) || (y <= a.y && y >= b.y)) { const t = (y - a.y) / ((b.y - a.y) || 1); best = Math.max(best, a.x + (b.x - a.x) * t); } } return best; };
      const ZS = 0.88; const geo = new T.LatheGeometry(prof.map((p) => new T.Vector2(Math.max(0.0001, p.x), p.y)), 320);
      const cMain = new T.Color(M.main.color), cCream = new T.Color(M.belly.color), col = [], pp = geo.attributes.position;
      const inFace = (x, y) => { const h1 = Math.pow((x - 0.28) / 0.36, 2) + Math.pow((y - 0.44) / 0.36, 2) < 1, h2 = Math.pow((x + 0.28) / 0.36, 2) + Math.pow((y - 0.44) / 0.36, 2) < 1, lo = Math.pow(x / 0.56, 2) + Math.pow((y - 0.24) / 0.34, 2) < 1; const notch = y > 0.6 + Math.abs(x) * 1.5; return (h1 || h2 || lo) && !notch; };
      const inBelly = (x, y) => Math.pow(x / 0.5, 2) + Math.pow((y + 0.56) / 0.4, 2) < 1;
      for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i); let k = 0; if (z > 0.1) { for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const qx = x + dx * 0.012, qy = y + dy * 0.012; if (inFace(qx, qy) || inBelly(qx, qy)) k++; } } k /= 9; const c = cMain.clone().lerp(cCream, k); col.push(c.r, c.g, c.b); }
      geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
      const bm = new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.75 }); const body = new T.Mesh(geo, bm); body.scale.z = ZS; body.castShadow = true; add(body);
      const sz = (x, y) => ZS * Math.sqrt(Math.max(0, R(y) * R(y) - x * x));
      const deco = (m, x, y, push) => { const a = Math.asin(Math.min(0.95, x / Math.max(0.01, R(y)))); at(m, x, y, sz(x, y) + (push || 0)); m.rotation.y = a; add(m); return m; };
      // ear tufts
      [-1, 1].forEach((s) => { const t = sph(0.24, M.main, 0.62, 1.0, 0.5, 32); t.rotation.z = -s * 1.0; at(t, s * 0.76, 0.86, 0.0); add(t); });
      // beak
      const beak = P.soft([[-0.13, 0.08], [0.13, 0.08], [0.0, -0.15]], 0.1, 0.04, 0.05, M.beak); deco(beak, 0, 0.22, 0.03); beak.rotation.x = 0.12;
      // feather arcs
      [[-0.17, -0.5], [0.17, -0.5], [0, -0.68]].forEach(([x, y]) => { const a = new T.Mesh(new T.TorusGeometry(0.08, 0.014, 8, 20, Math.PI), M.feather); a.rotation.z = Math.PI; deco(a, x, y, 0.005).rotation.z = Math.PI; });
      // goggles + band
      const band = new T.Mesh(new T.TorusGeometry(1, 0.045, 12, 128), M.green); band.rotation.x = Math.PI / 2 - 0.16; const br = R(0.8) + 0.01; band.scale.set(br, br * ZS + 0.01, 1); at(band, 0, 0.8, 0); add(band);
      [-1, 1].forEach((s) => { const g = new T.Group(); const ring = new T.Mesh(new T.TorusGeometry(0.17, 0.065, 16, 40), M.goggle); g.add(ring); g.add(at(sph(0.15, M.lens, 1, 1, 0.3, 24), 0, 0, 0.01)); g.add(at(sph(0.035, M.white, 1, 1, 0.4, 12), -0.05, 0.05, 0.035));
        g.traverse((q) => { if (q.isMesh) q.castShadow = true; }); at(g, s * 0.24, 0.97, sz(s * 0.24, 0.97) + 0.08); g.rotation.x = -0.75; g.rotation.y = s * 0.3; add(g); });
      // bandana
      const nb = new T.Mesh(new T.TorusGeometry(1, 0.045, 12, 128), M.green); nb.rotation.x = Math.PI / 2 + 0.1; const nr = R(-0.06) + 0.01; nb.scale.set(nr, nr * ZS + 0.01, 1); at(nb, 0, -0.06, 0); add(nb);
      const tri = P.soft([[-0.4, 0.08], [0.4, 0.08], [0.0, -0.34]], 0.1, 0.02, 0.025, M.green); at(tri, 0, -0.1, sz(0, -0.1) + 0.03); tri.rotation.x = -0.1; add(tri);
      // backpack on left side
      const bag = new T.Group(); bag.add(P.rbox(0.34, 0.6, 0.62, 0.14, 0.12, M.goggle)); bag.add(at(P.rbox(0.36, 0.26, 0.64, 0.1, 0.08, M.goggleD), 0.02, 0.2, 0));
      at(bag, -0.86, -0.36, -0.12); bag.rotation.y = 0.25; bag.traverse((q) => { if (q.isMesh) q.castShadow = true; }); add(bag);
      return { faceZ: sz(0.28, 0.4) + 0.04, eyeY: 0.4, eyeX: 0.27, eyeScale: 0.72, cheekX: 0.48, cheekZ: sz(0.48, 0.2) + 0.015, mouthY: 0.1, noMouth: true, browY: 0.66, browZ: sz(0.28, 0.66) + 0.03,
        headTop: 1.18, headR: 0.9, lightPos: [0, -0.22, sz(0, -0.22) + 0.09], lightR: 0.1, earFlower: [-0.6, 0.7, 0.5], groundY: -1.12,
        makeLamp: (m) => { const g = new T.Group(); [-1, 1].forEach((s) => { const l = sph(0.085, m, 1, 0.58, 0.3, 20); at(l, s * 0.075, 0.045, 0); l.rotation.z = s * 0.7; g.add(l); }); g.add(at(new T.Mesh(new T.CapsuleGeometry(0.016, 0.1, 4, 8), m), 0, -0.05, 0)); return g; },
        armX: 0.84, armY: -0.12, footX: 0.3, footY: -1.0, footZ: 0.32,
        makeArm: (s) => { const a = sph(0.3, M.dark, 0.4, 1.05, 0.8); at(a, s * 0.04, -0.24, -0.02); a.rotation.z = s * 0.25; return a; },
        makeFoot: () => { const f = new T.Group(); f.add(sph(0.18, M.foot, 1.2, 0.55, 1.1)); [-0.09, 0, 0.09].forEach((x) => f.add(at(sph(0.06, M.foot, 1, 0.8, 1, 16), x, -0.02, 0.17))); return f; } };
    },
    otterpal(T, add, M, sph, at, P) {
      const cp = [[0.0, -1.0], [0.52, -0.99], [0.78, -0.86], [0.86, -0.58], [0.84, -0.28], [0.79, -0.02], [0.83, 0.25], [0.85, 0.5], [0.73, 0.8], [0.48, 1.0], [0.24, 1.09], [0.0, 1.11]];
      const curve = new T.SplineCurve(cp.map((q) => new T.Vector2(q[0], q[1]))); const prof = curve.getSpacedPoints(260); prof[0].x = 0; prof[prof.length - 1].x = 0;
      const R = (y) => { let best = 0; for (let i = 1; i < prof.length; i++) { const a = prof[i - 1], b = prof[i]; if ((y >= a.y && y <= b.y) || (y <= a.y && y >= b.y)) { const t = (y - a.y) / ((b.y - a.y) || 1); best = Math.max(best, a.x + (b.x - a.x) * t); } } return best; };
      const ZS = 0.88; const geo = new T.LatheGeometry(prof.map((p) => new T.Vector2(Math.max(0.0001, p.x), p.y)), 320);
      const cMain = new T.Color(M.main.color), cCream = new T.Color(M.belly.color), col = [], pp = geo.attributes.position;
      const inFace = (x, y) => Math.pow(x / 0.6, 2) + Math.pow((y - 0.33) / 0.4, 2) < 1;
      const inBelly = (x, y) => Math.pow(x / 0.48, 2) + Math.pow((y + 0.52) / 0.42, 2) < 1;
      for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i); let k = 0; if (z > 0.1) { for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const qx = x + dx * 0.012, qy = y + dy * 0.012; if (inFace(qx, qy) || inBelly(qx, qy)) k++; } } k /= 9; const c = cMain.clone().lerp(cCream, k); col.push(c.r, c.g, c.b); }
      geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
      const body = new T.Mesh(geo, new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.75 })); body.scale.z = ZS; body.castShadow = true; add(body);
      const sz = (x, y) => ZS * Math.sqrt(Math.max(0, R(y) * R(y) - x * x));
      const deco = (m, x, y, push) => { const a = Math.asin(Math.min(0.95, x / Math.max(0.01, R(y)))); at(m, x, y, sz(x, y) + (push || 0)); m.rotation.y = a; add(m); return m; };
      // ears
      [-1, 1].forEach((s) => { const e = sph(0.2, M.main, 1, 0.9, 0.55, 32); at(e, s * 0.58, 0.9, 0.02); e.rotation.z = -s * 0.5; add(e); const i = sph(0.11, M.inner, 1, 0.9, 0.4, 24); at(i, s * 0.59, 0.9, 0.1); i.rotation.z = -s * 0.5; add(i); });
      // muzzle, nose, whisker dots
      deco(sph(0.24, M.belly, 1.4, 0.82, 0.42), 0, 0.19, -0.06);
      const nose = P.soft([[-0.09, 0.04], [0.09, 0.04], [0.0, -0.06]], 0.05, 0.03, 0.03, M.noseB); deco(nose, 0, 0.27, 0.07);
      [-1, 1].forEach((s) => [[0.15, 0.2], [0.2, 0.15], [0.15, 0.12]].forEach(([x, y]) => deco(sph(0.016, M.noseB, 1, 1, 0.5, 10), s * x, y, 0.05)));
      // tail
      const tail = sph(0.3, M.dark, 0.7, 0.4, 1.4); at(tail, 0.25, -0.86, -0.72); tail.rotation.y = 0.5; add(tail);
      const yS = -0.3;
      return { faceZ: sz(0.27, 0.46) + 0.04, eyeY: 0.46, eyeX: 0.27, eyeScale: 0.72, cheekX: 0.45, cheekZ: sz(0.45, 0.28) + 0.015, mouthY: 0.08, mouthZ: sz(0, 0.08) + 0.065, mouthW: true, mouthScale: 0.7, browY: 0.72, browZ: sz(0.27, 0.72) + 0.03,
        headTop: 1.12, headR: 0.86, lightPos: [0, yS, sz(0, yS) + 0.2], lightR: 0.24, haloS: 0.75, roundStar: true, earFlower: [-0.55, 0.8, 0.4], groundY: -1.12,
        armX: 0.66, armY: -0.06, footX: 0.32, footY: -1.0, footZ: 0.34,
        makeArm: (s) => { const a = sph(0.15, M.dark, 0.85, 1.5, 0.85); at(a, -s * 0.33, -0.22, 0.5); a.rotation.z = -s * 1.25; a.rotation.x = -0.3; return a; },
        makeFoot: () => sph(0.2, M.foot, 1.2, 0.55, 1.2) };
    },
    otter2(T, add, M, sph, at, P) {
      const paint = (sx, sy, sz_, cx, cy, test, ws, deform) => { const g = new T.SphereGeometry(1, ws || 160, Math.round((ws || 160) * 0.75)); const p = g.attributes.position, col = [], cm = new T.Color(M.main.color), cc = new T.Color(M.belly.color);
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); let k = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (test(x + a * 0.012, y + b * 0.012, z)) k++; const c = cm.clone().lerp(cc, k / 9); col.push(c.r, c.g, c.b); }
        g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); if (deform) { for (let i = 0; i < p.count; i++) { const f = deform(p.getY(i)); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f); } g.computeVertexNormals(); } const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.8 })); m.scale.set(sx, sy, sz_); at(m, cx, cy, 0); m.castShadow = true; add(m); return m; };
      const HX = 0.98, HY = 0.78, HZ = 0.82, HC = 0.45;
      paint(HX, HY, HZ, 0, HC, (x, y, z) => z > 0.15 && (Math.pow(x / 0.8, 2) + Math.pow((y + 0.36) / 0.52, 2) < 1 || Math.pow(x / 0.3, 2) + Math.pow((y + 0.02) / 0.2, 2) < 1));
      const BX = 0.66, BY = 0.7, BZ = 0.58, BC = -0.42;
      paint(BX, BY, BZ, 0, BC, (x, y, z) => z > 0.2 && Math.pow(x / 0.6, 2) + Math.pow((y + 0.12) / 0.76, 2) < 1, 160, (y) => 1 + 0.12 * Math.max(0, -y) - 0.08 * Math.max(0, y));
      const szH = (x, y) => { const u = x / HX, v = (y - HC) / HY; return HZ * Math.sqrt(Math.max(0, 1 - u * u - v * v)); };
      const szB = (x, y) => { const u = x / BX, v = (y - BC) / BY; return BZ * Math.sqrt(Math.max(0, 1 - u * u - v * v)); };
      const onH = (m, x, y, push) => { at(m, x, y, szH(x, y) + (push || 0)); m.rotation.y = Math.asin(Math.min(0.9, x / HX)) * 0.9; add(m); return m; };
      // ears
      [-1, 1].forEach((s) => add(at(sph(0.22, M.main, 1, 1, 0.62, 32), s * 0.8, 0.86, -0.12)));
      // muzzle puff + nose
      const nose = P.soft([[-0.1, 0.04], [0.1, 0.04], [0.0, -0.07]], 0.055, 0.03, 0.035, M.noseB); onH(nose, 0, 0.45, 0.07);
      // whiskers
      [-1, 1].forEach((s) => [[0.04, 0.12], [-0.04, -0.1]].forEach(([dy, rz]) => { const w = new T.Mesh(new T.CapsuleGeometry(0.014, 0.13, 4, 8), M.whisker); w.rotation.z = Math.PI / 2 + s * rz; onH(w, s * 0.6, 0.31 + dy, 0.012); }));
      // tail
      { const tp = []; for (let i = 0; i <= 80; i++) { const t = i / 80; tp.push(new T.Vector2(Math.max(0.0001, 0.26 * Math.sqrt(Math.max(0, 1 - Math.pow(2 * t - 1, 2))) * (1 - 0.25 * t)), t * 1.15)); } tp[0].x = 0.0001; tp[tp.length - 1].x = 0.0001;
        const tail = new T.Mesh(new T.LatheGeometry(tp, 48), M.main); tail.scale.set(1, 1, 0.55); tail.castShadow = true; const tg = new T.Group(); tg.add(tail); tail.rotation.z = 0.9; at(tg, -0.3, -0.98, -0.3); tg.rotation.y = -0.2; add(tg); }
      return { faceZ: szH(0.3, 0.58) + 0.03, eyeY: 0.58, eyeX: 0.3, eyeScale: 0.66, cheekX: 0.42, cheekZ: szH(0.42, 0.42) + 0.03, mouthY: 0.31, noMouth: true, cheekScale: 0.8, onExpr: (() => { const mz = szH(0, 0.3) + 0.012, G = {};
          G.w = new T.Group(); [-1, 1].forEach((s) => { const arc = new T.Mesh(new T.TorusGeometry(0.045, 0.012, 10, 28, Math.PI), M.noseB); arc.rotation.z = Math.PI; at(arc, s * 0.045, 0, 0); G.w.add(arc); }); at(G.w, 0, 0.345, mz); add(G.w);
          G.line = new T.Mesh(new T.CapsuleGeometry(0.011, 0.028, 4, 8), M.noseB); at(G.line, 0, 0.37, mz + 0.002); add(G.line);
          G.open = new T.Group(); const oh = new T.Shape(); oh.absellipse(0, 0, 0.05, 0.045, 0, Math.PI * 2, false); G.open.add(new T.Mesh(new T.ExtrudeGeometry(oh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 3, curveSegments: 24 }), M.mouth)); G.open.add(at(sph(0.028, M.tongue, 1.3, 0.7, 0.3, 16), 0, -0.018, 0.012)); at(G.open, 0, 0.285, mz - 0.004); add(G.open);
          G.frown = new T.Mesh(new T.TorusGeometry(0.055, 0.014, 10, 24, Math.PI), M.noseB); at(G.frown, 0, 0.27, mz); add(G.frown);
          G.o = new T.Mesh(new T.TorusGeometry(0.035, 0.014, 10, 24), M.noseB); G.o.scale.y = 1.2; at(G.o, 0, 0.3, mz); add(G.o);
          return (e) => { G.w.visible = e === 'normal' || e === 'happy' || e === 'calm'; G.open.visible = e === 'happy'; G.line.visible = G.w.visible; G.frown.visible = e === 'sad' || e === 'worried'; G.o.visible = e === 'surprised'; }; })(), browY: 0.8, browZ: szH(0.3, 0.8) + 0.03,
        headTop: HC + HY, headR: 0.95, lightPos: [0.05, -0.22, szB(0.05, -0.22) + 0.03], lightR: 0.12, roundStar: true, earFlower: [-0.62, 0.95, 0.3], groundY: -1.16, waveArm: 1,
        armX: 0.52, armY: -0.18, footX: 0.3, footY: -1.06, footZ: 0.14,
        makeArm: (s) => { const g = new T.Group(); if (s < 0) { const a = sph(0.15, M.main, 0.9, 1.45, 0.9); at(a, 0.1, -0.26, 0.3); a.rotation.z = -0.85; a.rotation.x = -0.35; g.add(a); }
          else { const a = sph(0.17, M.main, 0.9, 1.7, 0.9); at(a, 0.3, 0.18, 0.12); a.rotation.z = -0.65; g.add(a); g.add(at(sph(0.165, M.main, 1, 1, 0.9, 40), 0.43, 0.35, 0.14)); const pz = 0.14 + 0.165 * 0.9 * Math.sqrt(1 - Math.pow(0.03 / 0.165, 2)) - 0.006; g.add(at(sph(0.06, M.pad, 1.15, 0.92, 0.3, 24), 0.43, 0.32, pz)); [[-0.06, 0.07], [0.0, 0.09], [0.06, 0.07]].forEach(([dx, dy]) => { const ry = 0.32 + dy - 0.35, d2 = (dx * dx + ry * ry) / (0.165 * 0.165); g.add(at(sph(0.027, M.pad, 1, 1, 0.3, 16), 0.43 + dx, 0.32 + dy, 0.14 + 0.165 * 0.9 * Math.sqrt(Math.max(0, 1 - d2)) - 0.004)); }); }
          g.traverse((q) => { if (q.isMesh) q.castShadow = true; }); return g; },
        makeFoot: () => { const f = new T.Group(); f.add(sph(0.22, M.main, 1.1, 0.55, 1.15)); [-0.08, 0, 0.08].forEach((x) => f.add(at(sph(0.07, M.main, 1, 0.8, 1, 16), x, -0.02, 0.2))); return f; } };
    },
    bunny2(T, add, M, sph, at, P) {
      const paint = (sx, sy, sz_, cx, cy, test, ws, deform) => { const g = new T.SphereGeometry(1, ws || 160, Math.round((ws || 160) * 0.75)); const p = g.attributes.position, col = [], cm = new T.Color(M.main.color), cc = new T.Color(M.belly.color);
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); let k = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (test(x + a * 0.012, y + b * 0.012, z)) k++; const c = cm.clone().lerp(cc, k / 9); col.push(c.r, c.g, c.b); }
        g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); if (deform) { for (let i = 0; i < p.count; i++) { const f = deform(p.getY(i)); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f); } g.computeVertexNormals(); } const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.8 })); m.scale.set(sx, sy, sz_); at(m, cx, cy, 0); m.castShadow = true; add(m); return m; };
      const HX = 0.8, HY = 0.7, HZ = 0.72, HC = 0.44;
      paint(HX, HY, HZ, 0, HC, () => false);
      const BX = 0.55, BY = 0.66, BZ = 0.5, BC = -0.42;
      paint(BX, BY, BZ, 0, BC, (x, y, z) => z > 0.25 && Math.pow((x - 0.08) / 0.52, 2) + Math.pow((y + 0.12) / 0.58, 2) < 1, 160, (y) => 1 + 0.12 * Math.max(0, -y) - 0.08 * Math.max(0, y));
      const szH = (x, y) => { const u = x / HX, v = (y - HC) / HY; return HZ * Math.sqrt(Math.max(0, 1 - u * u - v * v)); };
      const szB = (x, y) => { const u = x / BX, v = (y - BC) / BY; return BZ * Math.sqrt(Math.max(0, 1 - u * u - v * v)); };
      const onH = (m, x, y, push) => { at(m, x, y, szH(x, y) + (push || 0)); m.rotation.y = Math.asin(Math.min(0.9, x / HX)) * 0.9; add(m); return m; };
      // long ears + hair tuft
      [-1, 1].forEach((s) => { const eg = new T.Group(); eg.add(sph(0.21, M.main, 1, 2.6, 0.55, 48)); eg.add(at(sph(0.13, M.inner, 1, 2.3, 0.3, 40), 0, -0.02, 0.085)); eg.traverse((q) => { if (q.isMesh) q.castShadow = true; }); at(eg, s * 0.28, 1.42, -0.1); eg.rotation.z = -s * 0.2; eg.rotation.y = s * 0.15; add(eg); });
      add(at(sph(0.15, M.main, 1.35, 0.75, 0.9, 40), 0.0, 1.08, 0.27)); add(at(sph(0.1, M.main, 1.2, 0.85, 0.9, 32), 0.13, 1.14, 0.2));
      // muzzle puff + nose
      const nose = P.soft([[-0.065, 0.03], [0.065, 0.03], [0.0, -0.045]], 0.035, 0.025, 0.025, M.noseB); onH(nose, 0, 0.42, 0.03);
      // tail
      add(at(sph(0.22, M.main, 1, 1, 1, 40), -0.42, -0.78, -0.36));
      return { faceZ: szH(0.26, 0.54) + 0.03, eyeY: 0.53, eyeX: 0.27, eyeScale: 0.58, eyeSimple: true, browSoft: true, cheekX: 0.42, cheekZ: szH(0.42, 0.34) + 0.025, mouthY: 0.31, noMouth: true, cheekScale: 0.85, onExpr: (() => { const mz = szH(0, 0.34) + 0.012, G = {};
          G.w = new T.Group(); [-1, 1].forEach((s) => { const arc = new T.Mesh(new T.TorusGeometry(0.045, 0.012, 10, 28, Math.PI), M.noseB); arc.rotation.z = Math.PI; at(arc, s * 0.045, 0, 0); G.w.add(arc); }); at(G.w, 0, 0.35, mz); add(G.w);
          G.line = new T.Mesh(new T.CapsuleGeometry(0.011, 0.028, 4, 8), M.noseB); at(G.line, 0, 0.375, mz + 0.002); add(G.line);
          G.open = new T.Group(); const oh = new T.Shape(); oh.absellipse(0, 0, 0.05, 0.045, 0, Math.PI * 2, false); G.open.add(new T.Mesh(new T.ExtrudeGeometry(oh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 3, curveSegments: 24 }), M.mouth)); G.open.add(at(sph(0.028, M.tongue, 1.3, 0.7, 0.3, 16), 0, -0.018, 0.012)); at(G.open, 0, 0.29, mz - 0.004); add(G.open);
          G.frown = new T.Mesh(new T.TorusGeometry(0.055, 0.014, 10, 24, Math.PI), M.noseB); at(G.frown, 0, 0.29, mz); add(G.frown);
          G.o = new T.Mesh(new T.TorusGeometry(0.035, 0.014, 10, 24), M.noseB); G.o.scale.y = 1.2; at(G.o, 0, 0.32, mz); add(G.o);
          return (e) => { G.w.visible = e === 'normal' || e === 'happy' || e === 'calm'; G.open.visible = e === 'happy'; G.line.visible = G.w.visible; G.frown.visible = e === 'sad' || e === 'worried'; G.o.visible = e === 'surprised'; }; })(), browY: 0.7, browZ: szH(0.27, 0.7) + 0.025,
        headTop: HC + HY, headR: 0.95, lightPos: [0.08, -0.22, szB(0.08, -0.22) + 0.03], lightR: 0.12, fit: 0.9, fitY: -0.08, roundStar: true, earFlower: [-0.5, 1.05, 0.35], groundY: -1.16,
        armX: 0.46, armY: -0.14, footX: 0.25, footY: -1.06, footZ: 0.12,
        makeArm: (s) => { const a = sph(0.15, M.main, 0.9, 1.45, 0.9, 40); at(a, s * 0.06, -0.22, 0.12); a.rotation.z = s * 0.28; a.rotation.x = -0.25; a.castShadow = true; return a; },
        makeFoot: () => { const f = new T.Group(); f.add(sph(0.22, M.main, 1.1, 0.55, 1.15)); [-0.08, 0, 0.08].forEach((x) => f.add(at(sph(0.07, M.main, 1, 0.8, 1, 16), x, -0.02, 0.2))); return f; } };
    },
  };
  Object.assign(TYPES, BOX);
  const PALETTE = {
    lumi:  { main: 0xa98dff, dark: 0x7d5ff0, accent: 0xffb3cc, belly: 0xfdf8ff, foot: 0x7d5ff0, rough: 0.6 },
    kubo:  { main: 0x5fd6bd, dark: 0x2a9e88, accent: 0xff9f4a, belly: 0xeafff9, foot: 0x2a9e88, rough: 0.5 },
    puffi: { main: 0x9fd0ff, dark: 0x6fb0f0, accent: 0x6aa8f0, belly: 0xffffff, foot: 0x8fc2f5, rough: 0.8 },
    spark: { main: 0xffcc3d, dark: 0xf2a516, accent: 0xff8a3d, belly: 0xfff6d6, foot: 0xf2a516, rough: 0.45 },
    tunas: { main: 0x8fdc7c, dark: 0x3f9e3e, accent: 0x5cc85a, belly: 0x6b4a32, foot: 0x3f9e3e, rough: 0.6, pot: 0xe8875a, potDark: 0xd06a3a },
    astro: { main: 0xf6f2ff, dark: 0x9b7cf0, accent: 0xffc93d, belly: 0xece4ff, foot: 0x8b6ae6, rough: 0.35, ink: 0xbfeaff, visor: 0x2b1f5e },
    foxy:  { main: 0xb79df3, dark: 0x8d6fe2, accent: 0xffc93d, belly: 0xfff4e8, foot: 0x6e4fc9, rough: 0.65, inner: 0xffb6cf, strap: 0x6b4a8a, lens: 0xd8c8ff, scarf: 0x7d5ff0 },
    owly:  { main: 0xb49af2, dark: 0x8467df, accent: 0xffc93d, belly: 0xfff4e8, foot: 0xffb43d, rough: 0.65, beak: 0xffb43d, scarf: 0x7d5ff0 },
    otter: { main: 0xaf98e6, dark: 0x8a72cf, accent: 0xffc93d, belly: 0xfff4e8, foot: 0x8a72cf, rough: 0.7, inner: 0xffb6cf, noseB: 0x5a3f7a },
    bunny: { main: 0xf4eefc, dark: 0xb79df3, accent: 0xffc93d, belly: 0xffffff, foot: 0xe8defa, rough: 0.7, inner: 0xffb6cf, hp: 0x9b7cf0 },
    drake: { main: 0xb49af2, dark: 0x9c80ea, accent: 0xffc93d, belly: 0xfff1da, foot: 0x9c80ea, rough: 0.6, membrane: 0xffc93d, beltLine: 0xf1dcbc },
    foxbox: { main: 0xff7f2e, dark: 0xe8641c, accent: 0xffc93d, belly: 0xfff6ea, foot: 0xc95a24, rough: 0.55, inner: 0xffb3a0, noseB: 0x4b2e25 },
    owlbox: { main: 0x4f86e8, dark: 0x356bd0, accent: 0xffc93d, belly: 0xfff6ea, foot: 0xffa63d, rough: 0.55, beak: 0xffa63d, chest: 0xdbe9ff },
    owlbell: { main: 0x4f86e8, dark: 0x356bd0, accent: 0xffc93d, belly: 0xfff6ea, foot: 0xffa63d, rough: 0.5, beak: 0xffa63d, chest: 0xdbe9ff },
    owlpilot: { main: 0x2f7f86, dark: 0x25676d, accent: 0xffc93d, belly: 0xfbf3e4, foot: 0xffbf3a, rough: 0.7, beak: 0xffbf3a, feather: 0xa9cfcc, green: 0xf26f5c, goggle: 0xf3e3c6, goggleD: 0xe2c9a0, lens: 0x23324a, inkFlat: 0x24304a },
    otterpal: { main: 0x8b5e3c, dark: 0x6e4529, accent: 0xffc93d, belly: 0xf6e6d2, foot: 0x6e4529, rough: 0.75, inner: 0xffb3a7, noseB: 0x3a2620, inkFlat: 0x2b1d18 },
    otter2: { main: 0x737b98, dark: 0x626a86, accent: 0xffc93d, belly: 0xfaf1e8, foot: 0x737b98, mouthC: 0xe0716d, cheekC: 0xf4a39d, rough: 0.8, noseB: 0x2a2226, inkFlat: 0x2a2226, whisker: 0x8f5d58, pad: 0xf7a3a0 },
    bunny2: { browC: 0x8a5a4a, main: 0xf2e4da, dark: 0xe9d8cc, accent: 0xffc93d, belly: 0xf3aaa8, foot: 0xf6ece6, mouthC: 0xe0716d, cheekC: 0xf6a8a2, rough: 0.85, noseB: 0x8a4a3a, inkFlat: 0x3a2218, whisker: 0x8f5d58, pad: 0xf3a4a0, inner: 0xf5a7a1 },
    bubu:  { main: 0xff7d6b, dark: 0xe85d50, accent: 0xffe0c7, belly: 0xfff1df, foot: 0xe8b98f, rough: 0.5, dot: 0xfff6ea },
  };

  function create(canvas, opts) {
    opts = opts || {};
    const T = window.THREE, type = TYPES[opts.type] ? opts.type : 'lumi', PAL = PALETTE[type];
    const W = opts.width || 260, H = opts.height || 280;
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.preserve });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setSize(W, H, false);
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    const scene = new T.Scene();
    const cam = new T.PerspectiveCamera(28, W / H, 0.1, 50); cam.position.set(0, 0.35, 7.6); cam.lookAt(0, 0.08, 0);
    scene.add(new T.HemisphereLight(0xffffff, 0xd2c6f5, 0.62));
    const key = new T.DirectionalLight(0xffffff, 0.85); key.position.set(2.5, 4, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); scene.add(key);
    const rim = new T.DirectionalLight(0xfff0f6, 0.3); rim.position.set(-4, 2, -3); scene.add(rim);
    scene.add(new T.AmbientLight(0xffffff, 0.2));
    const mat = (c, r) => new T.MeshStandardMaterial({ color: c, roughness: r == null ? 0.6 : r, metalness: 0 });
    const M = {}; Object.keys(BASE).forEach((k) => (M[k] = mat(BASE[k])));
    M.ink = mat(BASE.ink, 0.12); M.white = mat(BASE.white, 0.1);
    M.main = mat(PAL.main, PAL.rough); M.dark = mat(PAL.dark, PAL.rough); M.accent = mat(PAL.accent, 0.5); M.belly = mat(PAL.belly, 0.6); M.foot = mat(PAL.foot, 0.6); M.heart = mat(0xff5c8f, 0.4); M.pot = mat(PAL.pot || PAL.main, 0.65); M.potDark = mat(PAL.potDark || PAL.dark, 0.65); M.dot = mat(PAL.dot || 0xffffff, 0.5);
    ['inner','strap','lens','scarf','beak','noseB','membrane','beltLine','chest','feather','green','goggle','goggleD','whisker','pad','innerD'].forEach((k) => (M[k] = mat(PAL[k] || 0xffffff, 0.55)));
    if (PAL.ink) M.ink = new T.MeshStandardMaterial({ color: PAL.ink, emissive: PAL.ink, emissiveIntensity: 0.3, roughness: 0.2 });
    if (PAL.mouthC) M.mouth = mat(PAL.mouthC, 0.5); if (PAL.cheekC) M.cheek = mat(PAL.cheekC, 0.6);
    if (PAL.browC) M.browC = mat(PAL.browC, 0.4);
    if (PAL.inkFlat) M.ink = mat(PAL.inkFlat, 0.15);
    if (PAL.hp) M.hp = mat(PAL.hp, 0.4);
    M.visor = new T.MeshStandardMaterial({ color: PAL.visor || 0x2b1f5e, roughness: 0.12, metalness: 0.1 });
    M.wing = new T.MeshStandardMaterial({ color: 0xe8f4ff, roughness: 0.2, transparent: true, opacity: 0.6, depthWrite: false });
    const sph = (r, m, sx, sy, sz, ws) => { const g = new T.Mesh(new T.SphereGeometry(r, ws || 48, ws ? Math.round(ws * 0.75) : 36), m); g.scale.set(sx || 1, sy || 1, sz || 1); g.castShadow = true; return g; };
    const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

    const root = new T.Group(); scene.add(root); const bob = new T.Group(); root.add(bob); const body = new T.Group(); bob.add(body);
    const ground = new T.Mesh(new T.PlaneGeometry(6, 6), new T.ShadowMaterial({ opacity: 0.16 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -1.08; ground.receiveShadow = true; root.add(ground);
    const add = (o) => body.add(o);
    const smoothG = (g) => { const p = g.attributes.position, map = new Map(), pos = [], idx = []; for (let i = 0; i < p.count; i++) { const k = Math.round(p.getX(i) * 1e4) + ',' + Math.round(p.getY(i) * 1e4) + ',' + Math.round(p.getZ(i) * 1e4); let j = map.get(k); if (j === undefined) { j = pos.length / 3; map.set(k, j); pos.push(p.getX(i), p.getY(i), p.getZ(i)); } idx.push(j); }
      const n = new T.BufferGeometry(); n.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); n.setIndex(idx); n.computeVertexNormals(); g.dispose(); return n; };
    const P = {
      rbox: (w, h, d, r, b, m) => { b = Math.min(b, d / 2 - 0.001, r); const W = w - 2 * b, Hh = h - 2 * b, rr = Math.max(0.001, Math.min(r - b, W / 2, Hh / 2)); const sh = new T.Shape(); const x = -W / 2, y = -Hh / 2;
        sh.moveTo(x + rr, y); sh.lineTo(x + W - rr, y); sh.quadraticCurveTo(x + W, y, x + W, y + rr); sh.lineTo(x + W, y + Hh - rr); sh.quadraticCurveTo(x + W, y + Hh, x + W - rr, y + Hh); sh.lineTo(x + rr, y + Hh); sh.quadraticCurveTo(x, y + Hh, x, y + Hh - rr); sh.lineTo(x, y + rr); sh.quadraticCurveTo(x, y, x + rr, y);
        const g = new T.ExtrudeGeometry(sh, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 10, curveSegments: 20 }); g.translate(0, 0, -(d - 2 * b) / 2); const ms = new T.Mesh(smoothG(g), m); ms.castShadow = true; ms.receiveShadow = true; return ms; },
      soft: (pts, rad, d, b, m) => { const n = pts.length, sh = new T.Shape(); const lerp = (a, c, t) => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t];
        for (let i = 0; i < n; i++) { const p = pts[i], pv = pts[(i - 1 + n) % n], nx = pts[(i + 1) % n]; const lp = Math.hypot(pv[0] - p[0], pv[1] - p[1]), ln = Math.hypot(nx[0] - p[0], nx[1] - p[1]); const a = lerp(p, pv, Math.min(0.45, rad / lp)), c = lerp(p, nx, Math.min(0.45, rad / ln)); i ? sh.lineTo(a[0], a[1]) : sh.moveTo(a[0], a[1]); sh.quadraticCurveTo(p[0], p[1], c[0], c[1]); }
        sh.closePath(); const g = new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 6, curveSegments: 14 }); g.translate(0, 0, -d / 2); const ms = new T.Mesh(smoothG(g), m); ms.castShadow = true; return ms; },
      star: (R, d, m) => { const sh = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? R * 0.5 : R, a = Math.PI / 2 + (i * Math.PI) / 5; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const g = new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: d * 0.8, bevelSize: R * 0.12, bevelSegments: 5 }); g.translate(0, 0, -d / 2); const ms = new T.Mesh(g, m); ms.castShadow = true; return ms; },
      tube: (pts, r, m) => { const c = new T.CatmullRomCurve3(pts.map((q) => new T.Vector3(q[0], q[1], q[2]))); const t = new T.Mesh(new T.TubeGeometry(c, 24, r, 10, false), m); t.castShadow = true; return t; },
      heart: (x, y, z) => { const hs = new T.Shape(); hs.moveTo(0, -0.12); hs.bezierCurveTo(-0.02, -0.08, -0.16, 0.0, -0.16, 0.08); hs.bezierCurveTo(-0.16, 0.16, -0.06, 0.2, 0, 0.12); hs.bezierCurveTo(0.06, 0.2, 0.16, 0.16, 0.16, 0.08); hs.bezierCurveTo(0.16, 0.0, 0.02, -0.08, 0, -0.12); const h = new T.Mesh(new T.ExtrudeGeometry(hs, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 3 }), M.heart); at(h, x, y, z); h.rotation.x = -0.2; return h; },
    };
    const L = TYPES[type](T, add, M, sph, at, P);
    if (L.groundY) ground.position.y = L.groundY;
    if (L.fit) { root.scale.setScalar(L.fit); root.position.y = L.fitY || 0; }

    // lampu
    const lightMat = new T.MeshStandardMaterial({ color: LIGHTS.warm, emissive: LIGHTS.warm, emissiveIntensity: 0.65, roughness: 0.25 });
    const lr = L.lightR || 0.14; const bulb = L.makeLamp ? L.makeLamp(lightMat) : L.roundStar ? P.soft(Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? lr * 0.55 : lr, a = Math.PI / 2 + (i * Math.PI) / 5; return [Math.cos(a) * r, Math.sin(a) * r]; }), lr * 0.22, lr * 0.25, lr * 0.15, lightMat) : L.starLamp ? P.star(lr, lr * 0.35, lightMat) : new T.Mesh(new T.SphereGeometry(lr, 32, 24), lightMat); at(bulb, ...L.lightPos); if (L.lightTilt) bulb.rotation.x = L.lightTilt; add(bulb);
    const haloMat = new T.MeshBasicMaterial({ color: LIGHTS.warm, transparent: true, opacity: 0.22, depthWrite: false });
    const halo = new T.Mesh(new T.SphereGeometry(lr * 1.8, 24, 18), haloMat); at(halo, ...L.lightPos); if (L.starLamp || L.roundStar || L.makeLamp) { halo.userData.b = [L.haloS || 1, L.haloS || 1, 0.35]; haloMat.opacity = 0.09; } add(halo);
    if (!L.starLamp && !L.roundStar) add(at(sph(0.035, M.white, 1, 1, 1, 12), L.lightPos[0] - 0.04, L.lightPos[1] + 0.06, L.lightPos[2] + 0.11));
    // arms
    const arms = [];
    [-1, 1].forEach((s) => { const piv = new T.Group(); at(piv, s * L.armX, L.armY, 0.15); add(piv); if (L.makeArm) { piv.add(L.makeArm(s)); } else if (L.wingArms) { const a = sph(0.3, M.dark, 0.42, 1.0, 0.75); at(a, s * 0.08, -0.2, 0); a.rotation.z = s * 0.35; piv.add(a); } else if (L.holdArms) { const a = sph(0.16, M.dark, 0.85, 1.3, 0.85); at(a, -s * 0.12, -0.12, 0.3); a.rotation.z = -s * 0.9; a.rotation.x = -0.7; piv.add(a); } else if (!L.noArms) { const a = L.leafArms ? sph(0.2, M.accent, 1, 0.4, 0.62, 24) : sph(0.17, (L.boxFeet || L.darkArms) ? M.dark : M.main, 0.85, 1.4, 0.85); at(a, s * 0.1, -0.16, 0); a.rotation.z = s * (L.leafArms ? 1.1 : 0.5); piv.add(a); } arms.push(piv); });
    // feet
    if (!L.noFeet) [-1, 1].forEach((s) => { add(at(L.makeFoot ? L.makeFoot(s) : L.boxFeet ? new T.Mesh(new T.BoxGeometry(0.4, 0.2, 0.44), M.foot) : sph(0.22, M.foot, 1.15, 0.55, 1.2), s * L.footX, L.footY, L.footZ)); if (L.padFeet) { const pd = sph(0.1, M.inner || M.cheek, 1.1, 0.4, 0.6, 16); at(pd, s * L.footX, L.footY + 0.02, L.footZ + 0.24); add(pd); } });
    // face (shared)
    const eyeX = L.eyeX, eyeY = L.eyeY, faceZ = L.faceZ;
    const openG = new T.Group(); add(openG); const pupils = []; const es = L.eyeScale || 1;
    [-1, 1].forEach((s) => { const pg = new T.Group(); at(pg, s * eyeX, eyeY, faceZ); if (L.eyeSimple) { pg.add(sph(0.2 * es, M.ink, 0.76, 1.0, 0.4, 32)); pg.add(at(sph(0.055 * es, M.white, 1, 1, 0.5, 16), 0.05 * es, 0.08 * es, 0.075 * es)); } else { pg.add(sph(0.2 * es, M.ink, 0.82, 1, 0.42, 32)); pg.add(at(sph(0.075 * es, M.white, 1, 1, 0.5, 16), 0.06 * es, 0.09 * es, 0.07 * es)); pg.add(at(sph(0.035 * es, M.white, 1, 1, 0.5, 12), -0.06 * es, -0.08 * es, 0.07 * es)); pg.add(at(sph(0.02 * es, M.white, 1, 1, 0.5, 10), 0.09 * es, -0.02 * es, 0.07 * es)); } openG.add(pg); pupils.push(pg); });
    const arc = (flip) => { const g = new T.Group(); [-1, 1].forEach((s) => { const a = new T.Mesh(new T.TorusGeometry(0.15 * es, 0.038 * Math.max(es, 0.85), 12, 32, Math.PI), M.ink); a.rotation.z = flip ? Math.PI : 0; at(a, s * eyeX, eyeY - (flip ? -0.02 : 0.05), faceZ + 0.04); g.add(a); }); add(g); return g; };
    const happyG = arc(false), closedG = arc(true);
    const browG = new T.Group(); add(browG); const brows = [];
    [-1, 1].forEach((s) => { const b = L.browSoft ? (() => { const g = new T.Group(), arc = Math.PI * 0.55, r = 0.09; const m = new T.Mesh(new T.TorusGeometry(r, 0.017, 10, 28, arc), M.browC || M.ink); m.rotation.z = Math.PI / 2 - arc / 2; m.position.y = -r; g.add(m); return g; })() : new T.Mesh(new T.CapsuleGeometry(0.028, 0.18, 6, 12), M.ink); b.rotation.z = Math.PI / 2; at(b, s * eyeX, eyeY + 0.34, L.browZ != null ? L.browZ : faceZ - 0.02); browG.add(b); brows.push(b); });
    const my = L.mouthY, mz = L.mouthZ != null ? L.mouthZ : faceZ + 0.08;
    let mSmile; if (L.mouthW) { mSmile = new T.Group(); [-1, 1].forEach((s) => { const a = new T.Mesh(new T.TorusGeometry(0.048, 0.015, 10, 24, Math.PI), M.ink); a.rotation.z = Math.PI; at(a, s * 0.048, 0, 0); mSmile.add(a); }); mSmile.add(at(new T.Mesh(new T.CapsuleGeometry(0.014, 0.04, 4, 8), M.ink), 0, 0.03, 0)); at(mSmile, 0, my + 0.03, mz); add(mSmile); }
    else { mSmile = new T.Mesh(new T.TorusGeometry(0.07, 0.022, 10, 24, Math.PI), M.ink); mSmile.rotation.z = Math.PI; at(mSmile, 0, my + 0.02, mz); add(mSmile); }
    const mOpen = new T.Group(); mOpen.add(sph(0.1, M.mouth, 1.2, 0.85, 0.4)); mOpen.add(at(sph(0.05, M.tongue, 1.2, 0.7, 0.4), 0, -0.04, 0.02)); at(mOpen, 0, my, mz - 0.02); add(mOpen);
    const mO = new T.Mesh(new T.TorusGeometry(0.05, 0.022, 12, 24), M.ink); at(mO, 0, my, mz); add(mO);
    const mFrown = new T.Mesh(new T.TorusGeometry(0.065, 0.02, 10, 24, Math.PI), M.ink); at(mFrown, 0, my - 0.04, mz); add(mFrown);
    const mLine = new T.Mesh(new T.CapsuleGeometry(0.018, 0.09, 4, 8), M.ink); mLine.rotation.z = Math.PI / 2; at(mLine, 0, my, mz); add(mLine);
    if (L.mouthScale) [mOpen, mO, mFrown, mLine].forEach((q) => q.scale.multiplyScalar(L.mouthScale));
    [-1, 1].forEach((s) => add(at(sph(0.14 * (L.cheekScale || 1), M.cheek, 1.3, 0.75, 0.3), s * L.cheekX, eyeY - 0.2, L.cheekZ)));
    const tear = sph(0.055, M.tear, 1, 1.4, 0.6); at(tear, -eyeX - 0.14, eyeY - 0.18, faceZ + 0.03); add(tear);

    // accessories (placed relative to head)
    const acc = {}, ht = L.headTop, hr = L.headR;
    acc.headphone = new T.Group();
    const band = new T.Mesh(new T.TorusGeometry(hr, 0.07, 16, 64, Math.PI), M.hp); band.position.y = ht - hr + 0.12; acc.headphone.add(band);
    [-1, 1].forEach((s) => { const cup = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.18, 32), M.hp); cup.rotation.z = Math.PI / 2; at(cup, s * (hr + 0.02), ht - hr + 0.12, 0); acc.headphone.add(cup); const dot = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 0.02, 24), M.star); dot.rotation.z = Math.PI / 2; at(dot, s * (hr + 0.12), ht - hr + 0.12, 0); acc.headphone.add(dot); });
    acc.flower = new T.Group();
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5; acc.flower.add(at(sph(0.11, M.cheek, 1, 1, 0.6, 24), Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0)); }
    acc.flower.add(at(sph(0.08, M.star, 1, 1, 0.7, 24), 0, 0, 0.04)); at(acc.flower, ...L.earFlower); acc.flower.rotation.z = 0.3;
    acc.cap = new T.Group();
    const board = new T.Mesh(new T.BoxGeometry(1.2, 0.07, 1.2), M.cap); board.rotation.y = Math.PI / 4; at(board, 0, ht + 0.18, 0); acc.cap.add(board);
    acc.cap.add(at(new T.Mesh(new T.CylinderGeometry(0.4, 0.46, 0.28, 32), mat(0x3a2e78)), 0, ht + 0.02, 0));
    acc.cap.add(at(sph(0.08, M.star, 1, 1, 1, 16), -0.46, ht - 0.16, 0.46)); acc.cap.add(at(new T.Mesh(new T.CylinderGeometry(0.018, 0.018, 0.34, 8), M.star), -0.46, ht + 0.01, 0.46));
    acc.crown = new T.Group();
    acc.crown.add(at(new T.Mesh(new T.CylinderGeometry(0.38, 0.38, 0.2, 40, 1, true), M.star), -0.05, ht + 0.06, 0));
    for (let i = 0; i < 6; i++) { const a = (i * 2 * Math.PI) / 6; const c = new T.Mesh(new T.ConeGeometry(0.09, 0.22, 16), M.star); at(c, -0.05 + Math.cos(a) * 0.36, ht + 0.27, Math.sin(a) * 0.36); acc.crown.add(c); }
    acc.crown.add(at(sph(0.065, M.cheek, 1, 1, 1, 16), -0.05, ht + 0.06, 0.38));
    Object.values(acc).forEach((g) => { g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); g.visible = false; add(g); });

    let nextIdle = 1.2, expr = 'normal', blinkT = -9, nextBlink = 2.2, jumpT = -1, waveT = -1, wigT = -1, yaw = 0, yawTarget = 0, lx = 0, ly = 0, t0 = performance.now(), raf = 0, alive = true;
    function setExpression(e) {
      expr = e; openG.visible = ['normal', 'sad', 'worried', 'surprised'].includes(e); happyG.visible = e === 'happy'; closedG.visible = e === 'calm';
      const ps = e === 'surprised' ? 1.15 : e === 'worried' ? 0.8 : 1; pupils.forEach((p) => p.scale.setScalar(ps));
      browG.visible = ['sad', 'worried', 'surprised'].includes(e);
      const bt = L.browSoft ? 0.22 : 0.35, b0 = L.browSoft ? 0 : Math.PI / 2; brows[0].rotation.z = b0 + (e === 'surprised' ? 0 : bt); brows[1].rotation.z = b0 + (e === 'surprised' ? 0 : -bt);
      brows.forEach((b) => (b.position.y = L.browY != null ? L.browY + (e === 'surprised' ? 0.05 : 0) : eyeY + (e === 'surprised' ? 0.4 : 0.32)));
      mSmile.visible = e === 'normal'; mOpen.visible = e === 'happy'; mO.visible = e === 'surprised'; mFrown.visible = e === 'sad' || e === 'worried'; mLine.visible = e === 'calm'; tear.visible = e === 'sad';
      if (L.openNormal && e === 'normal') { mSmile.visible = !!L.wOverOpen; mOpen.visible = true; }
      if (L.wOverOpen && e === 'happy') mSmile.visible = true;
      if (L.onExpr) L.onExpr(e);
      if (L.noMouth) [mSmile, mOpen, mO, mFrown, mLine].forEach((q) => (q.visible = false));
    }
    function setAccessory(a) { Object.keys(acc).forEach((k) => (acc[k].visible = k === a)); }
    function setLight(l) { const c = LIGHTS[l] || LIGHTS.warm; lightMat.color.setHex(c); lightMat.emissive.setHex(c); haloMat.color.setHex(c); }
    setExpression('normal'); setAccessory(opts.accessory || L.defaultAcc || 'none');
    function frame(now) {
      const t = (now - t0) / 1000;
      const still = opts.idle === 'wave';
      if (still && t > nextIdle) { if (waveT < 0 && jumpT < 0) waveT = t; nextIdle = t + 6; }
      bob.position.y = still ? 0 : Math.sin(t * 2.2) * 0.05;
      body.scale.set(1 + (still ? 0 : Math.sin(t * 2.2) * 0.012), 1 - (still ? 0 : Math.sin(t * 2.2) * 0.012), 1);
      if (jumpT >= 0) { const k = (t - jumpT) / 0.8; if (k >= 1) jumpT = -1; else { bob.position.y += Math.sin(k * Math.PI) * 0.7; body.scale.set(1 + 0.1 * Math.sin(k * Math.PI * 2), 1 - 0.08 * Math.sin(k * Math.PI * 2), 1); } }
      body.rotation.z = wigT >= 0 ? Math.sin((t - wigT) * 14) * 0.12 * Math.max(0, 1 - (t - wigT) / 1.2) : 0; if (wigT >= 0 && t - wigT > 1.2) wigT = -1;
      const wk = waveT >= 0 ? (t - waveT) / 1.4 : -1;
      if (L.waveArm) { arms[1].rotation.z = wk >= 0 && wk < 1 ? Math.sin(wk * Math.PI * 4) * 0.35 * Math.sin(wk * Math.PI) : (opts.idle === 'wave' ? 0 : 0.05 * Math.sin(t * 2.2)); arms[0].rotation.z = 0; }
      else { arms[0].rotation.z = wk >= 0 && wk < 1 ? -(1.6 + Math.sin(wk * Math.PI * 4) * 0.4) * Math.sin(wk * Math.PI) : (opts.idle === 'wave' ? 0 : 0.06 * Math.sin(t * 2.2));
      arms[1].rotation.z = opts.idle === 'wave' ? 0 : -0.06 * Math.sin(t * 2.2); } if (wk >= 1) waveT = -1;
      if (P.spin) P.spin.rotation.y = t * 3;
      { const hb = halo.userData.b || [1, 1, 1], hk = 1 + Math.sin(t * 3) * 0.12; halo.scale.set(hb[0] * hk, hb[1] * hk, hb[2] * hk); }
      if (t > nextBlink) { blinkT = t; nextBlink = t + 2.4 + Math.random() * 3; }
      const bk = (t - blinkT) / 0.16; const sy = bk >= 0 && bk < 1 ? Math.abs(1 - 2 * bk) * 0.9 + 0.1 : 1;
      pupils.forEach((p, i) => { p.scale.y = p.scale.x * sy; p.position.x = (i ? eyeX : -eyeX) + lx * 0.06; p.position.y = eyeY + ly * 0.05 + (expr === 'sad' ? -0.04 : 0); });
      yaw += (yawTarget - yaw) * 0.12; root.rotation.y = yaw + lx * 0.22; root.rotation.x = -ly * 0.06;
      renderer.render(scene, cam);
      if (alive && opts.animate !== false) raf = requestAnimationFrame(frame);
    }
    if (opts.animate !== false) raf = requestAnimationFrame(frame);
    let dragging = false, lastX = 0;
    if (opts.interactive) {
      canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; });
      window.addEventListener('pointerup', () => { dragging = false; yawTarget = 0; });
      canvas.addEventListener('pointermove', (e) => { if (dragging) { yawTarget += (e.clientX - lastX) * 0.02; yaw = yawTarget; lastX = e.clientX; } });
    }
    const now = () => (performance.now() - t0) / 1000;
    return { type, setExpression, setAccessory, setLight, jump: () => (jumpT = now()), wave: () => (waveT = now()), wiggle: () => (wigT = now()),
      look: (x, y) => { lx = Math.max(-1, Math.min(1, x)); ly = Math.max(-1, Math.min(1, y)); }, setYaw: (r) => { yaw = yawTarget = r; },
      renderOnce: () => frame(performance.now()), dispose: () => { alive = false; cancelAnimationFrame(raf); renderer.dispose(); } };
  }
  window.NuniPals3D = { create, types: Object.keys(TYPES) };
  window.NuniLumi3D = { create: (c, o) => create(c, Object.assign({ type: 'lumi' }, o || {})) };
})();
