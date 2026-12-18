const cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<li>Your cart is empty.</li>";
    } else {

        cart.forEach((item, index) => {

            const li = document.createElement("li");

            li.textContent =
                `${item.name} — GH₵${item.price.toLocaleString()} `;

            const remove = document.createElement("button");

            remove.textContent = "Remove";

            remove.type = "button";

            remove.addEventListener("click", () => {
                cart.splice(index, 1);
                renderCart();
            });

            li.appendChild(remove);

            cartItems.appendChild(li);
        });
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    cartTotal.textContent =
        `GH₵${total.toLocaleString()}`;
}


// Add products to cart

document.querySelectorAll(".add-button").forEach(button => {

    button.addEventListener("click", () => {

        cart.push({
            name: button.dataset.name,
            price: Number(button.dataset.price)
        });

        renderCart();

    });

});


// WhatsApp ordering

document.getElementById("whatsapp-order")
.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Please add at least one item to your cart first.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    const products = cart.map(item =>
        `- ${item.name} — GH₵${item.price.toLocaleString()}`
    );

    const message =
        `Hello Easy Electronics, I would like to order:\n` +
        products.join("\n") +
        `\nTotal: GH₵${total.toLocaleString()}`;

    const whatsappURL =
        `https://wa.me/233554511038?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});


// Paystack placeholder

document.getElementById("paystack-button")
.addEventListener("click", () => {

    alert(
        "Online payment is not set up yet. Please order through WhatsApp for now."
    );

});