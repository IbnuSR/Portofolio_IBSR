/**
 * 🎨 PORTOFOLIO MAIN SCRIPT
 * Space Cosmic Theme - Blue/Cyan/Purple
 */

// === 🔄 LOADER ===
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader')?.classList.add('hidden');
    }, 600);
});

// === 🖱️ CUSTOM CURSOR ===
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

// === ⌨️ TYPEWRITER HERO (Nama/Role) ===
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

// === 📜 NAVBAR SCROLL EFFECT ===
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// === ☰ HAMBURGER MENU ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });
}

// === ✨ SCROLL REVEAL ANIMATION ===
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            const fill = entry.target.querySelector('.skill-bar-fill');
            if (fill) fill.style.width = fill.dataset.width + '%';
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// === 🎲 3D TILT EFFECT ON CARDS ===
document.querySelectorAll('.tilt-card, .tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// === 📤 CONTACT FORM SUBMIT ===
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        
        btn.disabled = true;
        btn.innerHTML = '⏳ Mengirim...';
        
        try {
            const formData = new FormData(contactForm);
            const res = await fetch('backend/api/send_message.php', { method: 'POST', body: formData });
            const data = await res.json();
            
            if (data.success) {
                alert('Pesan berhasil dikirim! 🎉');
                contactForm.reset();
            } else {
                alert('Gagal mengirim pesan.');
            }
        } catch (err) {
            console.error(err);
        } finally {
            btn.disabled = false;
            btn.innerHTML = originalText;
        }
    });
}

// === 🌌 THREE.JS 3D BACKGROUND ===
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

    for (let i = 0; i < particleCount; i++) {
        positions[i*3] = (Math.random() - 0.5) * 80;
        positions[i*3+1] = (Math.random() - 0.5) * 80;
        positions[i*3+2] = (Math.random() - 0.5) * 80;
        
        // Colors: Purple/Teal theme
        if (Math.random() < 0.5) {
            colors[i*3] = 0.42; colors[i*3+1] = 0.36; colors[i*3+2] = 0.91; // Purple
        } else {
            colors[i*3] = 0; colors[i*3+1] = 0.81; colors[i*3+2] = 0.79; // Teal
        }
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
        size: 0.15, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending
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
            color: new THREE.Color(0, 1, 0.5), wireframe: true, transparent: true, opacity: 0.12
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set((Math.random()-0.5)*50, (Math.random()-0.5)*50, (Math.random()-0.5)*30);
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

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        const elapsed = Date.now() * 0.001;
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;
        camera.position.x = targetX * 4;
        camera.position.y = -targetY * 4;
        camera.lookAt(scene.position);
        particles.rotation.y = elapsed * 0.025;
        shapes.forEach(shape => {
            shape.rotation.x += shape.userData.rotSpeed.x;
            shape.rotation.y += shape.userData.rotSpeed.y;
        });
        renderer.render(scene, camera);
    }
    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// === 🔗 SMOOTH SCROLL FOR ANCHOR LINKS ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// === 🖼️ ABOUT SECTION - TYPEWRITER ANIMATION ===
// Trigger saat wrapper di-hover (menggunakan CSS untuk show/hide)
const aboutWrapper = document.querySelector('.about-hover-wrapper');
if (aboutWrapper) {
    const titleEl = document.getElementById('typewriterTitle');
    const bioEl = document.getElementById('typewriterBio');
    const infoGrid = document.getElementById('infoGrid');
    const cvBtn = document.getElementById('cvBtn');
    
    let typewriterTimers = [];
    let isAnimating = false;

    const profileData = {
        title: "Developer & Designer Kreatif",
        bio: "Saya membangun website dan aplikasi yang cepat, aman, dan user-friendly. Fokus pada solusi digital yang memberikan nilai nyata bagi bisnis Anda."
    };

    // Fungsi typewriter
    function typeText(element, text, speed, callback) {
        let i = 0;
        element.textContent = ''; // Reset
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                typewriterTimers.push(setTimeout(type, speed));
            } else if (callback) {
                callback();
            }
        }
        type();
    }

    // Reset animasi
    function resetAnimation() {
        typewriterTimers.forEach(clearTimeout);
        typewriterTimers = [];
        if (titleEl) titleEl.textContent = '';
        if (bioEl) bioEl.textContent = '';
        if (infoGrid) {
            const cards = infoGrid.querySelectorAll('.info-card');
            cards.forEach(card => card.classList.remove('show'));
        }
        if (cvBtn) cvBtn.classList.remove('show');
        isAnimating = false;
    }

    // Start animation
    function startAnimation() {
        if (isAnimating) return;
        isAnimating = true;
        
        // 1. Ketik judul
        if (titleEl) {
            typeText(titleEl, profileData.title, 50, () => {
                // 2. Ketik bio
                if (bioEl) {
                    typeText(bioEl, profileData.bio, 20, () => {
                        // 3. Munculkan info card satu-satu
                        if (infoGrid) {
                            const cards = infoGrid.querySelectorAll('.info-card');
                            cards.forEach((card, idx) => {
                                typewriterTimers.push(setTimeout(() => {
                                    card.classList.add('show');
                                }, idx * 150));
                            });
                            // 4. Munculkan tombol CV
                            if (cvBtn) {
                                typewriterTimers.push(setTimeout(() => {
                                    cvBtn.classList.add('show');
                                }, cards.length * 150 + 200));
                            }
                        }
                    });
                }
            });
        }
    }

    // Event listeners
    aboutWrapper.addEventListener('mouseenter', startAnimation);
    aboutWrapper.addEventListener('mouseleave', resetAnimation);
}