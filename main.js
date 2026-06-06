gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. CANVAS SCROLL ANIMATION
// ==========================================
const canvas = document.getElementById("hero-lightpass");
const context = canvas.getContext("2d");

function updateCanvasSize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
updateCanvasSize();
window.addEventListener("resize", () => {
    updateCanvasSize();
    render();
});

const frameCount = 200;
const currentFrame = index => (
  `scroll animation jpg/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
);

const images = [];
const mclaren = { frame: 0 };

for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

images[0].onload = render;

function render() {
  const img = images[mclaren.frame];
  if (!img || !img.complete || img.width === 0) return;
  
  const hRatio = canvas.width / img.width;
  const vRatio = canvas.height / img.height;
  const ratio = Math.max(hRatio, vRatio);
  
  const centerShift_x = (canvas.width - img.width * ratio) / 2;
  const centerShift_y = (canvas.height - img.height * ratio) / 2;
  
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(
      img, 0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
  );
}

if (images[0].complete) render();

// Animate frame sequence linked to .intro-spacer
gsap.to(mclaren, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    trigger: ".intro-spacer",
    start: "top top",
    end: "bottom top", // Ends exactly when spacer scrolls out
    scrub: 0.5
  },
  onUpdate: render
});

// Fade out scroll indicator
gsap.to('.scroll-indicator', {
    opacity: 0,
    scrollTrigger: {
        trigger: ".intro-spacer",
        start: "5% top",
        end: "20% top",
        scrub: true
    }
});

// ==========================================
// 2. SMOOTH SCROLLING & HEADER NAVIGATION
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            window.scrollTo({
                top: targetEl.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

const navConfigureBtn = document.getElementById('nav-configure-btn');
if (navConfigureBtn) {
    navConfigureBtn.addEventListener('click', () => {
        const targetEl = document.getElementById('configurator-section');
        if (targetEl) {
            window.scrollTo({
                top: targetEl.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
}

const heroExploreBtn = document.getElementById('hero-explore-btn');
if (heroExploreBtn) {
    heroExploreBtn.addEventListener('click', () => {
        const targetEl = document.getElementById('performance-section');
        if (targetEl) {
            window.scrollTo({
                top: targetEl.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
}

// ==========================================
// 3. ACCORDION UI & IMAGE CROSSFADE
// ==========================================
const accordionItems = document.querySelectorAll('#details-accordion .accordion-item');
const detailImages = {
    engine: document.getElementById('img-detail-engine'),
    aero: document.getElementById('img-detail-aero'),
    tech: document.getElementById('img-detail-tech'),
    interior: document.getElementById('img-detail-interior')
};

accordionItems.forEach(item => {
    item.addEventListener('click', () => {
        const target = item.getAttribute('data-target');
        
        accordionItems.forEach(innerItem => {
            const innerContent = innerItem.querySelector('.accordion-content');
            const innerIcon = innerItem.querySelector('.material-symbols-outlined');
            const innerTitle = innerItem.querySelector('h3');
            
            if (innerItem === item) {
                innerItem.classList.add('glass-panel', 'border-primary-container');
                innerItem.classList.remove('bg-surface-container-low', 'border-transparent');
                innerTitle.classList.add('font-bold');
                innerTitle.classList.remove('font-medium');
                innerIcon.textContent = 'expand_less';
                innerIcon.classList.remove('text-on-surface/40');
                gsap.to(innerContent, { maxHeight: 200, marginTop: 16, duration: 0.4, ease: 'power2.out' });
            } else {
                innerItem.classList.remove('glass-panel', 'border-primary-container');
                innerItem.classList.add('bg-surface-container-low', 'border-transparent');
                innerTitle.classList.remove('font-bold');
                innerTitle.classList.add('font-medium');
                innerIcon.textContent = 'expand_more';
                innerIcon.classList.add('text-on-surface/40');
                gsap.to(innerContent, { maxHeight: 0, marginTop: 0, duration: 0.4, ease: 'power2.inOut' });
            }
        });
        
        // Fade detail images
        Object.keys(detailImages).forEach(key => {
            if (detailImages[key]) {
                if (key === target) {
                    gsap.to(detailImages[key], { opacity: 1, duration: 0.5, ease: 'power1.out' });
                } else {
                    gsap.to(detailImages[key], { opacity: 0, duration: 0.5, ease: 'power1.out' });
                }
            }
        });
    });
});

// ==========================================
// 4. DRAWERS STATE (Specs & Cart)
// ==========================================
const specsDrawer = document.getElementById('specs-drawer');
const specsToggleBtn = document.getElementById('tech-specs-toggle-btn');
const specsCloseBtn = document.getElementById('specs-close-btn');

const cartDrawer = document.getElementById('cart-drawer');
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartCloseBtn = document.getElementById('cart-close-btn');
const navInquiryBtn = document.getElementById('nav-inquiry-btn');

function openDrawer(drawer) {
    drawer.classList.remove('pointer-events-none');
    gsap.to(drawer, { x: '0%', duration: 0.5, ease: 'power3.out' });
}

function closeDrawer(drawer) {
    gsap.to(drawer, { x: '100%', duration: 0.5, ease: 'power3.inOut', onComplete: () => {
        drawer.classList.add('pointer-events-none');
    }});
}

if (specsToggleBtn && specsDrawer) {
    specsToggleBtn.addEventListener('click', () => openDrawer(specsDrawer));
}
if (specsCloseBtn && specsDrawer) {
    specsCloseBtn.addEventListener('click', () => closeDrawer(specsDrawer));
}

if (cartToggleBtn && cartDrawer) {
    cartToggleBtn.addEventListener('click', () => openDrawer(cartDrawer));
}
if (cartCloseBtn && cartDrawer) {
    cartCloseBtn.addEventListener('click', () => closeDrawer(cartDrawer));
}
if (navInquiryBtn && cartDrawer) {
    navInquiryBtn.addEventListener('click', () => {
        openDrawer(cartDrawer);
        // Scroll the cart content to the inquiry section
        setTimeout(() => {
            const inquirySection = document.getElementById('cart-inquiry-section');
            if (inquirySection) {
                inquirySection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    });
}

// Close drawers on pressing ESC key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (specsDrawer && !specsDrawer.classList.contains('pointer-events-none')) closeDrawer(specsDrawer);
        if (cartDrawer && !cartDrawer.classList.contains('pointer-events-none')) closeDrawer(cartDrawer);
    }
});

// ==========================================
// 5. CONFIGURATOR CONFIG STATE
// ==========================================
// Tabs Exterior/Interior
const tabExterior = document.getElementById('tab-exterior');
const tabInterior = document.getElementById('tab-interior');
const contentExterior = document.getElementById('content-exterior');
const contentInterior = document.getElementById('content-interior');

if (tabExterior && tabInterior && contentExterior && contentInterior) {
    tabExterior.addEventListener('click', () => {
        tabExterior.classList.add('border-primary-container', 'text-on-surface');
        tabExterior.classList.remove('border-transparent', 'text-on-surface/40');
        tabInterior.classList.remove('border-primary-container', 'text-on-surface');
        tabInterior.classList.add('border-transparent', 'text-on-surface/40');
        
        contentExterior.classList.remove('hidden');
        contentInterior.classList.add('hidden');
    });
    
    tabInterior.addEventListener('click', () => {
        tabInterior.classList.add('border-primary-container', 'text-on-surface');
        tabInterior.classList.remove('border-transparent', 'text-on-surface/40');
        tabExterior.classList.remove('border-primary-container', 'text-on-surface');
        tabExterior.classList.add('border-transparent', 'text-on-surface/40');
        
        contentInterior.classList.remove('hidden');
        contentExterior.classList.add('hidden');
    });
}

// Configurator selections state
const basePrice = 299500;
let currentSelection = {
    paint: {
        color: 'red',
        name: 'Volcano Red',
        price: 4500,
        type: 'Special Paint'
    },
    wheels: {
        name: '10-Spoke Lightweight',
        finish: 'Platinum Finish',
        price: 3500
    },
    interior: {
        name: 'Carbon Black Alcantara',
        desc: 'Performance Trim',
        price: 0
    }
};

const carPreview = document.getElementById('configurator-car-preview');
const paintDisplay = document.getElementById('selected-paint-display');
const paintType = document.getElementById('selected-paint-type');
const totalPriceDisplay = document.getElementById('configurator-total-price');

function updateMSRP() {
    const total = basePrice + currentSelection.paint.price + currentSelection.wheels.price + currentSelection.interior.price;
    if (totalPriceDisplay) {
        totalPriceDisplay.textContent = `$${total.toLocaleString()}`;
    }
    return total;
}

// Paint Swatches
const paintButtons = document.querySelectorAll('.paint-swatch-btn');
paintButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update selection
        currentSelection.paint.color = btn.getAttribute('data-color');
        currentSelection.paint.name = btn.getAttribute('data-color-name');
        currentSelection.paint.price = parseInt(btn.getAttribute('data-price'));
        currentSelection.paint.type = btn.getAttribute('data-type');
        
        // Update swatch visual borders
        paintButtons.forEach(b => {
            b.classList.remove('border-white/80', 'ring-offset-2', 'ring-offset-surface', 'ring-2', 'ring-primary-container');
            b.classList.add('border-white/10');
        });
        btn.classList.remove('border-white/10');
        btn.classList.add('border-white/80', 'ring-offset-2', 'ring-offset-surface', 'ring-2', 'ring-primary-container');
        
        // Update display text
        if (paintDisplay) {
            const priceText = currentSelection.paint.price > 0 ? `(+$${currentSelection.paint.price.toLocaleString()})` : '(Included)';
            paintDisplay.innerHTML = `${currentSelection.paint.name} <span class="text-on-surface/40 ml-2 font-normal" id="selected-paint-type">${currentSelection.paint.type} ${priceText}</span>`;
        }
        
        // Update car preview image filters
        if (carPreview) {
            carPreview.className = `w-full h-full object-contain p-8 drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] car-preview-${currentSelection.paint.color}`;
        }
        
        updateMSRP();
    });
});

// Wheel design choices
const wheelButtons = document.querySelectorAll('.wheel-btn');
wheelButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentSelection.wheels.name = btn.getAttribute('data-wheel-name');
        currentSelection.wheels.finish = btn.getAttribute('data-wheel-finish');
        currentSelection.wheels.price = parseInt(btn.getAttribute('data-wheel-price'));
        
        wheelButtons.forEach(b => {
            b.classList.remove('border-primary-container');
            b.classList.add('border-transparent');
        });
        btn.classList.add('border-primary-container');
        btn.classList.remove('border-transparent');
        
        updateMSRP();
    });
});

// Interior design choices
const interiorButtons = document.querySelectorAll('.interior-btn');
interiorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentSelection.interior.name = btn.getAttribute('data-interior-name');
        currentSelection.interior.desc = btn.getAttribute('data-interior-desc');
        currentSelection.interior.price = parseInt(btn.getAttribute('data-interior-price'));
        
        interiorButtons.forEach(b => {
            b.classList.remove('border-primary-container');
            b.classList.add('border-transparent');
        });
        btn.classList.add('border-primary-container');
        btn.classList.remove('border-transparent');
        
        updateMSRP();
    });
});

// Initialize Configurator Pricing display
updateMSRP();

// ==========================================
// 6. SHOPPING CART SYSTEM
// ==========================================
let cart = JSON.parse(localStorage.getItem('mclaren_cart') || '[]');
const cartBadge = document.getElementById('cart-badge');
const cartItemsList = document.getElementById('cart-items-list');
const cartFooter = document.getElementById('cart-footer');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartInquirySection = document.getElementById('cart-inquiry-section');
const saveConfigBtn = document.getElementById('save-config-btn');

function updateCartUI() {
    // Save to localStorage
    localStorage.setItem('mclaren_cart', JSON.stringify(cart));
    
    // Badge update
    if (cartBadge) {
        if (cart.length > 0) {
            cartBadge.textContent = cart.length;
            cartBadge.classList.remove('scale-0');
            cartBadge.classList.add('scale-100');
        } else {
            cartBadge.classList.add('scale-0');
            cartBadge.classList.remove('scale-100');
        }
    }
    
    // Items listing
    if (cartItemsList) {
        if (cart.length === 0) {
            cartItemsList.innerHTML = `
                <div class="text-center py-12 flex flex-col items-center justify-center">
                    <span class="material-symbols-outlined text-5xl text-on-surface/20 mb-4">shopping_cart_off</span>
                    <p class="text-sm font-semibold uppercase tracking-widest text-on-surface/40">No Builds Saved</p>
                    <p class="text-xs text-on-surface/30 mt-2 max-w-[280px]">Personalize your McLaren 720S and click "Save Configuration" to build your collection.</p>
                    <button onclick="document.getElementById('cart-close-btn').click(); document.getElementById('configurator-section').scrollIntoView({behavior: 'smooth'})" class="mt-6 px-6 py-3 bg-surface-container text-on-surface text-xs font-bold uppercase tracking-widest border border-white/5 hover:bg-surface-container-high transition-colors rounded-sm">Configure Now</button>
                </div>
            `;
            if (cartFooter) cartFooter.classList.add('hidden');
            if (cartInquirySection) cartInquirySection.classList.add('hidden');
        } else {
            let cartHTML = '';
            let cartTotal = 0;
            
            cart.forEach((item, index) => {
                const itemTotal = basePrice + item.paint.price + item.wheels.price + item.interior.price;
                cartTotal += itemTotal;
                
                cartHTML += `
                    <div class="p-6 bg-surface-container-low border border-white/5 rounded-xl flex items-start gap-4 hover:border-white/10 transition-colors relative group">
                        <!-- Tiny Car Preview Image with correct color filter applied -->
                        <div class="w-24 h-16 bg-surface-container rounded-lg overflow-hidden flex items-center justify-center border border-white/5 p-2 flex-shrink-0">
                            <img class="w-full h-full object-contain car-preview-${item.paint.color}" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASw5cXjzRuDKsbb8SiH3bB6skwlI-dflcXWPmLiHKz-TJ9X2wSuIh8Vq77Vgx0MWgzsEvOyDvaCiEwHNO4OV4UudgSrbsFf7-FPC4oMutSzU5kysUPivAzsqW-SvGcIcDp1v3GII47D5eXDj2-EHG2zbWBtFqJzjG5pIQY9EtsTO8NcJnDPuMwPqCgEzdoUvV7rYivoqp04ybSQaIJVBPXbLvK0lL2FnUpoCr7jkNFia3F6CdDJsRqFUgW71YmV7Kg4vncVnxuBQ"/>
                        </div>
                        
                        <div class="flex-1 min-w-0">
                            <div class="flex justify-between items-start">
                                <h4 class="text-xs font-extrabold uppercase tracking-widest text-on-surface truncate">McLaren 720S</h4>
                                <button onclick="deleteCartItem(${index})" class="text-on-surface/30 hover:text-primary-container transition-colors p-1" title="Delete Build">
                                    <span class="material-symbols-outlined text-sm">delete</span>
                                </button>
                            </div>
                            
                            <div class="mt-2 space-y-1 text-[10px] text-on-surface/50 uppercase tracking-widest">
                                <div><span class="text-on-surface/30">Finish:</span> ${item.paint.name}</div>
                                <div><span class="text-on-surface/30">Wheels:</span> ${item.wheels.name}</div>
                                <div><span class="text-on-surface/30">Interior:</span> ${item.interior.name}</div>
                            </div>
                            
                            <div class="mt-3 text-sm font-black text-on-surface tracking-tighter">$${itemTotal.toLocaleString()}</div>
                        </div>
                    </div>
                `;
            });
            
            cartItemsList.innerHTML = cartHTML;
            if (cartFooter) {
                cartFooter.classList.remove('hidden');
                cartTotalPrice.textContent = `$${cartTotal.toLocaleString()}`;
            }
            if (cartInquirySection) {
                cartInquirySection.classList.remove('hidden');
            }
        }
    }
}

// Global functions for cart operations (needed because of inline onclick)
window.deleteCartItem = function(index) {
    cart.splice(index, 1);
    updateCartUI();
};

if (saveConfigBtn) {
    saveConfigBtn.addEventListener('click', () => {
        // Deep copy selection
        const buildToSave = JSON.parse(JSON.stringify(currentSelection));
        cart.push(buildToSave);
        updateCartUI();
        
        // Show success visual feedback on button
        const originalText = saveConfigBtn.querySelector('span').textContent;
        saveConfigBtn.querySelector('span').textContent = 'Build Saved Successfully';
        saveConfigBtn.classList.remove('primary-gradient-btn');
        saveConfigBtn.classList.add('bg-green-700', 'text-white');
        
        setTimeout(() => {
            saveConfigBtn.querySelector('span').textContent = originalText;
            saveConfigBtn.classList.add('primary-gradient-btn');
            saveConfigBtn.classList.remove('bg-green-700', 'text-white');
            
            // Open Cart Drawer
            openDrawer(cartDrawer);
        }, 800);
    });
}

// Inquiry Reservation form handling
const inquiryForm = document.getElementById('cart-inquiry-form');
if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = inquiryForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.querySelector('span').textContent;
        
        // Loading state
        submitBtn.querySelector('span').textContent = 'Transmitting Reservation...';
        submitBtn.disabled = true;
        
        // Get user details
        const nameVal = document.getElementById('inquiry-name').value;
        const randomRef = Math.floor(1000 + Math.random() * 9000);
        
        setTimeout(() => {
            // Display success screens inside the drawer
            cartItemsList.innerHTML = `
                <div class="text-center py-12 flex flex-col items-center justify-center">
                    <div class="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mb-6 glow-pulse">
                        <span class="material-symbols-outlined text-green-500 text-3xl">done</span>
                    </div>
                    <span class="label-sm text-primary-container uppercase tracking-widest">TRANSMISSION SECURED</span>
                    <h3 class="text-xl font-black uppercase text-on-surface tracking-tight mt-2">Reservation Requested</h3>
                    <p class="text-xs text-on-surface/60 mt-4 leading-relaxed max-w-[320px]">
                        Thank you, <strong class="text-on-surface font-semibold">${nameVal}</strong>. Your reference is <strong class="text-primary-container font-semibold">#MCL-2026-${randomRef}</strong>. 
                        Your custom specifications have been routed to our factory. A McLaren Concierge will contact you within 24 hours.
                    </p>
                    <button id="success-close-btn" class="mt-8 primary-gradient-btn px-8 py-4 rounded-sm text-xs font-bold uppercase tracking-widest text-on-surface transition-all">
                        Build Another Masterpiece
                    </button>
                </div>
            `;
            
            // Hide footer & form
            if (cartFooter) cartFooter.classList.add('hidden');
            if (cartInquirySection) cartInquirySection.classList.add('hidden');
            
            // Clear cart
            cart = [];
            localStorage.setItem('mclaren_cart', JSON.stringify([]));
            if (cartBadge) {
                cartBadge.classList.add('scale-0');
                cartBadge.classList.remove('scale-100');
            }
            
            // Success close action
            document.getElementById('success-close-btn').addEventListener('click', () => {
                closeDrawer(cartDrawer);
                setTimeout(() => {
                    updateCartUI(); // Reset visual layout
                    // Reset Form
                    inquiryForm.reset();
                    submitBtn.querySelector('span').textContent = originalBtnText;
                    submitBtn.disabled = false;
                }, 500);
            });
            
        }, 1500);
    });
}

// Initial cart sync
updateCartUI();

// ==========================================
// 7. CINEMATIC VIDEO PLAYER MODAL
// ==========================================
const videoPlayTrigger = document.getElementById('video-play-trigger');
const videoModal = document.getElementById('video-modal');
const videoModalClose = document.getElementById('video-modal-close');
const videoModalBackdrop = document.getElementById('video-modal-backdrop');
const ytPlayerContainer = document.getElementById('yt-player-container');
const videoModalContainer = document.getElementById('video-modal-container');

function openVideoModal() {
    if (videoModal && ytPlayerContainer && videoModalContainer) {
        // Embed YouTube Video with Autoplay (official McLaren 720S launch cinematic)
        ytPlayerContainer.innerHTML = `
            <iframe class="w-full h-full border-0" 
                    src="https://www.youtube.com/embed/8yL_m87J44Q?autoplay=1&mute=0&rel=0&modestbranding=1" 
                    title="McLaren 720S Cinematic" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
            </iframe>
        `;
        
        // Show overlay backdrop
        videoModal.classList.remove('pointer-events-none');
        gsap.to(videoModal, { opacity: 1, duration: 0.4, ease: 'power2.out' });
        gsap.to(videoModalContainer, { scale: 1, duration: 0.5, ease: 'back.out(1.2)' });
    }
}

function closeVideoModal() {
    if (videoModal && ytPlayerContainer && videoModalContainer) {
        // Fade out
        gsap.to(videoModal, { opacity: 0, duration: 0.4, ease: 'power2.inOut' });
        gsap.to(videoModalContainer, { scale: 0.9, duration: 0.4, ease: 'power2.inOut', onComplete: () => {
            videoModal.classList.add('pointer-events-none');
            // Unload player to stop sound immediately
            ytPlayerContainer.innerHTML = '';
        }});
    }
}

if (videoPlayTrigger) {
    videoPlayTrigger.addEventListener('click', openVideoModal);
}
if (videoModalClose) {
    videoModalClose.addEventListener('click', closeVideoModal);
}
if (videoModalBackdrop) {
    videoModalBackdrop.addEventListener('click', closeVideoModal);
}
