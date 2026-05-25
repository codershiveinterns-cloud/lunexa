/* ==========================================================================
   Lunexa Style - Core Application Logic
   ========================================================================== */

// Curated Luxury Products Database
const products = [
    {
        id: 'lun-01',
        title: 'Bespoke Silk Slip Dress',
        category: 'apparel',
        price: 220.00,
        image: 'assets/prod_1.png',
        description: 'Crafted from 100% heavy mulberry silk, this slip dress features an elegant cowl neck, adjustable cross-back straps, and a bias-cut drape that traces your silhouette with soft refinement. Ideal for elevated evenings.',
        stars: 5,
        tag: 'Exclusive',
        colors: [
            { name: 'Oyster Beige', hex: '#e3dbcb' },
            { name: 'Midnight Black', hex: '#121212' },
            { name: 'Crimson Silk', hex: '#7b1e1e' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
        id: 'lun-02',
        title: 'Classic Chronograph Watch',
        category: 'accessories',
        price: 350.00,
        image: 'assets/prod_2.png',
        description: 'A masterpiece of minimalist horology. Features a surgical-grade gold stainless steel case, sapphire crystal glass, a Japanese quartz movement, and an interchangeable full-grain calfskin leather strap.',
        stars: 5,
        tag: 'Heritage',
        colors: [
            { name: 'Champagne Gold', hex: '#d4af37' },
            { name: 'Stellar Silver', hex: '#c0c0c0' }
        ],
        sizes: ['One Size']
    },
    {
        id: 'lun-03',
        title: 'Avenue Leather Handbag',
        category: 'accessories',
        price: 180.00,
        image: 'assets/prod_3.png',
        description: 'Crafted in a sleek architectural silhouette using vegetable-tanned full-grain leather. Finished with custom gold-toned hardware, a secure zip closure, and an adjustable, detachable shoulder strap.',
        stars: 4,
        tag: 'Best Seller',
        colors: [
            { name: 'Warm Tan', hex: '#b87333' },
            { name: 'Noir Black', hex: '#0f0f0f' }
        ],
        sizes: ['One Size']
    },
    {
        id: 'lun-04',
        title: 'Tailored Classic Linen Shirt',
        category: 'apparel',
        price: 110.00,
        image: 'assets/prod_4.png',
        description: 'Woven from premium organic Belgian linen, pre-washed for exceptional softness. Designed with a structured collar, matching pearl buttons, and a relaxed modern fit that breathes ease into warm afternoons.',
        stars: 5,
        tag: 'Organic',
        colors: [
            { name: 'Off-White', hex: '#fbfbf9' },
            { name: 'Indigo Mist', hex: '#5b7c88' },
            { name: 'Sage Green', hex: '#8ca399' }
        ],
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'lun-05',
        title: 'Onyx Minimalist Sunglasses',
        category: 'accessories',
        price: 95.00,
        image: 'assets/prod_5.png',
        description: 'Featuring acetate frames handcrafted for lightweight durability, fitted with scratch-resistant polar UV-protection dark lenses. Accented with subtle metallic temple details.',
        stars: 4,
        tag: 'Popular',
        colors: [
            { name: 'Piano Black', hex: '#111111' },
            { name: 'Tortoise Shell', hex: '#593a27' }
        ],
        sizes: ['One Size']
    },
    {
        id: 'lun-06',
        title: 'Atelier Wool Trench Coat',
        category: 'apparel',
        price: 290.00,
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
        description: 'Double-breasted trench coat tailored from mid-weight virgin wool. Detailed with classic epaulettes, storm flaps, and a structured belt to define your waist. A sophisticated layering essential.',
        stars: 5,
        tag: 'New Season',
        colors: [
            { name: 'Camel Tan', hex: '#c19a6b' },
            { name: 'Coal Black', hex: '#181818' }
        ],
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'lun-07',
        title: 'Minimalist Knit Sweater',
        category: 'apparel',
        price: 145.00,
        image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
        description: 'An exceptionally soft crewneck sweater knit from a luxury blend of fine merino wool and cashmere. Designed with drop shoulders, ribbed cuffs, and a clean, relaxed drape.',
        stars: 5,
        tag: 'Premium Cashmere',
        colors: [
            { name: 'Cream White', hex: '#f6f5f0' },
            { name: 'Heather Gray', hex: '#9e9e9e' }
        ],
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'lun-08',
        title: 'Premium Leather Loafers',
        category: 'accessories',
        price: 195.00,
        image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&q=80',
        description: 'Classic penny loafers handcrafted in Italy from polished box-calf leather. Features a durable leather outsole, padded leather insoles for superior comfort, and hand-stitched detailing.',
        stars: 5,
        tag: 'Bespoke Craft',
        colors: [
            { name: 'Espresso Brown', hex: '#3e2723' },
            { name: 'Classic Black', hex: '#000000' }
        ],
        sizes: ['39', '40', '41', '42', '43', '44']
    },
    {
        id: 'lun-09',
        title: 'Fine Gold Link Chain',
        category: 'accessories',
        price: 160.00,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
        description: 'A delicate, modern link chain necklace cast in 18k gold vermeil. A refined, stand-alone statement of quiet luxury or an elegant foundation for layering.',
        stars: 4,
        tag: 'Limited Edition',
        colors: [
            { name: '18k Yellow Gold', hex: '#ffd700' }
        ],
        sizes: ['One Size']
    },
    {
        id: 'lun-10',
        title: 'Aesthetic Wool Fedora Hat',
        category: 'accessories',
        price: 85.00,
        image: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=800&q=80',
        description: 'Structured from 100% fine wool felt, this Fedora features a modern raw edge brim and a tone-on-tone grosgrain band. Adds editorial polish to any ensemble.',
        stars: 5,
        tag: 'Popular',
        colors: [
            { name: 'Rich Charcoal', hex: '#262626' },
            { name: 'Desert Tan', hex: '#a68a64' }
        ],
        sizes: ['S', 'M', 'L']
    },
    {
        id: 'lun-11',
        title: 'Classic Denim Jacket',
        category: 'apparel',
        price: 130.00,
        image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&q=80',
        description: 'A structural jacket crafted from heavy-weight organic raw Japanese denim. Detailed with silver button closures, adjustable waist tabs, and twin chest pockets.',
        stars: 4.8,
        tag: 'Essential',
        colors: [
            { name: 'Indigo Wash', hex: '#2e4a62' }
        ],
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'lun-12',
        title: 'Minimalist White Sneakers',
        category: 'accessories',
        price: 120.00,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
        description: 'Clean-cut low top sneakers crafted in Portugal from premium Italian leather. Lined with breathable calfskin, featuring a custom margom rubber sole for durability.',
        stars: 5,
        tag: 'Essential',
        colors: [
            { name: 'Pure White', hex: '#ffffff' },
            { name: 'Off-White Gray', hex: '#e8e8e8' }
        ],
        sizes: ['40', '41', '42', '43', '44']
    },
    {
        id: 'lun-13',
        title: 'Tailored Blazer Jacket',
        category: 'apparel',
        price: 260.00,
        image: 'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=800&q=80',
        description: 'An unstructured blazer with a relaxed editorial fit. Crafted from a mid-weight blend of organic cotton and linen, finished with natural horn buttons and patch pockets.',
        stars: 5,
        tag: 'Atelier Spec',
        colors: [
            { name: 'Sand Beige', hex: '#d2b48c' },
            { name: 'Midnight Navy', hex: '#1d222b' }
        ],
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'lun-14',
        title: 'Silk Pleated Midi Skirt',
        category: 'apparel',
        price: 175.00,
        image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80',
        description: 'A flowing midi-length skirt featuring permanent knife pleats that catch movement beautifully. Cut from high-lustre silk crepe-de-chine with a comfortable elasticated waist.',
        stars: 4.8,
        tag: 'Refined',
        colors: [
            { name: 'Oyster White', hex: '#eae6df' },
            { name: 'Olive Green', hex: '#556b2f' }
        ],
        sizes: ['XS', 'S', 'M', 'L']
    },
    {
        id: 'lun-15',
        title: 'Premium Leather Belt',
        category: 'accessories',
        price: 75.00,
        image: 'https://images.unsplash.com/photo-1624222247344-550fb8ecf7db?w=800&q=80',
        description: 'Handcrafted from English bridle leather with smooth, hand-burnished edges. Accented with a sleek, minimalist solid brass buckle plated in satin gold.',
        stars: 4.7,
        tag: 'Popular',
        colors: [
            { name: 'Rich Mahogany', hex: '#4a2c2a' },
            { name: 'Classic Black', hex: '#111111' }
        ],
        sizes: ['80', '85', '90', '95', '100']
    },
    {
        id: 'lun-16',
        title: 'Minimalist Gold Hoops',
        category: 'accessories',
        price: 90.00,
        image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80',
        description: 'Chic, everyday essential hoop earrings cast in recycled 925 sterling silver and heavily plated in 18k yellow gold. Ultra-lightweight with secure click closures.',
        stars: 5,
        tag: 'Bestseller',
        colors: [
            { name: '18k Gold', hex: '#ffd700' },
            { name: 'Sterling Silver', hex: '#c0c0c0' }
        ],
        sizes: ['One Size']
    },
    {
        id: 'lun-17',
        title: 'Organic Cotton Tee',
        category: 'apparel',
        price: 45.00,
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80',
        description: 'A modern wardrobe staple. Cut from ultra-soft, certified organic combed cotton jersey. Tailored fit with a fine ribbed crewneck collar.',
        stars: 4.9,
        tag: 'Essential',
        colors: [
            { name: 'Chalk White', hex: '#ffffff' },
            { name: 'Coal Black', hex: '#1b1b1b' },
            { name: 'Heather Gray', hex: '#b3b3b3' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
        id: 'lun-18',
        title: 'Relaxed Chino Trousers',
        category: 'apparel',
        price: 115.00,
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80',
        description: 'Tailored trousers with a relaxed, modern tapered cut. Woven from premium Italian cotton twill with a touch of stretch for ultimate daily comfort.',
        stars: 5,
        tag: 'Popular',
        colors: [
            { name: 'Desert Khaki', hex: '#c2b280' },
            { name: 'Navy Blue', hex: '#002b49' }
        ],
        sizes: ['28', '30', '32', '34', '36']
    },
    {
        id: 'lun-19',
        title: 'Minimalist Leather Cardholder',
        category: 'accessories',
        price: 65.00,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80',
        description: 'A slim design cardholder with 4 card slots and a central slip compartment. Crafted from full-grain saffiano leather that resists wear and scratches.',
        stars: 4.8,
        tag: 'Heritage',
        colors: [
            { name: 'Noir Black', hex: '#121212' },
            { name: 'Forest Green', hex: '#1d3e2d' }
        ],
        sizes: ['One Size']
    },
    {
        id: 'lun-20',
        title: 'Chic Printed Silk Scarf',
        category: 'accessories',
        price: 55.00,
        image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80',
        description: 'An elegant square scarf woven from fine silk twill. Features a bespoke, hand-drawn minimalist geometric pattern, perfect for tying around your hair or neck.',
        stars: 4.7,
        tag: 'Accessories',
        colors: [
            { name: 'Monochrome Grid', hex: '#1d1d1b' }
        ],
        sizes: ['One Size']
    },
    {
        id: 'lun-21',
        title: 'Cashmere-Wool Blend Scarf',
        category: 'accessories',
        price: 80.00,
        image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&q=80',
        description: 'Woven from a cozy blend of organic merino wool and soft Mongolian cashmere. Finished with short fringed edges for an understated texture.',
        stars: 4.9,
        tag: 'New Season',
        colors: [
            { name: 'Oatmeal Beige', hex: '#dfd2bc' },
            { name: 'Soft Gray', hex: '#cfcfcf' }
        ],
        sizes: ['One Size']
    }
];

// Application State
let cart = [];
let activeCategory = 'all';

// Contact & Support WhatsApp number
const WHATSAPP_NUMBER = '+1234567890';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Render product grid
    renderProducts();
    
    // Setup event listeners
    setupEventListeners();
    
    // Dynamic scroll effects
    handleScrollEffects();
    
    // Load icons
    lucide.createIcons();
});

// Render Products Grid
function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    // Filter logic
    const filtered = products.filter(p => activeCategory === 'all' || p.category === activeCategory);
    
    grid.innerHTML = filtered.map(product => {
        return `
            <div class="product-card" data-category="${product.category}">
                ${product.tag ? `<span class="prod-tag">${product.tag}</span>` : ''}
                <div class="prod-img-container">
                    <img src="${product.image}" alt="${product.title}" class="prod-img" loading="lazy">
                    <div class="prod-hover-overlay">
                        <button class="btn btn-secondary btn-sm quick-view-btn" onclick="openQuickView('${product.id}')">
                            Quick View
                        </button>
                    </div>
                </div>
                <div class="prod-details">
                    <div class="prod-meta">
                        <span class="prod-cat">${product.category}</span>
                        <div class="prod-stars">
                            ${Array(5).fill().map((_, i) => `
                                <i data-lucide="star" class="${i < Math.floor(product.stars) ? 'fill-star' : ''}"></i>
                            `).join('')}
                        </div>
                    </div>
                    <h3 class="prod-title">${product.title}</h3>
                    <p class="prod-desc">${product.description}</p>
                    <div class="prod-footer">
                        <span class="prod-price">$${product.price.toFixed(2)}</span>
                        <div class="prod-actions">
                            <button class="icon-btn" onclick="quickWhatsAppInquiry('${product.id}')" title="Inquire on WhatsApp">
                                <i data-lucide="message-circle" style="color: var(--color-accent-green)"></i>
                            </button>
                            <button class="icon-btn" onclick="quickAddToCart('${product.id}')" title="Add to Cart">
                                <i data-lucide="plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Re-trigger Lucide Icons render for dynamic elements
    lucide.createIcons();
}

// Quick Add To Cart helper (uses default size and color)
function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const defaultColor = product.colors[0].name;
    const defaultSize = product.sizes[0];
    
    addToCart(productId, 1, defaultSize, defaultColor);
}

// Add Item to Shopping Cart
function addToCart(productId, qty, size, color) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Check if duplicate item exists
    const duplicateIndex = cart.findIndex(item => 
        item.product.id === productId && 
        item.size === size && 
        item.color === color
    );
    
    if (duplicateIndex > -1) {
        cart[duplicateIndex].quantity += qty;
    } else {
        cart.push({
            product,
            quantity: qty,
            size,
            color
        });
    }
    
    updateCartUI();
    
    // Automatically slide open the cart drawer to confirm addition
    document.getElementById('cartDrawer').classList.add('open');
}

// Remove Item from Shopping Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Change Quantity in Drawer
function changeCartQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        updateCartUI();
    }
}

// Update Cart Badge and Drawer UI
function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const container = document.getElementById('cartItemsContainer');
    const emptyMsg = document.getElementById('cartEmptyMessage');
    const footer = document.getElementById('cartDrawerFooter');
    const countTitle = document.getElementById('cartCountTitle');
    const subtotalEl = document.getElementById('cartSubtotal');
    
    // Active item count
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.innerText = totalCount;
    badge.style.display = totalCount > 0 ? 'flex' : 'none';
    countTitle.innerText = totalCount;
    
    if (cart.length === 0) {
        container.innerHTML = '';
        container.appendChild(emptyMsg);
        footer.style.display = 'none';
        return;
    }
    
    emptyMsg.remove();
    footer.style.display = 'block';
    
    // Render list
    container.innerHTML = cart.map((item, index) => {
        return `
            <div class="cart-item">
                <img src="${item.product.image}" alt="${item.product.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.product.title}</h4>
                    <div class="cart-item-meta">Size: ${item.size} | Color: ${item.color}</div>
                    <span class="cart-item-price">$${(item.product.price * item.quantity).toFixed(2)}</span>
                    <div class="cart-item-qty-actions">
                        <button class="qty-btn" onclick="changeCartQuantity(${index}, -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeCartQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${index})" title="Remove Item">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
    }).join('');
    
    // Subtotal calculation
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    subtotalEl.innerText = `$${subtotal.toFixed(2)}`;
    
    lucide.createIcons();
}

// Generate pre-filled WhatsApp links
function quickWhatsAppInquiry(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const message = `Hello Lunexa Style, I am interested in inquiring about the "${product.title}" ($${product.price.toFixed(2)}). Can you share availability details?`;
    const encodedText = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

// Open Quick View Modal
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('modalGridContent');
    
    // Initial active properties
    let selectedSize = product.sizes[0];
    let selectedColor = product.colors[0].name;
    
    // Inject Modal Content
    content.innerHTML = `
        <div class="modal-img-container">
            <img src="${product.image}" id="modalProdImg" alt="${product.title}">
        </div>
        <div class="modal-details">
            <span class="modal-cat">${product.category}</span>
            <h2 class="modal-title">${product.title}</h2>
            <div class="modal-price">$${product.price.toFixed(2)}</div>
            <p class="modal-desc">${product.description}</p>
            
            <div class="modal-swatches">
                <span class="swatch-label">Color: <strong id="selectedColorName">${selectedColor}</strong></span>
                <div class="swatch-group">
                    ${product.colors.map(col => `
                        <div class="color-swatch ${col.name === selectedColor ? 'active' : ''}" 
                             style="background-color: ${col.hex}" 
                             data-color-name="${col.name}" 
                             title="${col.name}"></div>
                    `).join('')}
                </div>
            </div>
            
            <div class="modal-swatches">
                <span class="swatch-label">Select Size</span>
                <div class="swatch-group">
                    ${product.sizes.map(sz => `
                        <div class="size-swatch ${sz === selectedSize ? 'active' : ''}" 
                             data-size-val="${sz}">${sz}</div>
                    `).join('')}
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn-primary" id="modalAddToCartBtn">
                    <i data-lucide="plus"></i> Add to Selection
                </button>
                <button class="btn btn-wa" id="modalWhatsAppInquiryBtn">
                    <i data-lucide="message-circle"></i> Personal WhatsApp Inquiry
                </button>
            </div>
        </div>
    `;
    
    // Open modal
    modal.classList.add('open');
    lucide.createIcons();
    
    // Color Swatch Selection Actions
    const swatches = content.querySelectorAll('.color-swatch');
    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            selectedColor = swatch.getAttribute('data-color-name');
            document.getElementById('selectedColorName').innerText = selectedColor;
        });
    });
    
    // Size Swatch Selection Actions
    const sizes = content.querySelectorAll('.size-swatch');
    sizes.forEach(sz => {
        sz.addEventListener('click', () => {
            sizes.forEach(s => s.classList.remove('active'));
            sz.classList.add('active');
            selectedSize = sz.getAttribute('data-size-val');
        });
    });
    
    // Add to Cart from modal
    document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
        addToCart(product.id, 1, selectedSize, selectedColor);
        modal.classList.remove('open');
    });
    
    // WhatsApp inquiry from modal
    document.getElementById('modalWhatsAppInquiryBtn').addEventListener('click', () => {
        const message = `Hello Lunexa Style, I am inquiring about the "${product.title}" in Size: "${selectedSize}" and Color: "${selectedColor}". Can you verify customization options and stock?`;
        const encodedText = encodeURIComponent(message);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}

// Setup Event Handlers
function setupEventListeners() {
    // 1. Sticky Header scroll styling
    window.addEventListener('scroll', handleScrollEffects);
    
    // 2. Navigation Mobile Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const mobileIcon = document.getElementById('mobileMenuIcon');
    
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        mobileIcon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
        lucide.createIcons();
    });
    
    // Close mobile menu on clicking any navigation link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
    
    // 3. Search Overlay Triggers
    const searchToggle = document.querySelector('.search-toggle-btn');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchToggle.addEventListener('click', () => {
        searchOverlay.classList.add('open');
        setTimeout(() => searchInput.focus(), 300);
    });
    
    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('open');
        searchInput.value = '';
    });
    
    // 4. Cart Drawer Toggles
    const cartToggle = document.querySelector('.cart-toggle-btn');
    const cartDrawer = document.getElementById('cartDrawer');
    const closeCart = document.getElementById('closeCartBtn');
    const cartOverlay = document.getElementById('cartDrawerOverlay');
    
    cartToggle.addEventListener('click', () => {
        cartDrawer.classList.add('open');
    });
    
    const closeDrawerFn = () => cartDrawer.classList.remove('open');
    closeCart.addEventListener('click', closeDrawerFn);
    cartOverlay.addEventListener('click', closeDrawerFn);
    
    // Empty cart start selecting button closes cart drawer
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-cart-action')) {
            closeDrawerFn();
        }
    });
    
    // 5. Quick View Modal Close
    const modal = document.getElementById('quickViewModal');
    const closeModal = document.getElementById('closeModalBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    
    const closeModalFn = () => modal.classList.remove('open');
    closeModal.addEventListener('click', closeModalFn);
    modalOverlay.addEventListener('click', closeModalFn);
    
    // Esc Key closes overlays
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDrawerFn();
            closeModalFn();
            searchOverlay.classList.remove('open');
        }
    });
    
    // 6. Category Filtering Tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeCategory = tab.getAttribute('data-filter');
            renderProducts();
        });
    });
    
    // 7. Cart Drawer Checkout Inquiries
    // A. WhatsApp Checkout
    document.getElementById('btnCheckoutWhatsApp').addEventListener('click', () => {
        if (cart.length === 0) return;
        
        let message = `Hello Lunexa Style, I would like to place an order inquiry for the following selected items:\n\n`;
        cart.forEach((item, index) => {
            message += `${index + 1}. ${item.product.title} (Qty: ${item.quantity}, Size: ${item.size}, Color: ${item.color}) - $${(item.product.price * item.quantity).toFixed(2)}\n`;
        });
        
        const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        message += `\nSubtotal: $${subtotal.toFixed(2)}\nPriority Shipping: Complimentary`;
        
        const encodedText = encodeURIComponent(message);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });
    
    // B. Direct Form checkout redirection (slides down to form and pre-fills content)
    document.getElementById('btnCheckoutForm').addEventListener('click', () => {
        closeDrawerFn();
        
        // Form details
        const detailsTextarea = document.getElementById('clientMessage');
        let orderText = `Order Selection Inquiry:\n`;
        cart.forEach(item => {
            orderText += `- ${item.product.title} (Qty: ${item.quantity}, Size: ${item.size}, Color: ${item.color})\n`;
        });
        detailsTextarea.value = orderText;
        
        // Select direct inquiry type
        document.getElementById('inquiryType').value = 'customization';
        
        // Scroll to form
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
    
    // 8. Testimonials Slider Carousel
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let activeIndex = 0;
    
    const updateTestimonialSlider = (newIndex) => {
        cards[activeIndex].classList.remove('active');
        dots[activeIndex].classList.remove('active');
        
        activeIndex = newIndex;
        
        cards[activeIndex].classList.add('active');
        dots[activeIndex].classList.add('active');
        
        const track = document.getElementById('testimonialsTrack');
        track.style.transform = `translateX(-${activeIndex * 100}%)`;
    };
    
    prevBtn.addEventListener('click', () => {
        let index = activeIndex - 1;
        if (index < 0) index = cards.length - 1;
        updateTestimonialSlider(index);
    });
    
    nextBtn.addEventListener('click', () => {
        let index = activeIndex + 1;
        if (index >= cards.length) index = 0;
        updateTestimonialSlider(index);
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateTestimonialSlider(index);
        });
    });
    
    // 9. FAQ Accordions
    const faqTriggers = document.querySelectorAll('.faq-trigger');
    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const faqItem = trigger.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => item.classList.remove('active'));
            
            // Toggle active status
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
    
    // 10. Contact / Consultation Form Submit Action
    const inquiryForm = document.getElementById('inquiryForm');
    const successMsg = document.getElementById('formSuccessMessage');
    const formContainer = document.querySelector('.glass-form-container');
    
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulating sending animation delay
        const submitBtn = inquiryForm.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<span class="loading-spinner">Processing Inquiry...</span>';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            formContainer.classList.add('success');
            // Reset button
            submitBtn.innerText = 'Submit Consultation Inquiry';
            submitBtn.disabled = false;
            inquiryForm.reset();
        }, 1500);
    });
    
    // Form success click reset
    successMsg.addEventListener('click', () => {
        formContainer.classList.remove('success');
    });
    
    // 11. Newsletter Form Submit
    const newsForm = document.getElementById('newsletterForm');
    const newsSuccess = document.getElementById('newsletterSuccess');
    newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsForm.style.display = 'none';
        newsSuccess.style.display = 'block';
    });
    
    // Smooth scrolling link active highlight
    setupActiveScrollHighlight();
}

// Handles scroll-triggered styling events
function handleScrollEffects() {
    const header = document.querySelector('.main-header');
    
    // Sticky Header visual feedback
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Reveal animated items in viewport on scroll
    const scrollRevealItems = document.querySelectorAll('.scale-in-on-scroll');
    scrollRevealItems.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isInView = (rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85);
        if (isInView) {
            el.classList.add('in-view');
        }
    });
}

// Scroll highlight navigation
function setupActiveScrollHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = 'home';
        const scrollPosition = window.scrollY + 150; // offset header height
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}
