// تشغيل القائمة المتجاوبة للجوال
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');
if(menuBtn) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
}

// التحكم بالنوافذ المنبثقة Modal
const doseModal = document.getElementById('doseModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

openModalBtn.addEventListener('click', () => doseModal.classList.add('open'));
closeModalBtn.addEventListener('click', () => doseModal.classList.remove('open'));

// نظام إدارة اسم المريض تفاعلياً
const patientNameInput = document.getElementById('patientNameInput');
const dynamicNames = document.querySelectorAll('.dynamic-name');

patientNameInput.addEventListener('input', (e) => {
    let name = e.target.value.trim() || "المريض";
    dynamicNames.forEach(el => el.textContent = name);
    localStorage.setItem('patientName', name);
});

if(localStorage.getItem('patientName')) {
    patientNameInput.value = localStorage.getItem('patientName');
    dynamicNames.forEach(el => el.textContent = localStorage.getItem('patientName'));
}

// مصفوفة البيانات الأساسية المخزنة بالذاكرة المحتفظة بالحالات
let dosesData = JSON.parse(localStorage.getItem('dosesDashboardData')) || [
    { id: 1, name: "حبة فيتامين سي", time: "06:30", day: "السبت", status: "pending" },
    { id: 2, name: "أوميجا 3 فوميجا 3", time: "08:00", day: "السبت", status: "pending" },
    { id: 3, name: "باراسيتامول 500 مجم", time: "09:00", day: "السبت", status: "pending" }
];

let selectedDay = "السبت";

// ========================================================
// التعديل الجديد: التقويم يبدأ الآن من يناير 2026 مباشرة ✨
// ========================================================
let currentCalendarDate = new Date(2026, 0, 1); 

const monthsArabic = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", 
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
];

// دالة التحديث الشاملة للوحة والتقويم
function updateDashboard() {
    renderDosesList();
    renderTimeline();
    calculateCompliance();
    generateCalendar(); 
    localStorage.setItem('dosesDashboardData', JSON.stringify(dosesData));
}

// 1. عرض الأدوية لليوم المحدد
function renderDosesList() {
    const container = document.getElementById('dosesContainer');
    container.innerHTML = "";
    
    const filtered = dosesData.filter(d => d.day === selectedDay);
    
    if(filtered.length === 0) {
        container.innerHTML = `<p style="text-align:center;color:var(--text-gray);padding:20px;">لا يوجد أدوية مجدولة ليوم ${selectedDay}</p>`;
        return;
    }
    
    filtered.forEach(dose => {
        const card = document.createElement('div');
        let statusClass = "";
        let iconClass = "fa-clock";
        
        if(dose.status === "taken") { statusClass = "completed"; iconClass = "fa-circle-check"; }
        else if(dose.status === "missed") { statusClass = "failed"; iconClass = "fa-circle-xmark"; }
        
        card.className = `dose-card ${statusClass}`;
        card.innerHTML = `
            <div class="dose-main-info">
                <i class="fa-solid ${iconClass} dose-icon-status"></i>
                <div class="dose-text-details">
                    <h4>${dose.name}</h4>
                    <span>الموعد: ${dose.time}</span>
                </div>
            </div>
            <div class="dose-buttons">
                <button class="btn-action btn-take" onclick="markAsTaken(${dose.id})" title="تم أخذ الجرعة">
                    <i class="fa-solid fa-check"></i>
                </button>
                <button class="btn-action btn-trash" onclick="markAsMissed(${dose.id})" title="لم يتم أخذ الجرعة">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

// 2. تدوير وعرض الحالات في التسلسل الزمني الجانبي
function renderTimeline() {
    const timelineContainer = document.getElementById('timelineContainer');
    timelineContainer.innerHTML = "";
    
    dosesData.forEach(dose => {
        if(dose.status !== "pending") {
            const item = document.createElement('div');
            item.className = `timeline-item ${dose.status === 'missed' ? 'missed' : ''}`;
            item.innerHTML = `
                <span class="time-stamp">${dose.time}</span>
                <span class="timeline-med-name">${dose.name}</span>
                <span class="status-tag ${dose.status === 'taken' ? 'taken' : 'missed'}">
                    ${dose.status === 'taken' ? 'تم أخذ الدواء' : 'لم يتم أخذ الجرعة'}
                </span>
            `;
            timelineContainer.appendChild(item);
        }
    });
    
    if(timelineContainer.innerHTML === "") {
        timelineContainer.innerHTML = `<p style="color:var(--text-gray);font-size:0.85rem;text-align:center;">في انتظار التفاعل مع الجرعات بالجدول...</p>`;
    }
}

// 3. حساب النسبة المئوية للالتزام ديناميكياً
function calculateCompliance() {
    const totalInteracted = dosesData.filter(d => d.status !== "pending").length;
    const takenCount = dosesData.filter(d => d.status === "taken").length;
    
    const percentEl = document.getElementById('compliancePercent');
    const statusEl = document.getElementById('complianceStatus');
    const progressCircle = document.querySelector('.circular-progress');
    
    if(totalInteracted === 0) {
        percentEl.textContent = "100%";
        statusEl.textContent = "ممتـاز";
        progressCircle.style.background = `conic-gradient(var(--neon-blue) 360deg, #181d3a 0deg)`;
        return;
    }
    
    let percentage = Math.round((takenCount / totalInteracted) * 100);
    percentEl.textContent = `${percentage}%`;
    
    let degrees = (percentage / 100) * 360;
    progressCircle.style.background = `conic-gradient(var(--neon-blue) ${degrees}deg, #181d3a 0deg)`;
    
    if(percentage >= 80) { statusEl.textContent = "جيد جداً"; statusEl.style.color = "var(--success-green)"; }
    else if(percentage >= 50) { statusEl.textContent = "متوسط"; statusEl.style.color = "orange"; }
    else { statusEl.textContent = "منخفض جداً"; statusEl.style.color = "var(--danger-red)"; }
}

// 4. دالة بناء وتوليد التقويم التفاعلي (Dynamic Calendar Grid)
function generateCalendar() {
    const grid = document.getElementById('calendarGrid');
    const monthYearText = document.getElementById('calendarMonthYear');
    
    if(!grid || !monthYearText) return;

    grid.innerHTML = "";
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();

    monthYearText.textContent = `${monthsArabic[month]} ${year}`;
    
    const firstDayIndex = new Date(year, month, 1).getDay(); 
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevTotalDays = new Date(year, month, 0).getDate();

    let startOffset = (firstDayIndex + 1) % 7;

    for (let i = startOffset; i > 0; i--) {
        const cell = document.createElement('div');
        cell.className = "calendar-day-cell inactive";
        cell.textContent = prevTotalDays - i + 1;
        grid.appendChild(cell);
    }

    for (let day = 1; day <= totalDays; day++) {
        const cell = document.createElement('div');
        cell.className = "calendar-day-cell";
        cell.textContent = day;

        // تمييز اليوم الأول من يناير 2026 كبداية افتراضية أنيقة عند فتح الصفحة
        if (day === 1 && month === 0 && year === 2026) {
            cell.classList.add('active-day');
        }

        cell.addEventListener('click', () => {
            document.querySelectorAll('.calendar-day-cell').forEach(c => c.classList.remove('active-day'));
            cell.classList.add('active-day');
            
            const clickedDate = new Date(year, month, day);
            const daysMapping = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
            selectedDay = daysMapping[clickedDate.getDay()];
            
            document.querySelectorAll('.day-tab').forEach(tab => {
                if(tab.getAttribute('data-day') === selectedDay) tab.classList.add('active');
                else tab.classList.remove('active');
            });
            
            renderDosesList();
        });
        
        grid.appendChild(cell);
    }
}

// 5. ربط الأسهم التفاعلية لتغيير الشهور والسنوات
document.getElementById('prevMonth').addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    updateDashboard();
});

document.getElementById('nextMonth').addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    updateDashboard();
});

// دالات التحكم بالحالات للأزرار
window.markAsTaken = function(id) {
    dosesData = dosesData.map(d => { if(d.id === id) d.status = "taken"; return d; });
    updateDashboard();
}

window.markAsMissed = function(id) {
    dosesData = dosesData.map(d => { if(d.id === id) d.status = "missed"; return d; });
    updateDashboard();
}

// التبديل الكلاسيكي من شريط الأيام الأفقي
const dayTabs = document.querySelectorAll('.day-tab');
dayTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        dayTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        selectedDay = tab.getAttribute('data-day');
        renderDosesList();
    });
});

// استقبال جرعة جديدة
const doseForm = document.getElementById('doseForm');
doseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('medName').value;
    const time = document.getElementById('medTime').value;
    const day = document.getElementById('medDay').value;
    
    dosesData.push({
        id: Date.now(),
        name: name,
        time: time,
        day: day,
        status: "pending"
    });
    
    doseForm.reset();
    doseModal.classList.remove('open');
    selectedDay = day;
    
    dayTabs.forEach(t => {
        if(t.getAttribute('data-day') === day) t.classList.add('active');
        else t.classList.remove('active');
    });
    
    updateDashboard();
});

// التشغيل والرندرة الأولية
updateDashboard();