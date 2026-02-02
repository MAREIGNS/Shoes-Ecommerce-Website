// Main script for 3D Models Website

document.addEventListener('DOMContentLoaded', () => {
    console.log('3D Models Website Loaded');

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
            navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        } else {
            navbar.classList.remove('shadow-lg');
            navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.8)';
        }
    });

    // Simple hover effect for 3D cards (can be expanded with 3D libraries later)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Subtle tilt effect could be added here
        });
    });

    // Click navigation for model cards
    const modelIdMap = {
        'Cyberpunk Racer': 'cyberpunk-racer',
        'Recon Drone MK-II': 'sci-fi-drone',
        'Crystal Greatsword': 'fantasy-sword',
        'Eames Lounge Chair': 'modern-chair',
        'Industrial Robot Arm': 'robot-arm',
        'Interstellar Cruiser': 'space-ship',
        'Wizard\'s Tower': 'wizard-tower',
        'Alien Flora Pack': 'alien-plant'
    };

    // Add click handlers to model cards on models page
    if (document.getElementById('modelSearchInput')) {
        const modelCards = document.querySelectorAll('.col-md-6.col-lg-3 .card');
        modelCards.forEach(card => {
            // Don't add click to buttons
            const cardBody = card.querySelector('.card-body');
            const buttons = card.querySelectorAll('button');

            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                // Check if click was on a button
                let isButton = false;
                buttons.forEach(btn => {
                    if (btn.contains(e.target)) {
                        isButton = true;
                    }
                });

                if (!isButton) {
                    const cardElement = card.closest('[data-id]');
                    const modelId = cardElement ? cardElement.getAttribute('data-id') : modelIdMap[card.querySelector('.card-title').textContent];

                    if (modelId) {
                        window.location.href = `model-details.html?id=${modelId}`;
                    }
                }
            });
        });
    }

    // Course ID mapping
    const courseIdMap = {
        'Blender Basics for Beginners': 'blender-basics',
        'Complete Character Design Masterclass': 'character-design',
        'Hard Surface Modeling Pro': 'hard-surface',
        'Low Poly Modeling Essentials': 'low-poly-modeling',
        'UV Mapping & Texturing 101': 'uv-mapping',
        'PBR Texturing in Substance Painter': 'pbr-texturing',
        'Environment Art for Games': 'environment-art',
        'Digital Sculpting with ZBrush': 'digital-sculpting',
        '3D Animation & Rigging': '3d-animation'
    };

    // Add click handlers to course cards on courses page
    if (document.getElementById('courseSearchInput')) {
        const courseCards = document.querySelectorAll('.col-md-6.col-lg-4 .card');
        courseCards.forEach(card => {
            const buttons = card.querySelectorAll('button');

            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                let isButton = false;
                buttons.forEach(btn => {
                    if (btn.contains(e.target)) {
                        isButton = true;
                    }
                });

                if (!isButton) {
                    const cardElement = card.closest('[data-id]');
                    const courseId = cardElement ? cardElement.getAttribute('data-id') : courseIdMap[card.querySelector('.card-title').textContent];

                    if (courseId) {
                        window.location.href = `course-details.html?id=${courseId}`;
                    }
                }
            });
        });
    }

    // Addon ID mapping
    const addonIdMap = {
        'Hard Ops & Boxcutter Bundle': 'hard-ops',
        'MACHINε Tools': 'machine-tools',
        'Speedflow': 'speedflow',
        'Auto-Rig Pro': 'auto-rig-pro',
        'AnimBot': 'animbot',
        'Animation Nodes': 'animation-nodes',
        'Texel Density Checker': 'texel-density',
        'UVPackmaster 3 Pro': 'uvpackmaster',
        'Extreme PBR Combo': 'extreme-pbr',
        'Render Queue Manager': 'render-queue',
        'LuxCore Render': 'luxcore',
        'Pro Lighting Studio': 'pro-lighting'
    };

    // Add click handlers to addon cards on addons page
    if (document.getElementById('addonSearchInput')) {
        const addonCards = document.querySelectorAll('.col-md-6.col-lg-4 .card');
        addonCards.forEach(card => {
            const buttons = card.querySelectorAll('button');

            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                let isButton = false;
                buttons.forEach(btn => {
                    if (btn.contains(e.target)) {
                        isButton = true;
                    }
                });

                if (!isButton) {
                    const cardElement = card.closest('[data-id]');
                    const addonId = cardElement ? cardElement.getAttribute('data-id') : addonIdMap[card.querySelector('.card-title').textContent];

                    if (addonId) {
                        window.location.href = `addon-details.html?id=${addonId}`;
                    }
                }
            });
        });
    }

    // Search Functionality for Models Page
    const modelSearchInput = document.getElementById('modelSearchInput');
    if (modelSearchInput) {
        modelSearchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const modelCards = document.querySelectorAll('.col-md-6.col-lg-3'); // Select columns containing cards

            modelCards.forEach(col => {
                const card = col.querySelector('.card');
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                const description = card.querySelector('.card-text').textContent.toLowerCase();
                const category = card.querySelector('.badge').textContent.toLowerCase();

                if (title.includes(searchTerm) || description.includes(searchTerm) || category.includes(searchTerm)) {
                    col.style.display = '';
                } else {
                    col.style.display = 'none';
                }
            });
        });
    }

    // Search Functionality for Courses Page
    const courseSearchInput = document.getElementById('courseSearchInput');
    if (courseSearchInput) {
        courseSearchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const courseCards = document.querySelectorAll('.col-md-6.col-lg-4'); // Course cards

            courseCards.forEach(col => {
                const card = col.querySelector('.card');
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                const description = card.querySelector('.card-text').textContent.toLowerCase();
                const badges = Array.from(card.querySelectorAll('.badge')).map(b => b.textContent.toLowerCase()).join(' ');

                if (title.includes(searchTerm) || description.includes(searchTerm) || badges.includes(searchTerm)) {
                    col.style.display = '';
                } else {
                    col.style.display = 'none';
                }
            });
        });
    }

    // Search Functionality for Addons Page
    const addonSearchInput = document.getElementById('addonSearchInput');
    if (addonSearchInput) {
        addonSearchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const addonCards = document.querySelectorAll('.col-md-6.col-lg-4'); // Addon cards

            addonCards.forEach(col => {
                const card = col.querySelector('.card');
                const title = card.querySelector('.card-title') ? card.querySelector('.card-title').textContent.toLowerCase() : '';
                const description = card.querySelector('.card-text') ? card.querySelector('.card-text').textContent.toLowerCase() : '';
                const badges = Array.from(card.querySelectorAll('.badge')).map(b => b.textContent.toLowerCase()).join(' ');

                if (title.includes(searchTerm) || description.includes(searchTerm) || badges.includes(searchTerm)) {
                    col.style.display = '';
                } else {
                    col.style.display = 'none';
                }
            });
        });
    }

    // Category/Type Filtering (works for all pages)
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => {
                    b.classList.remove('btn-primary');
                    b.classList.add('btn-outline-secondary', 'text-light');
                });

                // Add active class to clicked button
                btn.classList.remove('btn-outline-secondary', 'text-light');
                btn.classList.add('btn-primary');

                const filterValue = (btn.getAttribute('data-category') || btn.getAttribute('data-type')).toLowerCase();

                // Handle Models Page Filtering
                const modelCards = document.querySelectorAll('.col-md-6.col-lg-3');
                if (modelCards.length > 0 && document.getElementById('modelSearchInput')) {
                    modelCards.forEach(col => {
                        const card = col.querySelector('.card');
                        const badge = card.querySelector('.badge').textContent.toLowerCase();
                        const price = card.querySelector('.text-gradient.fw-bold').textContent.toLowerCase();

                        if (filterValue === 'all') {
                            col.style.display = '';
                        } else if (filterValue === 'free') {
                            col.style.display = price.includes('free') ? '' : 'none';
                        } else {
                            col.style.display = badge === filterValue ? '' : 'none';
                        }
                    });
                }

                // Handle Courses Page Filtering
                const courseCards = document.querySelectorAll('.col-md-6.col-lg-4');
                if (courseCards.length > 0 && document.getElementById('courseSearchInput')) {
                    courseCards.forEach(col => {
                        const card = col.querySelector('.card');
                        const badges = Array.from(card.querySelectorAll('.badge')).map(b => b.textContent.toLowerCase());
                        const priceElement = card.querySelector('.text-gradient.fw-bold');
                        const isFree = badges.some(b => b.includes('free'));
                        const isPremium = priceElement && priceElement.textContent.includes('$');

                        if (filterValue === 'all') {
                            col.style.display = '';
                        } else if (filterValue === 'free') {
                            col.style.display = isFree ? '' : 'none';
                        } else if (filterValue === 'premium') {
                            col.style.display = isPremium ? '' : 'none';
                        } else {
                            // Filter by skill level (beginner, intermediate, advanced)
                            const hasSkillLevel = badges.some(b => b.includes(filterValue));
                            col.style.display = hasSkillLevel ? '' : 'none';
                        }
                    });
                }

                // Handle Addons Page Filtering
                const addonCards = document.querySelectorAll('.col-md-6.col-lg-4');
                if (addonCards.length > 0 && document.getElementById('addonSearchInput')) {
                    addonCards.forEach(col => {
                        const card = col.querySelector('.card');
                        const badges = Array.from(card.querySelectorAll('.badge')).map(b => b.textContent.toLowerCase());
                        const isFree = badges.some(b => b === 'free');

                        if (filterValue === 'all' || filterValue === 'all addons') {
                            col.style.display = '';
                        } else if (filterValue === 'free') {
                            col.style.display = isFree ? '' : 'none';
                        } else {
                            // Check if any badge matches the category
                            const matchesCategory = badges.some(b => b.includes(filterValue));
                            col.style.display = matchesCategory ? '' : 'none';
                        }
                    });
                }
            });
        });

        // Check for category query parameter on load
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');

        if (categoryParam) {
            const targetBtn = Array.from(filterBtns).find(btn =>
                (btn.getAttribute('data-category') || btn.getAttribute('data-type')).toLowerCase() === categoryParam.toLowerCase()
            );

            if (targetBtn) {
                targetBtn.click();
            }
        }
    }
});
