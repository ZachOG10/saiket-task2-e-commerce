const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartTotalEl = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const cartToastEl = document.getElementById("cartToast");
const cartToastBody = document.getElementById("cartToastBody");
const addButtons = document.querySelectorAll(".add-to-cart");

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterSuccess = document.getElementById("newsletterSuccess");

const cart = [];

themeToggle.addEventListener("click", function () {
    const isDark = root.getAttribute("data-bs-theme") === "dark";

    root.setAttribute("data-bs-theme", isDark ? "light" : "dark");
    themeIcon.className = isDark ? "bi bi-moon-stars-fill fs-5" : "bi bi-sun-fill fs-5";
});

function formatNaira(amount) {
    return "₦" + amount.toLocaleString("en-NG");
}

function getCartTotal() {
    let total = 0;

    for (const item of cart) {
        total += item.price * item.qty;
    }

    return total;
}

function getCartQuantity() {
    let quantity = 0;

    for (const item of cart) {
        quantity += item.qty;
    }

    return quantity;
}

function renderCart() {
    cartCount.textContent = getCartQuantity();
    cartTotalEl.textContent = formatNaira(getCartTotal());
    cartEmpty.classList.toggle("d-none", cart.length > 0);
    clearCartBtn.disabled = cart.length === 0;

    cartItemsEl.innerHTML = cart.map(function (item, index) {
        return `
            <li class="cart-item py-3 border-bottom">
                <div class="d-flex justify-content-between align-items-start">
                    <strong>${item.name}</strong>
                    <button type="button" class="btn btn-sm btn-link text-danger p-0"
                            data-action="remove" data-index="${index}"
                            aria-label="Remove ${item.name} from cart">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-2">
                    <div>
                        <button type="button" class="btn btn-sm btn-outline-secondary"
                                data-action="decrease" data-index="${index}"
                                aria-label="Decrease quantity of ${item.name}">
                            <i class="bi bi-dash"></i>
                        </button>
                        <span class="mx-2 fw-semibold">${item.qty}</span>
                        <button type="button" class="btn btn-sm btn-outline-secondary"
                                data-action="increase" data-index="${index}"
                                aria-label="Increase quantity of ${item.name}">
                            <i class="bi bi-plus"></i>
                        </button>
                    </div>
                    <span>${formatNaira(item.price * item.qty)}</span>
                </div>
            </li>
        `;
    }).join("");
}

function addToCart(name, price) {
    const existing = cart.find(function (item) {
        return item.name === name;
    });

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name: name, price: price, qty: 1 });
    }

    renderCart();
}

addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        addToCart(name, price);

        cartToastBody.textContent =
            `${name} (${formatNaira(price)}) added. Cart total: ${formatNaira(getCartTotal())}`;
        bootstrap.Toast.getOrCreateInstance(cartToastEl).show();
    });
});

cartItemsEl.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (action === "increase") {
        cart[index].qty += 1;
    } else if (action === "decrease") {
        cart[index].qty -= 1;

        if (cart[index].qty === 0) {
            cart.splice(index, 1);
        }
    } else if (action === "remove") {
        cart.splice(index, 1);
    }

    renderCart();
});

clearCartBtn.addEventListener("click", function () {
    cart.length = 0;
    renderCart();
});

function showEmailError(message) {
    newsletterEmail.classList.add("is-invalid");
    newsletterEmail.classList.remove("is-valid");
    newsletterEmail.nextElementSibling.textContent = message;
}

function validateNewsletterEmail() {
    const value = newsletterEmail.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        showEmailError("Please enter your email address.");
        return false;
    }
    if (!pattern.test(value)) {
        showEmailError("Please enter a valid email, like name@example.com.");
        return false;
    }

    newsletterEmail.classList.remove("is-invalid");
    newsletterEmail.classList.add("is-valid");
    return true;
}

newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateNewsletterEmail()) {
        newsletterSuccess.classList.remove("d-none");
        newsletterForm.reset();
        newsletterEmail.classList.remove("is-valid");
    } else {
        newsletterSuccess.classList.add("d-none");
    }
});

newsletterEmail.addEventListener("input", validateNewsletterEmail);

renderCart();