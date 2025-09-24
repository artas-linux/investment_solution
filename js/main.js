document.addEventListener('DOMContentLoaded', function() {
    const contactLink = document.getElementById('contact-link');
    const contactPlaceholder = document.getElementById('contact-placeholder');

    if (contactLink && contactPlaceholder) {
        contactLink.addEventListener('click', function(event) {
            event.preventDefault();
            
            fetch('components/contact.html')
                .then(response => response.text())
                .then(data => {
                    contactPlaceholder.innerHTML = data;
                    contactPlaceholder.scrollIntoView({ behavior: 'smooth' });
                })
                .catch(error => console.error('Error loading contact form:', error));
        });
    }

    // Three.js animation
    const container = document.getElementById('hero-animation-container');
    if (container) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        container.appendChild(renderer.domElement);

        const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
        const material = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.7, roughness: 0.4 });
        const torusKnot = new THREE.Mesh(geometry, material);
        scene.add(torusKnot);

        const pointLight = new THREE.PointLight(0xffffff);
        pointLight.position.set(20, 20, 20);
        scene.add(pointLight);

        const ambientLight = new THREE.AmbientLight(0x404040);
        scene.add(ambientLight);

        camera.position.z = 30;

        function animate() {
            requestAnimationFrame(animate);
            torusKnot.rotation.x += 0.005;
            torusKnot.rotation.y += 0.005;
            renderer.render(scene, camera);
        }

        animate();

        window.addEventListener('resize', () => {
            renderer.setSize(window.innerWidth, window.innerHeight);
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
        });
    }
});
