document.addEventListener("DOMContentLoaded", () => {
    // ------------------ Cart Functionality ------------------
    const cartSidebar = document.getElementById("cart-sidebar");
    const cartIcon = document.getElementById("cart-icon");
    const cartItems = document.getElementById("cart-items");
    const grandTotalEle = document.getElementById("grand-total");

    let cart = [];

    // Toggle cart sidebar on cart icon click
    cartIcon.addEventListener("click", () => {
        cartSidebar.classList.toggle("show");
    });

    // Add event listeners to all Buy Now buttons
    const buyButtons = document.querySelectorAll(".product-container button");
    buyButtons.forEach(button => {
        button.addEventListener("click", () => {
            const productDiv = button.closest(".product");
            const productName = productDiv.querySelector("h3").innerText;

            const priceText = productDiv.querySelector("p").innerText;
            const productPrice = parseFloat(priceText.replace(/Rs\.|\s|,/g, ""));

            const quantityInput = productDiv.querySelector("input");
            let quantity = parseInt(quantityInput.value);

            if (!quantity || quantity < 1) {
                alert("Enter a valid quantity!");
                return;
            }

            const existing = cart.find(item => item.name === productName);
            if (existing) {
                existing.quantity += quantity;
            } else {
                cart.push({ name: productName, price: productPrice, quantity });
            }

            renderCart();
            cartSidebar.classList.add("show");
        });
    });

    // Render cart items
    function renderCart() {
        cartItems.innerHTML = "";
        let total = 0;

        cart.forEach(item => {
            const div = document.createElement("div");
            div.innerHTML = `
                <h4>${item.name}</h4>
                <p>Rs. ${item.price} x ${item.quantity}</p>
                <p>Total: Rs. ${item.price * item.quantity}</p>
            `;
            cartItems.appendChild(div);
            total += item.price * item.quantity;
        });

        grandTotalEle.innerText = "Grand Total: Rs. " + total;
    }

    // ------------------ Checkout Button (Local eSewa Simulation) ------------------
    const checkoutBtn = document.querySelector("#cart-sidebar button");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", (e) => {
            e.preventDefault();

            const totalFromCarts = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            if (totalFromCarts === 0) {
                alert("Cart is empty!");
                return;
            }

            // Redirect to local fake eSewa login page
            window.location.href = "esewa-login.html";
        });
    }

    // ------------------ Carousel Functionality ------------------
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-container img');
    const totalSlides = slides.length;

    slides.forEach(slide => slide.style.display = 'none');
    if (slides[0]) slides[0].style.display = 'block';

    function showNextSlide() {
        slides[currentSlide].style.display = 'none';
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].style.display = 'block';
    }

    function showPrevSlide() {
        slides[currentSlide].style.display = 'none';
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        slides[currentSlide].style.display = 'block';
    }

    const nextBtn = document.querySelector('.carousel-buttons .next');
    const prevBtn = document.querySelector('.carousel-buttons .prev');

    if (nextBtn) nextBtn.addEventListener('click', showNextSlide);
    if (prevBtn) prevBtn.addEventListener('click', showPrevSlide);

    setInterval(showNextSlide, 5000);
});
