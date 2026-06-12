const storageKeys = {
    users: 'beatshopUsers',
    session: 'beatshopSession',
    cart: 'beatshopCart',
    wishlist: 'beatshopWishlist',
    orders: 'beatshopOrders',
    theme: 'beatshopTheme'
};

const currencySymbol = '₱';
function formatCurrency(value) {
    return `${currencySymbol}${value.toFixed(2)}`;
}

const products = [
    {
        id: 1,
        name: 'Neon Electric Guitar',
        category: 'Guitars',
        price: 14299,
        oldPrice: 15499,
        rating: 4.8,
        reviews: 342,
        stock: 12,
        badge: 'Best Seller',
        label: 'Hot Deal',
        image: 'images/bass neom.webp',
        popularity: 96,
        added: '2026-05-04',
        desc: 'Premium electric guitar with smooth pickups, glowing neon finish, and studio-ready tone.',
        specs: {
            'Pickup': 'Active Humbucker',
            'Neck': 'Maple',
            'Body': 'Alder',
            'String': 'Nickel-plated'
        }
    },
    {
        id: 2,
        name: 'Acoustic Guitar Pro',
        category: 'Guitars',
        price: 5899,
        oldPrice: 6999,
        rating: 4.6,
        reviews: 194,
        stock: 20,
        badge: 'Trending',
        label: 'New',
        image: 'images/acoustic.webp',
        popularity: 88,
        added: '2026-05-10',
        desc: 'Rich acoustic resonance crafted for singer-songwriters and studio sessions.',
        specs: {
            'Top': 'Spruce',
            'Bracing': 'Scalloped X',
            'Finish': 'Matte',
            'Strings': 'Phosphor Bronze'
        }
    },
    {
        id: 3,
        name: 'Bass Guitar X7',
        category: 'Guitars',
        price: 10999,
        oldPrice: 12999,
        rating: 4.7,
        reviews: 127,
        stock: 8,
        badge: 'Top Pick',
        label: 'Trending',
        image: 'images/bass.webp',
        popularity: 91,
        added: '2026-04-26',
        desc: 'Deep low-end performance instrument with modern punch and high sustain.',
        specs: {
            'Strings': '4-string',
            'Body': 'Mahogany',
            'Neck': 'Maple',
            'Hardware': 'Chrome'
        }
    },
    {
        id: 4,
        name: 'Studio Drum Set',
        category: 'Drums',
        price: 21999,
        oldPrice: 24999,
        rating: 4.9,
        reviews: 88,
        stock: 5,
        badge: 'Hot Deal',
        label: 'Limited',
        image: 'images/Drums.webp',
        popularity: 94,
        added: '2026-05-02',
        desc: 'Complete drum kit with a punchy sonic signature built for live and studio use.',
        specs: {
            'Shells': 'Maple',
            'Cymbals': 'Brass',
            'Configuration': '5-piece',
            'Finish': 'Gloss Black'
        }
    },
    {
        id: 5,
        name: 'MIDI Keyboard 61',
        category: 'Keyboards',
        price: 5899,
        oldPrice: 6899,
        rating: 4.5,
        reviews: 156,
        stock: 14,
        badge: 'Studio',
        label: 'New',
        image: 'images/mini.jpg',
        popularity: 84,
        added: '2026-05-12',
        desc: 'Responsive 61-key MIDI controller with sleek pads and DAW-ready layout.',
        specs: {
            'Keys': '61 semi-weighted',
            'Connectivity': 'USB MIDI',
            'Pads': '8 velocity',
            'Compatibility': 'Windows/Mac'
        }
    },
    {
        id: 6,
        name: 'DJ Controller V2',
        category: 'DJ Equipment',
        price: 11999,
        oldPrice: 13999,
        rating: 4.7,
        reviews: 234,
        stock: 7,
        badge: 'Trending',
        label: 'Best Seller',
        image: 'images/Dj2.webp',
        popularity: 95,
        added: '2026-04-30',
        desc: 'Dynamic DJ controller with backlit pads and premium crossfader for pro mixes.',
        specs: {
            'Channels': '2',
            'Decks': '2',
            'Pads': '16 RGB',
            'Connection': 'USB-C'
        }
    },
    {
        id: 7,
        name: 'Audio Mixer Pro',
        category: 'Studio Gear',
        price: 5899,
        oldPrice: 6899,
        rating: 4.6,
        reviews: 143,
        stock: 10,
        badge: 'Studio',
        label: 'Hot Deal',
        image: 'images/audio mixer.webp',
        popularity: 89,
        added: '2026-05-06',
        desc: 'Multi-channel mixer with clear preamps and LED metering for tight control.',
        specs: {
            'Channels': '8',
            'Preamps': 'High fidelity',
            'FX': 'Built-in',
            'Outputs': 'XLR, TRS'
        }
    },
    {
        id: 8,
        name: 'Studio Monitor Speakers',
        category: 'Audio Equipment',
        price: 4999,
        oldPrice: 5999,
        rating: 4.7,
        reviews: 190,
        stock: 22,
        badge: 'Best Seller',
        label: 'Audio',
        image: 'images/monitor.jpg',
        popularity: 92,
        added: '2026-05-08',
        desc: 'Precise studio monitors with tight bass and crystal mids for mixing and mastering.',
        specs: {
            'Drivers': '5-inch woofer',
            'Tweeter': '1-inch dome',
            'Power': '100W',
            'Response': '45Hz-22kHz'
        }
    },
    {
        id: 9,
        name: 'Condenser Microphone',
        category: 'Microphones',
        price: 3499,
        oldPrice: 3999,
        rating: 4.8,
        reviews: 204,
        stock: 18,
        badge: 'Studio',
        label: 'Popular',
        image: 'images/microphone.webp',
        popularity: 93,
        added: '2026-05-11',
        desc: 'Studio condenser microphone designed for vocals and instrument capture with clarity.',
        specs: {
            'Pattern': 'Cardioid',
            'Capsule': 'Large diaphragm',
            'Connectivity': 'XLR',
            'Finish': 'Matte black'
        }
    },
    {
        id: 10,
        name: 'Wireless Microphone',
        category: 'Microphones',
        price: 2699,
        oldPrice: 3199,
        rating: 4.4,
        reviews: 112,
        stock: 26,
        badge: 'Accessories',
        label: 'Trending',
        image: 'images/wireless.avif',
        popularity: 80,
        added: '2026-05-09',
        desc: 'Portable wireless microphone with excellent range and studio-grade clarity.',
        specs: {
            'Range': '40m',
            'Battery': '8h',
            'Channel': '2.4GHz',
            'Package': 'Handheld + receiver'
        }
    },
    {
        id: 11,
        name: 'Studio Headphones',
        category: 'Audio Equipment',
        price: 2499,
        oldPrice: 2999,
        rating: 4.6,
        reviews: 175,
        stock: 34,
        badge: 'Audio',
        label: 'Hot',
        image: 'images/headphone.webp',
        popularity: 90,
        added: '2026-05-03',
        desc: 'Closed-back studio headphones with accurate monitoring and comfortable cushions.',
        specs: {
            'Type': 'Closed-back',
            'Impedance': '32Ω',
            'Cable': 'Detachable',
            'Use': 'Mixing/Tracking'
        }
    },
    {
        id: 12,
        name: 'Vintage Violin',
        category: 'Accessories',
        price: 6999,
        oldPrice: 7999,
        rating: 4.5,
        reviews: 64,
        stock: 9,
        badge: 'Trending',
        label: 'Strings',
        image: 'images/Violin.webp',
        popularity: 75,
        added: '2026-04-22',
        desc: 'Handcrafted violin with smooth tone and elegant finish for stage and studio.',
        specs: {
            'Body': 'Maple',
            'Bow': 'Horsehair',
            'Case': 'Included',
            'Finish': 'Satin'
        }
    },
    {
        id: 13,
        name: 'Ukulele Spark',
        category: 'Accessories',
        price: 1899,
        oldPrice: 2199,
        rating: 4.3,
        reviews: 82,
        stock: 30,
        badge: 'New',
        label: 'Acoustic',
        image: 'images/ukel.webp',
        popularity: 70,
        added: '2026-05-13',
        desc: 'Compact ukulele with bright tone and easy playability for beginners.',
        specs: {
            'Size': 'Concert',
            'Top': 'Mahogany',
            'Finish': 'Gloss',
            'Strings': 'Nylon'
        }
    },
    {
        id: 14,
        name: 'Amp Master 100W',
        category: 'Audio Equipment',
        price: 5999,
        oldPrice: 6999,
        rating: 4.7,
        reviews: 111,
        stock: 15,
        badge: 'Best Seller',
        label: 'Hot',
        image: 'images/amp.webp',
        popularity: 88,
        added: '2026-05-01',
        desc: '100W guitar amplifier with crisp tone, onboard effects and neon UI.',
        specs: {
            'Power': '100W',
            'Channels': '2',
            'Effects': 'Reverb, Delay',
            'Inputs': '1/4 inch'
        }
    },
    {
        id: 15,
        name: 'Audio Interface',
        category: 'Studio Gear',
        price: 3999,
        oldPrice: 4599,
        rating: 4.5,
        reviews: 150,
        stock: 21,
        badge: 'Studio',
        label: 'Best Seller',
        image: 'images/inter.jpg',
        popularity: 87,
        added: '2026-05-07',
        desc: 'USB audio interface with low-latency recording and premium preamps.',
        specs: {
            'Inputs': '2 combo',
            'Outputs': '2 TRS',
            'Sample Rate': '192kHz',
            'Connectivity': 'USB-C'
        }
    }
];

let cart = [];
let wishlist = [];
let orderHistory = [];
let currentUser = null;
let themePreference = localStorage.getItem(storageKeys.theme) || 'dark';

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadSession();
    loadCart();
    initPageEvents();
    if (document.querySelector('.product-grid')) {
        renderProductGrid();
        initFilters();
        initHeroSlider();
    }
    if (document.getElementById('cartToggle')) {
        initCartPanel();
    }
    if (document.getElementById('categoryToggle')) {
        initDropdown();
    }
    if (document.body.classList.contains('auth-page')) {
        initAuthForms();
    }
    if (document.body.classList.contains('checkout-page')) {
        initCheckoutPage();
    }
    if (document.body.classList.contains('history-page')) {
        initOrderHistoryPage();
    }
    hideLoader();
});

function initTheme() {
    document.body.classList.toggle('light-mode', themePreference === 'light');
    const themeSwitch = document.getElementById('themeSwitch');
    if (themeSwitch) {
        themeSwitch.textContent = themePreference === 'light' ? 'Light' : 'Dark';
        themeSwitch.addEventListener('click', () => {
            themePreference = themePreference === 'dark' ? 'light' : 'dark';
            localStorage.setItem(storageKeys.theme, themePreference);
            document.body.classList.toggle('light-mode', themePreference === 'light');
            themeSwitch.textContent = themePreference === 'light' ? 'Light' : 'Dark';
        });
    }
}

function hideLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader) loader.style.display = 'none';
}

function getUsers() {
    const raw = localStorage.getItem(storageKeys.users);
    return raw ? JSON.parse(raw) : [];
}

function saveUsers(users) {
    localStorage.setItem(storageKeys.users, JSON.stringify(users));
}

function getWishlistKey() {
    return currentUser ? `${storageKeys.wishlist}_${currentUser.email}` : `${storageKeys.wishlist}_guest`;
}

function getOrderHistoryKey() {
    return currentUser ? `${storageKeys.orders}_${currentUser.email}` : `${storageKeys.orders}_guest`;
}

function loadWishlist() {
    const raw = localStorage.getItem(getWishlistKey());
    wishlist = raw ? JSON.parse(raw) : [];
}

function saveWishlist() {
    localStorage.setItem(getWishlistKey(), JSON.stringify(wishlist));
}

function loadOrderHistory() {
    const raw = localStorage.getItem(getOrderHistoryKey());
    orderHistory = raw ? JSON.parse(raw) : [];
}

function saveOrderHistory() {
    localStorage.setItem(getOrderHistoryKey(), JSON.stringify(orderHistory));
}

function loadSession() {
    const session = localStorage.getItem(storageKeys.session);
    currentUser = session ? JSON.parse(session) : null;
    loadWishlist();
    loadOrderHistory();
    updateAuthDisplay();
}

function saveSession(user) {
    currentUser = user;
    localStorage.setItem(storageKeys.session, JSON.stringify(user));
    loadWishlist();
    loadOrderHistory();
    updateAuthDisplay();
}

function clearSession() {
    currentUser = null;
    localStorage.removeItem(storageKeys.session);
    loadWishlist();
    loadOrderHistory();
    updateAuthDisplay();
}

function initAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('loginEmail').value.trim().toLowerCase();
            const password = document.getElementById('loginPassword').value.trim();
            const users = getUsers();
            const user = users.find((account) => account.email === email && account.password === password);
            if (user) {
                saveSession({ username: user.username, email: user.email });
                window.location.href = 'index.html';
            } else {
                alert('Incorrect email or password.');
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const username = document.getElementById('registerUsername').value.trim();
            const email = document.getElementById('registerEmail').value.trim().toLowerCase();
            const password = document.getElementById('registerPassword').value.trim();
            const confirm = document.getElementById('registerConfirm').value.trim();
            if (!username || !email || !password || !confirm) {
                alert('Please complete all fields.');
                return;
            }
            if (password !== confirm) {
                alert('Passwords do not match.');
                return;
            }
            const users = getUsers();
            if (users.some((account) => account.email === email)) {
                alert('An account with this email already exists.');
                return;
            }
            users.push({ username, email, password });
            saveUsers(users);
            saveSession({ username, email });
            window.location.href = 'index.html';
        });
    }
}

function updateAuthDisplay() {
    const authActions = document.getElementById('authActions');
    const profileToggle = document.getElementById('profileToggle');
    if (!authActions || !profileToggle) return;
    authActions.innerHTML = '';
    if (currentUser) {
        const welcome = document.createElement('button');
        welcome.className = 'icon-button';
        welcome.textContent = currentUser.username.charAt(0).toUpperCase();
        welcome.title = `Logged in as ${currentUser.username}`;
        const logout = document.createElement('button');
        logout.className = 'auth-btn auth-alt';
        logout.textContent = 'Logout';
        logout.addEventListener('click', () => {
            clearSession();
            window.location.reload();
        });
        authActions.appendChild(welcome);
        authActions.appendChild(logout);
    } else {
        authActions.innerHTML = `<a href="login.html" class="auth-btn">Login</a><a href="register.html" class="auth-btn auth-alt">Register</a>`;
    }
}

function loadCart() {
    const raw = localStorage.getItem(storageKeys.cart);
    cart = raw ? JSON.parse(raw) : [];
    updateCartBadge();
}

function saveCart() {
    localStorage.setItem(storageKeys.cart, JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) cartCount.textContent = count;
    renderCartItems();
}

function findProduct(id) {
    return products.find((product) => product.id === Number(id));
}

function isWishlisted(id) {
    return wishlist.some((item) => item.id === Number(id));
}

function addToWishlist(id) {
    if (!isWishlisted(id)) {
        const product = findProduct(id);
        if (!product) return;
        wishlist.push({ id: product.id, name: product.name, price: product.price, image: product.image });
        saveWishlist();
    }
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter((item) => item.id !== Number(id));
    saveWishlist();
}

function toggleWishlist(id) {
    if (!currentUser) {
        if (confirm('You are not signed in. Save wishlist as guest?')) {
            const product = findProduct(id);
            if (!product) return;
            wishlist.push({ id: product.id, name: product.name, price: product.price, image: product.image });
            saveWishlist();
            renderProductGrid();
            return;
        }
        window.location.href = 'login.html';
        return;
    }
    if (isWishlisted(id)) {
        removeFromWishlist(id);
    } else {
        addToWishlist(id);
    }
    renderProductGrid();
}

function addToCart(id, quantity = 1, openSidebar = true) {
    const product = findProduct(id);
    if (!product) return;
    const cartItem = cart.find((item) => item.id === product.id);
    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        cart.push({ id: product.id, quantity, price: product.price, name: product.name, image: product.image });
    }
    saveCart();
    if (openSidebar) {
        openCartPanel();
    }
}

function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== Number(id));
    saveCart();
}

function updateQuantity(id, qty) {
    const cartItem = cart.find((item) => item.id === Number(id));
    if (!cartItem) return;
    cartItem.quantity = Math.max(1, qty);
    saveCart();
}

function renderCartItems() {
    const cartList = document.getElementById('cartList');
    const cartTotal = document.getElementById('cartTotal');
    if (!cartList || !cartTotal) return;
    cartList.innerHTML = '';
    if (!cart.length) {
        cartList.innerHTML = '<p class="empty-cart">Your cart is empty. Add a track-worthy product.</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    let total = 0;
    cart.forEach((item) => {
        const product = findProduct(item.id);
        if (!product) return;
        total += item.quantity * item.price;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div>
                <h4>${product.name}</h4>
                <p>${formatCurrency(product.price)} × ${item.quantity}</p>
                <div class="quantity-control">
                    <button data-action="decrease" data-id="${product.id}">-</button>
                    <span>${item.quantity}</span>
                    <button data-action="increase" data-id="${product.id}">+</button>
                </div>
                <button class="btn-cart" data-action="remove" data-id="${product.id}">Remove</button>
            </div>
        `;
        cartList.appendChild(cartItem);
    });
    cartTotal.textContent = formatCurrency(total);
    cartList.querySelectorAll('[data-action]').forEach((button) => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const action = button.getAttribute('data-action');
            if (action === 'remove') removeFromCart(id);
            if (action === 'decrease') {
                const current = cart.find((item) => item.id === Number(id));
                if (current) updateQuantity(id, current.quantity - 1);
            }
            if (action === 'increase') {
                const current = cart.find((item) => item.id === Number(id));
                if (current) updateQuantity(id, current.quantity + 1);
            }
        });
    });
}

function renderProductGrid() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    grid.innerHTML = products.map((product) => {
        const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
        return `
            <article class="product-card" data-id="${product.id}" data-category="${product.category}" data-price="${product.price}" data-popularity="${product.popularity}" data-added="${product.added}">
                <div class="badge-row">
                    <span class="product-badge">${product.badge}</span>
                    <span class="product-stock">${product.stock} left</span>
                </div>
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-rating"><span>${stars}</span><span>${product.rating}</span></div>
                    <p>${product.desc}</p>
                </div>
                <div class="product-price">
                    <span class="price-current">${formatCurrency(product.price)}</span>
                    <span class="price-old">${formatCurrency(product.oldPrice)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn wishlist-btn ${isWishlisted(product.id) ? 'wishlisted' : ''}" data-action="wishlist" data-id="${product.id}">${isWishlisted(product.id) ? '♥' : '❤'}</button>
                    <button class="btn btn-buy" data-action="buy" data-id="${product.id}">Buy Now</button>
                    <button class="btn btn-cart" data-action="add" data-id="${product.id}">Add to Cart</button>
                </div>
            </article>
        `;
    }).join('');
    attachProductEvents();
}

function attachProductEvents() {
    document.querySelectorAll('.product-card button').forEach((button) => {
        button.addEventListener('click', () => {
            const action = button.dataset.action;
            const id = button.dataset.id;
            if (action === 'add') addToCart(id);
            if (action === 'buy') {
                if (!currentUser) {
                    alert('Please sign in before purchasing.');
                    window.location.href = 'login.html';
                    return;
                }
                addToCart(id, 1, false);
                window.location.href = 'checkout.html';
            }
            if (action === 'wishlist') {
                toggleWishlist(id);
            }
        });
    });

    document.querySelectorAll('.product-card').forEach((card) => {
        card.addEventListener('click', (event) => {
            const buttonClicked = event.target.closest('button');
            if (buttonClicked) return;
            const id = card.dataset.id;
            openProductModal(id);
        });
    });
}

function initFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    const searchButton = document.getElementById('searchButton');
    const categoryButtons = document.querySelectorAll('.filter-category');

    const applyFilters = () => {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const category = categoryFilter ? categoryFilter.value : 'All';
        const priceRange = priceFilter ? priceFilter.value : 'all';
        const sort = sortFilter ? sortFilter.value : 'featured';
        const grid = document.getElementById('productGrid');

        if (!grid) return;

        const filteredProducts = [...products].filter((product) => {
            const queryMatch = !query || product.name.toLowerCase().includes(query) || product.desc.toLowerCase().includes(query);
            const categoryMatch = category === 'All' || product.category === category;
            const priceMatch = priceRange === 'all' || (product.price >= Number(priceRange.split('-')[0]) && product.price <= Number(priceRange.split('-')[1]));
            return queryMatch && categoryMatch && priceMatch;
        });

        if (sort === 'priceLow') filteredProducts.sort((a, b) => a.price - b.price);
        if (sort === 'priceHigh') filteredProducts.sort((a, b) => b.price - a.price);
        if (sort === 'rating') filteredProducts.sort((a, b) => b.rating - a.rating);
        if (sort === 'newest') filteredProducts.sort((a, b) => new Date(b.added) - new Date(a.added));

        grid.innerHTML = filteredProducts.map((product) => {
            const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
            return `
                <article class="product-card" data-id="${product.id}" data-category="${product.category}" data-price="${product.price}" data-popularity="${product.popularity}" data-added="${product.added}">
                    <div class="badge-row">
                        <span class="product-badge">${product.badge}</span>
                        <span class="product-stock">${product.stock} left</span>
                    </div>
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div>
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-rating"><span>${stars}</span><span>${product.rating}</span></div>
                        <p>${product.desc}</p>
                    </div>
                    <div class="product-price">
                        <span class="price-current">${formatCurrency(product.price)}</span>
                        <span class="price-old">${formatCurrency(product.oldPrice)}</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn wishlist-btn ${isWishlisted(product.id) ? 'wishlisted' : ''}" data-action="wishlist" data-id="${product.id}">${isWishlisted(product.id) ? '♥' : '❤'}</button>
                        <button class="btn btn-buy" data-action="buy" data-id="${product.id}">Buy Now</button>
                        <button class="btn btn-cart" data-action="add" data-id="${product.id}">Add to Cart</button>
                    </div>
                </article>
            `;
        }).join('');

        attachProductEvents();
    };

    const goToSearchResult = () => {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        if (!query) return;
        const matchedProducts = products.filter((product) => product.name.toLowerCase().includes(query) || product.desc.toLowerCase().includes(query));

        if (!matchedProducts.length) {
            alert('No matching products found.');
            return;
        }

        const grid = document.getElementById('productGrid');
        if (!grid) return;
        const firstCard = grid.querySelector('.product-card');
        if (matchedProducts.length === 1 && firstCard) {
            openProductModal(matchedProducts[0].id);
            return;
        }
        if (firstCard) {
            firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
    if (searchButton) {
        searchButton.addEventListener('click', () => {
            applyFilters();
            goToSearchResult();
        });
    }
    if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if (priceFilter) priceFilter.addEventListener('change', applyFilters);
    if (sortFilter) sortFilter.addEventListener('change', applyFilters);
    categoryButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;
            if (categoryFilter) categoryFilter.value = category;
            applyFilters();
        });
    });
}

function initCartPanel() {
    const cartToggle = document.getElementById('cartToggle');
    const closeCart = document.getElementById('closeCart');
    const checkoutButton = document.getElementById('checkoutButton');
    if (cartToggle) cartToggle.addEventListener('click', openCartPanel);
    if (closeCart) closeCart.addEventListener('click', closeCartPanel);
    if (checkoutButton) checkoutButton.addEventListener('click', () => {
        if (!cart.length) {
            alert('Your cart is empty. Add items before checkout.');
            return;
        }
        if (!currentUser) {
            alert('Please sign in before continuing to checkout.');
            window.location.href = 'login.html';
            return;
        }
        window.location.href = 'checkout.html';
    });
}

function openCartPanel() {
    document.getElementById('cartPanel').classList.add('open');
}

function closeCartPanel() {
    document.getElementById('cartPanel').classList.remove('open');
}

function initDropdown() {
    const toggle = document.getElementById('categoryToggle');
    const dropdown = document.querySelector('.dropdown');
    if (!toggle || !dropdown) return;
    toggle.addEventListener('click', () => {
        dropdown.classList.toggle('open');
    });
    document.addEventListener('click', (event) => {
        if (!dropdown.contains(event.target)) dropdown.classList.remove('open');
    });
}

function openProductModal(id) {
    const product = findProduct(id);
    if (!product) return;
    const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
    const modalBody = document.getElementById('modalBody');
    if (!modalBody) return;
    modalBody.innerHTML = `
        <div class="product-details">
            <img src="${product.image}" alt="${product.name}">
            <div>
                <span class="product-badge">${product.badge}</span>
                <h3>${product.name}</h3>
                <p>${product.desc}</p>
                <div class="product-rating"><span>${stars}</span><span>${product.rating} / 5</span></div>
                <div class="product-price" style="margin-top: 1rem; gap: 1.2rem;">
                    <span class="price-current">${formatCurrency(product.price)}</span>
                    <span class="price-old">${formatCurrency(product.oldPrice)}</span>
                </div>
                <ul class="spec-list">
                    ${Object.entries(product.specs).map(([key, value]) => `<li><span>${key}</span><strong>${value}</strong></li>`).join('')}
                </ul>
                <div class="modal-actions">
                    <button class="btn btn-buy" id="modalBuy">Buy Now</button>
                    <button class="btn btn-cart" id="modalAdd">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    const modal = document.getElementById('productModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    
    document.getElementById('modalBuy').addEventListener('click', () => {
        addToCart(id, 1, false);
        window.location.href = 'checkout.html';
    });
    document.getElementById('modalAdd').addEventListener('click', () => {
        addToCart(id);
        closeProductModal();
    });
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

function initProfileMenu() {
    const profileToggle = document.getElementById('profileToggle');
    const profileMenu = document.getElementById('profileMenu');
    if (!profileToggle || !profileMenu) return;

    profileToggle.addEventListener('click', () => {
        if (!currentUser) {
            window.location.href = 'login.html';
            return;
        }

        profileMenu.innerHTML = `
            <div class="profile-card">
                <strong>${currentUser.username}</strong>
                <span>${currentUser.email}</span>
            </div>
            <button class="btn btn-secondary" id="viewHistoryAction" type="button">Order History</button>
            <button class="btn btn-secondary" id="viewWishlistAction" type="button">My Wishlist</button>
            <button class="btn btn-secondary" id="editProfileAction" type="button">Edit Profile</button>
            <button class="btn btn-secondary" id="logoutAction" type="button">Logout</button>
        `;
        profileMenu.classList.toggle('open');
        profileMenu.setAttribute('aria-hidden', !profileMenu.classList.contains('open'));

        const viewHistoryAction = document.getElementById('viewHistoryAction');
        const viewWishlistAction = document.getElementById('viewWishlistAction');
        const editProfileAction = document.getElementById('editProfileAction');
        const logoutAction = document.getElementById('logoutAction');

        if (viewHistoryAction) {
            viewHistoryAction.addEventListener('click', () => {
                window.location.href = 'order-history.html';
            });
        }

        if (viewWishlistAction) {
            viewWishlistAction.addEventListener('click', () => {
                if (!currentUser && !wishlist.length) {
                    window.location.href = 'login.html';
                    return;
                }
                openWishlistModal();
                profileMenu.classList.remove('open');
                profileMenu.setAttribute('aria-hidden', 'true');
            });
        }

        if (editProfileAction) {
            editProfileAction.addEventListener('click', () => {
                openProfileModal();
                profileMenu.classList.remove('open');
                profileMenu.setAttribute('aria-hidden', 'true');
            });
        }

        if (logoutAction) {
            logoutAction.addEventListener('click', () => {
                clearSession();
                window.location.href = 'index.html';
            });
        }
    });

    document.addEventListener('click', (event) => {
        if (!profileMenu.classList.contains('open')) return;
        const target = event.target;
        if (!profileMenu.contains(target) && !profileToggle.contains(target)) {
            profileMenu.classList.remove('open');
            profileMenu.setAttribute('aria-hidden', 'true');
        }
    });
}

function initProfileModal() {
    const profileModal = document.getElementById('profileModal');
    const closeProfileModalBtn = document.getElementById('closeProfileModal');
    const profileModalClose = document.getElementById('profileModalClose');
    const profileForm = document.getElementById('profileForm');

    if (closeProfileModalBtn) closeProfileModalBtn.addEventListener('click', closeProfileModal);
    if (profileModalClose) profileModalClose.addEventListener('click', closeProfileModal);
    if (profileForm) profileForm.addEventListener('submit', saveProfileChanges);
}

function openProfileModal() {
    if (!currentUser) return;
    const usernameInput = document.getElementById('profileUsername');
    const emailInput = document.getElementById('profileEmail');
    const passwordInput = document.getElementById('profilePassword');
    const phoneInput = document.getElementById('profilePhone');
    const addressInput = document.getElementById('profileAddress');
    const profileMeta = document.getElementById('profileMeta');
    const profileModal = document.getElementById('profileModal');
    const profileSummary = document.getElementById('profileSummary');
    const profileSummaryContent = document.getElementById('profileSummaryContent');
    const profileForm = document.getElementById('profileForm');

    if (!usernameInput || !emailInput || !passwordInput || !profileModal || !profileSummary || !profileSummaryContent || !profileForm) return;

    // populate from saved users (to include extra fields)
    const users = getUsers();
    const user = users.find((u) => u.email === currentUser.email) || { username: currentUser.username, email: currentUser.email };
    usernameInput.value = user.username || currentUser.username;
    emailInput.value = user.email || currentUser.email;
    passwordInput.value = '';
    if (phoneInput) phoneInput.value = user.phone || '';
    if (addressInput) addressInput.value = user.address || '';
    if (profileMeta) {
        const toPayCount = orderHistory.filter((order) => order.status === 'To Pay').length;
        const toShipCount = orderHistory.filter((order) => order.status === 'To Ship').length;
        const toReceiveCount = orderHistory.filter((order) => order.status === 'To Receive').length;
        const wishlistCount = wishlist ? wishlist.length : 0;
        profileMeta.innerHTML = `
            <div class="status-summary status-summary-grid">
                <button type="button" class="status-card status-card-button" data-action="orders">
                    <span>To Pay</span>
                    <strong>${toPayCount}</strong>
                </button>
                <button type="button" class="status-card status-card-button" data-action="orders">
                    <span>To Ship</span>
                    <strong>${toShipCount}</strong>
                </button>
                <button type="button" class="status-card status-card-button" data-action="orders">
                    <span>To Receive</span>
                    <strong>${toReceiveCount}</strong>
                </button>
                <button type="button" class="status-card status-card-button" data-action="wishlist">
                    <span>Wishlist</span>
                    <strong>${wishlistCount}</strong>
                </button>
            </div>
        `;
    }

    profileSummaryContent.innerHTML = `
        <div class="profile-summary-grid">
            <div><span>Username</span><strong>${user.username || currentUser.username}</strong></div>
            <div><span>Email</span><strong>${user.email || currentUser.email}</strong></div>
            <div><span>Phone</span><strong>${user.phone || 'Not set'}</strong></div>
            <div><span>Address</span><strong>${user.address || 'Not set'}</strong></div>
        </div>
    `;

    profileForm.style.display = 'none';
    profileSummary.style.display = 'block';
    const headerTitle = document.querySelector('#profileModal .profile-header h3');
    if (headerTitle) headerTitle.textContent = 'Profile Overview';

    profileModal.classList.add('open');
    profileModal.setAttribute('aria-hidden', 'false');

    const showEditProfileBtn = document.getElementById('showEditProfileBtn');
    const summaryViewWishlistBtn = document.getElementById('summaryViewWishlistBtn');
    const summaryLogoutBtn = document.getElementById('summaryLogoutBtn');
    const viewWishlistBtn = document.getElementById('viewWishlistBtn');

    if (showEditProfileBtn) {
        showEditProfileBtn.onclick = () => {
            profileSummary.style.display = 'none';
            profileForm.style.display = 'block';
            if (headerTitle) headerTitle.textContent = 'Edit Profile';
        };
    }
    if (summaryViewWishlistBtn) {
        summaryViewWishlistBtn.onclick = () => {
            closeProfileModal();
            openWishlistModal();
        };
    }
    if (summaryLogoutBtn) {
        summaryLogoutBtn.onclick = () => {
            clearSession();
            window.location.href = 'index.html';
        };
    }
    if (viewWishlistBtn) {
        viewWishlistBtn.onclick = () => {
            closeProfileModal();
            openWishlistModal();
        };
    }

    document.querySelectorAll('#profileMeta .status-card-button').forEach((button) => {
        button.addEventListener('click', () => {
            const action = button.dataset.action;
            if (action === 'wishlist') {
                closeProfileModal();
                openWishlistModal();
                return;
            }
            closeProfileModal();
            window.location.href = 'order-history.html';
        });
    });
}

function closeProfileModal() {
    const profileModal = document.getElementById('profileModal');
    if (!profileModal) return;
    profileModal.classList.remove('open');
    profileModal.setAttribute('aria-hidden', 'true');
}

function initWishlistModal() {
    const wishlistModal = document.getElementById('wishlistModal');
    const closeWishlistModalBtn = document.getElementById('closeWishlistModal');
    const wishlistModalClose = document.getElementById('wishlistModalClose');

    if (closeWishlistModalBtn) closeWishlistModalBtn.addEventListener('click', closeWishlistModal);
    if (wishlistModalClose) wishlistModalClose.addEventListener('click', closeWishlistModal);
}

function openWishlistModal() {
    const wishlistModal = document.getElementById('wishlistModal');
    const wishlistItemsContainer = document.getElementById('wishlistItems');
    if (!wishlistModal || !wishlistItemsContainer) return;

    if (!wishlist.length) {
        wishlistItemsContainer.innerHTML = '<p class="empty-wishlist">Your wishlist is empty.</p>';
    } else {
        wishlistItemsContainer.innerHTML = wishlist.map((item) => `
            <div class="wishlist-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="wishlist-item-details">
                    <strong>${item.name}</strong>
                    <span>${formatCurrency(item.price)}</span>
                </div>
                <div class="wishlist-actions">
                    <button class="btn btn-secondary remove-wishlist-btn" data-id="${item.id}" type="button">Remove</button>
                    <button class="btn btn-primary add-wishlist-cart-btn" data-id="${item.id}" type="button">Add to Cart</button>
                </div>
            </div>
        `).join('');
    }

    wishlistModal.classList.add('open');
    wishlistModal.setAttribute('aria-hidden', 'false');
    attachWishlistModalEvents();
}

function attachWishlistModalEvents() {
    document.querySelectorAll('.remove-wishlist-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            if (id) {
                removeFromWishlist(id);
                openWishlistModal();
                renderProductGrid();
            }
        });
    });

    document.querySelectorAll('.add-wishlist-cart-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            if (id) {
                addToCart(id);
                closeWishlistModal();
                openCartPanel();
            }
        });
    });
}

function closeWishlistModal() {
    const wishlistModal = document.getElementById('wishlistModal');
    if (!wishlistModal) return;
    wishlistModal.classList.remove('open');
    wishlistModal.setAttribute('aria-hidden', 'true');
}

function saveProfileChanges(event) {
    event.preventDefault();
    const username = document.getElementById('profileUsername').value.trim();
    const email = document.getElementById('profileEmail').value.trim().toLowerCase();
    const password = document.getElementById('profilePassword').value.trim();
    const profileModal = document.getElementById('profileModal');
    const phone = document.getElementById('profilePhone') ? document.getElementById('profilePhone').value.trim() : '';
    const address = document.getElementById('profileAddress') ? document.getElementById('profileAddress').value.trim() : '';

    if (!username || !email) {
        alert('Please enter both username and email.');
        return;
    }
    if (!currentUser) {
        alert('Unable to update profile. Please log in again.');
        return;
    }

    const users = getUsers();
    const originalEmail = currentUser.email;
    const duplicateUser = users.find((user) => user.email === email && user.email !== originalEmail);
    if (duplicateUser) {
        alert('This email is already in use by another account.');
        return;
    }

    const userIndex = users.findIndex((user) => user.email === originalEmail);
    if (userIndex === -1) {
        alert('Current user not found.');
        return;
    }

    users[userIndex].username = username;
    users[userIndex].email = email;
    users[userIndex].phone = phone;
    users[userIndex].address = address;
    if (password) {
        users[userIndex].password = password;
    }
    saveUsers(users);
    saveSession({ username, email });
    updateAuthDisplay();
    if (profileModal) {
        profileModal.classList.remove('open');
        profileModal.setAttribute('aria-hidden', 'true');
    }
    alert('Profile updated successfully.');
}

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-carousel .slide');
    if (!slides.length) return;
    let current = 0;
    setInterval(() => {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
    }, 4200);
}

function initHeaderBehavior() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    let lastScrollY = window.scrollY;
    const delta = 8;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const diff = currentScrollY - lastScrollY;

        if (currentScrollY > 140 && diff > delta) {
            header.classList.add('hidden');
        } else if (lastScrollY - currentScrollY > delta || currentScrollY <= 140) {
            header.classList.remove('hidden');
        }

        lastScrollY = currentScrollY;
    });
}

function initPageEvents() {
    initHeaderBehavior();
    initProfileMenu();
    initProfileModal();
    initWishlistModal();
    const scrollTop = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => {
        if (!scrollTop) return;
        if (window.scrollY > 500) {
            scrollTop.classList.add('show');
        } else {
            scrollTop.classList.remove('show');
        }
    });
    if (scrollTop) {
        scrollTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Add click handlers for category cards
    document.querySelectorAll('.collection-card').forEach((card) => {
        card.addEventListener('click', () => {
            const categoryName = card.querySelector('h3').textContent.trim();
            const categoryFilter = document.getElementById('categoryFilter');
            if (categoryFilter) {
                categoryFilter.value = categoryName;
                categoryFilter.dispatchEvent(new Event('change'));
            }
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Attach close listeners for product modal
    const modalClose = document.getElementById('modalClose');
    const closeModal = document.getElementById('closeModal');
    if (modalClose) modalClose.addEventListener('click', closeProductModal);
    if (closeModal) closeModal.addEventListener('click', closeProductModal);
}

function initCheckoutPage() {
    const orderItemsContainer = document.getElementById('orderItems');
    const orderTotal = document.getElementById('orderTotal');
    const orderPaymentMethodLabel = document.getElementById('orderPaymentMethod');
    const orderForm = document.getElementById('orderForm');
    const receiptPopup = document.getElementById('receiptPopup');
    const receiptClose = document.getElementById('receiptClose');
    const checkoutStatus = document.getElementById('checkoutStatus');
    const customerNameInput = document.getElementById('customerName');
    const customerEmailInput = document.getElementById('customerEmail');
    const paymentInputs = document.querySelectorAll('input[name="payment"]');

    if (!orderItemsContainer || !orderTotal) return;
    if (currentUser) {
        if (customerNameInput) customerNameInput.value = currentUser.username;
        if (customerEmailInput) customerEmailInput.value = currentUser.email;
        checkoutStatus.textContent = `Checkout as ${currentUser.username}`;
    }
    if (!cart.length) {
        checkoutStatus.textContent = 'Your cart is empty.';
        orderItemsContainer.innerHTML = '<p class="empty-cart">Add items to your cart before checkout.</p>';
        orderTotal.textContent = '0.00';
        return;
    }
    const total = cart.reduce((sum, item) => {
        const product = findProduct(item.id);
        return product ? sum + item.quantity * product.price : sum;
    }, 0);
    orderItemsContainer.innerHTML = cart.map((item) => {
        const product = findProduct(item.id);
        return `<div class="order-item"><span>${item.quantity} × ${product.name}</span><span>${formatCurrency(product.price * item.quantity)}</span></div>`;
    }).join('');
    orderTotal.textContent = total.toFixed(2);
    if (orderPaymentMethodLabel) {
        const selectedPayment = document.querySelector('input[name="payment"]:checked');
        orderPaymentMethodLabel.textContent = selectedPayment ? selectedPayment.value : 'GCash';
    }

    if (paymentInputs.length) {
        paymentInputs.forEach((input) => {
            input.addEventListener('change', () => {
                if (orderPaymentMethodLabel) orderPaymentMethodLabel.textContent = input.value;
            });
        });
    }

    const backToShop = document.getElementById('backToShop');
    if (backToShop) {
        backToShop.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    const receiptCloseHandler = () => {
        if (receiptPopup) {
            receiptPopup.setAttribute('aria-hidden', 'true');
            receiptPopup.style.display = 'none';
        }
        window.location.href = 'index.html';
    };

    if (receiptClose) {
        receiptClose.addEventListener('click', receiptCloseHandler);
    }

    if (orderForm) {
        orderForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('customerName').value.trim();
            const email = document.getElementById('customerEmail').value.trim();
            const phone = document.getElementById('customerPhone').value.trim();
            const address = document.getElementById('customerAddress').value.trim();
            const payment = document.querySelector('input[name="payment"]:checked').value;
            if (!name || !email || !phone || !address) {
                alert('Please fill in all customer details.');
                return;
            }
            if (!cart.length) {
                alert('Your cart is empty.');
                return;
            }
            const totalAmount = cart.reduce((sum, item) => {
                const product = findProduct(item.id);
                return product ? sum + product.price * item.quantity : sum;
            }, 0);
            const orderStatus = payment === 'COD' ? 'To Pay' : 'To Ship';
            const order = {
                id: Date.now(),
                date: new Date().toLocaleString(),
                customer: { name, email, phone, address },
                payment,
                status: orderStatus,
                items: cart.map((item) => {
                    const product = findProduct(item.id);
                    return product ? {
                        id: product.id,
                        name: product.name,
                        quantity: item.quantity,
                        price: product.price
                    } : null;
                }).filter(Boolean),
                total: totalAmount
            };
            orderHistory.unshift(order);
            saveOrderHistory();
            showReceipt();
            cart = [];
            saveCart();
        });
    }

    function showReceipt() {
        if (receiptPopup) {
            const receiptDetails = document.getElementById('receiptDetails');
            const payment = document.querySelector('input[name="payment"]:checked')?.value || 'GCash';
            const itemSummary = cart.map((item) => {
                const product = findProduct(item.id);
                return product ? `${item.quantity} x ${product.name}` : '';
            }).filter(Boolean).join(', ');
            const total = cart.reduce((sum, item) => {
                const product = findProduct(item.id);
                return product ? sum + product.price * item.quantity : sum;
            }, 0);
            if (receiptDetails) {
                receiptDetails.textContent = `Order: ${itemSummary}. Total: ${formatCurrency(total)}. Payment method: ${payment}.`;
            }
            receiptPopup.setAttribute('aria-hidden', 'false');
            receiptPopup.style.display = 'grid';
        }
    }
}

function initOrderHistoryPage() {
    const historyContainer = document.getElementById('orderHistoryList');
    const historyStatus = document.getElementById('historyStatus');
    const backToShop = document.getElementById('historyBackToShop');

    if (backToShop) {
        backToShop.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    if (!historyContainer) return;

    if (!currentUser) {
        if (historyStatus) historyStatus.textContent = 'Please sign in to view your order history.';
        historyContainer.innerHTML = '<p class="empty-order-history">Log in to see your past orders.</p>';
        return;
    }

    if (!orderHistory.length) {
        if (historyStatus) historyStatus.textContent = 'No previous orders yet.';
        historyContainer.innerHTML = '<p class="empty-order-history">You have not placed any orders yet.</p>';
        return;
    }

    historyContainer.innerHTML = orderHistory.map((order) => `
        <article class="order-history-card">
            <div class="order-history-header">
                <div>
                    <strong>Order #${order.id}</strong>
                    <span>${order.date}</span>
                </div>
                <strong>${formatCurrency(order.total)}</strong>
            </div>
            <div class="order-history-meta">
                <span class="order-status-badge">${order.status || 'To Ship'}</span>
                <span>Payment: ${order.payment}</span>
                <span>Customer: ${order.customer.name}</span>
            </div>
            <div class="order-item-list">
                ${order.items.map((item) => `<div class="order-item"><span>${item.quantity} x ${item.name}</span><span>${formatCurrency(item.price * item.quantity)}</span></div>`).join('')}
            </div>
            <div class="order-history-actions">
                <button class="btn btn-secondary" type="button" data-action="cancel-order" data-id="${order.id}">Cancel order</button>
            </div>
        </article>
    `).join('');

    if (!historyContainer.dataset.cancelListenerAttached) {
        historyContainer.addEventListener('click', (event) => {
            const button = event.target.closest('[data-action="cancel-order"]');
            if (!button) return;
            const orderId = Number(button.dataset.id);
            if (!orderId) return;
            if (confirm('Are you sure you want to cancel this order?')) {
                orderHistory = orderHistory.filter((order) => order.id !== orderId);
                saveOrderHistory();
                initOrderHistoryPage();
            }
        });
        historyContainer.dataset.cancelListenerAttached = 'true';
    }
}
