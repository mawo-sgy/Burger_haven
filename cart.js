let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cart-container");

function renderCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `<p class="empty">The cart is empty !</p>`;
        return;
    }

    cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("cart-item");

        // prix initial basé sur la quantité
        const totalPrice = (item.price * (item.quantity || 1)).toFixed(2);

        div.innerHTML = `
            <img src="${item.img}" alt="${item.title}">
            <h2>${item.title}</h2>
            <p class="price" data-price="${item.price}">${totalPrice}</p>
            <div class="quantity">
                <button class="minus">-</button>
                <span>${item.quantity || 1}</span>
                <button class="plus">+</button>
            </div>
            <div class="trash-btn"><i class="fas fa-trash"></i></div>
        `;

        cartContainer.appendChild(div);

        // références
        const plusBtn = div.querySelector(".plus");
        const minusBtn = div.querySelector(".minus");
        const qtySpan = div.querySelector("span");
        const priceEl = div.querySelector(".price");
        const basePrice = parseFloat(priceEl.getAttribute("data-price"));

        function updatePrice() {
            priceEl.textContent = (basePrice * item.quantity).toFixed(2);
        }

        // Bouton +
        plusBtn.addEventListener("click", () => {
            item.quantity = (item.quantity || 1) + 1;
            qtySpan.textContent = item.quantity;
            updatePrice();
            localStorage.setItem("cart", JSON.stringify(cart));
        });

        // Bouton –
        minusBtn.addEventListener("click", () => {
            if (item.quantity > 1) {
                item.quantity--;
                qtySpan.textContent = item.quantity;
                updatePrice();
                localStorage.setItem("cart", JSON.stringify(cart));
            }
        });

        // Bouton poubelle
        div.querySelector(".trash-btn").addEventListener("click", () => {
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        });
    });
}

renderCart();
