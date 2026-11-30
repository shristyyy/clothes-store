class EcommerceStore {
    constructor() {
        this.products = [];
        this.carts = [];
    }

    addToCart(productId) {
        const matchProduct = this.products.find(p => p.id === productId);
        const quantityInputEle = document.getElementById("quantity-" + matchProduct.id);

        if (!quantityInputEle.value.trim()) {
            alert("Please enter quantity");
            return;
        }

        const quantity = parseInt(quantityInputEle.value);
        if (quantity > matchProduct.stock) {
            alert("Stock is not available");
            return;
        }

        let matchingCart = this.carts.find(c => c.productId === matchProduct.id);
        if (matchingCart) {
            if (matchingCart.quantity + quantity > matchProduct.stock) {
                alert("Not enough stock");
                return;
            }
            matchingCart.quantity += quantity;
        } else {
            this.carts.push({
                id: Date.now().toString(),
                productId: matchProduct.id,
                productName: matchProduct.name,
                price: matchProduct.price,
                quantity: quantity,
                unit: matchProduct.unit
            });
        }
        this.displayCart();
        // show sidebar automatically when adding
        document.getElementById("cart-sidebar").classList.add("show");
    }

    displayCart() {
        const cartUlEle = document.getElementById("cart-items");
        cartUlEle.innerHTML = this.carts.map(cart => `
            <div key="${cart.id}" style="padding:5px; border-bottom:1px solid #ccc;">
                <h4>${cart.productName}</h4>
                <b>${cart.price} | ${cart.unit}</b>
                <p>Quantity: ${cart.quantity}</p>
                <p>Total: ${cart.price * cart.quantity}</p>
            </div>
        `).join('');

        document.getElementById("grand-total").innerText = "Grand Total: " + this.getGrandTotal();
    }

    getGrandTotal() {
        return this.carts.reduce((sum, cart) => sum + cart.price * cart.quantity, 0);
    }

    checkOutAndPayWithEsewa() {
        const secretKey = '8gBm/:&EnhH.1/q';
        const totalFromCarts = this.getGrandTotal();
        const time = new Date();
        const transactionUUID = "E-" + time.getFullYear() + time.getDay() + time.getHours() + time.getMinutes() + time.getSeconds() + time.getMilliseconds();

        const taxAmount = 0, serviceCharge = 0, deliveryCharge = 0;
        const totalAmountWithCharge = totalFromCarts + taxAmount + serviceCharge + deliveryCharge;

        const signedFieldNames = "total_amount,transaction_uuid,product_code";
        const productCode = "EPAYTEST";
        const signatureString = `total_amount=${totalAmountWithCharge},transaction_uuid=${transactionUUID},product_code=${productCode}`;
        const hash = CryptoJS.HmacSHA256(signatureString, secretKey);
        const signature = CryptoJS.enc.Base64.stringify(hash);

        const successUrl = "http://127.0.0.1:5500/lab2/success.html";
        const failureUrl = "http://127.0.0.1:5500/lab2/failure.html";

        const form = document.createElement("form");
        form.action = "https://rc-epay.esewa.com.np/api/epay/main/v2/form";
        form.method = "POST";

        const paymentData = {
            amount: totalFromCarts,
            tax_amount: taxAmount,
            total_amount: totalAmountWithCharge,
            transaction_uuid: transactionUUID,
            product_code: productCode,
            product_service_charge: serviceCharge,
            product_delivery_charge: deliveryCharge,
            success_url: successUrl,
            failure_url: failureUrl,
            signature: signature,
            signed_field_names: signedFieldNames
        };

        Object.entries(paymentData).forEach(([key, value]) => {
            let input = document.createElement("input");
            input.type = "hidden";
            input.name = key;
            input.value = value;
            form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
    }
}

class ProductStore extends EcommerceStore {
    constructor() { super(); }

    initFeaturedProducts() {
        const featuredProducts = [
            { name: "Elegant Silk Saree", price: 2499, stock: 10, unit: "piece", img: "silk saree.webp" },
            { name: "Designer Kurta Set", price: 1999, stock: 5, unit: "piece", img: "kurta.jpg" },
            { name: "Banarasi Saree", price: 3499, stock: 8, unit: "piece", img: "banarasi sari.jpg" },
        ];

        featuredProducts.forEach((p, i) => {
            this.products.push({
                id: "p" + i,
                name: p.name,
                price: p.price,
                stock: p.stock,
                unit: p.unit,
                img: p.img
            });
        });
    }
}
