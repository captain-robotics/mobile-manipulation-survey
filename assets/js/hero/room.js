// Static room for the pick stage. Geometry uses the controller's floor and
// obstacle bounds. Only the floor and solid furnishings take part in picking.
import * as THREE from 'three';

const sides = [-1, 1];

function canvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// A fixed seed keeps grain and foliage identical across reloads and the poster.
function sequence(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Long, staggered ash boards. Their seams give scale and depth cues for
// placing a target without imposing a second grid over the stage.
function wood(css, floor, light) {
  const random = sequence(64);
  const grainDark = css('--scene-oak-dark'), grainLight = css('--page');
  const count = floor ? 16 : 3;
  return canvasTexture(floor ? 1664 : 512, floor ? 1024 : 256, (c, w, h) => {
    const pitch = h / count;
    c.fillStyle = css(floor ? '--scene-floor' : '--scene-oak-light');
    c.fillRect(0, 0, w, h);
    for (let j = 0; j < count; j++) {
      const y = j * pitch;
      const length = floor ? w / 2.67 : w;
      for (let left = floor ? -random() * length : 0; left < w; left += length) {
        c.globalAlpha = floor ? 0.265 + random() * 0.095 : 0.40 + random() * 0.085;
        c.fillStyle = css(floor ? '--scene-oak' : '--scene-oak-dark');
        c.fillRect(left, y, length, pitch);
        c.globalAlpha = floor ? 0.37 : 0.085;
        c.fillStyle = css('--scene-oak-dark');
        c.fillRect(left, y, length, 1.25);
        c.fillRect(left, y, 1.2, pitch);
        c.globalAlpha = 0.42;
        c.fillStyle = css('--page');
        c.fillRect(left, y + 1.25, length, 1);
        c.fillRect(left + 1.2, y + 1.25, 1, pitch - 1.25);
        // Long fibre lines with a slight curl around an occasional knot.
        const knot = left + length * random();
        for (let i = 0; i < 55; i++) {
          const v = random();
          c.globalAlpha = random() * 0.10;
          c.strokeStyle = random() < 0.5 ? grainDark : grainLight;
          c.lineWidth = 0.45 + 1.3 * random();
          c.beginPath();
          for (let k = 0; k <= 28; k++) {
            const x = left + length * k / 28;
            const bow = Math.exp(-(((x - knot) / 80) ** 2)) * Math.sin(2 * v * Math.PI);
            c.lineTo(x, y + pitch * v + pitch * 0.09 * bow + Math.sin(v * 12 + x / 62) * 1.3);
          }
          c.stroke();
        }
      }
    }
    c.globalAlpha = 1;
    if (!floor) return;
    // Project the panes of the real back window onto the boards. Baking
    // diffuse light here keeps the moving contact shadows visible over it.
    const px = w / floor.width, pz = h / floor.depth;
    c.fillStyle = css('--scene-skirt');
    c.globalAlpha = 0.23;
    c.fillRect(0, 0, w, h);
    c.save();
    c.filter = 'blur(12px)';
    c.fillStyle = new THREE.Color(css('--scene-light-key')).lerp(new THREE.Color(css('--scene-oak-light')), 0.15).getStyle();
    c.globalAlpha = 0.72;
    c.setTransform(light.dx * px, light.dz * pz, 0, pz, 0, (light.left - floor.minZ) * pz);
    for (const [bottom, top] of light.rows) {
      for (let col = 0; col < 2; col++) {
        c.fillRect(bottom, col * light.width / 2 + 0.047, top - bottom, light.width / 2 - 0.094);
      }
    }
    c.restore();
    // Ambient occlusion at the skirting, in floor coordinates.
    for (const edge of [0, 1]) {
      const a = c.createLinearGradient(0, 0, edge ? 0 : 94, edge ? 94 : 0);
      a.addColorStop(0, css('--muted'));
      a.addColorStop(1, 'transparent');
      c.globalAlpha = 0.29;
      c.fillStyle = a;
      c.fillRect(0, 0, w, h);
    }
  });
}

export function buildRoom(world, css, roundedBlock, shadowTex, light) {
  const { floor: fl, table: tb, plant: pl } = world;
  const root = new THREE.Group();
  const blocking = [];
  const color = name => new THREE.Color(css(name));
  const mix = (a, b, t) => color(a).lerp(color(b), t);
  const finish = (color = new THREE.Color(), roughness = 0.78, extra) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  const paper = finish(color('--box')), bone = finish(color('--scene-shell'), 0.42);
  const plaster = finish(mix('--scene-wall', '--scene-wall-cap', 0.46)
    .multiply(new THREE.Color(1.08, 1.05, 1.02)), 0.90);
  const reveal = finish(color('--box').multiplyScalar(1.70), 0.83);
  const rearPaint = () => canvasTexture(768, 720, (c, w, h) => {
    // Diffuse bounce near the glazing and occlusion under projecting trim.
    c.fillStyle = css('--scene-wall');
    c.fillRect(0, 0, w, h);
    const rand = sequence(419);
    c.fillStyle = css('--faint');
    for (let i=0; i<16500; i++) {
      c.globalAlpha = rand()*0.055;
      c.fillRect(rand()*w, rand()*h, 1.8, 1.8);
    }
    c.globalAlpha = 1;
    const px = w/(fl.depth+0.2);
    c.save();
    c.filter = 'blur(32px)';
    c.globalAlpha = 0.91;
    c.fillStyle = css('--scene-light-key');
    c.fillRect(w-1.62*px, 0, 1.58*px, h-0.20*px);
    c.restore();
    c.save();
    c.filter = 'blur(7px)';
    c.globalAlpha = 0.22;
    c.fillStyle = css('--muted');
    c.fillRect(w-1.45*px, h-0.45*px, px*1.25, 0.11*px);
    c.fillRect(w-(fl.depth-0.37)*px, h-0.922*px, px*0.536, px*0.594);
    c.restore();
  });
  const trim = finish(color('--scene-wall-cap'));
  const shade = finish(color('--scene-baseboard'));
  const timber = finish(mix('--scene-oak', '--scene-oak-dark', 0.32), 0.58);
  const edge = finish(mix('--scene-oak', '--scene-oak-light', 0.36), 0.55);
  const woodTop = finish(undefined, 0.47, { map: wood(css) });
  const matte = finish(color('--scene-soil'));
  const invisible = new THREE.MeshBasicMaterial({ visible: false });

  function mesh(parent, geo, material, x, y, z, casts = true) {
    const obj = new THREE.Mesh(geo, material);
    obj.position.set(x, y, z);
    obj.castShadow = casts;
    obj.receiveShadow = true;
    parent.add(obj);
    return obj;
  }
  function box(parent, mat, x, y, z, w, h, d, casts = true) {
    return mesh(parent, new THREE.BoxGeometry(w, h, d), mat, x, y, z, casts);
  }
  function block(parent, mat, x, y, z, w, h, d, r, b) {
    return mesh(parent, roundedBlock(w, h, d, r, b), mat, x, y, z);
  }
  function lathe(parent, mat, x, y, z, points) {
    return mesh(parent, new THREE.LatheGeometry(points.map(([r, h]) => new THREE.Vector2(r, h)), 40), mat, x, y, z);
  }
  function taper(parent, mat, a, b, ra, rb) {
    const delta = b.clone().sub(a);
    const pos = a.clone().lerp(b, 0.5);
    const obj = mesh(parent, new THREE.CylinderGeometry(rb, ra, delta.length(), 14), mat, pos.x, pos.y, pos.z);
    obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
    return obj;
  }
  const shadow = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.91 });
  function contact(parent, x, y, z, w, d) {
    const piece = mesh(parent, new THREE.PlaneGeometry(w, d), shadow, x, y, z, false);
    piece.rotation.x = -Math.PI / 2;
    piece.userData.ignoreRaycast = true;
    return piece;
  }

  const floorHit = mesh(root, new THREE.PlaneGeometry(fl.width, fl.depth),
    finish(undefined, 0.76, { map: wood(css, fl, light) }), fl.cx, 0, fl.cz, false);
  floorHit.rotation.x = -Math.PI / 2;
  box(root, trim, fl.cx, -0.031, fl.cz, fl.width, 0.06, fl.depth, false);
  box(root, shade, fl.cx, -0.066, fl.cz, fl.width - 0.035, 0.011, fl.depth - 0.035, false);

  const rear = fl.minX, side = fl.minZ, height = 3;
  // Plaster, recessed toe strip, and a two-part painted baseboard.
  const shell = new THREE.Group();
  root.add(shell);
  const back = finish(new THREE.Color().multiplyScalar(1.36), 0.9, { map: rearPaint() });
  box(shell, back, rear - 0.054, height/2, fl.cz + 0.10, 0.108, height, fl.depth + 0.20, false);
  box(shell, trim, rear - 0.054, -0.03, fl.maxZ + 0.10, 0.108, 0.06, 0.20, false);
  const rightWall = box(shell, plaster, fl.cx - 0.054, height / 2, side - 0.08, fl.width + 0.108, height, 0.16, false);
  // Shade the cut end as continuous plaster without moving the room boundary.
  const normals = rightWall.geometry.attributes.normal;
  for (let i = 0; i < normals.count; i++) {
    if (normals.getX(i) > 0.99) normals.setXYZ(i, 0, 0, 1);
  }
  for (const [y, h, depth, mat] of [[0.011, 0.022, 0.011, shade], [0.057, 0.082, 0.023, paper], [0.1, 0.009, 0.028, trim]]) {
    box(shell, mat, rear + depth / 2, y, fl.cz + 0.10, depth, h, fl.depth + 0.20, false);
    box(shell, mat, fl.cx, y, side + depth / 2, fl.width, h, depth, false);
  }
  // Soft return in the inside corner, fading horizontally across the plaster.
  const seam = canvasTexture(128, 2, (c, w) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, css('--ink'));
    g.addColorStop(0.24, css('--muted'));
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.fillRect(0, 0, w, 2);
  });
  const ao = new THREE.MeshBasicMaterial({ map: seam, transparent: true, opacity: 0.14, depthWrite: false });
  mesh(root, new THREE.PlaneGeometry(0.28, height), ao, rear + 0.14, height / 2, side + 0.002, false);
  const falloff = mesh(root, new THREE.PlaneGeometry(0.28, height), ao, rear + 0.002, height / 2, side + 0.14, false);
  falloff.rotation.y = Math.PI / 2;
  falloff.scale.x = -1;
  // Window on the rear wall. The deep reveal and pale jambs surround a
  // frosted daylight panel. A blurred canopy gives the glazing some depth.
  const windowCenter = light.left + light.width / 2;
  const sill = light.rows[0][0], top = light.rows.at(-1)[1];
  const daylight = canvasTexture(256, 416, (c,w,h) => {
    c.fillStyle = css('--scene-light-sky');
    c.fillRect(0,0,w,h);
    const rand = sequence(11);
    c.filter = 'blur(10px)';
    for (let i = 0; i < 44; i++) {
      const x = rand()*w;
      c.fillStyle = css(i % 3 ? '--pastel-acting' : '--scene-leaf');
      c.globalAlpha = 0.035 + rand()*0.06;
      const y = h + 50 - rand()*(120 + Math.abs(x-115)*0.94);
      c.beginPath();
      c.arc(x,y,12+rand()*43,0,2*Math.PI);
      c.fill();
    }
  });
  const glass = new THREE.MeshBasicMaterial({ map: daylight, toneMapped: false });
  box(shell, trim, rear + 0.008, (top+sill)/2, windowCenter, 0.016, top - sill + 0.094, light.width + 0.12, false);
  mesh(shell, new THREE.PlaneGeometry(light.width, top - sill), glass,
    rear + 0.025, (top+sill)/2, windowCenter, false).rotation.y = Math.PI / 2;
  for (const s of [-1, 0, 1]) {
    box(shell, reveal, rear + 0.048, (top+sill)/2, windowCenter + light.width*s/2, 0.066, top - sill, s ? 0.06 : 0.038, false);
  }
  for (const y of [sill, (light.rows[0][1] + light.rows[1][0]) / 2, top]) {
    box(shell, reveal, rear + 0.046, y, windowCenter, 0.065, 0.045, light.width, false);
  }
  box(shell, edge, rear + 0.064, sill-0.025, windowCenter, 0.142, 0.036, light.width+0.18, false);

  // Framed landscape print on the quiet side of the studio.
  const print = canvasTexture(320, 376, (c, w, h) => {
    c.fillStyle = css('--panel');
    c.fillRect(0, 0, w, h);
    c.fillStyle = css('--obj-act');
    c.beginPath();
    c.arc(215, 107, 39, 0, 2*Math.PI);
    c.fill();
    const rand = sequence(21);
    for (const [token, base, phase, scale] of [
      ['--pastel-planning',188,0.2,21], ['--pastel-acting',211,1.7,24],
      ['--scene-leaf',256,3.4,25], ['--scene-leaf-alt',320,0.4,42],
    ]) {
      c.fillStyle = css(token);
      c.beginPath();
      c.moveTo(0, h);
      for (let x=0; x<=w; x+=2) {
        const ridge = 0.85*Math.cos(phase + x*0.014) + 0.15*Math.sin(x*0.041 + phase);
        c.lineTo(x, base + scale*ridge + 2*rand());
      }
      c.lineTo(w, h);
      c.fill();
    }
  });
  const artZ = fl.maxZ - 0.65;
  box(shell, edge, rear + 0.025, 0.645, artZ, 0.05, 0.61, 0.53, false);
  box(shell, reveal, rear + 0.052, 0.645, artZ, 0.008, 0.578, 0.498, false);
  const art = mesh(shell, new THREE.PlaneGeometry(0.393, 0.461),
    finish(new THREE.Color().multiplyScalar(1.25), 0.88, { map: print }), rear + 0.058, 0.645, artZ, false);
  art.rotation.y = Math.PI / 2;
  blocking.push(...shell.children);

  // An oak tea table with a rounded edge, splayed legs and a low shelf.
  const table = new THREE.Group();
  table.position.set(tb.x, 0, tb.z);
  root.add(table);
  const tabletop = block(table, woodTop, 0, tb.h-0.043, 0, tb.w, 0.043, tb.d, 0.082, 0.011);
  // ExtrudeGeometry's default UVs use metres around the origin. Map the
  // grain continuously across the whole top and down the milled edge.
  const { position, uv } = tabletop.geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, 0.5 + position.getX(i)/tb.w, 0.5 + position.getZ(i)/tb.d);
  }
  block(table, timber, 0, tb.h-0.076, 0, tb.w-0.105, 0.036, tb.d-0.10, 0.066, 0.006);
  block(table, timber, 0, 0.126, 0, tb.w-0.146, 0.022, tb.d-0.135, 0.048, 0.006);
  for (const sx of sides) for (const sz of sides) {
    const foot = new THREE.Vector3(sx*(tb.w/2-0.069), 0.002, sz*(tb.d/2-0.054));
    const join = new THREE.Vector3(sx*(tb.w/2-0.11), tb.h-0.04, sz*(tb.d/2-0.091));
    taper(table, timber, foot, join, 0.023, 0.032);
    contact(table, foot.x, 0.002, foot.z, 0.20, 0.20);
  }
  function book(x, y, z, size, yaw, cover) {
    const b = new THREE.Group();
    b.position.set(x, y, z);
    b.rotation.y = yaw;
    table.add(b);
    const depth = size * 0.74;
    box(b, cover, 0, 0.002, 0, size, 0.004, depth);
    box(b, paper, 0, 0.017, 0, size-0.012, 0.026, depth-0.009);
    box(b, cover, 0, 0.032, 0, size, 0.004, depth);
    box(b, cover, 0, 0.017, -depth/2+0.002, size, 0.031, 0.007);
  }
  book(0.13, 0.148, 0.035, 0.29, 0.02, shade);
  book(0.12, 0.182, 0.031, 0.24, -0.04, finish(color('--pastel-planning')));
  book(-0.194, tb.h, 0.011, 0.30, -0.16, finish(mix('--acting', '--scene-trim', 0.32)));
  book(-0.196, tb.h + 0.034, 0.018, 0.245, -0.035, paper);
  const mug = new THREE.Group();
  mug.position.set(0.194, tb.h, 0.022);
  table.add(mug);
  contact(mug, 0, 0.0015, 0, 0.29, 0.29);
  lathe(mug, timber, 0, 0, 0, [[0,0],[0.079,0],[0.082,0.004],[0.080,0.008],[0,0.008]]);
  lathe(mug, bone, 0, 0.008, 0, [[0,0],[0.037,0],[0.046,0.009],[0.05,0.102],[0.049,0.106],[0.044,0.106],[0.042,0.071],[0,0.07]]);
  lathe(mug, matte, 0, 0.098, 0, [[0.043,0],[0,0]]);
  const handle = mesh(mug, new THREE.TorusGeometry(0.031, 0.007, 8, 24), bone, 0, 0.065, 0.050);
  handle.rotation.y = Math.PI / 2;
  contact(table, 0, 0.0018, 0, tb.w + 0.52, tb.d + 0.48);
  box(table, invisible, 0, tb.h/2, 0, tb.w + 0.02, tb.h + 0.02, tb.d + 0.02, false);
  table.traverse(o => { if (o.isMesh && !o.userData.ignoreRaycast) blocking.push(o); });

  // A rubber fig in an unglazed stoneware planter. Each blade is curved
  // along its midrib, folded across it and shaded towards its root.
  const plant = new THREE.Group();
  plant.position.set(pl.x, 0, pl.z);
  root.add(plant);
  const clay = finish(mix('--scene-pot', '--scene-oak-light', 0.21), 0.88);
  const radius = pl.r * 0.73;
  const potH = pl.h * 0.39;
  lathe(plant, clay, 0, 0, 0, [
    [0,0],[0.122,0],[0.126,0.019],[0.154,0.022],[0.159,0.030],
    [radius,0.24],[radius,potH-0.012],[radius-0.004,potH],
    [radius-0.015,potH],[radius-0.018,potH-0.006],[radius-0.019,potH-0.045],
  ]);
  lathe(plant, matte, 0, potH-0.024, 0, [[radius-0.015,0],[0,0]]);
  lathe(plant, shade, 0, 0, 0, [[0,0],[0.171,0],[0.18,0.016],[0.18,0.022],[0.173,0.023],[0.166,0.008],[0,0.008]]);
  contact(plant, 0, 0.003, 0, 0.61, 0.61);
  const green = color('--scene-leaf'), forest = color('--scene-leaf-alt');
  const rng = sequence(113);
  const foliage = finish(undefined, 0.69, { side: THREE.DoubleSide, vertexColors: true });
  const pos = [], colors = [], indices = [];
  for (let i = 0; i < 3; i++) {
    const from = new THREE.Vector3(0, potH - 0.04, 0);
    const to = new THREE.Vector3([0.032,-0.033,0.063][i], pl.h * [0.958,0.775,0.689][i], [-0.027,0.084,-0.084][i]);
    taper(plant, matte, from, to, 0.011, 0.005);
    const count = [9,6,5][i];
    for (let j = 0; j < count; j++) {
      const u = (j + 1) / count, angle = j*2.40 + i*1.63;
      const along = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
      const across = new THREE.Vector3(-along.z, 0, along.x);
      const start = from.clone().lerp(to, 0.19 + 0.81*u);
      const end = start.clone().addScaledVector(along, 0.038);
      end.y += 0.027;
      taper(plant, matte, start, end, 0.004, 0.002);
      const width = 0.048 + 0.030*rng();
      const len = 0.137 + 0.077*rng();
      const tip = 0.19*(u-0.52) + 0.086*rng();
      const tint = forest.clone().lerp(green, rng()).multiplyScalar(0.62 + 0.50*rng());
      const base = pos.length / 3;
      for (let k = 0; k <= 10; k++) {
        const t = k / 10;
        const spread = Math.pow(Math.sin(t*Math.PI), 0.79);
        for (let col = -2; col <= 2; col++) {
          const edge = col/2;
          const v = end.clone().addScaledVector(along, t*len).addScaledVector(across, edge*spread*width);
          v.y += t*tip + spread*(0.071 - Math.abs(edge)*0.024 + edge*0.030*Math.sin(angle));
          pos.push(v.x,v.y,v.z);
          const tone = tint.clone().multiplyScalar(0.71 + t*0.44 + (col===0 ? 0.22 : 0));
          colors.push(tone.r,tone.g,tone.b);
          if (k && col > -2) {
            const n = base + k*5 + col + 2;
            indices.push(n-6,n,n-1,n-6,n-5,n);
          }
        }
      }
    }
  }
  const leaves = new THREE.BufferGeometry();
  leaves.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  leaves.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  leaves.setIndex(indices);
  leaves.computeVertexNormals();
  mesh(plant, leaves, foliage, 0, 0, 0);
  mesh(plant, new THREE.CylinderGeometry(pl.r+0.02, pl.r+0.02, pl.h+0.02, 20),
    invisible, 0, pl.h/2, 0, false);
  plant.traverse(o => { if (o.isMesh && !o.userData.ignoreRaycast) blocking.push(o); });
  // Refresh the shared studio finishes in place. A theme change must not
  // discard the pick queue, hinge position or the partly cleaned surface.
  function recolor() {
    plaster.color.copy(mix('--scene-wall','--scene-wall-cap',.46)).multiply(new THREE.Color(1.08,1.05,1.02));
    trim.color.copy(color('--scene-wall-cap'));
    shade.color.copy(color('--scene-baseboard'));
    paper.color.copy(color('--box'));
    bone.color.copy(color('--scene-shell'));
    clay.color.copy(mix('--scene-pot','--scene-oak-light',.21));
    timber.color.copy(mix('--scene-oak','--scene-oak-dark',.32));
    edge.color.copy(mix('--scene-oak','--scene-oak-light',.36));
    for (const [material,map] of [[back,rearPaint()],[floorHit.material,wood(css,fl,light)],[woodTop,wood(css)]]) {
      material.map.dispose();
      material.map = map;
    }
  }
  return { root, floorHit, blocking, table, plant, recolor,
    parts: { mesh, box, block, taper, contact, finish, color, mix, bone, paper, timber, edge, trim, shade, woodTop } };
}
