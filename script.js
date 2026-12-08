
// @ts-nocheck
const menuItems = {
    cakes: [
        { name: "Chocolate Cake", description: "Rich and moist chocolate cake.", price: 120, image: "Images/Choc.jpeg" },
        { name: "Strawberry Shortcake", description: "Soft cake with fresh strawberries and cream.", price: 135, image: "Images/Straw.jpeg" },
        { name: "Red Velvet Cake", description: "Classic red velvet with cream cheese frosting.", price: 140, image: "Images/Red.jpeg" },
        { name: "Cheesecake", description: "Creamy cheesecake with a buttery crust.", price: 150, image: "Images/Cheese.jpeg" },
        { name: "Ube Cake", description: "Soft Filipino-inspired purple yam cake.", price: 125, image: "Images/Ube Chiffon.jpeg" },
        { name: "Carrot Cake", description: "Moist spiced cake with cream cheese icing.", price: 130, image: "Images/Carrot.jpeg" },
        { name: "Black Forest Cake", description: "Chocolate cake with cream and cherries.", price: 145, image: "Images/Black.jpeg" },
        { name: "Lemon Cake", description: "Light cake with a refreshing lemon flavor.", price: 115, image: "Images/Lemon.jpeg" },
        { name: "Mango Cake", description: "Soft cake with sweet mango cream.", price: 140, image: "Images/Mango.jpeg" },
        { name: "Tiramisu", description: "Coffee-flavored dessert with creamy layers.", price: 155, image: "Images/Tira.jpeg" }
    ],

    pastries: [
        { name: "Croissant", description: "Flaky and buttery French pastry.", price: 75, image: "Images/croi.jpeg" },
        { name: "Cinnamon Roll", description: "Soft roll with cinnamon sugar and icing.", price: 85, image: "Images/Cinna.jpeg" },
        { name: "Blueberry Muffin", description: "Soft muffin filled with blueberries.", price: 65, image: "Images/Muff.jpeg" },
        { name: "Chocolate Chip Cookie", description: "Freshly baked cookie with chocolate chips.", price: 45, image: "Images/CCC.jpeg" },
        { name: "Banana Bread", description: "Moist homemade bread with ripe bananas.", price: 60, image: "Images/BB.jpeg" },
        { name: "Cheese Danish", description: "Flaky pastry with creamy cheese filling.", price: 80, image: "Images/CD.jpeg" },
        { name: "Apple Pie", description: "Golden crust filled with cinnamon apples.", price: 95, image: "Images/AP.jpeg" },
        { name: "Egg Tart", description: "Buttery crust with smooth egg custard.", price: 55, image: "Images/ET.jpeg" },
        { name: "Ensaymada", description: "Soft Filipino bread topped with butter and cheese.", price: 50, image: "Images/Ensay.jpeg" },
        { name: "Donuts", description: "Fluffy donut with your sweet choice.", price: 50, image: "Images/Donuts.jpeg" }
    ],

    drinks: [
        { name: "Iced Coffee", description: "Chilled coffee with a smooth flavor.", price: 90, image: "Images/ico.jpeg" },
        { name: "Caramel Macchiato", description: "Espresso mixed with milk and caramel.", price: 120, image: "Images/cm.jpeg" },
        { name: "Matcha Latte", description: "Earthy matcha blended with creamy milk.", price: 115, image: "Images/ml.jpeg" },
        { name: "Iced Chocolate", description: "Sweet chocolate drink served cold.", price: 100, image: "Images/ic.jpeg" },
        { name: "Strawberry Milk", description: "Refreshing milk drink with strawberry flavor.", price: 95, image: "Images/sm.jpeg" },
        { name: "Vanilla Latte", description: "Espresso and milk with sweet vanilla.", price: 110, image: "Images/vl.jpeg" },
        { name: "Fresh Lemonade", description: "Sweet and tangy refreshing lemonade.", price: 75, image: "Images/fl.jpeg" },
        { name: "Blueberry Smoothie", description: "Blended blueberries with creamy yogurt.", price: 120, image: "Images/bs.jpeg" },
        { name: "Iced Americano", description: "Bold espresso served over ice.", price: 85, image: "Images/ia.jpeg" },
        { name: "Mango Smoothie", description: "Sweet mango blended into a creamy drink.", price: 120, image: "Images/ms.jpeg" }
    ]
};

let cart = JSON.parse(localStorage.getItem("cafeCart")) || {};
let customer = JSON.parse(localStorage.getItem("cafeCustomer")) || null;

function saveCart() {
    localStorage.setItem("cafeCart", JSON.stringify(cart));
}

function saveCustomer() {
    localStorage.setItem("cafeCustomer", JSON.stringify(customer));
}

// CUSTOM CONFIRMATION BOX
function showCafeNotice(message) {
    const overlay = document.createElement("div");
    overlay.className = "confirmation-overlay";

    const modal = document.createElement("div");
    modal.className = "confirmation-box";

    modal.innerHTML = `
        <h2>Added to Cart!</h2>
        <p>${escapeHTML(message)}</p>
        <div class="confirmation-buttons">
            <button class="keep-order-button">Continue Shopping</button>
        </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    modal.querySelector(".keep-order-button").addEventListener("click", function() {
        overlay.remove();
    });

    overlay.addEventListener("click", function(event) {
        if (event.target === overlay) {
            overlay.remove();
        }
    });
}

function showCafeConfirmation(message, onConfirm) {
    const overlay = document.createElement("div");
    overlay.className = "confirmation-overlay";

    const modal = document.createElement("div");
    modal.className = "confirmation-box";

    modal.innerHTML = `
        <h2>Are You Sure?</h2>
        <p>${escapeHTML(message)}</p>
        <div class="confirmation-buttons">
            <button class="no-button">No</button>
            <button class="confirm-cancel-button">Yes</button>
        </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    modal.querySelector(".no-button").addEventListener("click", function() {
        overlay.remove();
    });

    modal.querySelector(".confirm-cancel-button").addEventListener("click", function() {
        overlay.remove();
        onConfirm();
    });

    overlay.addEventListener("click", function(event) {
        if (event.target === overlay) {
            overlay.remove();
        }
    });
}
function showPanel(panelId) {
    const panels = [
        "login",
        "order-information",
        "order-review",
        "order-confirmation"
    ];

    panels.forEach(function(id) {
        document.getElementById(id).style.display =
            id === panelId ? "block" : "none";
    });

    if (panelId) {
        document.getElementById(panelId).scrollIntoView({
            behavior: "smooth"
        });
    }
}

function showCategory(category) {
    const menuContainer = document.querySelector(".menu-container");
    const fullMenu = document.getElementById("full-menu");
    const productList = document.getElementById("product-list");

    menuContainer.style.display = "none";
    fullMenu.style.display = "block";

    document.getElementById("menu-title").textContent =
        category.charAt(0).toUpperCase() + category.slice(1);

    document.getElementById("menu-description").textContent =
        "Choose something delicious from our menu.";

    const products = menuItems[category];

    productList.innerHTML = products.map(function(item, index) {
        const unit = category === "cakes" ? " per slice" : "";

        return `
            <div class="product-card">

                <img src="${item.image}" alt="${item.name}"
                     onerror="this.onerror=null;this.src='Images/Cakes.jpeg';">

                <div class="product-info">

                    <h3>${item.name}</h3>

                    <p>${item.description}</p>

                    <span>₱${item.price.toFixed(2)}${unit}</span>

                    <div class="product-buttons">

                        <button class="add-to-cart-button"
                            onclick="addToCart('${category}', ${index})">
                            Add to Cart
                        </button>

                        <button class="order-now-button"
                            onclick="orderNow('${category}', ${index})">
                            Order Now
                        </button>

                    </div>

                </div>
            </div>
        `;
    }).join("");

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
}

function showOverview() {
    document.querySelector(".menu-container").style.display = "grid";
    document.getElementById("full-menu").style.display = "none";

    document.getElementById("menu-title").textContent = "Our Little Treats";

    document.getElementById("menu-description").textContent =
        "Something sweet, something refreshing, something just for you.";

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
}

function addToCart(category, index) {
    const product = menuItems[category][index];
    const id = category + "-" + index;

    if (cart[id]) {
        cart[id].quantity++;
    } else {
        cart[id] = {
            name: product.name,
            price: product.price,
            quantity: 1,
            category: category
        };
    }

    saveCart();
    updateCart();

    showCafeNotice(product.name + " has been added to your cart.");
}

function orderNow(category, index) {
    const product = menuItems[category][index];
    const id = category + "-" + index;

    if (cart[id]) {
        cart[id].quantity++;
    } else {
        cart[id] = {
            name: product.name,
            price: product.price,
            quantity: 1,
            category: category
        };
    }

    saveCart();
    updateCart();

    proceedToOrder();
}

function updateCartItem(id, change) {
    if (!cart[id]) return;

    cart[id].quantity += change;

    if (cart[id].quantity <= 0) {
        delete cart[id];
    }

    saveCart();
    updateCart();
}

function removeCartItem(id) {
    if (!cart[id]) return;

    showCafeConfirmation(
        "Are you sure you want to remove " + cart[id].name + " from your cart?",
        function() {
            delete cart[id];
            saveCart();
            updateCart();
        }
    );
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let total = 0;
    let count = 0;

    const items = Object.entries(cart);

    if (items.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">☕</div>
                <h3>Your Cart is Empty</h3>
                <p>Looks like you haven't added anything yet.</p>
                <p>Explore our menu and find something sweet!</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = items.map(function(entry) {
            const id = entry[0];
            const item = entry[1];

            const subtotal = item.price * item.quantity;

            total += subtotal;
            count += item.quantity;

            return `
                <div class="cart-item">

                    <div class="cart-item-info">
                        <h3>${item.name}</h3>
                        <p>₱${item.price.toFixed(2)} each</p>
                        <p>Subtotal: ₱${subtotal.toFixed(2)}</p>
                    </div>

                    <div class="cart-controls">

                        <button onclick="updateCartItem('${id}', -1)">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="updateCartItem('${id}', 1)">
                            +
                        </button>

                        <button class="remove-button"
                            onclick="removeCartItem('${id}')">
                            Cancel
                        </button>

                    </div>

                </div>
            `;
        }).join("");
    }

    cartCount.textContent = count;
    cartTotal.textContent = total.toFixed(2);

    saveCart();
}

function showLogin() {
    showPanel("login");
}

function showOrderInformation() {
    if (!customer) {
        showPanel("login");
        return;
    }

    document.getElementById("info-name").value = customer.name || "";
    document.getElementById("info-contact").value = customer.contact || "";
    document.getElementById("customer-address").value = customer.address || "";

    const savedPayment = document.querySelector(
        'input[name="payment-method"][value="' + (customer.paymentMethod || "") + '"]'
    );

    if (savedPayment) {
        savedPayment.checked = true;
    }

    showPanel("order-information");
}

document.getElementById("login-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();
    const contact = document.getElementById("customer-contact").value.trim();

    if (!name || !contact) {
        alert("Please complete your information.");
        return;
    }

    customer = {
        name: name,
        contact: contact,
        address: ""
    };

    saveCustomer();

    showOrderInformation();
});

document.getElementById("information-form").addEventListener("submit", function(event) {
    event.preventDefault();

    customer.name = document.getElementById("info-name").value.trim();
    customer.contact = document.getElementById("info-contact").value.trim();
    customer.address = document.getElementById("customer-address").value.trim();

    if (!customer.name || !customer.contact || !customer.address) {
        alert("Please complete all customer information.");
        return;
    }

    const selectedPayment = document.querySelector(
        'input[name="payment-method"]:checked'
    );

    if (!selectedPayment) {
        alert("Please select a payment method.");
        return;
    }

    customer.paymentMethod = selectedPayment.value;

    saveCustomer();
    displayOrderReview();
});


function showEmptyCartPopup() {
    const oldPopup = document.querySelector(".empty-cart-overlay");
    if (oldPopup) oldPopup.remove();

    const overlay = document.createElement("div");
    overlay.className = "empty-cart-overlay";

    overlay.innerHTML = `
        <div class="empty-cart-popup">
            <div class="empty-cart-popup-icon">☕</div>
            <h2>Oops! Your Cart is Empty</h2>
            <p>Looks like you haven't picked your treats yet.</p>
            <p>There's something sweet waiting for you!</p>
            <button onclick="closeEmptyCartPopup(); showOverview();">
                Let's Order!
            </button>
        </div>
    `;

    document.body.appendChild(overlay);
}

function closeEmptyCartPopup() {
    const popup = document.querySelector(".empty-cart-overlay");
    if (popup) popup.remove();
}

function proceedToOrder() {
    const items = Object.keys(cart);

    if (items.length === 0) {
        showEmptyCartPopup();
        return;
    }

    if (!customer) {
        showPanel("login");
    } else {
        showOrderInformation();
    }
}

function displayOrderReview() {
    if (Object.keys(cart).length === 0) {
        showEmptyCartPopup();
        return;
    }

    const reviewCustomer = document.getElementById("review-customer");
    const reviewItems = document.getElementById("review-items");
    const reviewTotal = document.getElementById("review-total");

    reviewCustomer.innerHTML = `
        <p><strong>Name:</strong> ${escapeHTML(customer.name)}</p>
        <p><strong>Email/Phone:</strong> ${escapeHTML(customer.contact)}</p>
        <p><strong>Address:</strong> ${escapeHTML(customer.address)}</p>
        <p><strong>Payment Method:</strong> ${escapeHTML(customer.paymentMethod || "Not selected")}</p>
    `;

    let total = 0;

    reviewItems.innerHTML = Object.values(cart).map(function(item) {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        return `
            <div class="review-item">
                <span>${escapeHTML(item.name)} x${item.quantity}</span>
                <strong>₱${subtotal.toFixed(2)}</strong>
            </div>
        `;
    }).join("");

    reviewTotal.textContent = total.toFixed(2);

    showPanel("order-review");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[character];
    });
}

function editOrder() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

function confirmOrder() {
    if (Object.keys(cart).length === 0) {
        showEmptyCartPopup();
        return;
    }

    if (!customer || !customer.address) {
        alert("Please complete your customer information first.");
        showOrderInformation();
        return;
    }

    let total = 0;

    const orderSummary = Object.values(cart).map(function(item) {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        return `
            <div class="review-item">
                <span>${escapeHTML(item.name)} x${item.quantity}</span>
                <strong>₱${subtotal.toFixed(2)}</strong>
            </div>
        `;
    }).join("");

    document.getElementById("confirmed-items").innerHTML =
        orderSummary;

    document.getElementById("confirmed-total").textContent =
        total.toFixed(2);

    document.getElementById("confirmed-payment").textContent =
        customer.paymentMethod || "Not selected";

    cart = {};

    saveCart();
    updateCart();

    showPanel("order-confirmation");
}

function logout() {
    showCafeConfirmation(
        "Are you sure you want to change your account?",
        function() {
            customer = null;
            localStorage.removeItem("cafeCustomer");

            document.getElementById("account-link").textContent = "Login";

            document.getElementById("login-form").reset();
            document.getElementById("information-form").reset();

            showPanel("login");
        }
    );
}

function newOrder() {
    showCafeConfirmation(
        "Are you sure you want to start a new order?",
        function() {
            showPanel(null);

            document.getElementById("menu").scrollIntoView({
                behavior: "smooth"
            });
        }
    );
}

document.getElementById("account-link").addEventListener("click", function(event) {
    event.preventDefault();
    showLogin();
});

document.querySelectorAll('nav a[href="#cart"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showPanel(null);

        document.getElementById("cart").scrollIntoView({
            behavior: "smooth"
        });
    });
});

if (customer) {
    document.getElementById("account-link").textContent = "My Account";
}

updateCart();
