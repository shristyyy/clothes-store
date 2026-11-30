class ProductStore {
    constructor() {
        this.products = [];
        this.carts = [];
    }

    initFeaturedProducts() {
        this.products = [
            {
                id: "1",
                name: "Elegant Silk Saree",
                price: 2500,
                stock: 10,
                img: "saree1.jpg"
            },
            {
                id: "2",
                name: "Designer Kurta Set",
                price: 3200,
                stock: 15,
                img: "kurta1.jpg"
            },
            {
                id: "3",
                name: "Banarasi Saree",
                price: 4000,
                stock: 8,
                img: "saree2.jpg"
            }
        ];
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        const quantityInput = document.getElementById(`quantity-${productId}`);
        let quantity = parseInt(quantityInput.value);

        if (!quantity || quantity < 1) {
            alert("Please enter a valid quantity");
            return;
        }

        if (quantity > product.stock) {
            alert("Stock not available");
            return;
        }

        const existingCart = this.carts.find(c => c.productId === productId);
        if (existingCart) {
            if (existingCart.quantity + quantity > product.stock) {
                alert("Not enough stock");
                return;
            }
            existingCart.quantity += quantity;
        } else {
            this.carts.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
        }

        this.displayCart();
    }

    displayCart() {
        const cartItems = document.getElementById("cart-items");
        cartItems.innerHTML = "";

        let grandTotal = 0;

        this.carts.forEach(cart => {
            const div = document.createElement("div");
            div.innerHTML = `
                <h4>${cart.name}</h4>
                <p>Rs. ${cart.price} x ${cart.quantity}</p>
                <p>Total: Rs. ${cart.price * cart.quantity}</p>
            `;
            cartItems.appendChild(div);

            grandTotal += cart.price * cart.quantity;
        });

        document.getElementById("grand-total").innerText = "Grand Total: Rs. " + grandTotal;
    }

    checkOutAndPayWithEsewa() {
        if (this.carts.length === 0) {
            alert("Cart is empty!");
            return;
        }

        // Put your existing esewa payment code here
        alert("Redirecting to eSewa payment...");
    }
}

window.store = new ProductStore();
window.store.initFeaturedProducts();

// Populate the featured collection section dynamically
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("featured-products");
    container.innerHTML = "";

    store.products.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");
        div.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Rs. ${product.price}</p>
            <input type="number" id="quantity-${product.id}" value="1" min="1" max="${product.stock}">
            <button onclick="store.addToCart('${product.id}')">Buy Now</button>
        `;
        container.appendChild(div);
    });
});
