import * as THREE from "three";

const canvas = document.querySelector("#pet-canvas");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
camera.position.set(0, 0.12, 6.4);

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
  powerPreference: "low-power"
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

scene.add(new THREE.HemisphereLight(0xfff4df, 0x9b6b55, 2.2));

const keyLight = new THREE.DirectionalLight(0xfff5e8, 3.2);
keyLight.position.set(-3, 5, 6);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xffba78, 1.4);
fillLight.position.set(4, 1, 3);
scene.add(fillLight);

const sphereGeometry = new THREE.SphereGeometry(1, 32, 24);
const catEarGeometry = new THREE.ConeGeometry(0.31, 0.63, 8);
const bunnyEarGeometry = new THREE.ConeGeometry(0.2, 0.76, 8);
const furStrandGeometry = new THREE.ConeGeometry(1, 1, 3);
const sharedGeometries = new Set([sphereGeometry, catEarGeometry, bunnyEarGeometry, furStrandGeometry]);
const cocoa = new THREE.MeshStandardMaterial({ color: 0x604331, roughness: 0.62 });
const highlight = new THREE.MeshBasicMaterial({ color: 0xffffff });
const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xfff8ed, roughness: 0.32 });
const furTextureCanvas = document.createElement("canvas");
furTextureCanvas.width = 256;
furTextureCanvas.height = 256;
const furTextureContext = furTextureCanvas.getContext("2d");
furTextureContext.fillStyle = "#ffffff";
furTextureContext.fillRect(0, 0, 256, 256);
for (let strand = 0; strand < 1100; strand += 1) {
  const x = Math.random() * 256;
  const y = Math.random() * 256;
  furTextureContext.strokeStyle = `rgba(105, 76, 51, ${0.015 + Math.random() * 0.035})`;
  furTextureContext.lineWidth = 0.4 + Math.random() * 0.6;
  furTextureContext.beginPath();
  furTextureContext.moveTo(x, y);
  furTextureContext.quadraticCurveTo(
    x + Math.random() * 3 - 1.5,
    y + 3,
    x + Math.random() * 4 - 2,
    y + 5 + Math.random() * 4
  );
  furTextureContext.stroke();
}
const furTexture = new THREE.CanvasTexture(furTextureCanvas);
furTexture.colorSpace = THREE.SRGBColorSpace;
furTexture.wrapS = THREE.RepeatWrapping;
furTexture.wrapT = THREE.RepeatWrapping;
const shadowCanvas = document.createElement("canvas");
shadowCanvas.width = 128;
shadowCanvas.height = 128;
const shadowContext = shadowCanvas.getContext("2d");
const shadowGradient = shadowContext.createRadialGradient(64, 64, 8, 64, 64, 64);
shadowGradient.addColorStop(0, "rgba(77, 48, 34, 0.34)");
shadowGradient.addColorStop(0.55, "rgba(77, 48, 34, 0.16)");
shadowGradient.addColorStop(1, "rgba(77, 48, 34, 0)");
shadowContext.fillStyle = shadowGradient;
shadowContext.fillRect(0, 0, 128, 128);
const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
shadowTexture.colorSpace = THREE.SRGBColorSpace;
const shadowMaterial = new THREE.MeshBasicMaterial({
  map: shadowTexture,
  transparent: true,
  opacity: 0.9,
  depthWrite: false
});

function createFurMaterial(color) {
  return new THREE.MeshPhysicalMaterial({
    color,
    map: furTexture,
    roughness: 0.88,
    sheen: 0.45,
    sheenRoughness: 0.92,
    sheenColor: new THREE.Color(color).multiplyScalar(1.12)
  });
}

function createFiberMaterial(color) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color).multiplyScalar(0.92),
    roughness: 1
  });
}

const coats = {
  cat: {
    fur: createFurMaterial(0xd38a4b),
    fiber: createFiberMaterial(0xd38a4b),
    belly: createFurMaterial(0xf0e3d1),
    innerEar: new THREE.MeshStandardMaterial({ color: 0xc98a86, roughness: 0.76 }),
    nose: new THREE.MeshStandardMaterial({ color: 0xb97672, roughness: 0.5 })
  },
  bunny: {
    fur: createFurMaterial(0xf2e5d1),
    fiber: createFiberMaterial(0xf2e5d1),
    belly: createFurMaterial(0xfff4e3),
    innerEar: new THREE.MeshStandardMaterial({ color: 0xe8999b, roughness: 0.72 }),
    nose: new THREE.MeshStandardMaterial({ color: 0xe99398, roughness: 0.5 })
  },
  dog: {
    fur: createFurMaterial(0xd79a5e),
    fiber: createFiberMaterial(0xd79a5e),
    belly: createFurMaterial(0xf3ddbd),
    innerEar: new THREE.MeshStandardMaterial({ color: 0xb97858, roughness: 0.76 }),
    nose: new THREE.MeshStandardMaterial({ color: 0x59463c, roughness: 0.48 })
  }
};

function addSphere(parent, material, position, scale) {
  const mesh = new THREE.Mesh(sphereGeometry, material);
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addCurve(parent, points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, radius, 6, false), material);
  parent.add(mesh);
  return mesh;
}

function addFur(parent, center, radii, material, count) {
  const strands = new THREE.InstancedMesh(furStrandGeometry, material, count);
  const position = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const rotation = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const matrix = new THREE.Matrix4();
  const up = new THREE.Vector3(0, 1, 0);

  for (let index = 0; index < count; index += 1) {
    const vertical = Math.random() * 2 - 1;
    const angle = Math.random() * Math.PI * 2;
    const horizontal = Math.sqrt(1 - vertical * vertical);
    const x = horizontal * Math.cos(angle);
    const z = horizontal * Math.sin(angle);
    normal.set(x / radii[0], vertical / radii[1], z / radii[2]).normalize();
    position.set(
      center[0] + x * radii[0],
      center[1] + vertical * radii[1],
      center[2] + z * radii[2]
    ).addScaledVector(normal, 0.012);
    rotation.setFromUnitVectors(up, normal);
    scale.set(0.0012 + Math.random() * 0.0008, 0.012 + Math.random() * 0.016, 0.0012 + Math.random() * 0.0008);
    matrix.compose(position, rotation, scale);
    strands.setMatrixAt(index, matrix);
  }
  strands.instanceMatrix.needsUpdate = true;
  strands.frustumCulled = false;
  parent.add(strands);
  return strands;
}

function createPet(style) {
  const coat = coats[style];
  const root = new THREE.Group();
  root.position.y = -0.07;

  const body = new THREE.Group();
  root.add(body);
  const bodyRadii = style === "cat" ? [0.66, 0.86, 0.46] : [0.75, 0.84, 0.6];
  addSphere(body, coat.fur, [0, -0.56, 0], bodyRadii);
  addFur(body, [0, -0.56, 0], bodyRadii, coat.fiber, style === "cat" ? 1300 : 700);
  if (style === "cat") {
    addSphere(body, coat.fur, [0, -0.12, 0.03], [0.4, 0.5, 0.38]);
    addSphere(body, coat.belly, [0, -0.32, 0.4], [0.28, 0.4, 0.08]);
  } else {
    addSphere(body, coat.belly, [0, -0.68, 0.51], [0.46, 0.55, 0.12]);
  }

  const paws = [];
  if (style === "cat") {
    for (const side of [-1, 1]) {
      addSphere(body, coat.fur, [side * 0.38, -0.83, -0.08], [0.24, 0.37, 0.28]);
      const leg = new THREE.Group();
      leg.position.set(side * 0.27, -0.83, 0.42);
      body.add(leg);
      addSphere(leg, coat.fur, [0, -0.2, 0], [0.14, 0.35, 0.15]);
      const paw = addSphere(leg, coat.belly, [0, -0.48, 0.06], [0.16, 0.12, 0.2]);
      paws.push({ mesh: leg, side });
      for (const toe of [-1, 0, 1]) {
        addCurve(
          leg,
          [[toe * 0.055, -0.45, 0.235], [toe * 0.055, -0.51, 0.23]],
          0.006,
          coat.innerEar
        );
      }
      addFur(leg, [0, -0.2, 0], [0.14, 0.35, 0.15], coat.fiber, 80);
      paw.castShadow = true;

      const rearLowerLeg = addSphere(body, coat.fur, [side * 0.45, -1.1, 0.12], [0.15, 0.29, 0.15]);
      const rearPaw = addSphere(body, coat.belly, [side * 0.45, -1.34, 0.2], [0.17, 0.11, 0.19]);
      rearLowerLeg.castShadow = true;
      rearPaw.castShadow = true;
    }
  } else {
    for (const x of [-0.43, 0.43]) {
      const paw = addSphere(body, coat.belly, [x, -1.12, 0.13], [0.3, 0.19, 0.34]);
      paw.rotation.z = x < 0 ? -0.12 : 0.12;
      paws.push({ mesh: paw, side: x < 0 ? -1 : 1 });
    }
  }

  const head = new THREE.Group();
  head.position.set(0, style === "cat" ? 0.41 : 0.37, 0.04);
  root.add(head);
  const headRadii = style === "cat" ? [0.65, 0.54, 0.49] : [0.91, 0.76, 0.68];
  addSphere(head, coat.fur, [0, 0, 0], headRadii);
  addFur(head, [0, 0, 0], headRadii, coat.fiber, style === "cat" ? 1100 : 600);

  const ears = [];
  for (const side of [-1, 1]) {
    if (style === "cat") {
      const earPivot = new THREE.Group();
      earPivot.position.set(side * 0.59, 0.31, -0.03);
      head.add(earPivot);
      const ear = new THREE.Mesh(catEarGeometry, coat.fur);
      ear.position.set(0, 0.28, 0);
      ear.rotation.z = -side * 0.2;
      ear.rotation.y = Math.PI / 4;
      ear.scale.set(1, 1, 0.58);
      ear.castShadow = true;
      earPivot.add(ear);

      const earCenter = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 4), coat.innerEar);
      earCenter.position.set(0, 0.3, 0.105);
      earCenter.rotation.z = -side * 0.2;
      earCenter.rotation.y = Math.PI / 4;
      earCenter.scale.set(1, 1, 0.45);
      earPivot.add(earCenter);
      ears.push({ pivot: earPivot, side, floppy: false });
    } else if (style === "bunny") {
      const earPivot = new THREE.Group();
      earPivot.position.set(side * 0.43, 0.31, -0.03);
      head.add(earPivot);
      const ear = new THREE.Mesh(bunnyEarGeometry, coat.fur);
      ear.position.set(0, 0.38, 0);
      ear.rotation.z = -side * 0.13;
      ear.scale.set(0.85, 1, 0.7);
      ear.castShadow = true;
      earPivot.add(ear);

      const inner = addSphere(earPivot, coat.innerEar, [0, 0.39, 0.11], [0.09, 0.29, 0.035]);
      inner.rotation.z = -side * 0.13;
      ears.push({ pivot: earPivot, side, floppy: false });
    } else {
      const earPivot = new THREE.Group();
      earPivot.position.set(side * 0.63, 0.18, 0);
      head.add(earPivot);
      const ear = addSphere(earPivot, coat.fur, [side * 0.07, -0.1, 0.02], [0.22, 0.37, 0.16]);
      ear.rotation.z = -side * 0.42;
      const inner = addSphere(
        earPivot,
        coat.innerEar,
        [side * 0.07, -0.12, 0.16],
        [0.12, 0.25, 0.035]
      );
      inner.rotation.z = -side * 0.42;
      ears.push({ pivot: earPivot, side, floppy: true });
    }
  }

  if (style === "cat") {
    for (const side of [-1, 1]) {
      addSphere(head, coat.belly, [side * 0.14, -0.22, 0.48], [0.19, 0.14, 0.14]);
    }
    addSphere(head, coat.belly, [0, -0.08, 0.5], [0.25, 0.14, 0.08]);
  } else if (style === "dog") {
    for (const side of [-1, 1]) {
      addSphere(head, coat.belly, [side * 0.17, -0.24, 0.64], [0.29, 0.2, 0.18]);
    }
  } else {
    addSphere(head, coat.belly, [0, -0.23, 0.48], [0.49, 0.31, 0.28]);
  }

  const eyes = [];
  for (const x of [-0.34, 0.34]) {
    const eye = new THREE.Group();
    const eyeScale = style === "cat" ? 0.76 : 1;
    eye.position.set(x * (style === "cat" ? 0.82 : 0.93), style === "cat" ? 0.1 : 0.04, style === "cat" ? 0.43 : 0.625);
    head.add(eye);
    addSphere(eye, coat.innerEar, [0, 0, 0], [0.088 * eyeScale, 0.119 * eyeScale, 0.038]);
    addSphere(eye, eyeWhite, [0, 0, 0.018], [0.069 * eyeScale, 0.1 * eyeScale, 0.035]);
    addSphere(
      eye,
      cocoa,
      [0, -0.003, 0.047],
      style === "cat" ? [0.019, 0.059, 0.022] : [0.043, 0.071, 0.022]
    );
    addSphere(eye, highlight, [-0.014 * eyeScale, 0.033 * eyeScale, 0.067], [0.018 * eyeScale, 0.023 * eyeScale, 0.012]);
    addSphere(eye, highlight, [0.018 * eyeScale, -0.028 * eyeScale, 0.066], [0.008, 0.011, 0.008]);
    eyes.push(eye);
  }

  const noseY = style === "cat" ? -0.2 : style === "dog" ? -0.17 : -0.19;
  const noseZ = style === "cat" ? 0.68 : style === "dog" ? 0.81 : 0.76;
  if (style === "cat") {
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.07, 3), coat.nose);
    nose.position.set(0, noseY, noseZ);
    nose.rotation.z = Math.PI;
    head.add(nose);
  } else {
    addSphere(head, coat.nose, [0, noseY, noseZ], [0.082, 0.056, 0.045]);
  }
  addCurve(
    head,
    [[0, noseY - 0.04, noseZ], [0, -0.32, 0.76], [-0.08, -0.35, 0.74]],
    0.016,
    cocoa
  );
  addCurve(
    head,
    [[0, noseY - 0.04, noseZ], [0, -0.32, 0.76], [0.08, -0.35, 0.74]],
    0.016,
    cocoa
  );

  if (style === "cat") {
    for (const side of [-1, 1]) {
      for (const offset of [-0.04, 0.08, 0.2]) {
        addCurve(
          head,
          [
            [side * 0.38, -0.2 + offset, 0.54],
            [side * 0.59, -0.19 + offset, 0.49],
            [side * 0.72, -0.17 + offset, 0.42]
          ],
          0.009,
          cocoa
        );
      }
    }
    for (const side of [-1, 1]) {
      addCurve(
        head,
        [[side * 0.2, 0.52, 0.36], [side * 0.34, 0.57, 0.32], [side * 0.47, 0.51, 0.29]],
        0.025,
        coat.innerEar
      );
    }
  }

  const tailPivot = new THREE.Group();
  tailPivot.position.set(style === "cat" ? 0.4 : 0.51, style === "cat" ? -0.68 : -0.66, style === "cat" ? -0.3 : -0.37);
  body.add(tailPivot);
  if (style === "bunny") {
    addSphere(tailPivot, coat.belly, [0.08, 0.12, 0], [0.19, 0.19, 0.19]);
  } else if (style === "cat") {
    addCurve(
      tailPivot,
      [[0, 0, 0], [0.24, 0.05, 0], [0.48, 0.25, 0.02], [0.52, 0.56, 0.04], [0.34, 0.77, 0.04]],
      0.065,
      coat.fur
    );
    addSphere(tailPivot, coat.fur, [0.34, 0.77, 0.04], [0.065, 0.065, 0.065]);
  } else {
    addCurve(
      tailPivot,
      [[0, 0, 0], [0.34, -0.08, -0.05], [0.52, 0.14, 0], [0.41, 0.41, 0.02]],
      style === "dog" ? 0.13 : 0.095,
      coat.fur
    );
    addSphere(tailPivot, coat.fur, [0.41, 0.41, 0.02], [0.1, 0.1, 0.1]);
  }

  const floorShadow = new THREE.Mesh(new THREE.CircleGeometry(0.83, 48), shadowMaterial);
  floorShadow.raycast = () => {};
  floorShadow.rotation.x = -Math.PI / 2;
  floorShadow.position.set(0, -1.42, 0);
  floorShadow.scale.set(1.15, 0.52, 1);
  root.add(floorShadow);

  return { root, body, head, tailPivot, ears, eyes, paws };
}

const pets = [];
let selectedStyle = "cat";
let petCount = 1;

function rebuildPets() {
  for (const pet of pets) {
    scene.remove(pet.root);
    pet.root.traverse((object) => {
      if (object.geometry && !sharedGeometries.has(object.geometry)) {
        object.geometry.dispose();
      }
    });
  }
  pets.length = 0;

  const scale = petCount === 1 ? 1 : petCount === 2 ? 0.76 : 0.61;
  const spacing = petCount === 1 ? 0 : petCount === 2 ? 0.82 : 1.08;
  for (let index = 0; index < petCount; index += 1) {
    const pet = createPet(selectedStyle);
    pet.root.position.x = (index - (petCount - 1) / 2) * spacing;
    pet.root.scale.setScalar(scale);
    pet.phase = index * 1.2;
    pet.nextBlink = 1.5 + Math.random() * 2.5;
    pet.blink = 0;
    pet.jump = 0;
    pet.twitch = Math.random() * Math.PI * 2;
    scene.add(pet.root);
    pets.push(pet);
  }
}

rebuildPets();

window.petApp.onSettings((settings) => {
  if (!["cat", "bunny", "dog"].includes(settings.style) || ![1, 2, 3].includes(settings.count)) return;
  if (selectedStyle === settings.style && petCount === settings.count) return;
  selectedStyle = settings.style;
  petCount = settings.count;
  rebuildPets();
});

const press = {
  timer: null,
  startX: 0,
  startY: 0,
  active: false,
  dragging: false,
  hidden: false,
  pet: null
};
const longPressDelay = 750;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function petAtPoint(event) {
  const bounds = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects(pets.map((pet) => pet.root), true)[0];
  return hit ? pets.find((pet) => pet.root.getObjectById(hit.object.id)) : null;
}

canvas.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  const hitPet = petAtPoint(event);
  if (!hitPet) return;
  event.preventDefault();
  canvas.setPointerCapture(event.pointerId);
  press.startX = event.screenX;
  press.startY = event.screenY;
  press.active = true;
  press.dragging = false;
  press.hidden = false;
  press.pet = hitPet;
  press.timer = window.setTimeout(() => {
    press.hidden = true;
    document.querySelector("#pet-status").textContent = "正在隐藏桌面宠物";
    window.petApp.hide();
  }, longPressDelay);
});

canvas.addEventListener("pointermove", (event) => {
  const dx = event.screenX - press.startX;
  const dy = event.screenY - press.startY;
  if (press.active && !press.hidden && !press.dragging && dx * dx + dy * dy > 64) {
    window.clearTimeout(press.timer);
    press.timer = null;
    press.dragging = true;
    window.petApp.startDrag();
  }
  if (press.active && press.dragging) window.petApp.moveDrag();
  targetLook.x = (event.clientX / canvas.clientWidth - 0.5) * 0.24;
  targetLook.y = (event.clientY / canvas.clientHeight - 0.5) * -0.13;
});

function finishPointer(event) {
  if (!press.active) return;
  if (press.timer) window.clearTimeout(press.timer);
  press.timer = null;
  if (press.dragging) {
    window.petApp.endDrag();
  } else if (!press.hidden) {
    if (press.pet) press.pet.jump = 1;
  }
  press.active = false;
  press.dragging = false;
  press.pet = null;
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
}

canvas.addEventListener("pointerup", finishPointer);
canvas.addEventListener("pointercancel", finishPointer);
canvas.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  window.petApp.openMenu();
});

const clock = new THREE.Clock();
let animationFrame;
const targetLook = { x: 0, y: 0 };

function resize() {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

const resizeObserver = new ResizeObserver(resize);
resizeObserver.observe(canvas);
resize();

function animate() {
  animationFrame = requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;
  for (const pet of pets) {
    const motion = elapsed + pet.phase;
    pet.nextBlink -= delta;
    if (pet.nextBlink <= 0) {
      pet.blink = 1;
      pet.nextBlink = 2.2 + Math.random() * 3.2;
    }
    pet.blink = Math.max(0, pet.blink - delta * 9);
    for (const eye of pet.eyes) eye.scale.y = Math.max(0.08, 1 - pet.blink * 0.94);

    pet.jump = Math.max(0, pet.jump - delta * 2.1);
    const jumpHeight = Math.sin((1 - pet.jump) * Math.PI) * pet.jump * 0.65;
    pet.root.position.y = -0.07 + Math.sin(motion * 1.7) * 0.035 + jumpHeight;
    pet.body.scale.y = 1 + Math.sin(motion * 2.4) * 0.014;
    pet.body.position.y = Math.sin(motion * 2.4) * 0.012;
    pet.head.rotation.y += (Math.sin(motion * 0.65) * 0.07 + targetLook.x - pet.head.rotation.y) * delta * 2.5;
    pet.head.rotation.z = Math.sin(motion * 1.1) * 0.018 + targetLook.y;
    pet.tailPivot.rotation.x = Math.sin(motion * 2.1) * 0.3;
    pet.tailPivot.rotation.z = Math.sin(motion * 1.6) * 0.2;
    for (const ear of pet.ears) {
      const idle = Math.sin(motion * (ear.floppy ? 2.3 : 1.4) + pet.twitch) * (ear.floppy ? 0.04 : 0.025);
      const twitch = pet.nextBlink < 0.2 ? Math.sin(motion * 18) * 0.12 : 0;
      ear.pivot.rotation.z = -ear.side * (idle + twitch);
    }
    for (const paw of pet.paws) {
      paw.mesh.rotation.z =
        paw.side * (0.035 * Math.sin(motion * 1.8 + paw.side) + Math.max(0, pet.jump) * 0.16);
    }
  }
  renderer.render(scene, camera);
}

animate();

window.addEventListener("beforeunload", () => {
  cancelAnimationFrame(animationFrame);
  resizeObserver.disconnect();
  renderer.dispose();
  furTexture.dispose();
  shadowTexture.dispose();
  for (const geometry of sharedGeometries) geometry.dispose();
  for (const material of [...Object.values(coats).flatMap(Object.values), cocoa, highlight, eyeWhite, shadowMaterial]) {
    material.dispose();
  }
});
