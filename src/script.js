import * as THREE from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

camera.position.z = 5;

// camera.position.x = 1;
// camera.position.y = 2;

// renderer.render(scene, camera);
let direction = -1;
function animate(time) {
  cube.rotation.x = time / 2000;
  cube.rotation.y = time / 1000;

  cube.position.x = cube.position.x + 0.003 * direction;
  cube.position.y = cube.position.y + 0.002 * direction;

  if (Math.abs(cube.position.x) > 1.5 || Math.abs(cube.position.y) > 5)
    direction *= -1;

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
