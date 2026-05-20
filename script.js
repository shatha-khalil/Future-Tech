// تفعيل قائمة الجوال (Hamburger Menu) عند الضغط عليها
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // تغيير شكل الأيقونة من 3 شرطات إلى علامة X عند الفتح
    if(navLinks.classList.contains('active')) {
        menuBtn.className = 'fa-solid fa-xmark menu-toggle';
    } else {
        menuBtn.className = 'fa-solid fa-bars menu-toggle';
    }
});

// تأثير تفاعلي خفيف: عند الضغط على أي يوم في الجهاز يتغير الوقت أو ينبه المستخدم
const daySlots = document.querySelectorAll('.day-slot');
const screenText = document.querySelector('.screen-text');

daySlots.forEach(slot => {
    slot.addEventListener('click', () => {
        // إزالة التميز عن باقي الأيام وإضافته لليوم المختار
        daySlots.forEach(s => s.style.color = '#a4a9c6');
        slot.style.color = '#00d2ff';
        
        // تغيير مؤقت في الشاشة التفاعلية كأنها نظام حقيقي
        screenText.innerText = `تم اختيار: ${slot.innerText}`;
        setTimeout(() => {
            screenText.innerText = "حان وقت دوائك";
        }, 2000);
    });
});