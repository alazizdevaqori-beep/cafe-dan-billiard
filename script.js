let cart = [];
const sellerPhone = "6285745060776"; // GANTI KE NOMOR PENJUAL

// Tambah ke keranjang
document.querySelectorAll(".btn-add").forEach(btn => {
    btn.addEventListener("click", function () {
        const card = this.parentElement;
        const name = card.getAttribute("data-name");
        const price = parseInt(card.getAttribute("data-price"));

        const item = cart.find(i => i.name === name);

        if (item) {
            item.qty++;
        } else {
            cart.push({ name, price, qty: 1 });
        }

        updateCart();
    });
});

// Update tampilan keranjang
function updateCart() {
    const cartList = document.getElementById("cart-items");
    cartList.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        const row = document.createElement("div");
        row.classList.add("cart-item");

        row.innerHTML = `
            <span>${item.name} x ${item.qty}</span>
            <span>Rp ${item.price * item.qty}</span>
        `;

        cartList.appendChild(row);
    });

    document.getElementById("cart-total").innerText = total;
}

// Tombol order
document.getElementById("orderBtn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let message = "Pesanan Baru:%0A%0A";
    let total = 0;

    cart.forEach(i => {
        message += `• ${i.name} x ${i.qty} = Rp ${i.price * i.qty}%0A`;
        total += i.price * i.qty;
    });

    message += `%0ATotal: Rp ${total}%0A%0AAlamat: (isi pembeli)%0ANama: (isi pembeli)`;

    const waURL = `https://wa.me/${sellerPhone}?text=${message}`;
    window.open(waURL, "_blank");
});
