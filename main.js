// 1. Scene: holds everything we create in 3D
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // sky blue

// 2. Camera: our "eye" into the scene
const camera = new THREE.PerspectiveCamera(
  75, // field of view
  window.innerWidth / window.innerHeight, // aspect ratio
  0.1, // closest visible distance
  1000 // farthest visible distance
);
camera.position.set(0, 5, 10); // up 5, back 10
camera.lookAt(0, 0, 0);

// 3. Renderer: draws the scene onto a canvas on the page
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 4. Road: a flat grey rectangle lying on the ground
const roadGeometry = new THREE.PlaneGeometry(10, 200); // width, length
const roadMaterial = new THREE.MeshBasicMaterial({ color: 0x333333 });
const road = new THREE.Mesh(roadGeometry, roadMaterial);
road.rotation.x = -Math.PI / 2; // lay it flat
scene.add(road);

// Center dashes: many short white strips down the middle of the road
const dashGeometry = new THREE.PlaneGeometry(0.3, 3); // width, length
const dashMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });

for (let i = -95; i < 100; i += 8) {
  const dash = new THREE.Mesh(dashGeometry, dashMaterial);
  dash.rotation.x = -Math.PI / 2; // lay it flat
  dash.position.set(0, 0.01, i); // spaced along the road
  scene.add(dash);
}

// 5. Bike: a simple box standing in for the motorcycle
const bikeGeometry = new THREE.BoxGeometry(1, 1, 2); // width, height, length
const bikeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const bike = new THREE.Mesh(bikeGeometry, bikeMaterial);
bike.position.set(0, 0.5, 0); // sit it on top of the road
scene.add(bike);

// Touch input: track whether the forward/backward buttons are held down
const keysPressed = {};
const btnForward = document.getElementById('btn-forward');
const btnBackward = document.getElementById('btn-backward');
btnForward.addEventListener('touchstart', () => { keysPressed['ArrowUp'] = true; });
btnForward.addEventListener('touchend', () => { keysPressed['ArrowUp'] = false; });
btnBackward.addEventListener('touchstart', () => { keysPressed['ArrowDown'] = true; });
btnBackward.addEventListener('touchend', () => { keysPressed['ArrowDown'] = false; });
// 6. Animation loop: redraws the scene continuously
function animate() {
    camera.position.set(bike.position.x, 5, bike.position.z + 10);
  camera.lookAt(bike.position);
  requestAnimationFrame(animate);

  const speed = 0.1;
  if (keysPressed['ArrowUp']) {
    bike.position.z -= speed;
  }
  if (keysPressed['ArrowDown']) {
    bike.position.z += speed;
  }

  renderer.render(scene, camera);
}
animate();  camera.position.set(bike.position.x, 5, bike.position.z + 10);
  camera.lookAt(bike.position);