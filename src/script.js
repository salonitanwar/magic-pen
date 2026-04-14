let scene, camera, renderer, penGroup, material, nibMaterial;
const song = document.getElementById('mySong');

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 4;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    // Realistic Pen Group (Body + Nib + Cap)
    penGroup = new THREE.Group();

    // 1. Pen Body
    const bodyGeom = new THREE.CylinderGeometry(0.08, 0.08, 2.5, 32);
    material = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.9, roughness: 0.1 });
    const body = new THREE.Mesh(bodyGeom, material);

    // 2. Pen Nib (Nook)
    const nibGeom = new THREE.CylinderGeometry(0.08, 0.005, 0.4, 32);
    nibMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc });
    const nib = new THREE.Mesh(nibGeom, nibMaterial);
    nib.position.y = -1.45;

    // 3. Pen Clip/Cap Detail
    const clipGeom = new THREE.BoxGeometry(0.02, 0.8, 0.1);
    const clip = new THREE.Mesh(clipGeom, material);
    clip.position.set(0.1, 0.8, 0);

    penGroup.add(body, nib, clip);
    penGroup.rotation.z = Math.PI / 6; 
    scene.add(penGroup);

    // Lights
    const light1 = new THREE.PointLight(0xffffff, 1);
    light1.position.set(2, 5, 3);
    scene.add(light1);
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));

    autoChangeDesign(); // Start Auto Design Switch
    animate();
}

// Automatic Style Change (Har 5 second mein)
const colors = [0x00f2ff, 0xffd700, 0xff0055, 0x00ff44, 0xffffff];
let index = 0;

function autoChangeDesign() {
    setInterval(() => {
        let nextColor = colors[index % colors.length];
        material.color.setHex(nextColor);
        material.emissive.setHex(nextColor);
        material.emissiveIntensity = 0.4;
        index++;
    }, 5000);
}

// Music and Writing Logic
const input = document.getElementById('userInput');
const output = document.getElementById('output-text');

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        output.innerText = input.value;
        output.classList.add('show-text');
        
        // Music Play
        song.play();

        // Writing Animation
        writeAnim();
        
        input.value = '';
        setTimeout(() => output.classList.remove('show-text'), 4000);
    }
});

function writeAnim() {
    let start = Date.now();
    function step() {
        let time = (Date.now() - start) * 0.005;
        if (time < 10) {
            penGroup.position.x = Math.sin(time * 2) * 0.5;
            penGroup.position.y = Math.cos(time * 3) * 0.2;
            requestAnimationFrame(step);
        } else {
            penGroup.position.set(0, 0, 0);
            song.pause(); // Likhna band toh gaana band (Optional)
            song.currentTime = 0;
        }
    }
    step();
}

function animate() {
    requestAnimationFrame(animate);
    penGroup.rotation.y += 0.02; 
    renderer.render(scene, camera);
}

init();