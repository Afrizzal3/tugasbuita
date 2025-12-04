// Data produk (dari kode Anda)
const products = [
    {
        id: 1,
        name: "IRC NR25 Sport",
        price: 345000,
        size: "90/90 R14",
        image: "img/enviro.jpg", 
        isFeatured: true 
    },
    {
        id: 2,
        name: "Michelin Pilot Road",
        price: 1200000,
        size: "120/70 R17",
        image: "img/nr  73.jpg",
        isFeatured: false
    },
    {
        id: 3,
        name: "nr25",
        price: 550000,
        size: "185/70 R14",
        image: "img/nr25.jpg",
        isFeatured: true
    },
    {
        id: 4,
        name: "Pirelli Diablo Rosso",
        price: 1800000,
        size: "150/60 R17",
        image: "img/unnamed (3).jpg",
        isFeatured: false
    }
];

const productListDiv = document.getElementById('product-list');

// Variabel Keranjang Belanja
let cart = []; 
const instagramURL = "https://www.instagram.com/izal.3010?igsh=MXNmYWxlNTNjZnRndw=="; // GANTI DENGAN AKUN IG ANDA

// --- FUNGSI UTILITAS ---

// Fungsi untuk format harga ke Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
}

// --- FUNGSI TAMPILAN PRODUK ---

// Fungsi untuk menampilkan produk
function displayProducts() {
    productListDiv.innerHTML = ''; // Pastikan div dikosongkan terlebih dahulu
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');

        const badge = product.isFeatured ? '<div class="badge-featured">BEST SELLER</div>' : '';

        // Gunakan product.id dalam fungsi addToCart
        card.innerHTML = `
            ${badge}
            <img src="${product.image}" alt="${product.name}">
            <h3 title="${product.name}">${product.name}</h3>
            <p class="size">Ukuran: <strong>${product.size}</strong></p>
            <p class="price">${formatRupiah(product.price)}</p>
            <button class="buy-button" onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
            <a href="${instagramURL}" target="_blank" class="instagram-buy">
                Beli via Instagram <i class="fab fa-instagram"></i>
            </a>
        `;

        productListDiv.appendChild(card);
    });
}

// --- FUNGSI KERANJANG BELANJA ---

/**
 * Menambahkan produk ke keranjang
 * @param {number} productId - ID produk yang ditambahkan
 */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        // Tambahkan item baru ke keranjang
        cart.push({ 
            id: product.id, 
            name: product.name, 
            price: product.price, 
            quantity: 1 
        });
    }

    updateCartDisplay();
    alert(product.name + " berhasil ditambahkan ke keranjang!");
}

/**
 * Menghapus item dari keranjang
 * @param {number} productId - ID produk yang akan dihapus
 */
function removeItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

/**
 * Memperbarui tampilan Keranjang (header count dan modal list)
 */
function updateCartDisplay() {
    const cartCountElement = document.getElementById('cart-count');
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutButton = document.querySelector('.checkout-button');

    // 1. Perbarui hitungan total item di header
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;

    // 2. Perbarui daftar item di modal
    cartItemsElement.innerHTML = '';
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsElement.innerHTML = '<li>Keranjang belanja Anda masih kosong.</li>';
        checkoutButton.style.display = 'none'; // Sembunyikan tombol checkout jika kosong
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;

            const listItem = document.createElement('li');
            listItem.innerHTML = `
                ${item.name} x${item.quantity} 
                <span class="cart-price">(${formatRupiah(itemTotal)})</span>
                <button class="remove-btn" onclick="removeItem(${item.id})">Hapus</button>
            `;
            cartItemsElement.appendChild(listItem);
        });
        checkoutButton.style.display = 'block';
    }

    // 3. Perbarui total harga
    cartTotalElement.textContent = formatRupiah(totalPrice);
    
    // 4. Perbarui tautan checkout dengan detail pesanan (WhatsApp/DM Instagram format)
    updateCheckoutLink(totalPrice);
}


/**
 * Membangun pesan detail pesanan untuk dikirim via Instagram/WhatsApp
 * @param {number} total - Total harga pesanan
 */
function updateCheckoutLink(total) {
    const checkoutButton = document.querySelector('.checkout-button');
    let message = "Halo, saya ingin memesan ban berikut:\n\n";

    cart.forEach(item => {
        message += `- ${item.name} (${item.size ? item.size : 'Ukuran tidak tersedia'}) x ${item.quantity} = ${formatRupiah(item.price * item.quantity)}\n`;
    });

    message += `\nTotal Harga: ${formatRupiah(total)}\n\n`;
    message += "Mohon konfirmasi pesanan ini. Terima kasih!";

    // Encoding pesan agar aman untuk URL
    const encodedMessage = encodeURIComponent(message);

    // Instagram tidak mendukung pre-filled message seperti WhatsApp.
    // Kita arahkan saja ke halaman DM atau profil.
    const finalURL = `${instagramURL}`; 
    
    // Namun, kita bisa memberikan petunjuk kepada user bahwa pesan sudah disiapkan.
    // Jika Anda ingin menggunakan WhatsApp (lebih umum untuk checkout cepat):
    // const whatsappURL = `https://wa.me/6281234567890?text=${encodedMessage}`; // Ganti nomor

    checkoutButton.onclick = function() {
        alert("Anda akan diarahkan ke Instagram. Silakan tempelkan detail pesanan ini di pesan DM:\n\n" + message);
        window.open(finalURL, '_blank');
    };
}


// --- FUNGSI MODAL ---

function openCart() {
    // Pastikan tampilan keranjang sudah diperbarui sebelum dibuka
    updateCartDisplay();
    document.getElementById('cart-modal').style.display = 'block';
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

// Panggil fungsi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCartDisplay(); // Inisialisasi hitungan keranjang
    
    // Setup event listener untuk tombol tutup (X) modal
    document.querySelector('.close-button').onclick = closeCart;

    // Tutup modal jika user mengklik di luar modal
    window.onclick = function(event) {
        const modal = document.getElementById('cart-modal');
        if (event.target === modal) {
            closeCart();
        }
    }
});