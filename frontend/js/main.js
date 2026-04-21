// frontend/js/main.js

// === CONFIG ===
const API_BASE = 'backend/api/';

// === LOADER ===
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader')?.classList.add('hidden');
    }, 600);
});

// === CUSTOM CURSOR ===
const cursor = document.getElementById('cursor');
if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// === TYPEWRITER EFFECT ===
const words = ['Developer', 'Designer', 'Creator', 'Innovator'];
let wIdx = 0, cIdx = 0, isDeleting = false;
const typeEl = document.getElementById('typewriter');

function typeLoop() {
    if (!typeEl) return;
    const current = words[wIdx];
    typeEl.textContent = isDeleting 
        ? current.substring(0, cIdx--) 
        : current.substring(0, cIdx++);
    
    let speed = isDeleting ? 50 : 100;
    if (!isDeleting && cIdx > current.length) {
        speed = 2000; isDeleting = true;
    } else if (isDeleting && cIdx < 1) {
        isDeleting = false;
        wIdx = (wIdx + 1) % words.length;
        speed = 500;
    }
    setTimeout(typeLoop, speed);
}
typeLoop();

// === NAVBAR SCROLL ===
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 50);
});

// === HAMBURGER MENU ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks?.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger?.classList.remove('active');
    navLinks?.classList.remove('open');
}));

// === SCROLL REVEAL ===
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            const fill = entry.target.querySelector('.skill-fill');
            if (fill) {
                setTimeout(() => {
                    fill.style.width = fill.dataset.width + '%';
                }, 200);
            }
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// === 3D TILT EFFECT ===
document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width/2) / 12;
        const y = (e.clientY - rect.top - rect.height/2) / 12;
        card.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// === CONTACT FORM ===
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const formMessage = document.getElementById('formMessage');
        const originalText = btn.innerHTML;
        
        btn.disabled = true;
        btn.innerHTML = '⏳ Mengirim...';
        formMessage.className = 'form-message';
        formMessage.textContent = '';
        
        try {
            const formData = new FormData(contactForm);
            const res = await fetch(API_BASE + 'send_message.php', {
                method: 'POST', body: formData
            });
            const data = await res.json();
            
            if (data.success) {
                formMessage.classList.add('success');
                formMessage.textContent = data.message;
                contactForm.reset();
            } else {
                throw new Error(data.errors?.join(', ') || 'Gagal mengirim');
            }
        } catch (err) {
            formMessage.classList.add('error');
            formMessage.textContent = 'Error: ' + err.message;
        } finally {
            btn.disabled = false;
            btn.innerHTML = originalText;
            setTimeout(() => {
                formMessage.className = 'form-message';
                formMessage.textContent = '';
            }, 5000);
        }
    });
}

// === THREE.JS 3D BACKGROUND ===
const canvas = document.getElementById('three-canvas');
if (canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Particles
    const particleCount = 1200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Cari bagian ini di main.js dan ganti dengan kode di bawah:
    for (let i = 0; i < particleCount; i++) {
    // ... posisi partikel sama ...
    
    // Di dalam loop for particleCount:
    for (let i = 0; i < particleCount; i++) {
    positions[i*3] = (Math.random() - 0.5) * 80;
    positions[i*3+1] = (Math.random() - 0.5) * 80;
    positions[i*3+2] = (Math.random() - 0.5) * 80;
    
    // Warna: Blue, Cyan, atau Purple
    const colorChoice = Math.random();
    if (colorChoice < 0.33) {
        // Blue: #3b82f6
        colors[i*3] = 0.23; colors[i*3+1] = 0.51; colors[i*3+2] = 0.96;
    } else if (colorChoice < 0.66) {
        // Cyan: #06b6d4
        colors[i*3] = 0.02; colors[i*3+1] = 0.71; colors[i*3+2] = 0.83;
    } else {
        // Purple: #8b5cf6
        colors[i*3] = 0.55; colors[i*3+1] = 0.36; colors[i*3+2] = 0.96;
    }
}
}

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
        size: 0.15, vertexColors: true, transparent: true,
        opacity: 0.85, blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Wireframe shapes
    const shapes = [];
    const geometries = [
        new THREE.IcosahedronGeometry(1, 0),
        new THREE.OctahedronGeometry(1, 0),
        new THREE.TetrahedronGeometry(1, 0)
    ];

    for (let i = 0; i < 12; i++) {
        const geo = geometries[Math.floor(Math.random() * geometries.length)];
        const mat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(0, 1, 0.5),
            wireframe: true, transparent: true, opacity: 0.12
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(
            (Math.random()-0.5)*50, (Math.random()-0.5)*50, (Math.random()-0.5)*30
        );
        mesh.scale.setScalar(Math.random() * 2 + 0.5);
        mesh.userData = { rotSpeed: { x: (Math.random()-0.5)*0.008, y: (Math.random()-0.5)*0.008 } };
        shapes.push(mesh);
        scene.add(mesh);
    }

    // Mouse interaction
    let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function animate() {
        requestAnimationFrame(animate);
        const elapsed = Date.now() * 0.001;
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;
        camera.position.x = targetX * 4;
        camera.position.y = -targetY * 4;
        camera.lookAt(scene.position);
        particles.rotation.y = elapsed * 0.025;
        particles.rotation.x = elapsed * 0.01;
        shapes.forEach(shape => {
            shape.rotation.x += shape.userData.rotSpeed.x;
            shape.rotation.y += shape.userData.rotSpeed.y;
        });
        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});