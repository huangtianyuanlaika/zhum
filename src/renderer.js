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
const catEarGeometry = new THREE.ConeGeometry(0.31, 0.63, 4);
const bunnyEarGeometry = new THREE.ConeGeometry(0.2, 0.76, 8);
const sharedGeometries = new Set([sphereGeometry, catEarGeometry, bunnyEarGeometry]);
const cocoa = new THREE.MeshStandardMaterial({ color: 0x604331, roughness: 0.62 });
const highlight = new THREE.MeshBasicMaterial({ color: 0xffffff });
const shadowMaterial = new THREE.MeshBasicMaterial({
  color: 0xaa754d,
  transparent: true,
  opacity: 0.13,
  depthWrite: false
});

const coats = {
  cat: {
    fur: new THREE.MeshStandardMaterial({ color: 0xffd18c, roughness: 0.72 }),
    belly: new THREE.MeshStandardMaterial({ color: 0xffe6bd, roughness: 0.66 }),
    innerEar: new THREE.MeshStandardMaterial({ color: 0xf29a83, roughness: 0.76 }),
    nose: new THREE.MeshStandardMaterial({ color: 0xed928a, roughness: 0.5 })
  },
  bunny: {
    fur: new THREE.MeshStandardMaterial({ color: 0xf2e5d1, roughness: 0.75 }),
    belly: new THREE.MeshStandardMaterial({ color: 0xfff4e3, roughness: 0.68 }),
    innerEar: new THREE.MeshStandardMaterial({ color: 0xe8999b, roughness: 0.72 }),
    nose: new THREE.MeshStandardMaterial({ color: 0xe99398, roughness: 0.5 })
  },
  dog: {
    fur: new THREE.MeshStandardMaterial({ color: 0xd79a5e, roughness: 0.76 }),
    belly: new THREE.MeshStandardMaterial({ color: 0xf3ddbd, roughness: 0.68 }),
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

function createPet(style) {
  const coat = coats[style];
  const root = new THREE.Group();
  root.position.y = -0.07;

  const body = new THREE.Group();
  root.add(body);
  addSphere(body, coat.fur, [0, -0.56, 0], [0.75, 0.84, 0.6]);
  addSphere(body, coat.belly, [0, -0.68, 0.51], [0.46, 0.55, 0.12]);
  for (const x of [-0.43, 0.43]) {
    const paw = addSphere(body, coat.belly, [x, -1.12, 0.13], [0.3, 0.19, 0.34]);
    paw.rotation.z = x < 0 ? -0.12 : 0.12;
  }

  const head = new THREE.Group();
  head.position.set(0, 0.37, 0.04);
  root.add(head);
  addSphere(head, coat.fur, [0, 0, 0], [0.91, 0.76, 0.68]);

  for (const side of [-1, 1]) {
    if (style === "cat") {
      const ear = new THREE.Mesh(catEarGeometry, coat.fur);
      ear.position.set(side * 0.59, 0.59, -0.03);
      ear.rotation.z = -side * 0.2;
      ear.rotation.y = Math.PI / 4;
      ear.scale.set(1, 1, 0.58);
      ear.castShadow = true;
      head.add(ear);

      const earCenter = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 4), coat.innerEar);
      earCenter.position.set(side * 0.59, 0.62, 0.115);
      earCenter.rotation.z = -side * 0.2;
      earCenter.rotation.y = Math.PI / 4;
      earCenter.scale.set(1, 1, 0.45);
      head.add(earCenter);
    } else if (style === "bunny") {
      const ear = new THREE.Mesh(bunnyEarGeometry, coat.fur);
      ear.position.set(side * 0.43, 0.78, -0.03);
      ear.rotation.z = -side * 0.13;
      ear.scale.set(0.85, 1, 0.7);
      ear.castShadow = true;
      head.add(ear);

      const inner = addSphere(head, coat.innerEar, [side * 0.43, 0.79, 0.11], [0.09, 0.29, 0.035]);
      inner.rotation.z = -side * 0.13;
    } else {
      const ear = addSphere(
        head,
        coat.fur,
        [side * 0.68, 0.12, 0.02],
        [0.22, 0.37, 0.16]
      );
      ear.rotation.z = -side * 0.42;
      const inner = addSphere(
        head,
        coat.innerEar,
        [side * 0.68, 0.1, 0.16],
        [0.12, 0.25, 0.035]
      );
      inner.rotation.z = -side * 0.42;
    }
  }

  if (style === "dog") {
    addSphere(head, coat.belly, [-0.13, -0.24, 0.64], [0.27, 0.19, 0.17]);
    addSphere(head, coat.belly, [0.13, -0.24, 0.64], [0.27, 0.19, 0.17]);
  } else {
    addSphere(head, coat.belly, [0, -0.23, 0.48], [0.49, 0.31, 0.28]);
  }

  for (const x of [-0.34, 0.34]) {
    addSphere(head, cocoa, [x * 0.93, 0.04, 0.625], [0.063, 0.09, 0.042]);
    addSphere(head, highlight, [x * 0.93 - 0.018, 0.077, 0.665], [0.02, 0.027, 0.012]);
  }

  const noseY = style === "dog" ? -0.17 : -0.19;
  const noseZ = style === "dog" ? 0.81 : 0.76;
  addSphere(head, coat.nose, [0, noseY, noseZ], [0.082, 0.056, 0.045]);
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
      for (const offset of [-0.04, 0.08]) {
        addCurve(
          head,
          [
            [side * 0.44, -0.2 + offset, 0.61],
            [side * 0.67, -0.19 + offset, 0.61],
            [side * 0.83, -0.17 + offset, 0.58]
          ],
          0.009,
          cocoa
        );
      }
    }
  }

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0.51, -0.66, -0.37);
  body.add(tailPivot);
  if (style === "bunny") {
    addSphere(tailPivot, coat.belly, [0.08, 0.12, 0], [0.19, 0.19, 0.19]);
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
  floorShadow.rotation.x = -Math.PI / 2;
  floorShadow.position.set(0, -1.42, 0);
  floorShadow.scale.set(1.15, 0.52, 1);
  root.add(floorShadow);

  return { root, head, tailPivot };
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
    scene.add(pet.root);
    pets.push(pet);
  }
  document.querySelector("#pet-count-summary").textContent =
    `${petCount} 位小伙伴正在陪伴你`;
}

rebuildPets();

document.querySelectorAll(".style-choice").forEach((button) => {
  button.addEventListener("click", () => {
    if (selectedStyle === button.dataset.style) return;
    selectedStyle = button.dataset.style;
    document.querySelectorAll(".style-choice").forEach((choice) => {
      const selected = choice === button;
      choice.classList.toggle("is-selected", selected);
      choice.setAttribute("aria-pressed", String(selected));
    });
    rebuildPets();
  });
});

document.querySelectorAll(".count-choice").forEach((button) => {
  button.addEventListener("click", () => {
    const count = Number(button.dataset.count);
    if (petCount === count) return;
    petCount = count;
    document.querySelectorAll(".count-choice").forEach((choice) => {
      const selected = choice === button;
      choice.classList.toggle("is-selected", selected);
      choice.setAttribute("aria-pressed", String(selected));
    });
    rebuildPets();
  });
});

const message = document.querySelector("#pet-message");
const greetings = [
  "伸个懒腰，再继续加油吧。",
  "记得喝口水，休息一下哦。",
  "今天的你，也很棒呢！",
  "我会乖乖待在这里陪你。"
];
let greetingIndex = 0;
canvas.addEventListener("click", () => {
  greetingIndex = (greetingIndex + 1) % greetings.length;
  message.textContent = greetings[greetingIndex];
});

document.querySelector(".hide-button").addEventListener("click", () => {
  window.petApp.hide();
});

const clock = new THREE.Clock();
let animationFrame;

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
  const elapsed = clock.getElapsedTime();
  for (const pet of pets) {
    const motion = elapsed + pet.phase;
    pet.root.position.y = -0.07 + Math.sin(motion * 1.7) * 0.045;
    pet.head.rotation.y = Math.sin(motion * 0.65) * 0.1;
    pet.head.rotation.z = Math.sin(motion * 1.1) * 0.025;
    pet.tailPivot.rotation.x = Math.sin(motion * 2.1) * 0.26;
    pet.tailPivot.rotation.z = Math.sin(motion * 1.6) * 0.15;
  }
  renderer.render(scene, camera);
}

animate();

window.addEventListener("beforeunload", () => {
  cancelAnimationFrame(animationFrame);
  resizeObserver.disconnect();
  renderer.dispose();
});
