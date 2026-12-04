// add to cart responses
    function showCartMessage(type, message) {
      const box = document.getElementById("cart-message");

      box.className = "cart-message";
      box.classList.add(type);
      box.innerHTML = message;

      setTimeout(() => {
          box.classList.add("show");
      }, 10);

      setTimeout(() => {
          box.classList.remove("show");
      }, 3000);
    }

    function addToCart() {
      // Simulate adding to cart
     showCartMessage("error", "Failed to add item to cart. Please try again.");
    }