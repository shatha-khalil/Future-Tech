// 1. تشغيل قائمة الجوال المتجاوبة (Hamburger Menu)
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    if (navLinks.classList.contains('active')) {
        menuBtn.className = 'fa-solid fa-xmark menu-toggle';
    } else {
        menuBtn.className = 'fa-solid fa-bars menu-toggle';
    }
});

// 2. منطق إضافة المنتجات التفاعلي إلى السلة الرقمية وحساب العدد
let cartCounter = 0;
const cartCountElement = document.getElementById('cartCount');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        cartCounter++;
        cartCountElement.innerText = cartCounter;
        
        // تأثير بصري للزر عند الضغط
        const originalText = button.innerText;
        button.innerText = "تمت الإضافة بنجاح ✓";
        button.style.backgroundColor = "#9d4edd";
        button.style.borderColor = "#9d4edd";
        button.style.color = "#ffffff";
        button.style.boxShadow = "0 0 15px #9d4edd";
        
        // إرجاع الزر لوضعه الطبيعي بعد ثانية ونصف
        setTimeout(() => {
            button.innerText = originalText;
            button.style.backgroundColor = "transparent";
            button.style.borderColor = "#00d2ff";
            button.style.color = "#ffffff";
            button.style.boxShadow = "0 0 10px rgba(0, 212, 255, 0.1)";
        }, 1500);
    });
});