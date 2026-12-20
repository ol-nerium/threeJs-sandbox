import * as THREE from "three";
import gsap from "gsap";

const sizes = { width: 700, heigth: 700 };
const canvas = document.querySelector("canvas.webgl");

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });

const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.heigth,
  0.1,
  1000,
);
camera.position.z = 2;

const renderer = new THREE.WebGLRenderer({ canvas });

renderer.setSize(sizes.width, sizes.heigth);

////
// let time = Date.now();
// const animate = () => {
//   const currentTime = Date.now();
//   const delta = currentTime - time;
//   time = currentTime;

//   cube.rotation.y += 0.001 * delta;

//   renderer.render(scene, camera);
//   requestAnimationFrame(animate);
// };
// animate();

////
// const timer = new THREE.Timer();
// timer.connect(document);
// const animate = () => {
//   // Timer
//   timer.update();
//   const elapsedTime = timer.getElapsed();
//   console.log(elapsedTime);

//   cube.position.x = Math.sin(elapsedTime) / 2;
//   cube.position.y = Math.cos(elapsedTime) / 2;

//   cube.rotation.x = Math.sin(elapsedTime) * Math.PI;
//   cube.rotation.y = Math.cos(elapsedTime) * Math.PI;

//   renderer.render(scene, camera);
//   requestAnimationFrame(animate);
// };
// animate();

console.log(gsap);
gsap.to(cube.position, { duration: 1, delay: 1, x: 2 });
gsap.to(cube.position, { duration: 1, delay: 2, x: 0 });
gsap.to(cube.position, { duration: 1, delay: 3, y: 2 });
gsap.to(cube.position, { duration: 1, delay: 4, y: 0 });
gsap.to(cube.rotation, { duration: 2, delay: 5, y: Math.PI });
gsap.to(cube.rotation, { duration: 2, delay: 7, x: Math.PI });
gsap.to(cube.scale, { duration: 5, delay: 9, x: 2, y: 2 });
gsap.to(cube.scale, { duration: 5, delay: 14, x: 1, y: 1 });

const animate = () => {
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
};
animate();
