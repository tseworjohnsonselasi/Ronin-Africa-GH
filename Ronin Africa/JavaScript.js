// Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
        if (navToggle && navToggle.classList.contains('active')) {
            navToggle.classList.remove('active');
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
            navbar.style.padding = '10px 0';
        } else {
            navbar.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
            navbar.style.padding = '15px 0';
        }
    }
});

// 3D Cube Interaction
const cube = document.querySelector('.cube');

if (cube) {
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        cube.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    // Reset cube position when mouse leaves the window
    document.addEventListener('mouseleave', () => {
        cube.style.transform = 'rotateY(0) rotateX(0)';
    });
}

// Projects Carousel
const carousel = document.querySelector('.carousel-container');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const projects = document.querySelectorAll('.project-item');
let currentIndex = 0;

if (carousel && projects.length > 0) {
    function showProject(index) {
        if (index < 0) {
            currentIndex = projects.length - 1;
        } else if (index >= projects.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }
        
        carousel.scrollTo({
            left: currentIndex * carousel.offsetWidth,
            behavior: 'smooth'
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showProject(currentIndex - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showProject(currentIndex + 1);
        });
    }

    // Auto rotate the carousel
    setInterval(() => {
        showProject(currentIndex + 1);
    }, 5000);
}

// Zoom functionality for images
const images = document.querySelectorAll('img');
images.forEach(img => {
    img.addEventListener('click', () => {
        img.classList.toggle('zoomed');
        
        if (img.classList.contains('zoomed')) {
            img.style.transform = 'scale(1.5)';
            img.style.transition = 'transform 0.5s ease';
            img.style.zIndex = '1000';
            img.style.position = 'relative';
        } else {
            img.style.transform = 'scale(1)';
            img.style.zIndex = '0';
        }
    });
});

// Form validation
const Form = document.getElementById('Form');

if (Form) {
    Form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        if (name && email && subject && message) {
            // Here you would typically send the form data to a server
            alert('Thank you for your message! We will get back to you soon.');
            Form.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Animate elements on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .project-item, .stat, .floating-shape');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial state for animated elements
document.querySelectorAll('.service-card, .project-item, .stat, .floating-shape').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

window.addEventListener('scroll', animateOnScroll);
// Trigger once on load in case elements are already in view
window.addEventListener('load', animateOnScroll);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const parallaxSpeed = 0.5;
        hero.style.backgroundPositionY = `${scrolled * parallaxSpeed}px`;
    }
});

// Interactive map
const mapIframe = document.querySelector('.map iframe');
if (mapIframe) {
    mapIframe.addEventListener('mouseover', () => {
        mapIframe.style.filter = 'grayscale(0)';
    });
    
    mapIframe.addEventListener('mouseout', () => {
        mapIframe.style.filter = 'grayscale(0.5)';
    });
}

// Crazy animation for the title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    heroTitle.addEventListener('mouseover', () => {
        heroTitle.style.textShadow = '0 0 10px var(--primary-color), 0 0 20px var(--primary-color), 0 0 30px var(--primary-color)';
        heroTitle.style.transition = 'text-shadow 0.3s ease';
    });
    
    heroTitle.addEventListener('mouseout', () => {
        heroTitle.style.textShadow = 'none';
    });
}

// Add some Ghana-inspired colors on click
document.addEventListener('click', (e) => {
    const colors = ['#ff6b35', '#2a9d8f', '#ce1126', '#fcd116', '#006b3f'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Create a ripple effect
    const ripple = document.createElement('div');
    ripple.classList.add('ripple');
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    ripple.style.backgroundColor = randomColor;
    
    document.body.appendChild(ripple);
    
    // Remove the ripple after animation completes
    setTimeout(() => {
        ripple.remove();
    }, 1000);
});

// Add CSS for the ripple effect
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: fixed;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: rippleEffect 1s ease-out;
        z-index: 9999;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        0% {
            width: 0;
            height: 0;
            opacity: 0.7;
        }
        100% {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Stats counter animation
function animateStats() {
    const statItems = document.querySelectorAll('.stat-item h3');
    
    statItems.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 16ms per frame (approx 60fps)
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 16);
    });
}

// Initialize stats animation when in viewport
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(statsSection);
}

// Projects filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

if (filterButtons.length > 0 && projectItems.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get filter value
            const filterValue = button.getAttribute('data-filter');
            
            // Filter projects
            projectItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                } else {
                    const categories = item.getAttribute('data-category').split(' ');
                    if (categories.includes(filterValue)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        });
    });
}

// FAQ accordion functionality
const faqItems = document.querySelectorAll('.faq-item');

if (faqItems.length > 0) {
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Toggle active class on clicked item
            item.classList.toggle('active');
            
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
        });
    });
}

// Page navigation with arrows
document.addEventListener('DOMContentLoaded', function() {
    // Create navigation arrows
    createNavigationArrows();
    
    // Set up page navigation
    setupPageNavigation();
});

// Create navigation arrows
function createNavigationArrows() {
    // Create arrow elements
    const prevArrow = document.createElement('div');
    prevArrow.className = 'nav-arrow prev';
    prevArrow.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevArrow.setAttribute('title', 'Previous page');
    
    const nextArrow = document.createElement('div');
    nextArrow.className = 'nav-arrow next';
    nextArrow.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextArrow.setAttribute('title', 'Next page');
    
    // Create page transition overlay
    const pageTransition = document.createElement('div');
    pageTransition.className = 'page-transition';
    pageTransition.innerHTML = `
        <div class="page-transition-content">
            <div class="page-transition-spinner"></div>
            <p>Loading page...</p>
        </div>
    `;
    
    // Add elements to body
    document.body.appendChild(prevArrow);
    document.body.appendChild(nextArrow);
    document.body.appendChild(pageTransition);
    
    // Hide arrows based on current page
    updateArrowVisibility();
}

// Set up page navigation
function setupPageNavigation() {
    const prevArrow = document.querySelector('.nav-arrow.prev');
    const nextArrow = document.querySelector('.nav-arrow.next');
    const pageTransition = document.querySelector('.page-transition');
    
    // Define page order
    const pageOrder = [
        'index.html',
        'about.html',
        'services.html',
        'projects.html',
        '.html'
    ];
    
    // Get current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const currentIndex = pageOrder.indexOf(currentPage);
    
    // Set up previous arrow click
    if (prevArrow) {
        prevArrow.addEventListener('click', function() {
            if (currentIndex > 0) {
                const prevPage = pageOrder[currentIndex - 1];
                navigateToPage(prevPage, pageTransition);
            }
        });
    }
    
    // Set up next arrow click
    if (nextArrow) {
        nextArrow.addEventListener('click', function() {
            if (currentIndex < pageOrder.length - 1) {
                const nextPage = pageOrder[currentIndex + 1];
                navigateToPage(nextPage, pageTransition);
            }
        });
    }
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            const prevPage = pageOrder[currentIndex - 1];
            navigateToPage(prevPage, pageTransition);
        } else if (e.key === 'ArrowRight' && currentIndex < pageOrder.length - 1) {
            const nextPage = pageOrder[currentIndex + 1];
            navigateToPage(nextPage, pageTransition);
        }
    });
}

// Navigate to page with transition
function navigateToPage(page, transitionElement) {
    // Show transition
    transitionElement.classList.add('active');
    
    // Navigate after a short delay for animation
    setTimeout(() => {
        window.location.href = page;
    }, 800);
}

// Update arrow visibility based on current page
function updateArrowVisibility() {
    const pageOrder = [
        'index.html',
        'about.html',
        'services.html',
        'projects.html',
        '.html'
    ];
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const currentIndex = pageOrder.indexOf(currentPage);
    
    const prevArrow = document.querySelector('.nav-arrow.prev');
    const nextArrow = document.querySelector('.nav-arrow.next');
    
    if (prevArrow) {
        if (currentIndex === 0) {
            prevArrow.classList.add('hidden');
        } else {
            prevArrow.classList.remove('hidden');
        }
    }
    
    if (nextArrow) {
        if (currentIndex === pageOrder.length - 1) {
            nextArrow.classList.add('hidden');
        } else {
            nextArrow.classList.remove('hidden');
        }
    }
}

// Handle page load to hide transition
window.addEventListener('load', function() {
    const pageTransition = document.querySelector('.page-transition');
    if (pageTransition) {
        pageTransition.classList.remove('active');
    }
    
    // Update arrow visibility
    updateArrowVisibility();
});

// QR Code Scanner functionality
let html5QrcodeScanner = null;

// Initialize QR scanner when page loads
document.addEventListener('DOMContentLoaded', function() {
    const startScannerBtn = document.getElementById('start-scanner');
    const stopScannerBtn = document.getElementById('stop-scanner');
    
    if (startScannerBtn && stopScannerBtn) {
        startScannerBtn.addEventListener('click', startQRScanner);
        stopScannerBtn.addEventListener('click', stopQRScanner);
    }
});

// Start QR code scanner
function startQRScanner() {
    const startScannerBtn = document.getElementById('start-scanner');
    const stopScannerBtn = document.getElementById('stop-scanner');
    const qrReader = document.getElementById('qr-reader');
    const resultsContainer = document.getElementById('qr-reader-results');
    
    // Check if browser supports camera access
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        resultsContainer.innerHTML = `
            <div class="scanner-status error">
                <i class="fas fa-exclamation-circle"></i> 
                Your browser doesn't support camera access. Please try using Chrome, Firefox, or Safari.
            </div>
        `;
        return;
    }
    
    // Check if Html5Qrcode is available
    if (typeof Html5Qrcode === 'undefined') {
        resultsContainer.innerHTML = `
            <div class="scanner-status error">
                <i class="fas fa-exclamation-circle"></i> 
                QR Scanner library not loaded. Please check your internet connection.
            </div>
        `;
        return;
    }
    
    // Initialize the scanner
    try {
        html5QrcodeScanner = new Html5Qrcode("qr-reader");
        
        // Start scanning
        Html5Qrcode.getCameras().then(cameras => {
            if (cameras && cameras.length) {
                const cameraId = cameras[0].id;
                
                html5QrcodeScanner.start(
                    cameraId,
                    {
                        fps: 10,
                        qrbox: { width: 250, height: 250 }
                    },
                    onScanSuccess,
                    onScanFailure
                ).then(() => {
                    // Scanner started successfully
                    qrReader.classList.add('has-camera');
                    startScannerBtn.disabled = true;
                    stopScannerBtn.disabled = false;
                    
                    resultsContainer.innerHTML = `
                        <div class="scanner-status info">
                            <i class="fas fa-camera"></i> 
                            Scanner active. Point your camera at a QR code.
                        </div>
                    `;
                }).catch(err => {
                    resultsContainer.innerHTML = `
                        <div class="scanner-status error">
                            <i class="fas fa-exclamation-circle"></i> 
                            Failed to start scanner: ${err}
                        </div>
                    `;
                });
            } else {
                resultsContainer.innerHTML = `
                    <div class="scanner-status error">
                        <i class="fas fa-exclamation-circle"></i> 
                        No cameras found. Please check your camera connection.
                    </div>
                `;
            }
        }).catch(err => {
            resultsContainer.innerHTML = `
                <div class="scanner-status error">
                    <i class="fas fa-exclamation-circle"></i> 
                    Unable to access camera: ${err}
                </div>
            `;
        });
    } catch (error) {
        resultsContainer.innerHTML = `
            <div class="scanner-status error">
                <i class="fas fa-exclamation-circle"></i> 
                Error initializing scanner: ${error}
            </div>
        `;
    }
}

// Stop QR code scanner
function stopQRScanner() {
    const startScannerBtn = document.getElementById('start-scanner');
    const stopScannerBtn = document.getElementById('stop-scanner');
    const qrReader = document.getElementById('qr-reader');
    const resultsContainer = document.getElementById('qr-reader-results');
    
    if (html5QrcodeScanner) {
        html5QrcodeScanner.stop().then(() => {
            // Scanner stopped successfully
            qrReader.classList.remove('has-camera');
            startScannerBtn.disabled = false;
            stopScannerBtn.disabled = true;
            
            resultsContainer.innerHTML = `
                <div class="scanner-status info">
                    <i class="fas fa-stop-circle"></i> 
                    Scanner stopped.
                </div>
            `;
        }).catch(err => {
            resultsContainer.innerHTML = `
                <div class="scanner-status error">
                    <i class="fas fa-exclamation-circle"></i> 
                    Failed to stop scanner: ${err}
                </div>
            `;
        });
    }
}

// Handle successful scan
function onScanSuccess(decodedText, decodedResult) {
    const resultsContainer = document.getElementById('qr-reader-results');
    
    // Display the decoded result
    let resultHTML = `
        <div class="scanner-status success">
            <i class="fas fa-check-circle"></i> 
            QR Code successfully scanned!
        </div>
        <div class="scan-result">
    `;
    
    // Check if it's a URL
    if (decodedText.startsWith('http://') || decodedText.startsWith('https://')) {
        resultHTML += `
            <p>URL detected: <a href="${decodedText}" target="_blank">${decodedText}</a></p>
            <button onclick="window.open('${decodedText}', '_blank')" class="btn btn-primary">
                <i class="fas fa-external-link-alt"></i> Open URL
            </button>
        `;
    } 
    // Check if it's a phone number
    else if (decodedText.startsWith('tel:')) {
        const phoneNumber = decodedText.replace('tel:', '');
        resultHTML += `
            <p>Phone number detected: <a href="${decodedText}">${phoneNumber}</a></p>
            <button onclick="window.location.href='${decodedText}'" class="btn btn-primary">
                <i class="fas fa-phone"></i> Call Number
            </button>
        `;
    }
    // Check if it's an email
    else if (decodedText.startsWith('mailto:')) {
        const email = decodedText.replace('mailto:', '');
        resultHTML += `
            <p>Email detected: <a href="${decodedText}">${email}</a></p>
            <button onclick="window.location.href='${decodedText}'" class="btn btn-primary">
                <i class="fas fa-envelope"></i> Send Email
            </button>
        `;
    }
    // Check if it's a vCard
    else if (decodedText.startsWith('BEGIN:VCARD')) {
        resultHTML += `
            <p> card detected</p>
            <button onclick="saveFromVCard('${decodedText.replace(/'/g, "\\'")}')" class="btn btn-primary">
                <i class="fas fa-address-card"></i> Save 
            </button>
        `;
    }
    // Plain text
    else {
        resultHTML += `
            <p>Text detected: ${decodedText}</p>
            <button onclick="copyToClipboard('${decodedText.replace(/'/g, "\\'")}')" class="btn btn-primary">
                <i class="fas fa-copy"></i> Copy Text
            </button>
        `;
    }
    
    resultHTML += `</div>`;
    resultsContainer.innerHTML = resultHTML;
}

// Handle scan failure
function onScanFailure(error) {
    // Mostly ignored, as this will be called frequently for non-QR codes
    // We'll only display errors that aren't the expected "no QR code found" type
    if (!error.includes('No QR code found')) {
        const resultsContainer = document.getElementById('qr-reader-results');
        resultsContainer.innerHTML = `
            <div class="scanner-status error">
                <i class="fas fa-exclamation-circle"></i> 
                Scan error: ${error}
            </div>
        `;
    }
}

// Copy text to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Text copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy text to clipboard.');
    });
}

// Simple vCard parser (basic implementation)
function saveFromVCard(vCardData) {
    // This is a simplified implementation
    // In a real application, you would use a proper vCard parser
    
    let name = '';
    let tel = '';
    let email = '';
    
    const lines = vCardData.split('\n');
    for (const line of lines) {
        if (line.startsWith('FN:')) {
            name = line.substring(3);
        } else if (line.startsWith('TEL:')) {
            tel = line.substring(4);
        } else if (line.startsWith('EMAIL:')) {
            email = line.substring(6);
        }
    }
    
    alert(` extracted:\nName: ${name}\nPhone: ${tel}\nEmail: ${email}\n\nIn a real application, this would be saved to your s.`);
}

// Clean up scanner when leaving page
window.addEventListener('beforeunload', () => {
    if (html5QrcodeScanner) {
        html5QrcodeScanner.stop().catch(err => {
            console.error('Error stopping scanner: ', err);
        });
    }
});