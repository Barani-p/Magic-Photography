// Global variables for 3D gallery
        let scene, camera, renderer, controls;
        let imagePlanes = [];
        let selectedIndex = 0;
        let cameraDistance = 8;
        
        const galleryImages = [
            'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1594736797933-d0401ba04d65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ];

        // Navigation functionality
        document.addEventListener('DOMContentLoaded', function() {
            // Mobile menu toggle
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const navMenu = document.getElementById('navMenu');
            
            mobileMenuBtn.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            });

            // Smooth scrolling for navigation links
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetSection = document.querySelector(targetId);
                    
                    if (targetSection) {
                        targetSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                        
                        // Update active nav link
                        navLinks.forEach(l => l.classList.remove('active'));
                        this.classList.add('active');
                        
                        // Close mobile menu
                        navMenu.classList.remove('active');
                        const icon = mobileMenuBtn.querySelector('i');
                        icon.classList.add('fa-bars');
                        icon.classList.remove('fa-times');
                    }
                });
            });

            // Header scroll effect
            const header = document.getElementById('header');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });

            // Hero carousel
            initHeroCarousel();
            
            // Fade in animations
            initScrollAnimations();
            
            // Contact form
            initContactForm();
            
            // 3D Gallery toggle
            init3DGalleryToggle();
        });

        // Hero Carousel
        function initHeroCarousel() {
            const slides = document.querySelectorAll('.hero-slide');
            const indicators = document.querySelectorAll('.indicator');
            let currentSlide = 0;
            
            function showSlide(index) {
                slides.forEach(slide => slide.classList.remove('active'));
                indicators.forEach(indicator => indicator.classList.remove('active'));
                
                slides[index].classList.add('active');
                indicators[index].classList.add('active');
                currentSlide = index;
            }
            
            function nextSlide() {
                const next = (currentSlide + 1) % slides.length;
                showSlide(next);
            }
            
            // Auto-advance slides
            setInterval(nextSlide, 5000);
            
            // Indicator click handlers
            indicators.forEach((indicator, index) => {
                indicator.addEventListener('click', () => showSlide(index));
            });
        }

        // Scroll Animations
        function initScrollAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, observerOptions);
            
            const fadeElements = document.querySelectorAll('.fade-in');
            fadeElements.forEach(el => observer.observe(el));
        }

        // Contact Form
        function initContactForm() {
            const form = document.getElementById('contactForm');
            
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(form);
                const data = Object.fromEntries(formData);
                
                // Simulate form submission
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('Thank you for your inquiry! We\'ll get back to you within 24 hours.');
                    form.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            });
        }

        // 3D Gallery Toggle
        function init3DGalleryToggle() {
            const show3DBtn = document.getElementById('show3DGallery');
            const hide3DBtn = document.getElementById('hide3DGallery');
            const gallery3DSection = document.getElementById('gallery3d-section');
            const portfolioSection = document.getElementById('portfolio');
            
            show3DBtn.addEventListener('click', function() {
                portfolioSection.style.display = 'none';
                gallery3DSection.classList.remove('hidden');
                init3DGallery();
            });
            
            hide3DBtn.addEventListener('click', function() {
                gallery3DSection.classList.add('hidden');
                portfolioSection.style.display = 'block';
                
                // Clean up 3D scene
                if (renderer) {
                    const container = document.getElementById('gallery3d');
                    container.removeChild(renderer.domElement);
                    renderer.dispose();
                    scene = camera = renderer = controls = null;
                    imagePlanes = [];
                }
            });
        }

        // 3D Gallery Implementation
        function init3DGallery() {
            const container = document.getElementById('gallery3d');
            
            // Scene setup
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x1a1a1a);
            
            // Camera setup
            camera = new THREE.PerspectiveCamera(60, container.offsetWidth / container.offsetHeight, 0.1, 1000);
            camera.position.set(0, 0, cameraDistance);
            
            // Renderer setup
            renderer = new THREE.WebGLRenderer({ antialias: true });
            renderer.setSize(container.offsetWidth, container.offsetHeight);
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            container.appendChild(renderer.domElement);
            
            // Controls setup
            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.maxPolarAngle = Math.PI;
            controls.minPolarAngle = 0;
            controls.enableZoom = true;
            controls.enableRotate = true;
            controls.enablePan = true;
            
            // Lighting
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
            scene.add(ambientLight);
            
            const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
            directionalLight.position.set(10, 10, 5);
            directionalLight.castShadow = true;
            scene.add(directionalLight);
            
            const pointLight = new THREE.PointLight(0xffffff, 0.5);
            pointLight.position.set(0, 0, 10);
            scene.add(pointLight);
            
            // Create image planes
            createImagePlanes();
            
            // Add text
            addGalleryText();
            
            // Control buttons
            setupGalleryControls();
            
            // Animation loop
            animate3DGallery();
            
            // Handle window resize
            window.addEventListener('resize', onWindowResize);
        }
        
        function createImagePlanes() {
            const positions = [
                [-4, 0, 0], [0, 0, -2], [4, 0, 0], [0, 2, 1], [0, -2, 1], [-2, -1, 2]
            ];
            
            const rotations = [
                [0, Math.PI/6, 0], [0, 0, 0], [0, -Math.PI/6, 0], 
                [Math.PI/8, 0, 0], [-Math.PI/8, 0, 0], [0, Math.PI/4, 0]
            ];
            
            galleryImages.forEach((imageUrl, index) => {
                const loader = new THREE.TextureLoader();
                loader.load(imageUrl, (texture) => {
                    const geometry = new THREE.PlaneGeometry(3, 2);
                    const material = new THREE.MeshStandardMaterial({ 
                        map: texture,
                        transparent: true,
                        opacity: index === selectedIndex ? 1 : 0.8
                    });
                    
                    const plane = new THREE.Mesh(geometry, material);
                    
                    if (positions[index]) {
                        plane.position.set(...positions[index]);
                    }
                    
                    if (rotations[index]) {
                        plane.rotation.set(...rotations[index]);
                    }
                    
                    plane.userData = { index: index };
                    plane.castShadow = true;
                    
                    scene.add(plane);
                    imagePlanes.push(plane);
                    
                    // Add click interaction
                    addClickInteraction(plane);
                });
            });
        }
        
        function addClickInteraction(plane) {
            const raycaster = new THREE.Raycaster();
            const mouse = new THREE.Vector2();
            
            renderer.domElement.addEventListener('click', (event) => {
                mouse.x = (event.clientX / renderer.domElement.clientWidth) * 2 - 1;
                mouse.y = -(event.clientY / renderer.domElement.clientHeight) * 2 + 1;
                
                raycaster.setFromCamera(mouse, camera);
                const intersects = raycaster.intersectObjects(imagePlanes);
                
                if (intersects.length > 0) {
                    const clickedPlane = intersects[0].object;
                    selectedIndex = clickedPlane.userData.index;
                    updateSelectedImage();
                }
            });
        }
        
        function updateSelectedImage() {
            imagePlanes.forEach((plane, index) => {
                if (plane.material) {
                    plane.material.opacity = index === selectedIndex ? 1 : 0.8;
                    const scale = index === selectedIndex ? 1.2 : 1;
                    plane.scale.set(scale, scale, scale);
                }
            });
            
            // Update gallery info
            const titleElement = document.getElementById('galleryImageTitle');
            if (titleElement) {
                titleElement.textContent = `Image ${selectedIndex + 1} of ${galleryImages.length}`;
            }
        }
        
        function addGalleryText() {
            const loader = new THREE.FontLoader();
            // For simplicity, we'll skip the custom font loading and use a simple text mesh
            // In a real implementation, you'd load a font file
            
            const textGeometry = new THREE.PlaneGeometry(6, 1);
            const textMaterial = new THREE.MeshBasicMaterial({ 
                color: 0xd4af37,
                transparent: true,
                opacity: 0.8
            });
            
            const textMesh = new THREE.Mesh(textGeometry, textMaterial);
            textMesh.position.set(0, -4, 0);
            scene.add(textMesh);
        }
        
        function setupGalleryControls() {
            const zoomInBtn = document.getElementById('zoomIn');
            const zoomOutBtn = document.getElementById('zoomOut');
            const resetBtn = document.getElementById('resetView');
            
            zoomInBtn.addEventListener('click', () => {
                cameraDistance = Math.max(4, cameraDistance - 1);
                camera.position.setLength(cameraDistance);
            });
            
            zoomOutBtn.addEventListener('click', () => {
                cameraDistance = Math.min(15, cameraDistance + 1);
                camera.position.setLength(cameraDistance);
            });
            
            resetBtn.addEventListener('click', () => {
                cameraDistance = 8;
                camera.position.set(0, 0, cameraDistance);
                controls.reset();
            });
        }
        
        function animate3DGallery() {
            requestAnimationFrame(animate3DGallery);
            
            // Animate planes
            imagePlanes.forEach((plane, index) => {
                if (plane) {
                    plane.rotation.y += 0.001;
                    
                    // Subtle floating animation
                    plane.position.y += Math.sin(Date.now() * 0.001 + index) * 0.002;
                }
            });
            
            controls.update();
            renderer.render(scene, camera);
        }
        
        function onWindowResize() {
            if (!camera || !renderer) return;
            
            const container = document.getElementById('gallery3d');
            camera.aspect = container.offsetWidth / container.offsetHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.offsetWidth, container.offsetHeight);
        }


   (function(){
      emailjs.init("VCr-g5xayKTbLri-3"); // Your Public Key
   })();

function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        emailjs.sendForm("service_hsvgjhs", "template_r7ykk8i", form, "VCr-g5xayKTbLri-3")
        .then(() => {
            alert("✅ Thank you! Your message has been sent successfully.");
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, (error) => {
            alert("❌ Failed to send mail. Please try again.\n" + JSON.stringify(error));
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
    });
}
