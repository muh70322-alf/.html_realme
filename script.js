document.addEventListener('DOMContentLoaded', function() {
    // --- Database Produk Lengkap ---
    const products = {
        // Phone Series
        'realme-gt-6': { name: 'realme GT 6', price: 9999000, image: '1.webp', desc: 'Flagship Killer, Performa Tak Tertandingi.' },
        'realme-12-pro-plus': { name: 'realme 12 Pro+', price: 6999000, image: 'realme 12 Pro+.webp', desc: 'Kamera Periscope Portrait 64MP.' },
        'realme-12-plus': { name: 'realme 12+', price: 4499000, image: 'realme 12+.webp', desc: 'Layar AMOLED 120Hz, Baterai Jumbo.' },
        'realme-11': { name: 'realme 11', price: 4299000, image: 'realme 11.webp', desc: 'Tampilan premium, pengisian SuperVOOC.' },
        'realme-c67': { name: 'realme C67', price: 2999000, image: 'realme C67.webp', desc: 'Champion Entry-Level, Kamera 108MP.' },
        'realme-c55': { name: 'realme C55', price: 2599000, image: 'realme C55.webp', desc: 'Mini Capsule, Memori Besar.' },
        'realme-narzo-n65': { name: 'realme NARZO N65', price: 1999000, image: 'realme NARZO N65.webp', desc: 'Performa Gaming Terbaik di Kelasnya.' },
        'realme-note-50': { name: 'realme Note 50', price: 1299000, image: 'realme Note 50.webp', desc: 'Pilihan Terjangkau, Tahan Debu & Air.' },
        // Laptop Series
        'realme-book-pro-i9': { name: 'realme Book Pro i9', price: 18999000, image: 'realme Book Pro i9.webp', desc: 'Laptop Flagship Intel Core i9, Layar 3K.' },
        'realme-book-gaming': { name: 'realme Book Gaming', price: 16999000, image: 'realme Book Gaming.webp', desc: 'RTX Graphics, Pendingin Vapor Chamber.' },
        'realme-book-prime': { name: 'realme Book Prime', price: 10999000, image: 'realme Book Prime.webp', desc: 'Produktivitas Ultra-Slim, Intel Core i5.' },
        'realme-book-pro-r7': { name: 'realme Book Pro R7', price: 13999000, image: 'realme Book Pro R7.webp', desc: 'Ditenagai AMD Ryzen 7, Performa Kreator.' },
        // AIoT Series
        'realme-watch-4': { name: 'realme Watch 4', price: 1499000, image: 'realme Watch 4.webp', desc: 'Smartwatch Premium dengan GPS Terintegrasi.' },
        'realme-buds-air-5-pro': { name: 'realme Buds Air 5 Pro', price: 1299000, image: 'realme Buds Air 5 Pro.webp', desc: 'Audio Hi-Res, Dual Driver, ANC Canggih.' },
        'realme-buds-wireless-3': { name: 'realme Buds Wireless 3', price: 599000, image: 'realme Buds Wireless 3.webp', desc: 'Neckband Nyaman, Baterai 30 Jam.' },
        'realme-pad-2': { name: 'realme Pad 2', price: 4999000, image: 'realme Pad 2.webp', desc: 'Tablet Bertenaga dengan Layar 2K.' },
    };

    // --- State & DOM Element Caching ---
    let cart = JSON.parse(localStorage.getItem('realmeCart')) || [];
    const cartCount = document.getElementById('cart-count');
    const miniCart = document.getElementById('mini-cart');
    const cartIcon = document.getElementById('cart-icon');
    const cartClose = document.getElementById('cart-close');
    const cartItemsContainer = document.getElementById('cart-items');
    const searchIcon = document.getElementById('search-icon');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');
    const modal = document.getElementById('notification-modal');
    const modalText = document.getElementById('notification-text');
    const closeModalBtn = document.querySelector('.close-modal');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    // Memformat mata uang Rupiah
    function formatRupiah(number) {
        return 'Rp ' + number.toLocaleString('id-ID');
    }

    // --- Fungsi Helper ---
    function updateCartUI() {
        if (!cartCount || !cartItemsContainer) return;
        
        cartCount.textContent = cart.length;
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-text">Keranjang Anda kosong.</p>';
        } else {
            cart.forEach(item => {
                cartItemsContainer.innerHTML += `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <p>${formatRupiah(item.price)}</p>
                        </div>
                        <button class="remove-from-cart" data-product-id="${item.id}"><i class="fas fa-trash"></i></button>
                    </div>
                `;
            });
        }
        localStorage.setItem('realmeCart', JSON.stringify(cart));
    }

    function showNotification(message) {
        if (!modal) return;
        modalText.textContent = message;
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 2500);
    }

    function renderProducts(containerId, productKeys) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';
        productKeys.forEach((key, index) => {
            const product = products[key];
            if (!product) return;

            const card = document.createElement('div');
            card.className = 'product-card';
            card.style.animationDelay = `${index * 0.1}s`;
            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info-box">
                    <h3>${product.name}</h3>
                    <p class="description">${product.desc}</p>
                    <p class="price">${formatRupiah(product.price)}</p>
                    <div class="product-actions">
                        <a href="product-detail.html?id=${key}" class="cta-button secondary" data-action="view-product" data-product-id="${key}">Lihat Detail</a>
                        <button class="cta-button primary" data-action="add-to-cart" data-product-id="${key}">Tambah ke Keranjang</button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // --- Event Listeners untuk Interaktivitas ---

    // 1. Navbar Mobile Toggle (Hamburger)
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-times');
        });
        // Auto-close menu on link click
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                 setTimeout(() => {
                    navMenu.classList.remove('active');
                    hamburger.querySelector('i').classList.remove('fa-times');
                    hamburger.querySelector('i').classList.add('fa-bars');
                }, 300);
            });
        });
    }

    // 2. Search Overlay Toggle
    searchIcon?.addEventListener('click', (e) => {
        e.preventDefault();
        searchOverlay?.classList.add('active');
        searchInput?.focus();
    });

    searchClose?.addEventListener('click', () => {
        searchOverlay?.classList.remove('active');
        searchInput.value = '';
    });
    
    // 3. Search Logic
    function handleSearch() {
        const query = searchInput.value.trim();
        if (query) {
            // Cabang ke halaman hasil pencarian dengan query
            window.location.href = `search-results.html?q=${encodeURIComponent(query)}`;
        } else {
            showNotification('Silakan masukkan kata kunci pencarian.');
        }
    }
    
    // Trigger search on Enter key press
    searchInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSearch();
        }
    });

    // 4. Mini Cart Toggle
    cartIcon?.addEventListener('click', (e) => {
        // Mencegah navigasi default ke cart.html dan membuka mini-cart
        e.preventDefault(); 
        miniCart?.classList.toggle('active');
    });

    cartClose?.addEventListener('click', () => {
        miniCart?.classList.remove('active');
    });

    // 5. Notification Modal Close
    closeModalBtn?.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // 6. Event Delegation for Product Actions (Add/View/Remove)
    document.body.addEventListener('click', (e) => {
        // Mencari target terdekat dengan atribut data-action, atau class spesifik
        const target = e.target.closest('[data-action], .view-hero-btn, .add-hero-btn, .remove-from-cart');

        if (!target) return;
        
        // Mengambil ID produk
        let productId = target.dataset.productId;
        if (target.classList.contains('view-hero-btn') || target.classList.contains('add-hero-btn')) {
            const activeSlide = document.querySelector('.slide.active');
            if (activeSlide) {
                productId = activeSlide.dataset.heroId;
            }
        }
        
        // Action: Add to Cart (Tombol Tambah ke Keranjang)
        if (target.dataset.action === 'add-to-cart' || target.classList.contains('add-hero-btn')) {
            e.preventDefault();
            const productToAdd = products[productId];
            if (productToAdd && !cart.some(item => item.id === productId)) {
                cart.push({ ...productToAdd, id: productId });
                updateCartUI();
                showNotification(`${productToAdd.name} ditambahkan ke keranjang!`);
            } else if (productToAdd) {
                showNotification(`${productToAdd.name} sudah ada di keranjang.`);
            }
        }

        // Action: Remove from Cart (Tombol Hapus di mini-cart)
        if (target.classList.contains('remove-from-cart')) {
            e.preventDefault();
            const index = cart.findIndex(item => item.id === productId);
            if (index > -1) {
                const productName = cart[index].name;
                cart.splice(index, 1);
                updateCartUI();
                showNotification(`${productName} dihapus dari keranjang.`);
            }
        }

        // Action: View Product (Cukup biarkan anchor tag yang menangani navigasi)
        // Link untuk Lihat Detail sudah benar mengarah ke product-detail.html?id=...
    });


    // --- Inisialisasi: Render Produk & Update UI ---
    
    updateCartUI();

    // Render produk di index.html
    if (document.getElementById('phone-showcase-grid')) {
        const phoneKeys = ['realme-gt-6', 'realme-12-pro-plus', 'realme-c67', 'realme-narzo-n65'];
        renderProducts('phone-showcase-grid', phoneKeys);
    }
    if (document.getElementById('aiot-showcase-grid')) {
        const aiotKeys = ['realme-watch-4', 'realme-buds-air-5-pro', 'realme-buds-wireless-3', 'realme-pad-2'];
        renderProducts('aiot-showcase-grid', aiotKeys);
    }
    
    // Render produk di laptop.html
    if (document.getElementById('laptop-grid')) {
        const laptopKeys = ['realme-book-pro-i9', 'realme-book-prime', 'realme-book-gaming', 'realme-book-pro-r7'];
        renderProducts('laptop-grid', laptopKeys);
    }
    
    // --- Hero Slider Logic (for index.html) ---
    const sliderWrapper = document.querySelector('.slide-wrapper');
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentSlide = 0;
    
    if (sliderWrapper) {
        // Create Dots
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.className = 'dot';
            if (index === 0) dot.classList.add('active');
            dotsContainer?.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');
        showSlide(0); // Show first slide initially

        function showSlide(index) {
            sliderWrapper.style.transform = `translateX(-${index * 100}%)`;
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
            currentSlide = index;
        }

        // Auto-play feature
        let slideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000);

        // Pause on hover
        sliderWrapper.addEventListener('mouseenter', () => clearInterval(slideInterval));
        sliderWrapper.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(currentSlide);
            }, 5000);
        });

        // Dot navigation
        dots.forEach((dot, index) => dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        }));
    }
});