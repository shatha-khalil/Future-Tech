// 1. تشغيل قائمة الجوال المتجاوبة
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');
menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. منطق تشغيل الأكورديون (Accordion UX)
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const currentItem = question.parentElement;
        
        // إذا كنتِ تبغين إغلاق بقية الأسئلة تلقائياً عند فتح سؤال جديد:
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== currentItem) {
                item.classList.remove('active');
            }
        });

        // تبديل الحالة للسؤال المضغوط عليه حالياً
        currentItem.classList.toggle('active');
    });
});