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

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

// const geometry = new THREE.BoxGeometry(1, 1, 1);
// const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
// const cube = new THREE.Mesh(geometry, material);

// cube.position.y = 1.5;
// cube.position.x = 1.5;
// cube.scale.x = 2;
// cube.scale.y = 0.05;

const group = new THREE.Group();
scene.add(group);

const cube1 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0x00ff00 }),
);
group.add(cube1);

const cube2 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0x0000ff }),
);
group.add(cube2);

const cube3 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xff0000 }),
);
group.add(cube3);

// scene.add(cube);

cube1.position.y = 1.5;
cube1.position.x = 1.5;
cube1.scale.x = 2;
cube1.scale.y = 0.05;

cube2.position.y = 0;
cube2.position.x = 0;
cube2.scale.x = 2;
cube2.scale.y = 0.05;

cube3.position.y = -1.5;
cube3.position.x = 1.5;
cube3.scale.x = 2;
cube3.scale.y = 0.05;

const axesHelper = new THREE.AxesHelper(3);
scene.add(axesHelper);

function animate(time) {
  // group.rotation.x = time / 2000;
  group.rotation.x = time / 1000;
  cube1.rotation.y = time / 1000;
  cube2.rotation.y = -time / 2000;
  cube3.rotation.y = time / 1000;

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// cube.rotation.reorder("YXZ");
// cube.rotation.x = Math.PI / 4;
// cube.rotation.y = Math.PI / 4;
// renderer.render(scene, camera);
