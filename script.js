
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
        cartItems.innerHTML = "";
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

    const distanceInput = document.getElementById("delivery-distance");
    const distance = Number(distanceInput.value);

    if (distanceInput.value.trim() === "" || !Number.isFinite(distance) || distance < 0) {
        alert("Please enter a valid delivery distance in kilometers.");
        return;
    }

    const paymentType = getPaymentType(selectedPayment);
    const paymentDetails = {};

    if (paymentType === "wallet") {
        paymentDetails.phone = document.getElementById("payment-number").value.trim();
        paymentDetails.name = document.getElementById("payment-name").value.trim();
    } else if (paymentType === "ecard") {
        paymentDetails.reference = document.getElementById("payment-reference").value.trim();
        paymentDetails.cardholder = document.getElementById("payment-cardholder").value.trim();
    } else {
        paymentDetails.confirmationName = document.getElementById("payment-confirmation-name").value.trim();
        paymentDetails.phone = document.getElementById("payment-cod-phone").value.trim();
    }

    if (Object.values(paymentDetails).some(value => !value)) {
        alert("Please complete all required payment details.");
        return;
    }

    customer.deliveryDistance = distance;
    customer.paymentDetails = paymentDetails;
    customer.paymentMethod = selectedPayment.value;

    saveCustomer();
    displayOrderReview();
});


function showEmptyCartPopup() {
    const overlay = document.createElement("div");
    overlay.className = "confirmation-overlay";

    const modal = document.createElement("div");
    modal.className = "confirmation-box";

    modal.innerHTML = `
        <h2>Your Cart is Empty</h2>
        <p>You haven't added anything to your cart yet.</p>
        <div class="confirmation-buttons empty-cart-actions">
            <button class="confirm-cancel-button">Let's Order!</button>
        </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    modal.querySelector(".confirm-cancel-button").addEventListener("click", function() {
        overlay.remove();
        showOverview();
    });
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

    const shippingFee = getShippingFee(Number(customer.deliveryDistance));

    reviewItems.innerHTML += `
        <div class="review-item">
            <span>Shipping Fee (${customer.deliveryDistance} km)</span>
            <strong>₱${shippingFee.toFixed(2)}</strong>
        </div>
        <p class="shipping-explanation">
            The delivery fee depends on the distance between Little Moments Cafe
            and your delivery address. Longer distances require more travel.
        </p>
    `;

    const paymentLabels = {
        phone: "Phone Number",
        name: "Account Name",
        reference: "Reference Number",
        cardholder: "Cardholder Name",
        confirmationName: "Confirmation Name"
    };

    const paymentInfo = Object.entries(customer.paymentDetails || {})
        .map(([key, value]) => `<p><strong>${paymentLabels[key] || escapeHTML(key)}:</strong> ${escapeHTML(value)}</p>`)
        .join("");

    reviewCustomer.innerHTML += paymentInfo;
    reviewTotal.textContent = (total + shippingFee).toFixed(2);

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

    const shippingFee = getShippingFee(Number(customer.deliveryDistance));

    document.getElementById("confirmed-items").innerHTML =
        orderSummary + `
            <div class="review-item">
                <span>Shipping Fee</span>
                <strong>₱${shippingFee.toFixed(2)}</strong>
            </div>
        `;

    document.getElementById("confirmed-total").textContent =
        (total + shippingFee).toFixed(2);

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


function getPaymentType(radio) {
    const label = radio.closest("label").textContent.toLowerCase();
    const value = radio.value.toLowerCase();

    if (label.includes("cashg") || value.includes("cashg") ||
        label.includes("birdpay") || value.includes("birdpay")) {
        return "wallet";
    }

    if (label.includes("e-cards") || value.includes("e-cards") ||
        label.includes("credit") || value.includes("debit") ||
        value.includes("card")) {
        return "ecard";
    }

    return "cod";
}

function getShippingFee(km) {
    if (km <= 2) return 30;
    if (km <= 5) return 45;
    if (km <= 8) return 60;
    if (km <= 12) return 80;
    return 100;
}

function setupCheckoutFields() {
    const form = document.getElementById("information-form");
    const fieldset = form.querySelector("fieldset");
    const note = fieldset.querySelector(".payment-note");

    const distanceBox = document.createElement("div");
    distanceBox.className = "checkout-extra-field";
    distanceBox.innerHTML = `
        <label for="delivery-distance">Delivery Distance (km)</label>
        <input type="number" id="delivery-distance" min="0.1" max="30"
            step="0.1" placeholder="Enter estimated distance" required>
        <p class="shipping-explanation">
            A delivery fee is added according to the distance from
            Little Moments Cafe to your delivery address. Longer distances
            require more travel.
        </p>
        <p id="shipping-estimate">Estimated shipping fee: ₱30.00</p>
    `;
    fieldset.parentNode.insertBefore(distanceBox, fieldset);

    const paymentFields = document.createElement("div");
    paymentFields.id = "payment-extra-fields";
    paymentFields.className = "checkout-extra-field";
    fieldset.insertBefore(paymentFields, note);

    function updatePaymentFields() {
        const selected = form.querySelector('input[name="payment-method"]:checked');

        if (!selected) {
            paymentFields.innerHTML = "";
            return;
        }

        const type = getPaymentType(selected);

        if (type === "wallet") {
            paymentFields.innerHTML = `
                <label for="payment-number">Phone Number</label>
                <input id="payment-number" type="tel" placeholder="Enter wallet phone number" required>
                <label for="payment-name">Account Name</label>
                <input id="payment-name" type="text" placeholder="Enter account name" required>
            `;
        } else if (type === "ecard") {
            paymentFields.innerHTML = `
                <label for="payment-reference">Reference Number</label>
                <input id="payment-reference" type="text" placeholder="Enter reference number" required>
                <label for="payment-cardholder">Cardholder Name</label>
                <input id="payment-cardholder" type="text" placeholder="Enter cardholder name" required>
            `;
        } else {
            paymentFields.innerHTML = `
                <label for="payment-confirmation-name">Confirmation Name</label>
                <input id="payment-confirmation-name" type="text" placeholder="Enter confirmation name" required>
                <label for="payment-cod-phone">Phone Number for COD Calls</label>
                <input id="payment-cod-phone" type="tel" placeholder="Enter contact number for delivery calls" required>
            `;
        }

        paymentFields.insertAdjacentHTML("beforeend", `
            <p id="payment-amount-due" class="payment-amount-due">
                Total Amount to Pay: ₱0.00
            </p>
        `);

        updateAmountDue();
    }

    function updateAmountDue() {
        const distanceInput = document.getElementById("delivery-distance");
        const km = Number(distanceInput.value);
        const shipping = distanceInput.value.trim() && km > 0
            ? getShippingFee(km) : 0;

        const subtotal = Object.values(cart).reduce(function(sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        const amount = subtotal + shipping;
        const amountDisplay = document.getElementById("payment-amount-due");

        if (amountDisplay) {
            amountDisplay.textContent = "Total Amount to Pay: ₱" + amount.toFixed(2);
        }
    }

    form.querySelectorAll('input[name="payment-method"]').forEach(function(radio) {
        const label = radio.closest("label");

        if (radio.value.toLowerCase().includes("credit") ||
            radio.value.toLowerCase().includes("debit")) {
            radio.value = "E-Cards";
            Array.from(label.childNodes).forEach(function(node) {
                if (node.nodeType === 3 && node.textContent.trim()) {
                    node.textContent = " E-Cards";
                }
            });
        }

        radio.addEventListener("change", updatePaymentFields);
    });

    distanceBox.querySelector("#delivery-distance").addEventListener("input", function() {
        const km = Number(this.value);
        const estimate = document.getElementById("shipping-estimate");

        if (this.value === "" || km <= 0) {
            estimate.textContent = "Enter your distance to calculate the shipping fee.";
        } else {
            estimate.textContent = "Estimated shipping fee: ₱" + getShippingFee(km).toFixed(2);
        }

        updateAmountDue();
    });

    updatePaymentFields();
}


setupCheckoutFields();
