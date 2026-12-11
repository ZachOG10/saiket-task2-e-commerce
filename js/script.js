const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

const cartCount = document.getElementById("cartCount");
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
        total += item.price;
    }

    return total;
}

addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const item = {
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        cart.push(item);
        cartCount.textContent = cart.length;

        cartToastBody.textContent =
            `${item.name} (${formatNaira(item.price)}) added. Cart total: ${formatNaira(getCartTotal())}`;
        bootstrap.Toast.getOrCreateInstance(cartToastEl).show();
    });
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