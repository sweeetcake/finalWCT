document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       Shopping Cart State & Logic
       ========================================================================== */
    let cart = JSON.parse(localStorage.getItem('cakes_cart')) || [];

    const cartTrigger = document.getElementById('cartTrigger');
    const floatCartTrigger = document.getElementById('floatCartTrigger');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartBadge = document.getElementById('cartBadge');
    const floatCartBadge = document.getElementById('floatCartBadge');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const cartToast = document.getElementById('cartToast');
    const shopNowBtn = document.getElementById('shopNowBtn');

    // Toggle Drawer
    function openCart() {
        if (cartOverlay) {
            cartOverlay.classList.add('open');
            document.body.style.overflow = 'hidden'; // Lock scroll
        }
    }

    function closeCart() {
        if (cartOverlay) {
            cartOverlay.classList.remove('open');
            document.body.style.overflow = ''; // Unlock scroll
        }
    }

    if (cartTrigger) cartTrigger.addEventListener('click', openCart);
    if (floatCartTrigger) floatCartTrigger.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) {
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) closeCart();
        });
    }
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', (e) => {
            closeCart();
        });
    }

    // Save & Update UI
    function updateCart() {
        localStorage.setItem('cakes_cart', JSON.stringify(cart));
        
        // Calculate Total Quantity
        const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartBadge) cartBadge.textContent = totalQty;
        if (floatCartBadge) floatCartBadge.textContent = totalQty;

        // Calculate Subtotal
        const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
        if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

        // Render Items
        renderCartItems();
    }

    function renderCartItems() {
        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart-message">
                    <i data-lucide="shopping-bag" class="empty-icon"></i>
                    <p>Your bag is empty.</p>
                    <a href="services.html" class="btn btn-secondary btn-sm" id="shopNowBtnInner">Shop Collection</a>
                </div>
            `;
            const shopBtnInner = document.getElementById('shopNowBtnInner');
            if (shopBtnInner) shopBtnInner.addEventListener('click', closeCart);
            if (typeof lucide !== 'undefined') lucide.createIcons();
            return;
        }

        let html = '';
        cart.forEach((item, index) => {
            const itemDesc = item.details ? `<p class="cart-item-desc">${item.details}</p>` : '';
            html += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4 class="cart-item-name">${item.name}</h4>
                        ${itemDesc}
                        <span class="cart-item-price">$${parseFloat(item.price).toFixed(2)}</span>
                    </div>
                    <div class="cart-item-controls">
                        <button class="btn-remove-item" data-index="${index}" aria-label="Remove item">
                            <i data-lucide="trash-2"></i>
                        </button>
                        <div class="quantity-controller">
                            <button class="qty-btn dec-qty" data-index="${index}">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn inc-qty" data-index="${index}">+</button>
                        </div>
                    </div>
                </div>
            `;
        });
        cartItemsContainer.innerHTML = html;

        // Bind events
        document.querySelectorAll('.btn-remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                cart.splice(idx, 1);
                updateCart();
            });
        });

        document.querySelectorAll('.dec-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                if (cart[idx].quantity > 1) {
                    cart[idx].quantity--;
                } else {
                    cart.splice(idx, 1);
                }
                updateCart();
            });
        });

        document.querySelectorAll('.inc-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                cart[idx].quantity++;
                updateCart();
            });
        });

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // Add to Cart Functionality
    function addToCart(id, name, price, img, details = null) {
        const existingItem = cart.find(item => 
            item.id === id && (!details || item.details === details)
        );

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id,
                name,
                price: parseFloat(price),
                img,
                quantity: 1,
                details
            });
        }
        updateCart();
        showToast(`Added ${name} to your bag!`);
    }

    function showToast(message) {
        if (!cartToast) return;
        const msgSpan = cartToast.querySelector('.toast-message');
        if (msgSpan) msgSpan.textContent = message;
        cartToast.classList.add('show');
        setTimeout(() => {
            cartToast.classList.remove('show');
        }, 2500);
    }

    // Listen for add button clicks
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-add-to-cart');
        if (!btn) return;

        const id = btn.getAttribute('data-id');
        const name = btn.getAttribute('data-name');
        const price = btn.getAttribute('data-price');
        const img = btn.getAttribute('data-img');

        addToCart(id, name, price, img);
    });

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const currentUser = localStorage.getItem('sweetcake_user');
            if (!currentUser) {
                alert("Please log in to your account before placing an order.");
                window.location.href = "account.html";
                return;
            }
            if (cart.length === 0) {
                showToast("Your bag is empty.");
                return;
            }
            showToast("Processing order...");
            setTimeout(() => {
                // Save order to history
                const currentOrders = JSON.parse(localStorage.getItem('cakes_orders')) || [];
                const newOrder = {
                    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
                    ownerName: activeCustomer.name,
                    ownerEmail: activeCustomer.email,
                    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    items: [...cart],
                    total: cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0),
                    status: 'Pending'
                };
                currentOrders.unshift(newOrder);
                localStorage.setItem('cakes_orders', JSON.stringify(currentOrders));

                const notifications = JSON.parse(localStorage.getItem('cakes_notifications')) || [];
                notifications.unshift({
                    id: 'NOTIF-' + Date.now(),
                    title: 'New Order Received',
                    message: `Order ${newOrder.id} placed by ${activeCustomer.name}`,
                    target: 'admin',
                    ownerEmail: activeCustomer.email,
                    read: false,
                    date: new Date().toISOString()
                });
                notifications.unshift({
                    id: 'NOTIF-' + (Date.now() + 1),
                    title: 'Order Confirmed',
                    message: `Your order ${newOrder.id} has been placed successfully.`,
                    target: 'user',
                    ownerEmail: activeCustomer.email,
                    read: false,
                    date: new Date().toISOString()
                });
                localStorage.setItem('cakes_notifications', JSON.stringify(notifications));

                cart = [];
                updateCart();
                closeCart();
                showToast("Order placed successfully!");
                
                // Refresh dashboards if on Account page
                if (typeof window.refreshDashboards === 'function') {
                    window.refreshDashboards();
                }
            }, 1500);
        });
    }

    /* ==========================================================================
       Custom Cake Builder Logic
       ========================================================================== */
    const sizeOptions = document.getElementById('sizeOptions');
    const flavorOptions = document.getElementById('flavorOptions');
    const frostingOptions = document.getElementById('frostingOptions');
    const toppingOptions = document.getElementById('toppingOptions');
    const customCakePrice = document.getElementById('customCakePrice');
    const customCakeSummaryText = document.getElementById('customCakeSummaryText');
    const btnAddCustomCake = document.getElementById('btnAddCustomCake');
    const customizerVisualImg = document.getElementById('customizerVisualImg');

    const flavorImageMap = {
        'Vanilla': 'images/2.jpg',
        'Belgian Chocolate': 'images/5.jpg',
        'Matcha Green Tea': 'images/3.jpg',
        'Zesty Lemon': 'images/6.jpg'
    };

    function updateCustomizer() {
        if (!sizeOptions || !flavorOptions || !frostingOptions || !toppingOptions) return;

        const activeSizeBtn = sizeOptions.querySelector('.option-btn.active');
        const activeFlavorBtn = flavorOptions.querySelector('.option-btn.active');
        const activeFrostingBtn = frostingOptions.querySelector('.option-btn.active');
        const activeToppingBtn = toppingOptions.querySelector('.option-btn.active');

        const size = activeSizeBtn ? activeSizeBtn.getAttribute('data-size') : '6';
        const sizePrice = activeSizeBtn ? parseFloat(activeSizeBtn.getAttribute('data-price')) : 35;

        const flavor = activeFlavorBtn ? activeFlavorBtn.getAttribute('data-flavor') : 'Vanilla';
        const flavorPrice = activeFlavorBtn ? parseFloat(activeFlavorBtn.getAttribute('data-price')) : 0;

        const frosting = activeFrostingBtn ? activeFrostingBtn.getAttribute('data-frosting') : 'Buttercream';
        const frostingPrice = activeFrostingBtn ? parseFloat(activeFrostingBtn.getAttribute('data-price')) : 0;

        const topping = activeToppingBtn ? activeToppingBtn.getAttribute('data-topping') : 'No Toppings';
        const toppingPrice = activeToppingBtn ? parseFloat(activeToppingBtn.getAttribute('data-price')) : 0;

        const totalPrice = sizePrice + flavorPrice + frostingPrice + toppingPrice;

        if (customizerVisualImg && flavorImageMap[flavor]) {
            customizerVisualImg.src = flavorImageMap[flavor];
        }

        let summary = `${size}" ${flavor} sponge cake with ${frosting}`;
        if (activeToppingBtn) {
            summary += `, finished with ${topping}`;
        }
        
        if (customCakeSummaryText) customCakeSummaryText.textContent = summary;
        if (customCakePrice) customCakePrice.textContent = `$${totalPrice.toFixed(2)}`;
    }

    function setupOptionSelectors(container) {
        if (!container) return;
        container.addEventListener('click', (e) => {
            const btn = e.target.closest('.option-btn');
            if (!btn) return;

            if (container === toppingOptions) {
                if (btn.classList.contains('active')) {
                    btn.classList.remove('active');
                } else {
                    container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                }
            } else {
                container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }
            updateCustomizer();
        });
    }

    setupOptionSelectors(sizeOptions);
    setupOptionSelectors(flavorOptions);
    setupOptionSelectors(frostingOptions);
    setupOptionSelectors(toppingOptions);

    if (btnAddCustomCake) {
        btnAddCustomCake.addEventListener('click', () => {
            const activeSizeBtn = sizeOptions.querySelector('.option-btn.active');
            const activeFlavorBtn = flavorOptions.querySelector('.option-btn.active');
            const activeFrostingBtn = frostingOptions.querySelector('.option-btn.active');
            const activeToppingBtn = toppingOptions.querySelector('.option-btn.active');

            const size = activeSizeBtn ? activeSizeBtn.getAttribute('data-size') : '6';
            const flavor = activeFlavorBtn ? activeFlavorBtn.getAttribute('data-flavor') : 'Vanilla';
            const frosting = activeFrostingBtn ? activeFrostingBtn.getAttribute('data-frosting') : 'Buttercream';
            const topping = activeToppingBtn ? activeToppingBtn.getAttribute('data-topping') : 'Standard';

            const summary = `${size}" ${flavor} sponge, ${frosting} frosting` + (activeToppingBtn ? `, toppings: ${topping}` : '');
            const price = parseFloat(customCakePrice.textContent.replace('$', ''));
            const img = customizerVisualImg ? customizerVisualImg.getAttribute('src') : 'images/5.jpg';

            addToCart('custom-cake-' + Date.now(), 'Custom Sweetcake', price, img, summary);
            openCart();
        });
        updateCustomizer();
    }

    /* ==========================================================================
       Menu Grid Filter
       ========================================================================== */
    const filterTabs = document.querySelector('.filter-tabs');
    const cakeCards = document.querySelectorAll('.cake-card');

    if (filterTabs) {
        filterTabs.addEventListener('click', (e) => {
            const tabBtn = e.target.closest('.filter-btn');
            if (!tabBtn) return;

            filterTabs.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            tabBtn.classList.add('active');

            const filterValue = tabBtn.getAttribute('data-filter');

            cakeCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    }

    /* ==========================================================================
       Form Submission
       ========================================================================== */
    const consultationForm = document.getElementById('consultationForm');
    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const clientName = document.getElementById('clientName').value;
            const clientEmail = document.getElementById('clientEmail').value;
            const eventDate = document.getElementById('eventDate').value;
            const inquiryType = document.getElementById('inquiryType').value;
            const clientMessage = document.getElementById('clientMessage').value;

            const messageObj = {
                id: 'MSG-' + Date.now(),
                name: clientName,
                email: clientEmail,
                date: eventDate || new Date().toISOString().split('T')[0],
                type: inquiryType,
                message: clientMessage,
                timestamp: new Date().toISOString()
            };

            const existingMessages = JSON.parse(localStorage.getItem('cakes_messages')) || [];
            existingMessages.unshift(messageObj);
            localStorage.setItem('cakes_messages', JSON.stringify(existingMessages));

            showToast(`Thank you, ${clientName}! Consultation request submitted successfully.`);
            consultationForm.reset();
        });
    }

    /* ==========================================================================
       Active Navigation Highlighting based on Pathname
       ========================================================================== */
    const navLinks = document.querySelectorAll('.nav-link');
    const floatLinks = document.querySelectorAll('.float-nav-link');
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    function highlightMenu(links) {
        links.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === pageName || (pageName === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    highlightMenu(navLinks);
    highlightMenu(floatLinks);

    // Initial cart load
    updateCart();

    highlightMenu(navLinks);
    highlightMenu(floatLinks);

    // Initial cart load
    updateCart();

    /* ==========================================================================
       CRUD Management & Dashboards System
       ========================================================================== */

    // 1. DATABASE INITIALIZERS (Seed mock data if empty)
    if (!localStorage.getItem('cakes_inventory')) {
        const defaultCakes = [
            { id: '1', name: 'Raspberry Chocolate Ganache', category: 'Chocolate', price: 48.00, img: 'images/3.jpg', description: 'Rich Belgian chocolate sponge layered with organic raspberries.', available: true },
            { id: '2', name: 'White Chocolate Strawberry', category: 'Fruit', price: 45.00, img: 'images/2.jpg', description: 'Sweet white chocolate sponge topped with fresh wild strawberry glaze.', available: true },
            { id: '3', name: 'Pistachio Matcha Mousse', category: 'Specialty', price: 52.00, img: 'images/3.jpg', description: 'Uji matcha green tea layers with premium Sicilian pistachio paste.', available: true },
            { id: '4', name: 'Dark Chocolate Truffle', category: 'Chocolate', price: 50.00, img: 'images/5.jpg', description: 'Decadent 70% dark single-origin chocolate with cocoa crumbs.', available: true }
        ];
        localStorage.setItem('cakes_inventory', JSON.stringify(defaultCakes));
    }

    if (!localStorage.getItem('cakes_owners')) {
        const defaultOwners = [
            { id: '1', name: 'Clara Oswald', email: 'clara.oswald@example.com', phone: '+1 (555) 234-5678', vipLevel: 'Gold', points: 350 },
            { id: '2', name: 'Sebastian V.', email: 'sebastian@example.com', phone: '+1 (555) 876-5432', vipLevel: 'Silver', points: 120 }
        ];
        localStorage.setItem('cakes_owners', JSON.stringify(defaultOwners));
    }

    // Initialize cakes_orders as empty since we have no user orders yet
    const existingOrders = localStorage.getItem('cakes_orders');
    if (!existingOrders || existingOrders.includes('B-1092') || existingOrders.includes('B-1543')) {
        localStorage.setItem('cakes_orders', JSON.stringify([]));
    }

    if (!localStorage.getItem('cakes_users')) {
        const defaultUsers = [
            { id: '1', username: 'admin', email: 'admin@sweetcake.com', role: 'Admin' },
            { id: '2', username: 'clara', email: 'clara.oswald@example.com', role: 'Customer' },
            { id: '3', username: 'sebastian', email: 'sebastian@example.com', role: 'Customer' }
        ];
        localStorage.setItem('cakes_users', JSON.stringify(defaultUsers));
    }

    // Current Customer Identity
    let activeCustomer = {
        name: 'Clara Oswald',
        email: 'clara.oswald@example.com',
        phone: '+1 (555) 234-5678'
    };

    const profileStr = localStorage.getItem('sweetcake_user_profile');
    if (profileStr) {
        try {
            const profile = JSON.parse(profileStr);
            activeCustomer.name = profile.displayName || profile.email.split('@')[0];
            activeCustomer.email = profile.email;
        } catch (e) {}
    }

    // 2. DASHBOARD TAB SWITCHING & ROUTING
    const roleTabs = document.querySelectorAll('.role-tab-btn');
    const userDashboardView = document.getElementById('userDashboardView');
    const adminDashboardView = document.getElementById('adminDashboardView');

    if (roleTabs.length > 0) {
        roleTabs.forEach(btn => {
            btn.addEventListener('click', () => {
                roleTabs.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const role = btn.getAttribute('data-role');
                if (role === 'admin') {
                    if (userDashboardView) userDashboardView.style.display = 'none';
                    if (adminDashboardView) adminDashboardView.style.display = 'block';
                } else {
                    if (userDashboardView) userDashboardView.style.display = 'block';
                    if (adminDashboardView) adminDashboardView.style.display = 'none';
                }
                window.refreshDashboards();
            });
        });
    }

    const customerTabs = document.querySelectorAll('.customer-tab-btn');
    const customerPanels = document.querySelectorAll('.customer-panel');

    if (customerTabs.length > 0) {
        customerTabs.forEach(btn => {
            btn.addEventListener('click', () => {
                customerTabs.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const targetTab = btn.getAttribute('data-tab');
                customerPanels.forEach(panel => {
                    panel.style.display = panel.id === targetTab ? 'block' : 'none';
                });
            });
        });
    }

    const adminTabs = document.querySelectorAll('.admin-tab-btn');
    const adminPanels = document.querySelectorAll('.admin-panel');

    if (adminTabs.length > 0) {
        adminTabs.forEach(btn => {
            btn.addEventListener('click', () => {
                adminTabs.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const targetTab = btn.getAttribute('data-tab');
                adminPanels.forEach(panel => {
                    panel.style.display = panel.id === targetTab ? 'block' : 'none';
                });
            });
        });
    }

    // 3. RENDER CUSTOMER VIEWS
    function renderCustomerServices() {
        const grid = document.getElementById('userServicesListGrid');
        if (!grid) return;
        const cakes = JSON.parse(localStorage.getItem('cakes_inventory')) || [];
        const availableCakes = cakes.filter(c => c.available);

        if (availableCakes.length === 0) {
            grid.innerHTML = `<p style='grid-column: 1/-1; text-align: center; opacity: 0.6;'>No cakes currently available.</p>`;
            return;
        }

        let html = '';
        availableCakes.forEach(cake => {
            html += `
                <div class="service-mini-card">
                    <img src="${cake.img || 'images/5.jpg'}" alt="${cake.name}" class="service-mini-img">
                    <div class="service-mini-content">
                        <h4 class="service-mini-title">${cake.name}</h4>
                        <span class="service-mini-price">$${parseFloat(cake.price).toFixed(2)}</span>
                        <p class="service-mini-desc">${cake.description || ''}</p>
                        <button class="btn btn-primary btn-sm quick-book-btn" data-cake="${cake.name}">Book Now</button>
                    </div>
                </div>
            `;
        });
        grid.innerHTML = html;

        // Quick book listener
        grid.querySelectorAll('.quick-book-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const name = e.target.getAttribute('data-cake');
                const select = document.getElementById('bookingCakeSelect');
                if (select) {
                    select.value = name;
                    // Switch tab to Book tab
                    const bookBtn = Array.from(customerTabs).find(b => b.getAttribute('data-tab') === 'userBookTab');
                    if (bookBtn) bookBtn.click();
                }
            });
        });
    }

    function populateBookingSelect() {
        const select = document.getElementById('bookingCakeSelect');
        if (!select) return;
        let cakes = [];
        try { cakes = JSON.parse(localStorage.getItem('cakes_inventory')) || []; } catch(e){}
        if (!Array.isArray(cakes)) cakes = [];
        const availableCakes = cakes.filter(c => c.available);

        let html = '<option value="" disabled selected>Select a cake...</option>';
        availableCakes.forEach(cake => {
            html += `<option value="${cake.name}">${cake.name} - $${parseFloat(cake.price).toFixed(2)}</option>`;
        });
        if (availableCakes.length === 0) html = '<option value="" disabled selected>No cakes available</option>';
        select.innerHTML = html;
    }

    function renderCustomerBookings() {
        const container = document.getElementById('userOrdersList');
        if (!container) return;

        const bookings = JSON.parse(localStorage.getItem('cakes_orders')) || [];
        const myBookings = bookings.filter(b => 
            (b.ownerName || '').toLowerCase() === (activeCustomer.name || '').toLowerCase() ||
            (b.ownerEmail && activeCustomer.email && b.ownerEmail.toLowerCase() === activeCustomer.email.toLowerCase())
        );

        // Update profile header metrics
        const bookingsCounter = document.getElementById('profileHeaderBookings');
        if (bookingsCounter) bookingsCounter.textContent = myBookings.length;

        if (myBookings.length === 0) {
            container.innerHTML = `
                <div class="empty-dashboard-state">
                    <i data-lucide="calendar" class="empty-dash-icon"></i>
                    <p>You have no active appointments or orders.</p>
                </div>
            `;
            if (typeof lucide !== 'undefined') lucide.createIcons();
            return;
        }

        let html = '';
        myBookings.forEach(booking => {
            const showCancelBtn = (booking.status === 'Pending' || booking.status === 'Preparing') ? 
                `<button class="btn btn-secondary btn-sm cancel-booking-btn" data-id="${booking.id}">Cancel Booking</button>` : '';

            html += `
                <div class="dash-card">
                    <div class="order-card-header">
                        <div>
                            <span class="order-id-label">${booking.id}</span>
                            <span class="order-date-label">Date: ${booking.date}</span>
                        </div>
                        <span class="status-badge ${getStatusBadgeClass(booking.status)}">${booking.status}</span>
                    </div>
                    <div class="order-card-body" style="padding: 0.5rem 0;">
                        <h4 style="font-size: 1.1rem; font-weight: 600;">${booking.cakeName || (booking.items ? booking.items.map(i => i.name).join(', ') : 'Custom Order')}</h4>
                        <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 0.2rem;">Total Cost: $${parseFloat(booking.total).toFixed(2)}</p>
                    </div>
                    <div class="order-card-footer" style="padding-top: 0.8rem; margin-top: 0.5rem;">
                        <div></div>
                        ${showCancelBtn}
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;

        // Cancel bookings handler
        container.querySelectorAll('.cancel-booking-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const list = JSON.parse(localStorage.getItem('cakes_orders')) || [];
                const target = list.find(b => b.id === id);
                if (target) {
                    target.status = 'Cancelled';
                    localStorage.setItem('cakes_orders', JSON.stringify(list));
                    showToast(`Booking ${id} cancelled successfully.`);
                    window.refreshDashboards();
                }
            });
        });

        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // 4. RENDER ADMIN CRUD TABLES
    function renderAdminAnalytics() {
        const bookings = JSON.parse(localStorage.getItem('cakes_orders')) || [];
        const cakes = JSON.parse(localStorage.getItem('cakes_inventory')) || [];

        const totalSales = bookings
            .filter(b => b.status !== 'Cancelled')
            .reduce((sum, b) => sum + parseFloat(b.total), 0);

        const salesVal = document.getElementById('adminTotalSales');
        const ordersVal = document.getElementById('adminTotalOrders');
        const activeVal = document.getElementById('adminActiveCakes');

        if (salesVal) salesVal.textContent = `$${totalSales.toFixed(2)}`;
        if (ordersVal) ordersVal.textContent = bookings.length;
        if (activeVal) activeVal.textContent = cakes.filter(c => c.available).length;

        // Update Analytics Chart Height
        const pendingCount = bookings.filter(b => b.status === 'Pending').length;
        const preparingCount = bookings.filter(b => b.status === 'Preparing').length;
        const deliveredCount = bookings.filter(b => b.status === 'Delivered').length;
        const maxVal = Math.max(pendingCount, preparingCount, deliveredCount, 1);

        const barPending = document.getElementById('barPending');
        const barPreparing = document.getElementById('barPreparing');
        const barDelivered = document.getElementById('barDelivered');

        if (barPending) barPending.style.height = `${(pendingCount / maxVal) * 100}%`;
        if (barPreparing) barPreparing.style.height = `${(preparingCount / maxVal) * 100}%`;
        if (barDelivered) barDelivered.style.height = `${(deliveredCount / maxVal) * 100}%`;

        // Update Customers Count
        const users = JSON.parse(localStorage.getItem('cakes_users')) || [];
        const customersVal = document.getElementById('adminTotalCustomers');
        if (customersVal) customersVal.textContent = users.length;

        // Update Donut Chart
        const adminDonutTotal = document.getElementById('adminDonutTotal');
        if (adminDonutTotal) adminDonutTotal.textContent = bookings.length;
        
        const adminLegendPending = document.getElementById('adminLegendPending');
        if (adminLegendPending) adminLegendPending.textContent = pendingCount;
        
        const adminLegendPreparing = document.getElementById('adminLegendPreparing');
        if (adminLegendPreparing) adminLegendPreparing.textContent = preparingCount;
        
        const adminLegendDelivered = document.getElementById('adminLegendDelivered');
        if (adminLegendDelivered) adminLegendDelivered.textContent = deliveredCount;
        
        const cancelledCount = bookings.filter(b => b.status === 'Cancelled').length;
        const adminLegendCancelled = document.getElementById('adminLegendCancelled');
        if (adminLegendCancelled) adminLegendCancelled.textContent = cancelledCount;

        // Update Recent Orders Table
        const recentOrdersBody = document.getElementById('adminRecentOrdersTableBody');
        if (recentOrdersBody) {
            if (bookings.length === 0) {
                recentOrdersBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 2rem; color: var(--dash-text-sub);">No orders found.</td></tr>`;
            } else {
                let html = '';
                bookings.slice(0, 5).forEach(b => {
                    let badgeClass = 'badge-pending';
                    if (b.status === 'Preparing') badgeClass = 'badge-preparing';
                    if (b.status === 'Delivered') badgeClass = 'badge-delivered';
                    if (b.status === 'Cancelled') badgeClass = 'badge-cancelled';
                    
                    html += `<tr>
                        <td>${b.id}</td>
                        <td>${b.ownerName || 'Unknown'}</td>
                        <td>${b.cakeName || 'Unknown'}</td>
                        <td class="font-weight-bold">$${parseFloat(b.total).toFixed(2)}</td>
                        <td><span class="status-badge ${badgeClass}">${b.status}</span></td>
                    </tr>`;
                });
                recentOrdersBody.innerHTML = html;
            }
        }
    }

    function renderAdminCakes() {
        const container = document.getElementById('adminCakesList');
        if (!container) return;
        const items = JSON.parse(localStorage.getItem('cakes_inventory')) || [];

        if (items.length === 0) {
            container.innerHTML = `<div class="empty-dashboard-state"><p>No cakes found in inventory.</p></div>`;
            return;
        }

        let html = '';
        items.forEach(cake => {
            html += `
                <div class="admin-table-row">
                    <div class="admin-cell"><img src="${cake.img || 'images/5.jpg'}" alt="${cake.name}" class="inventory-mini-img"></div>
                    <div class="admin-cell"><strong>${cake.name}</strong></div>
                    <div class="admin-cell">${cake.category}</div>
                    <div class="admin-cell font-weight-bold">$${parseFloat(cake.price).toFixed(2)}</div>
                    <div class="admin-cell">${cake.available ? '<span class="status-badge badge-delivered">Yes</span>' : '<span class="status-badge badge-cancelled">No</span>'}</div>
                    <div class="admin-cell actions-cell">
                        <button class="action-btn-mini action-btn-edit" data-entity="cakes" data-id="${cake.id}"><i data-lucide="edit"></i></button>
                        <button class="action-btn-mini action-btn-delete" data-entity="cakes" data-id="${cake.id}" style="margin-left: 0.5rem;"><i data-lucide="trash"></i></button>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
        bindTableActionListeners(container);
    }

    function renderAdminOwners() {
        const container = document.getElementById('adminOwnersList');
        if (!container) return;
        const owners = JSON.parse(localStorage.getItem('cakes_owners')) || [];

        if (owners.length === 0) {
            container.innerHTML = `<div class="empty-dashboard-state"><p>No owners found.</p></div>`;
            return;
        }

        let html = '';
        owners.forEach(owner => {
            html += `
                <div class="admin-table-row">
                    <div class="admin-cell"><strong>${owner.name}</strong></div>
                    <div class="admin-cell">${owner.email}</div>
                    <div class="admin-cell">${owner.phone}</div>
                    <div class="admin-cell"><span class="status-badge badge-approved">${owner.vipLevel}</span></div>
                    <div class="admin-cell font-weight-bold">${owner.points}</div>
                    <div class="admin-cell actions-cell">
                        <button class="action-btn-mini action-btn-edit" data-entity="owners" data-id="${owner.id}"><i data-lucide="edit"></i></button>
                        <button class="action-btn-mini action-btn-delete" data-entity="owners" data-id="${owner.id}" style="margin-left: 0.5rem;"><i data-lucide="trash"></i></button>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
        bindTableActionListeners(container);
    }

    function renderAdminBookings() {
        const container = document.getElementById('adminBookingsList');
        if (!container) return;
        const bookings = JSON.parse(localStorage.getItem('cakes_orders')) || [];

        if (bookings.length === 0) {
            container.innerHTML = `<div class="empty-dashboard-state"><p>No bookings found.</p></div>`;
            return;
        }

        let html = '';
        bookings.forEach(booking => {
            html += `
                <div class="admin-table-row">
                    <div class="admin-cell"><strong>${booking.id}</strong></div>
                    <div class="admin-cell">${booking.ownerName}</div>
                    <div class="admin-cell items-cell">${booking.cakeName || (booking.items ? booking.items.map(i => i.name).join(', ') : 'Custom Order')}</div>
                    <div class="admin-cell">${booking.date}</div>
                    <div class="admin-cell font-weight-bold">$${parseFloat(booking.total).toFixed(2)}</div>
                    <div class="admin-cell"><span class="status-badge ${getStatusBadgeClass(booking.status)}">${booking.status}</span></div>
                    <div class="admin-cell actions-cell" style="flex: 1.2;">
                        <button class="action-btn-mini action-btn-edit" data-entity="bookings" data-id="${booking.id}"><i data-lucide="edit"></i></button>
                        <button class="action-btn-mini action-btn-delete" data-entity="bookings" data-id="${booking.id}" style="margin-left: 0.5rem;"><i data-lucide="trash"></i></button>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
        bindTableActionListeners(container);
    }

    function renderAdminUsers() {
        const container = document.getElementById('adminUsersList');
        if (!container) return;
        const users = JSON.parse(localStorage.getItem('cakes_users')) || [];

        if (users.length === 0) {
            container.innerHTML = `<div class="empty-dashboard-state"><p>No users found.</p></div>`;
            return;
        }

        let html = '';
        users.forEach(user => {
            html += `
                <div class="admin-table-row">
                    <div class="admin-cell"><strong>${user.username}</strong></div>
                    <div class="admin-cell">${user.email}</div>
                    <div class="admin-cell"><span class="status-badge ${user.role === 'Admin' ? 'badge-pending' : 'badge-approved'}">${user.role}</span></div>
                    <div class="admin-cell actions-cell">
                        <button class="action-btn-mini action-btn-edit" data-entity="users" data-id="${user.id}"><i data-lucide="edit"></i></button>
                        <button class="action-btn-mini action-btn-delete" data-entity="users" data-id="${user.id}" style="margin-left: 0.5rem;"><i data-lucide="trash"></i></button>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
        bindTableActionListeners(container);
    }

    function getStatusBadgeClass(status) {
        switch(status.toLowerCase()) {
            case 'pending': return 'badge-pending';
            case 'preparing': return 'badge-preparing';
            case 'delivered': return 'badge-delivered';
            case 'cancelled': return 'badge-cancelled';
            case 'approved': return 'badge-approved';
            case 'rejected': return 'badge-rejected';
            default: return 'badge-default';
        }
    }

    // 5. CRUD MODAL LOGIC (ADD / EDIT / SAVE / DELETE)
    const crudOverlay = document.getElementById('crudModalOverlay');
    const crudCloseBtn = document.getElementById('crudModalCloseBtn');
    const crudCancelBtn = document.getElementById('crudModalCancelBtn');
    const crudForm = document.getElementById('crudModalForm');
    const crudTitle = document.getElementById('crudModalTitle');
    const crudBody = document.getElementById('crudModalBody');

    let currentModalEntity = '';
    let currentModalId = '';

    function openCrudModal(entity, id = '') {
        currentModalEntity = entity;
        currentModalId = id;
        
        crudTitle.textContent = (id ? 'Edit ' : 'Add ') + entity.slice(0, -1).toUpperCase();
        crudBody.innerHTML = generateFormHtml(entity, id);
        
        if (crudOverlay) crudOverlay.classList.add('open');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function closeCrudModal() {
        if (crudOverlay) crudOverlay.classList.remove('open');
        currentModalEntity = '';
        currentModalId = '';
    }

    if (crudCloseBtn) crudCloseBtn.addEventListener('click', closeCrudModal);
    if (crudCancelBtn) crudCancelBtn.addEventListener('click', closeCrudModal);

    function generateFormHtml(entity, id) {
        let items = [];
        let record = null;
        
        if (entity === 'cakes') items = JSON.parse(localStorage.getItem('cakes_inventory')) || [];
        else if (entity === 'owners') items = JSON.parse(localStorage.getItem('cakes_owners')) || [];
        else if (entity === 'bookings') items = JSON.parse(localStorage.getItem('cakes_orders')) || [];
        else if (entity === 'users') items = JSON.parse(localStorage.getItem('cakes_users')) || [];

        if (id) record = items.find(item => item.id === id);

        switch (entity) {
            case 'cakes':
                return `
                    <div class="form-group">
                        <label>Cake Name</label>
                        <input type="text" id="formCakeName" class="form-control" required value="${record ? record.name : ''}">
                    </div>
                    <div class="form-group">
                        <label>Category</label>
                        <input type="text" id="formCakeCategory" class="form-control" required value="${record ? record.category : ''}">
                    </div>
                    <div class="form-group">
                        <label>Price ($)</label>
                        <input type="number" step="0.01" id="formCakePrice" class="form-control" required value="${record ? record.price : ''}">
                    </div>
                    <div class="form-group">
                        <label>Image Path</label>
                        <input type="text" id="formCakeImg" class="form-control" value="${record ? record.img : 'images/5.jpg'}">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="formCakeDesc" class="form-control" style="height: 80px;">${record ? record.description : ''}</textarea>
                    </div>
                    <div class="form-group" style="flex-direction: row; gap: 0.5rem; align-items: center;">
                        <input type="checkbox" id="formCakeAvailable" ${record && !record.available ? '' : 'checked'}>
                        <label for="formCakeAvailable">Available in Catalog</label>
                    </div>
                `;
            case 'owners':
                return `
                    <div class="form-group">
                        <label>Owner Name</label>
                        <input type="text" id="formOwnerName" class="form-control" required value="${record ? record.name : ''}">
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" id="formOwnerEmail" class="form-control" required value="${record ? record.email : ''}">
                    </div>
                    <div class="form-group">
                        <label>Phone Number</label>
                        <input type="text" id="formOwnerPhone" class="form-control" required value="${record ? record.phone : ''}">
                    </div>
                    <div class="form-group">
                        <label>VIP Membership Tier</label>
                        <select id="formOwnerVIP" class="form-control">
                            <option value="Bronze" ${record && record.vipLevel === 'Bronze' ? 'selected' : ''}>Bronze</option>
                            <option value="Silver" ${record && record.vipLevel === 'Silver' ? 'selected' : ''}>Silver</option>
                            <option value="Gold" ${record && record.vipLevel === 'Gold' ? 'selected' : ''}>Gold</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Loyalty Points</label>
                        <input type="number" id="formOwnerPoints" class="form-control" required value="${record ? record.points : 0}">
                    </div>
                `;
            case 'bookings':
                const cakes = JSON.parse(localStorage.getItem('cakes_inventory')) || [];
                let cakeOptions = '';
                cakes.forEach(c => {
                    cakeOptions += `<option value="${c.name}" ${record && record.cakeName === c.name ? 'selected' : ''}>${c.name} - $${parseFloat(c.price).toFixed(2)}</option>`;
                });

                return `
                    <div class="form-group">
                        <label>Owner (Customer)</label>
                        <input type="text" id="formBookingOwner" class="form-control" required value="${record ? record.ownerName : 'Clara Oswald'}">
                    </div>
                    <div class="form-group">
                        <label>Select Cake / Service</label>
                        <select id="formBookingCake" class="form-control">
                            ${cakeOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Booking Date</label>
                        <input type="date" id="formBookingDate" class="form-control" required value="${record ? record.date : ''}">
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select id="formBookingStatus" class="form-control">
                            <option value="Pending" ${record && record.status === 'Pending' ? 'selected' : ''}>Pending</option>
                            <option value="Preparing" ${record && record.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
                            <option value="Delivered" ${record && record.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                            <option value="Cancelled" ${record && record.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </div>
                `;
            case 'users':
                return `
                    <div class="form-group">
                        <label>Username</label>
                        <input type="text" id="formUserUsername" class="form-control" required value="${record ? record.username : ''}">
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" id="formUserEmail" class="form-control" required value="${record ? record.email : ''}">
                    </div>
                    <div class="form-group">
                        <label>Role</label>
                        <select id="formUserRole" class="form-control">
                            <option value="Customer" ${record && record.role === 'Customer' ? 'selected' : ''}>Customer</option>
                            <option value="Admin" ${record && record.role === 'Admin' ? 'selected' : ''}>Admin</option>
                        </select>
                    </div>
                `;
            default:
                return '';
        }
    }

    if (crudForm) {
        crudForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let items = [];
            let storageKey = '';
            
            if (currentModalEntity === 'cakes') { items = JSON.parse(localStorage.getItem('cakes_inventory')) || []; storageKey = 'cakes_inventory'; }
            else if (currentModalEntity === 'owners') { items = JSON.parse(localStorage.getItem('cakes_owners')) || []; storageKey = 'cakes_owners'; }
            else if (currentModalEntity === 'bookings') { items = JSON.parse(localStorage.getItem('cakes_orders')) || []; storageKey = 'cakes_orders'; }
            else if (currentModalEntity === 'users') { items = JSON.parse(localStorage.getItem('cakes_users')) || []; storageKey = 'cakes_users'; }

            let dataObj = {};
            if (currentModalId) dataObj = items.find(i => i.id === currentModalId) || {};
            else dataObj.id = (currentModalEntity === 'bookings' ? 'B-' : '') + Math.floor(1000 + Math.random() * 9000);

            if (currentModalEntity === 'cakes') {
                dataObj.name = document.getElementById('formCakeName').value;
                dataObj.category = document.getElementById('formCakeCategory').value;
                dataObj.price = parseFloat(document.getElementById('formCakePrice').value);
                dataObj.img = document.getElementById('formCakeImg').value;
                dataObj.description = document.getElementById('formCakeDesc').value;
                dataObj.available = document.getElementById('formCakeAvailable').checked;
            } else if (currentModalEntity === 'owners') {
                dataObj.name = document.getElementById('formOwnerName').value;
                dataObj.email = document.getElementById('formOwnerEmail').value;
                dataObj.phone = document.getElementById('formOwnerPhone').value;
                dataObj.vipLevel = document.getElementById('formOwnerVIP').value;
                dataObj.points = parseInt(document.getElementById('formOwnerPoints').value);
            } else if (currentModalEntity === 'bookings') {
                dataObj.ownerName = document.getElementById('formBookingOwner').value;
                dataObj.cakeName = document.getElementById('formBookingCake').value;
                dataObj.date = document.getElementById('formBookingDate').value;
                dataObj.status = document.getElementById('formBookingStatus').value;
                
                // Set total based on cake selected
                const inventory = JSON.parse(localStorage.getItem('cakes_inventory')) || [];
                const targetCake = inventory.find(c => c.name === dataObj.cakeName);
                dataObj.total = targetCake ? targetCake.price : 45.00;
            } else if (currentModalEntity === 'users') {
                dataObj.username = document.getElementById('formUserUsername').value;
                dataObj.email = document.getElementById('formUserEmail').value;
                dataObj.role = document.getElementById('formUserRole').value;
            }

            if (!currentModalId) {
                items.push(dataObj);
            }

            localStorage.setItem(storageKey, JSON.stringify(items));
            showToast(`${currentModalEntity.slice(0, -1).toUpperCase()} record saved.`);
            closeCrudModal();
            window.refreshDashboards();
        });
    }

    function bindTableActionListeners(container) {
        container.querySelectorAll('.action-btn-edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const button = e.currentTarget;
                const entity = button.getAttribute('data-entity');
                const id = button.getAttribute('data-id');
                openCrudModal(entity, id);
            });
        });

        container.querySelectorAll('.action-btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const button = e.currentTarget;
                const entity = button.getAttribute('data-entity');
                const id = button.getAttribute('data-id');
                
                if (confirm(`Are you sure you want to delete this ${entity.slice(0, -1)}?`)) {
                    let items = [];
                    let storageKey = '';
                    if (entity === 'cakes') { items = JSON.parse(localStorage.getItem('cakes_inventory')) || []; storageKey = 'cakes_inventory'; }
                    else if (entity === 'owners') { items = JSON.parse(localStorage.getItem('cakes_owners')) || []; storageKey = 'cakes_owners'; }
                    else if (entity === 'bookings') { items = JSON.parse(localStorage.getItem('cakes_orders')) || []; storageKey = 'cakes_orders'; }
                    else if (entity === 'users') { items = JSON.parse(localStorage.getItem('cakes_users')) || []; storageKey = 'cakes_users'; }

                    const index = items.findIndex(item => item.id === id);
                    if (index !== -1) {
                        items.splice(index, 1);
                        localStorage.setItem(storageKey, JSON.stringify(items));
                        showToast(`Deleted ${entity.slice(0, -1)}.`);
                        window.refreshDashboards();
                    }
                }
            });
        });

        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // Attach Add CRUD listeners
    document.querySelectorAll('.add-crud-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const entity = e.currentTarget.getAttribute('data-entity');
            openCrudModal(entity);
        });
    });

    // 6. USER APPOINTMENT BOOKING FORM
    const userBookingForm = document.getElementById('userBookingForm');
    if (userBookingForm) {
        userBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const cakeName = document.getElementById('bookingCakeSelect').value;
            const dateVal = document.getElementById('bookingDateInput').value;
            const notes = document.getElementById('bookingNotesInput').value;

            const inventory = JSON.parse(localStorage.getItem('cakes_inventory')) || [];
            const selectedCake = inventory.find(c => c.name === cakeName);
            const totalVal = selectedCake ? selectedCake.price : 45.00;

            const bookingsList = JSON.parse(localStorage.getItem('cakes_orders')) || [];
            const newBooking = {
                id: 'B-' + Math.floor(1000 + Math.random() * 9000),
                ownerName: activeCustomer.name,
                cakeName: cakeName,
                date: dateVal,
                total: totalVal,
                status: 'Pending'
            };

            bookingsList.unshift(newBooking);
            localStorage.setItem('cakes_orders', JSON.stringify(bookingsList));
            showToast(`Appointment booked successfully for ${dateVal}!`);
            userBookingForm.reset();
            window.refreshDashboards();

            // Switch to Booking History Tab
            const historyBtn = Array.from(customerTabs).find(b => b.getAttribute('data-tab') === 'userOrdersTab');
            if (historyBtn) historyBtn.click();
        });
    }

    // 7. USER PROFILE UPDATE FORM
    const userProfileForm = document.getElementById('userProfileForm');
    if (userProfileForm) {
        userProfileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newName = document.getElementById('userProfileName').value;
            const newEmail = document.getElementById('userProfileEmail').value;
            const newPhone = document.getElementById('userProfilePhone').value;

            // Update local customer variables
            activeCustomer.name = newName;
            activeCustomer.email = newEmail;
            activeCustomer.phone = newPhone;

            // Update Owner CRUD record
            const owners = JSON.parse(localStorage.getItem('cakes_owners')) || [];
            const claraOwner = owners.find(o => o.id === '1');
            if (claraOwner) {
                claraOwner.name = newName;
                claraOwner.email = newEmail;
                claraOwner.phone = newPhone;
                localStorage.setItem('cakes_owners', JSON.stringify(owners));
            }

            // Update user accounts CRUD record
            const users = JSON.parse(localStorage.getItem('cakes_users')) || [];
            const claraUser = users.find(u => u.id === '2');
            if (claraUser) {
                claraUser.username = newName.toLowerCase().replace(' ', '');
                claraUser.email = newEmail;
                localStorage.setItem('cakes_users', JSON.stringify(users));
            }

            // Sync visual header titles
            const visualName = document.getElementById('profileHeaderName');
            const visualEmail = document.getElementById('profileHeaderEmail');
            if (visualName) visualName.textContent = newName;
            if (visualEmail) visualEmail.textContent = newEmail;

            showToast("Profile details updated.");
            window.refreshDashboards();
        });
    }

    // --- REVIEWS & FAVORITES INJECTIONS ---

    if (!localStorage.getItem('cakes_reviews')) {
        const defaultReviews = [
            { id: 'R-1', customerName: 'Sokun Thy', cakeName: 'Raspberry Chocolate Ganache', rating: 5, comment: 'Absolutely delicious! Perfectly balanced sweetness.', status: 'Approved' },
            { id: 'R-2', customerName: 'Sebastian V.', cakeName: 'Pistachio Matcha Mousse', rating: 4, comment: 'Very fresh ingredients, but sponge could be lighter.', status: 'Approved' }
        ];
        localStorage.setItem('cakes_reviews', JSON.stringify(defaultReviews));
    }

    if (!localStorage.getItem('user_favorites')) {
        localStorage.setItem('user_favorites', JSON.stringify(['1', '2', '3']));
    }

    window.renderAdminReviews = function() {
        const container = document.getElementById('adminReviewsList');
        if (!container) return;
        const reviews = JSON.parse(localStorage.getItem('cakes_reviews')) || [];
        if (reviews.length === 0) {
            container.innerHTML = `<div class="empty-dashboard-state"><p>No reviews found.</p></div>`;
            return;
        }
        let html = '';
        reviews.forEach(r => {
            html += `
                <div class="admin-table-row">
                    <div class="admin-cell"><strong>${r.customerName}</strong></div>
                    <div class="admin-cell" style="flex: 1.2;">${r.cakeName}</div>
                    <div class="admin-cell" style="color: var(--primary-color);">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
                    <div class="admin-cell" style="flex: 2;">${r.comment}</div>
                    <div class="admin-cell"><span class="status-badge ${r.status === 'Approved' ? 'badge-delivered' : 'badge-pending'}">${r.status}</span></div>
                    <div class="admin-cell actions-cell" style="flex: 1.2;">
                        ${r.status !== 'Approved' ? `<button class="action-btn-mini action-btn-approve" data-id="${r.id}"><i data-lucide="check"></i></button>` : ''}
                        <button class="action-btn-mini action-btn-delete-review" data-id="${r.id}" style="margin-left: 0.5rem;"><i data-lucide="trash"></i></button>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
        
        container.querySelectorAll('.action-btn-approve').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const list = JSON.parse(localStorage.getItem('cakes_reviews')) || [];
                const target = list.find(r => r.id === id);
                if (target) {
                    target.status = 'Approved';
                    localStorage.setItem('cakes_reviews', JSON.stringify(list));
                    showToast('Review approved.');
                    window.refreshDashboards();
                }
            });
        });

        container.querySelectorAll('.action-btn-delete-review').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                if (confirm('Delete this review?')) {
                    let list = JSON.parse(localStorage.getItem('cakes_reviews')) || [];
                    list = list.filter(r => r.id !== id);
                    localStorage.setItem('cakes_reviews', JSON.stringify(list));
                    showToast('Review deleted.');
                    window.refreshDashboards();
                }
            });
        });
        if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    window.renderUserReviews = function() {
        const container = document.getElementById('userReviewsList');
        if (!container) return;
        const reviews = JSON.parse(localStorage.getItem('cakes_reviews')) || [];
        const nameToFilter = activeCustomer.name.toLowerCase();
        const myReviews = reviews.filter(r => r.customerName.toLowerCase() === nameToFilter);
        if (myReviews.length === 0) {
            container.innerHTML = `<div class="empty-dashboard-state"><p>You haven't submitted any reviews yet.</p></div>`;
            return;
        }
        let html = '';
        myReviews.forEach(r => {
            html += `
                <div class="dash-card" style="margin-bottom: 1rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <h4 style="font-weight: 600;">${r.cakeName}</h4>
                        <span style="color: var(--primary-color);">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                    </div>
                    <p style="color: var(--text-secondary); font-size: 0.95rem;">${r.comment}</p>
                    <div style="margin-top: 0.5rem;"><span class="status-badge ${r.status === 'Approved' ? 'badge-delivered' : 'badge-pending'}">${r.status}</span></div>
                </div>
            `;
        });
        container.innerHTML = html;
    };

    window.populateReviewSelect = function() {
        const select = document.getElementById('reviewCakeSelect');
        if (!select) return;
        let cakes = [];
        try { cakes = JSON.parse(localStorage.getItem('cakes_inventory')) || []; } catch(e){}
        if (!Array.isArray(cakes)) cakes = [];
        let html = '<option value="" disabled selected>Select a cake to review...</option>';
        cakes.forEach(cake => {
            html += `<option value="${cake.name}">${cake.name}</option>`;
        });
        if (cakes.length === 0) html = '<option value="" disabled selected>No cakes available</option>';
        select.innerHTML = html;
    };

    window.renderUserFavorites = function() {
        const dashFavs = document.getElementById('userDashboardFavCakes');
        const allFavs = document.getElementById('userFavoritesList');
        if (!dashFavs && !allFavs) return;

        const cakes = JSON.parse(localStorage.getItem('cakes_inventory')) || [];
        const favIds = JSON.parse(localStorage.getItem('user_favorites')) || [];
        const favoriteCakes = cakes.filter(c => favIds.includes(c.id));

        const generateCard = (cake) => `
            <div class="fav-cake-card">
                <img src="${cake.img || 'images/3.jpg'}" alt="${cake.name}" class="fav-cake-img">
                <span class="fav-cake-name">${cake.name}</span>
                <div class="fav-cake-footer">
                    <span class="fav-cake-price">$${parseFloat(cake.price).toFixed(2)}</span>
                    <button class="fav-heart-btn active" data-id="${cake.id}">
                        <i data-lucide="heart" style="fill: var(--stat-pink-color); stroke: var(--stat-pink-color);"></i>
                    </button>
                </div>
            </div>
        `;

        let html = '';
        favoriteCakes.forEach(cake => {
            html += generateCard(cake);
        });

        if (dashFavs) {
            dashFavs.innerHTML = html || `<p style="padding: 1rem; opacity: 0.6; grid-column: 1/-1; text-align: center;">No favorites yet.</p>`;
        }
        if (allFavs) {
            allFavs.innerHTML = html || `<p style="padding: 1rem; opacity: 0.6; grid-column: 1/-1; text-align: center;">No favorites yet.</p>`;
        }
        if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    window.renderUserDashboardRecentOrders = function() {
        const container = document.getElementById('userDashboardRecentOrders');
        if (!container) return;
        const bookings = JSON.parse(localStorage.getItem('cakes_orders')) || [];
        const myBookings = bookings.filter(b => 
            (b.ownerName || '').toLowerCase() === (activeCustomer.name || '').toLowerCase() ||
            (b.ownerEmail && activeCustomer.email && b.ownerEmail.toLowerCase() === activeCustomer.email.toLowerCase())
        ).slice(0, 3);
        if (myBookings.length === 0) {
            container.innerHTML = `<p style="padding: 1rem; opacity: 0.6;">No recent orders.</p>`;
            return;
        }
        let html = '';
        myBookings.forEach(booking => {
            html += `
                <div class="order-list-item">
                    <div class="order-item-left">
                        <img src="images/3.jpg" alt="${booking.cakeName}" class="order-item-img">
                        <div class="order-item-details">
                            <span class="order-item-name">${booking.cakeName || (booking.items ? booking.items.map(i => i.name).join(', ') : 'Custom Order')}</span>
                            <span class="order-item-id-date">Order ID: ${booking.id} • ${booking.date}</span>
                        </div>
                    </div>
                    <div class="order-item-right">
                        <span class="order-item-price">$${parseFloat(booking.total).toFixed(2)}</span>
                        <span class="status-badge ${getStatusBadgeClass(booking.status)}">${booking.status}</span>
                        <button class="btn-track" onclick="openTrackingModal('${booking.id}', '${booking.cakeName}', '${booking.status}')">Track</button>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    };

    // DELEGATED EVENT LISTENERS FOR DYNAMICALLY LOADED HTML
    document.addEventListener('click', (e) => {
        // Add CRUD Action
        const addBtn = e.target.closest('.add-crud-btn');
        if (addBtn) {
            const entity = addBtn.getAttribute('data-entity');
            openCrudModal(entity);
            return;
        }

        // Toggle Favorite Action
        const favBtn = e.target.closest('.fav-heart-btn');
        if (favBtn) {
            const id = favBtn.getAttribute('data-id');
            let favIds = JSON.parse(localStorage.getItem('user_favorites')) || [];
            if (favIds.includes(id)) {
                favIds = favIds.filter(fid => fid !== id);
                showToast('Removed from favorites.');
            } else {
                favIds.push(id);
                showToast('Added to favorites.');
            }
            localStorage.setItem('user_favorites', JSON.stringify(favIds));
            window.refreshDashboards();
            return;
        }
    });

    document.addEventListener('submit', (e) => {
        // User Review Form submission
        if (e.target && e.target.id === 'userReviewForm') {
            e.preventDefault();
            const cakeName = document.getElementById('reviewCakeSelect').value;
            const rating = parseInt(document.getElementById('reviewRatingInput').value);
            const comment = document.getElementById('reviewCommentInput').value;

            const reviewsList = JSON.parse(localStorage.getItem('cakes_reviews')) || [];
            const newReview = {
                id: 'R-' + Math.floor(1000 + Math.random() * 9000),
                customerName: activeCustomer.name,
                cakeName: cakeName,
                rating: rating,
                comment: comment,
                status: 'Pending'
            };

            reviewsList.unshift(newReview);
            localStorage.setItem('cakes_reviews', JSON.stringify(reviewsList));
            showToast('Review submitted successfully! It is pending administrator approval.');
            e.target.reset();
            window.refreshDashboards();
        }
    });

    // 8. GLOBAL REFRESH ROUTINE
    window.refreshDashboards = function() {
        populateBookingSelect();
        renderCustomerServices();
        renderCustomerBookings();
        renderAdminAnalytics();
        renderAdminCakes();
        renderAdminOwners();
        renderAdminBookings();
        renderAdminUsers();
        if (typeof renderAdminReviews === 'function') renderAdminReviews();
        if (typeof renderUserReviews === 'function') renderUserReviews();
        if (typeof populateReviewSelect === 'function') populateReviewSelect();
        if (typeof renderUserFavorites === 'function') renderUserFavorites();
        if (typeof renderUserDashboardRecentOrders === 'function') renderUserDashboardRecentOrders();
        
        processNotifications();
    };

    function processNotifications() {
        const notifications = JSON.parse(localStorage.getItem('cakes_notifications')) || [];
        const currentUserStr = localStorage.getItem('sweetcake_user');
        if (!currentUserStr) return;
        
        let currentUser;
        try {
            currentUser = JSON.parse(currentUserStr);
        } catch(e) { return; }
        
        let changed = false;
        
        notifications.forEach(n => {
            if (!n.read) {
                if (n.target === 'admin' && currentUser.role === 'Administrator') {
                    showToast(n.title + ': ' + n.message);
                    n.read = true;
                    changed = true;
                } else if (n.target === 'user' && currentUser.role === 'Customer' && n.ownerEmail === activeCustomer.email) {
                    showToast(n.title + ': ' + n.message);
                    n.read = true;
                    changed = true;
                }
            }
        });
        
        if (changed) {
            // Use setTimeout to avoid infinite refresh loops with firebase db sync
            setTimeout(() => {
                localStorage.setItem('cakes_notifications', JSON.stringify(notifications));
            }, 500);
        }
    }

    // Run dashboards initialization
    window.refreshDashboards();
});

