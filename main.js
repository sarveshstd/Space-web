// Three.js 3D Interactive Universe Website
// Using Three.js, WebGL, GSAP for smooth animations

// Scene setup
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x000000, 50, 200); // Subtle galaxy fog

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 30);

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000);

// OrbitControls for drag/swipe
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enableZoom = false; // We'll handle zoom with scroll

// Raycaster for interactions
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// Texture loader
const textureLoader = new THREE.TextureLoader();

// Available textures
const texturePaths = [
    'assets/images/tvk.jpg',
    'assets/images/tvk 2.jpg',
    'assets/images/tvk img 2.jpg',
    'assets/images/tvk img 3.jpg',
    'assets/images/tvk img 4.jpg',
    'assets/images/tvk img 5.jpg',
    'assets/images/tvk img 6.jpg',
    'assets/images/tvk img 7.jpg',
    'assets/images/tvk img 8.jpg',
    'assets/images/tvk img 9.jpg',
    'assets/images/tvk img 10.jpg'
];

// Planets data
const planets = [];
const planetData = [
    { name: 'About', color: 0xffff00, position: [10, 0, 0], content: 'This is the About section. Here you can find information about me.' },
    { name: 'Projects', color: 0xff0000, position: [0, 10, 0], content: 'This is the Projects section. Showcase of my work.' },
    { name: 'Skills', color: 0xffff00, position: [-10, 0, 0], content: 'This is the Skills section. List of my technical skills.' },
    { name: 'Contact', color: 0xff0000, position: [0, -10, 0], content: 'This is the Contact section. How to reach me.' }
];

// Create planets with colors
planetData.forEach(data => {
    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.MeshBasicMaterial({ color: data.color });
    const planet = new THREE.Mesh(geometry, material);
    planet.position.set(...data.position);
    planet.userData = data;
    scene.add(planet);
    planets.push(planet);
});

// Floating images
const floatingImages = [];
texturePaths.forEach(path => {
    const texture = textureLoader.load(path);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 0.3 });
    const image = new THREE.Mesh(geometry, material);
    image.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100
    );
    scene.add(image);
    floatingImages.push(image);
});

// Starfield using BufferGeometry
const starGeometry = new THREE.BufferGeometry();
const starCount = 1000;
const positions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 400;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 400;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 400;
}
starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.5 });
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// Floating particles
const particleGeometry = new THREE.BufferGeometry();
const particleCount = 500;
const particlePositions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 200;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 200;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 200;
}
particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
const particleMaterial = new THREE.PointsMaterial({ color: 0x888888, size: 0.1 });
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// Shooting stars
const shootingStars = [];
function createShootingStar() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(2 * 3);
    positions[0] = (Math.random() - 0.5) * 400;
    positions[1] = (Math.random() - 0.5) * 400;
    positions[2] = (Math.random() - 0.5) * 400;
    positions[3] = positions[0] + (Math.random() - 0.5) * 50;
    positions[4] = positions[1] + (Math.random() - 0.5) * 50;
    positions[5] = positions[2] + (Math.random() - 0.5) * 50;
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.LineBasicMaterial({ color: 0xffffff });
    const line = new THREE.Line(geometry, material);
    scene.add(line);
    shootingStars.push(line);
    setTimeout(() => {
        scene.remove(line);
        shootingStars.splice(shootingStars.indexOf(line), 1);
    }, 2000);
}
setInterval(createShootingStar, 5000); // Every 5 seconds

// Event listeners
window.addEventListener('resize', onWindowResize);
window.addEventListener('mousemove', onMouseMove);
window.addEventListener('click', onMouseClick);
window.addEventListener('wheel', onMouseWheel);

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planets);
    planets.forEach(planet => {
        if (intersects.length > 0 && intersects[0].object === planet) {
            planet.material.emissive.setHex(0x222222); // Glow effect
        } else {
            planet.material.emissive.setHex(0x000000);
        }
    });
}

function onMouseClick(event) {
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planets);
    if (intersects.length > 0) {
        const planet = intersects[0].object;
        // Zoom to planet
        gsap.to(camera.position, {
            x: planet.position.x,
            y: planet.position.y,
            z: planet.position.z + 5,
            duration: 2,
            ease: "power2.inOut"
        });
        // Show panel
        const panel = document.getElementById('content-panel');
        document.getElementById('panel-title').textContent = planet.userData.name;
        document.getElementById('panel-text').textContent = planet.userData.content;
        panel.classList.remove('hidden');
    }
}

function onMouseWheel(event) {
    const zoomSpeed = 0.1;
    camera.position.z += event.deltaY * zoomSpeed;
    camera.position.z = Math.max(5, Math.min(100, camera.position.z)); // Clamp zoom
}

// Close panel
document.getElementById('close-panel').addEventListener('click', () => {
    document.getElementById('content-panel').classList.add('hidden');
    // Zoom out
    gsap.to(camera.position, { x: 0, y: 0, z: 30, duration: 2, ease: "power2.inOut" });
});

// Background Music
const music = document.getElementById('background-music');
const musicToggle = document.getElementById('music-toggle');
const autoplayOverlay = document.getElementById('autoplay-overlay');

let musicStarted = false;

// Function to start music with fade in
function startMusic() {
    if (!musicStarted) {
        music.volume = 0;
        music.play().then(() => {
            musicStarted = true;
            // Fade in over 2 seconds
            gsap.to(music, { volume: 0.3, duration: 2 });
            musicToggle.classList.remove('paused');
            autoplayOverlay.style.display = 'none';
        }).catch(error => {
            console.log('Autoplay blocked:', error);
            autoplayOverlay.style.display = 'flex';
        });
    }
}

// Try to auto-play on page load
window.addEventListener('load', () => {
    startMusic();
});

// Handle overlay click to start music
autoplayOverlay.addEventListener('click', () => {
    startMusic();
});

// Music toggle button
musicToggle.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        musicToggle.classList.remove('paused');
    } else {
        music.pause();
        musicToggle.classList.add('paused');
    }
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate planets slowly
    planets.forEach((planet, index) => {
        planet.rotation.y += 0.01;
        // Orbit
        const angle = Date.now() * 0.001 + index * Math.PI / 2;
        planet.position.x = Math.cos(angle) * 10;
        planet.position.z = Math.sin(angle) * 10;
    });

    // Rotate stars and particles
    stars.rotation.y += 0.0005;
    particles.rotation.y += 0.0002;

    // Rotate floating images
    floatingImages.forEach((image, index) => {
        image.rotation.y += 0.005;
        image.rotation.x += 0.002;
    });

    controls.update();
    renderer.render(scene, camera);
}
animate();
