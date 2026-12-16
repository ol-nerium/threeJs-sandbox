import * as THREE from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

camera.position.x = 1;
camera.position.y = 1;
camera.position.z = 5;

scene.add(camera);
// camera.lookAt(new THREE.Vector3(1, 1, 1));

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);

cube.position.y = 1.5;
cube.position.x = 1.5;
cube.scale.x = 2;
cube.scale.y = 0.05;

// camera.lookAt(cube.position);

scene.add(cube);

const axesHelper = new THREE.AxesHelper(3);
scene.add(axesHelper);

// renderer.render(scene, camera);

let direction = -1;
function animate(time) {
  cube.rotation.x = time / 2000;
  cube.rotation.y = time / 1000;

  // cube.position.x = cube.position.x + 0.003 * direction;
  // cube.position.y = cube.position.y + 0.002 * direction;

  // if (Math.abs(cube.position.x) > 1.5 || Math.abs(cube.position.y) > 5)
  //   direction *= -1;

  // camera.position.z += 0.05 * direction;
  // if (
  //   cube.position.distanceTo(camera.position) < 1 ||
  //   cube.position.distanceTo(camera.position) > 6
  // )
  //   direction *= -1;
  // console.log(cube.position.distanceTo(camera.position));
  // cube.position.normalize();

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// cube.rotation.reorder("YXZ");
// cube.rotation.x = Math.PI / 4;
// cube.rotation.y = Math.PI / 4;
// renderer.render(scene, camera);
