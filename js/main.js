document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    let currentIndex = 0;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove("active");
            if (i === index) {
                slide.classList.add("active");
            }
        });
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(currentIndex);
    }

    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);

    // Otomatik geçiş (5 saniyede bir)
    setInterval(nextSlide, 5000);
});

document.addEventListener("DOMContentLoaded", function () {
    const groups = document.querySelectorAll(".photo-group"); // Tüm grupları seç

    groups.forEach(group => {
        const images = group.querySelectorAll(".photo"); // Grubun içindeki resimler
        let currentIndex = 0; // Şu an hangi resimde olduğumuzu takip eder

        // İlk resmi aktif yap (diğerlerini gizle)
        images.forEach((img, index) => {
            if (index !== 0) img.style.display = "none";
        });

        // Tüm resimlere tıklama olayı ekleyelim
        group.addEventListener("click", function () {
            images[currentIndex].style.display = "none"; // Şu anki resmi gizle
            currentIndex = (currentIndex + 1) % images.length; // Sonraki resme geç (döngü yap)
            images[currentIndex].style.display = "block"; // Yeni resmi göster
        });
    });
});

try {
    let scrollPosition = 0;
const itemWidth = document.querySelector(".gallery-item").offsetWidth; // Resim genişliği + boşluk
const gallery = document.querySelector(".gallery");

document.querySelector(".right-arrow").addEventListener("click", () => {
    if (scrollPosition < gallery.scrollWidth - gallery.clientWidth) {
        scrollPosition += itemWidth;
        gallery.style.transform = `translateX(-${scrollPosition}px)`;
    }
});

document.querySelector(".left-arrow").addEventListener("click", () => {
    if (scrollPosition > 0) {
        scrollPosition -= itemWidth;
        gallery.style.transform = `translateX(-${scrollPosition}px)`;
    }
});

} catch (error) {
    console.error(`Resim kaydırma bu sayfada yok: ${error.message}`);
}

try {
    const signInBtn = document.getElementById("signIn"); // ID düzeltildi
const signUpBtn = document.getElementById("signUp"); // ID düzeltildi
const firstForm = document.getElementById("form1");
const secondForm = document.getElementById("form2");
const container = document.querySelector(".container");

signInBtn.addEventListener("click", () => {
    container.classList.remove("right-panel-active"); // class ismi düzeltildi
});

signUpBtn.addEventListener("click", () => {
    container.classList.add("right-panel-active"); // class ismi düzeltildi
});

} catch (error) {
    console.error(`Burası kayıt sayfası değil: ${error.message}`);
}

try {
    const cartItemsContainer = document.querySelector(".cart-items");
const totalPriceElement = document.getElementById("total-price");
const checkoutButton = document.getElementById("checkout");

let cart = [
    { id: 1, name: "Ürün 1", price: 100, quantity: 2, image: "image1.jpg" },
    { id: 2, name: "Ürün 2", price: 50, quantity: 1, image: "image2.jpg" }
];

// Sepetteki ürünleri görüntüle
function displayCartItems() {
    cartItemsContainer.innerHTML = ""; // Önceden eklenmiş öğeleri temizle
    cart.forEach(item => {
        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" width="100">
            <span>${item.name}</span>
            <span>${item.price} TL</span>
            <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, event)">
            <button onclick="removeItem(${item.id})">Sil</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    updateTotalPrice();
}

// Sepetteki toplam fiyatı güncelle
function updateTotalPrice() {
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
    });
    totalPriceElement.textContent = total;
}

// Ürün miktarını güncelle
function updateQuantity(id, event) {
    const quantity = event.target.value;
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity = quantity;
        updateTotalPrice();
    }
}

// Ürün silme
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    displayCartItems();
}

// Ödeme yapma işlemi
checkoutButton.addEventListener("click", () => {
    alert("Ödeme sayfasına yönlendiriliyorsunuz...");
    // Ödeme sayfasına yönlendirme işlemi yapılabilir
});

// Sayfa yüklendiğinde sepeti görüntüle
displayCartItems();

} catch (error) {
    console.error(`Burası sepet sayfası değil: ${error.message}`);
}
