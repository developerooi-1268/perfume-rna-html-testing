
const addToCartModal = document.getElementById(
    "outer-container-add-to-cart"
);

const quantityValue = document.getElementById("quantity-value");
const quantityAdd = document.getElementById("quantity-add");
const quantitySubtract = document.getElementById("quantity-subtract");

let quantity = 1;

// Open modal
function showAddToCartModal() {
    addToCartModal.style.display = "flex";
}

// Close modal
function hideAddToCartModal() {
    addToCartModal.style.display = "none";
}

// Increase quantity
quantityAdd.addEventListener("click", () => {
    quantity++;
    quantityValue.textContent = quantity;
});

// Decrease quantity
quantitySubtract.addEventListener("click", () => {
    if (quantity > 1) {
        quantity--;
        quantityValue.textContent = quantity;
    }
});

// Cart notification
function showCartMessage(type, message) {
    const box = document.getElementById("cart-message");

    box.className = "cart-message";
    box.classList.add(type);
    box.textContent = message;

    setTimeout(() => {
        box.classList.add("show");
    }, 10);

    setTimeout(() => {
        box.classList.remove("show");
    }, 3000);
}

// Add to cart
function addToCart() {
    // This is only a demonstration.
    showCartMessage(
        "error",
        "Failed to add item to cart. Please try again."
    );
}
