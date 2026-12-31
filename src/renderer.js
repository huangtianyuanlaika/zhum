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

const pet = new THREE.Group();
scene.add(pet);
pet.position.y = -0.07;

const cream = new THREE.MeshStandardMaterial({
  color: 0xffd18c,
  roughness: 0.72
});
const lightCream = new THREE.MeshStandardMaterial({
  color: 0xffe6bd,
  roughness: 0.66
});
const innerEar = new THREE.MeshStandardMaterial({
  color: 0xf29a83,
  roughness: 0.76
});
const cocoa = new THREE.MeshStandardMaterial({
  color: 0x604331,
  roughness: 0.62
});
const noseMaterial = new THREE.MeshStandardMaterial({
  color: 0xed928a,
  roughness: 0.5
});
const highlight = new THREE.MeshBasicMaterial({ color: 0xffffff });

const sphereGeometry = new THREE.SphereGeometry(1, 32, 24);

function addSphere(parent, material, position, scale) {
  const mesh = new THREE.Mesh(sphereGeometry, material);
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const body = new THREE.Group();
pet.add(body);
addSphere(body, cream, [0, -0.56, 0], [0.75, 0.84, 0.6]);
addSphere(body, lightCream, [0, -0.68, 0.51], [0.46, 0.55, 0.12]);

for (const x of [-0.43, 0.43]) {
  const paw = addSphere(body, lightCream, [x, -1.12, 0.13], [0.3, 0.19, 0.34]);
  paw.rotation.z = x < 0 ? -0.12 : 0.12;
}

const head = new THREE.Group();
head.position.set(0, 0.37, 0.04);
pet.add(head);
addSphere(head, cream, [0, 0, 0], [0.91, 0.76, 0.68]);

for (const x of [-0.59, 0.59]) {
  const ear = new THREE.Mesh(new THREE.ConeGeometry(0.31, 0.63, 4), cream);
  ear.position.set(x, 0.59, -0.03);
  ear.rotation.z = x < 0 ? 0.2 : -0.2;
  ear.rotation.y = Math.PI / 4;
  ear.scale.set(1, 1, 0.58);
  ear.castShadow = true;
  head.add(ear);

  const earCenter = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 4), innerEar);
  earCenter.position.set(x, 0.62, 0.115);
  earCenter.rotation.z = x < 0 ? 0.2 : -0.2;
  earCenter.rotation.y = Math.PI / 4;
  earCenter.scale.set(1, 1, 0.45);
  head.add(earCenter);
}

addSphere(head, lightCream, [0, -0.23, 0.48], [0.49, 0.31, 0.28]);
for (const x of [-0.34, 0.34]) {
  addSphere(head, innerEar, [x, -0.13, 0.65], [0.16, 0.1, 0.025]);
  addSphere(head, cocoa, [x * 0.93, 0.04, 0.625], [0.063, 0.09, 0.042]);
  addSphere(head, highlight, [x * 0.93 - 0.018, 0.077, 0.665], [0.02, 0.027, 0.012]);
}

addSphere(head, noseMaterial, [0, -0.19, 0.76], [0.082, 0.056, 0.045]);

function addCurve(parent, points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, radius, 6, false), material);
  parent.add(mesh);
  return mesh;
}

addCurve(head, [[0, -0.23, 0.76], [0, -0.32, 0.76], [-0.08, -0.35, 0.74]], 0.016, cocoa);
addCurve(head, [[0, -0.23, 0.76], [0, -0.32, 0.76], [0.08, -0.35, 0.74]], 0.016, cocoa);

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

const tailPivot = new THREE.Group();
tailPivot.position.set(0.51, -0.66, -0.37);
body.add(tailPivot);
addCurve(
  tailPivot,
  [[0, 0, 0], [0.34, -0.08, -0.05], [0.52, 0.14, 0], [0.41, 0.41, 0.02]],
  0.095,
  cream
);
addSphere(tailPivot, cream, [0.41, 0.41, 0.02], [0.1, 0.1, 0.1]);

const shadowMaterial = new THREE.MeshBasicMaterial({
  color: 0xaa754d,
  transparent: true,
  opacity: 0.13,
  depthWrite: false
});
const floorShadow = new THREE.Mesh(new THREE.CircleGeometry(0.83, 48), shadowMaterial);
floorShadow.rotation.x = -Math.PI / 2;
floorShadow.position.set(0, -1.42, 0);
floorShadow.scale.set(1.15, 0.52, 1);
pet.add(floorShadow);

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
  pet.position.y = -0.07 + Math.sin(elapsed * 1.7) * 0.045;
  head.rotation.y = Math.sin(elapsed * 0.65) * 0.1;
  head.rotation.z = Math.sin(elapsed * 1.1) * 0.025;
  tailPivot.rotation.x = Math.sin(elapsed * 2.1) * 0.26;
  tailPivot.rotation.z = Math.sin(elapsed * 1.6) * 0.15;
  renderer.render(scene, camera);
}

animate();

window.addEventListener("beforeunload", () => {
  cancelAnimationFrame(animationFrame);
  resizeObserver.disconnect();
  renderer.dispose();
});
