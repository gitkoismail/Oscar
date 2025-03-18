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

try {
    document.addEventListener("DOMContentLoaded", () => {
        const gallery = document.querySelector (".gallery"); // Kaydırma alanı
        const photoGroup = document.querySelectorAll(".photo-group"); // Tüm ürün grupları
        let currentIndex = 0; // Başlangıç noktası
        const totalItems = photoGroup.length; // Toplam öğe sayısı
        const itemWidth = photoGroup[0].offsetWidth +10;// Bir öğenin genişliği + margin
        const visibleItems = 5; // Aynı anda görünen öğe sayısı
    
        function slideNext() {
            currentIndex++;
    
             // Eğer en sona ulaştıysak başa dön
             if (currentIndex > totalItems - visibleItems) {
                currentIndex = 0;
             }
    
            // Kaydırma işlemi
            gallery.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
        }
        // Her 5 saniyede bir otomatik kaydır
        setInterval(slideNext, 3000);
    });
} catch (error) {
    console.error(`Resim kaydırma bu sayfada yok: ${error.message}`);
}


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

document.addEventListener("DOMContentLoaded", () => {
    const detailButtons = document.querySelectorAll(".detail-btn");

    detailButtons.forEach(button => {
        button.addEventListener("click", () => {
            const productName = button.getAttribute("data-name");
            const productPrice = button.getAttribute("data-price");
            const productDesc = button.getAttribute("data-desc");
            const productImage = button.getAttribute("data-image");

            // URL'ye ürün bilgilerini ekleyerek yönlendir
            const url = `detail.html?image=${encodeURIComponent(productImage)}&name=${encodeURIComponent(productName)}&price=${productPrice}&desc=${encodeURIComponent(productDesc)}`;
            window.location.href = url;
        });
    });
});


/* try {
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
} */

try {
    document.addEventListener("DOMContentLoaded", function () {
        // Tüm gallery-item gruplarını seç
        const galleryItems = document.querySelectorAll(".gallery-item");
    
        galleryItems.forEach(item => {
            // Ana resmi seç
            const featuredImage = item.querySelector(".photo.featured");
    
            // Thumbnail resimlerini seç
            const thumbnails = item.querySelectorAll(".thumbnail");
    
            // Tüm thumbnail'lara tıklama olayı ekle
            thumbnails.forEach(thumbnail => {
                thumbnail.addEventListener("click", function () {
                    // Ana resmi değiştirme
                    featuredImage.src = this.src;
                    featuredImage.alt = this.alt;
                });
            });
    
            // Detay linkini güncelle
            const detailButton = item.querySelector(".add-to-cart a");
            if (detailButton) {
                detailButton.addEventListener("click", function (event) {
                    event.preventDefault(); // Varsayılan linki durdur
    
                    // Mevcut ana resmi al
                    const currentMainImage = featuredImage.src;
    
                    // Mevcut detay linkini güncelle
                    const baseUrl = new URL(detailButton.href);
                    baseUrl.searchParams.set("main", currentMainImage);
                    window.location.href = baseUrl.toString(); // Yeni sayfaya yönlendir
                });
            }
        });
    });
    
    const link = document.querySelector(".gallery-item a");

if (link === null) {
    console.log("Hata: .gallery-item içindeki <a> etiketi bulunamadı!");
} else {
    console.log("Bulunan link:", link.href);
}

document.addEventListener("DOMContentLoaded", function () {
    const link = document.querySelector(".gallery-item a");
    
    if (link === null) {
        console.log("Hata: .gallery-item içindeki <a> etiketi bulunamadı!");
    } else {
        console.log("Bulunan link:", link.href);
    }
});

    
} catch (error) {
    console.error(`Küçük resimler bu sayfada yok: ${error.message}`);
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


try {
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        $name = htmlspecialchars($_POST["name"]);
        $email = htmlspecialchars($_POST["email"]);
        $message = htmlspecialchars($_POST["message"]);
    
        $to = "ornek@mail.com";  // Buraya kendi e-posta adresini yaz
        $subject = "Yeni Form Mesajı - Oscar Gümüş";
        $headers = "From: $email\r\n";
        $headers = "Reply-To: $email\r\n";
        $headers = "Content-Type: text/plain; charset=UTF-8\r\n";
    
        $fullMessage = "Adı: $name\n";
        $fullMessage = "E-Posta: $email\n";
        $fullMessage = "Mesaj:\n$message\n";
    
        if (mail($to, $subject, $fullMessage, $headers)) {
            alert ("Mesaj başarıyla gönderildi.");
        } else {
            alert ("Mesaj gönderilirken hata oluştu.");
        }
    }
} catch (error) {
    console.error(`Burası post sayfası değil: ${error.message}`);
}


try {
    const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("imageUpload");
const previewContainer = document.getElementById("previewContainer");

// Tıklayınca dosya seçmeyi aç
dropArea.addEventListener("click", () => fileInput.click());

// Dosya sürüklenince stil değiştir
dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.classList.add("dragover");
});

// Sürükleme bırakılınca stil eski haline gelsin
dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("dragover");
});

// Dosya bırakıldığında işle
dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.classList.remove("dragover");

    // Yalnızca ilk dosyayı al
    const file = e.dataTransfer.files[0];

    if (file && file.type.startsWith("image/")) {
        fileInput.files = e.dataTransfer.files;
        previewImage(file);
    } else {
        alert("Lütfen geçerli bir resim dosyası yükleyin.");
    }
});

// Resim önizleme fonksiyonu
function previewImage(file) {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        previewContainer.innerHTML = `<img src="${reader.result}" alt="Önizleme">`;
    };
}

// Seçimden resim önizleme
fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
        previewImage(file);
    }
});

} catch (error) {
    console.error(`Burası resim yükleme sayfası değil: ${error.message}`);
}


try {
    document.addEventListener("DOMContentLoaded", function () {
        const addToCartButton = document.getElementById("addToCart");
        const buyNowButton = document.getElementById("buyNow");
    
        addToCartButton.addEventListener("click", function () {
            let product = {
                name: document.getElementById("productName").textContent,
                price: document.getElementById("productPrice").textContent,
                weight: document.getElementById("productWeight").textContent,
                color: document.getElementById("productColor").textContent,
                image: document.getElementById("mainImage").src
            };
    
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            cart.push(product);
            localStorage.setItem("cart", JSON.stringify(cart));
    
            alert("Ürün sepete eklendi!");
        });
    
        buyNowButton.addEventListener("click", function () {
            let productName = document.getElementById("productName").textContent;
            let productPrice = document.getElementById("productPrice").textContent;
            window.location.href = `checkout.html?name=${productName}&price=${productPrice}`;
        });
    });
    
} catch (error) {
    console.error(`Burası satın alma sayfası değil: ${error.message}`);
}