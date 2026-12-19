// Static Skills Dataset
const SKILLS_DATA = [
    { name: 'Python & FastAPI', level: 88, category: 'dev', color: 'bg-blue-600' },
    { name: 'HTML / CSS / JavaScript', level: 92, category: 'dev', color: 'bg-[#C2A34F]' },
    { name: 'UI/UX Design (Figma)', level: 86, category: 'design_ai', color: 'bg-rose-500' },
    { name: 'Generative AI & OCR', level: 85, category: 'design_ai', color: 'bg-emerald-600' },
    { name: 'PHP / Laravel / SQL', level: 82, category: 'dev', color: 'bg-purple-600' },
    { name: 'Flutter Mobile Dev', level: 80, category: 'dev', color: 'bg-indigo-600' }
];

let currentCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderSkillBars('all', true);
    setupContactForm();
});

// ==========================================
// 1. สลับหน้าระหว่าง "ประวัติส่วนตัว" และ "ติดต่อฉัน"
// ==========================================
function switchPage(page) {
    const resumePage = document.getElementById('resumePage');
    const contactPage = document.getElementById('contactPage');
    const isResume = page === 'resume';

    resumePage.classList.toggle('hidden', !isResume);
    contactPage.classList.toggle('hidden', isResume);

    document.querySelectorAll('.nav-tab').forEach(tab => {
        const isActive = tab.dataset.nav === page;
        if (isActive) {
            tab.classList.add('bg-[#1E2631]', 'text-[#D4AF37]', 'border-[#C2A34F]/40');
            tab.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-200', 'border-slate-200', 'dark:border-slate-700');
        } else {
            tab.classList.remove('bg-[#1E2631]', 'text-[#D4AF37]', 'border-[#C2A34F]/40');
            tab.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-200', 'border-slate-200', 'dark:border-slate-700');
        }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 2. Dark Mode Toggle
// ==========================================
function toggleDarkMode() {
    const htmlEl = document.documentElement;
    const isDark = htmlEl.classList.toggle('dark');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    themeIcon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
    themeText.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    lucide.createIcons();
}

// ==========================================
// 3. Interactive Animated Skill Bars
// ==========================================
function renderSkillBars(category = 'all', animate = true) {
    currentCategory = category;
    const container = document.getElementById('skillBarsGrid');
    const filtered = category === 'all'
        ? SKILLS_DATA
        : SKILLS_DATA.filter(item => item.category === category);

    container.innerHTML = filtered.map(skill => `
        <div class="group p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 hover:border-[#C2A34F] transition">
            <div class="flex items-center justify-between text-xs font-bold mb-1.5">
                <span class="text-slate-800 dark:text-slate-100">${skill.name}</span>
                <span class="font-mono text-[#9A7B2C] dark:text-[#D4AF37]">${skill.level}%</span>
            </div>
            <div class="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                    class="skill-progress-bar h-full rounded-full ${skill.color}"
                    data-target-width="${skill.level}%"
                    style="width: ${animate ? '0%' : skill.level + '%'}"
                ></div>
            </div>
        </div>
    `).join('');

    if (animate) {
        requestAnimationFrame(() => {
            setTimeout(() => {
                document.querySelectorAll('.skill-progress-bar').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-target-width');
                });
            }, 60);
        });
    }
}

function filterSkills(category, btnEl) {
    document.querySelectorAll('.skill-tab').forEach(btn => {
        btn.classList.remove('bg-[#1E2631]', 'text-white');
        btn.classList.add('text-slate-600', 'dark:text-slate-300');
    });
    btnEl.classList.add('bg-[#1E2631]', 'text-white');
    btnEl.classList.remove('text-slate-600', 'dark:text-slate-300');

    renderSkillBars(category, true);
}

// ==========================================
// 4. Form Validation + เบอร์โทร + Pop-up 2 ขั้นตอน
// ==========================================
function setupContactForm() {
    const form = document.getElementById('contactForm');
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('error-phone');

    // Pop-up 1: ยืนยันก่อนส่ง
    const confirmModal = document.getElementById('confirmModal');
    const closeConfirmBtn = document.getElementById('closeConfirmBtn');
    const cancelSendBtn = document.getElementById('cancelSendBtn');
    const confirmSendBtn = document.getElementById('confirmSendBtn');

    // Pop-up 2: ส่งสำเร็จ
    const successModal = document.getElementById('successModal');
    const closeSuccessBtn = document.getElementById('closeSuccessBtn');
    const successDoneBtn = document.getElementById('successDoneBtn');

    const fields = [
        { id: 'fullName', message: 'กรุณากรอกชื่อ-นามสกุล' },
        { id: 'email', message: 'กรุณากรอกอีเมลให้ครบถ้วน', isEmail: true },
        { id: 'phone', message: 'กรุณากรอกเบอร์โทรศัพท์', isPhone: true },
        { id: 'subject', message: 'กรุณากรอกหัวข้อเรื่อง' },
        { id: 'message', message: 'กรุณากรอกข้อความ' }
    ];

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnlyPattern = /^[0-9]+$/;

    function showError(input, errorEl, msg) {
        input.classList.add('input-error');
        errorEl.textContent = msg;
        errorEl.classList.remove('hidden');
    }

    function clearError(input, errorEl) {
        input.classList.remove('input-error');
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
    }

    // ตรวจสอบเบอร์โทรศัพท์ทันทีตอนพิมพ์ (เฉพาะตัวเลข ไม่เกิน 10 หลัก)
    phoneInput.addEventListener('input', () => {
        const raw = phoneInput.value;
        if (/[^0-9]/.test(raw)) {
            showError(phoneInput, phoneError, 'กรุณากรอกเป็นตัวเลขเท่านั้น (0-9)');
            phoneInput.value = raw.replace(/[^0-9]/g, '');
        } else if (raw.length > 10) {
            showError(phoneInput, phoneError, 'กรุณากรอกเบอร์โทรศัพท์ไม่เกิน 10 หลัก');
            phoneInput.value = raw.slice(0, 10);
        } else {
            clearError(phoneInput, phoneError);
        }
    });

    fields.forEach(({ id, isPhone }) => {
        if (isPhone) return;
        const input = document.getElementById(id);
        const errorEl = document.getElementById(`error-${id}`);
        input.addEventListener('input', () => clearError(input, errorEl));
    });

    // กดส่งข้อความ -> ตรวจสอบทุกช่อง
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        fields.forEach(({ id, message, isEmail, isPhone }) => {
            const input = document.getElementById(id);
            const errorEl = document.getElementById(`error-${id}`);
            const value = input.value.trim();

            if (value === '') {
                showError(input, errorEl, message);
                isValid = false;
            } else if (isEmail && !emailPattern.test(value)) {
                showError(input, errorEl, 'รูปแบบอีเมลไม่ถูกต้อง (เช่น name@example.com)');
                isValid = false;
            } else if (isPhone) {
                if (!digitsOnlyPattern.test(value)) {
                    showError(input, errorEl, 'กรุณากรอกเบอร์โทรศัพท์เป็นตัวเลขเท่านั้น');
                    isValid = false;
                } else if (value.length !== 10) {
                    showError(input, errorEl, 'กรุณากรอกเบอร์โทรศัพท์ให้ครบ 10 หลัก');
                    isValid = false;
                } else {
                    clearError(input, phoneError);
                }
            } else {
                clearError(input, errorEl);
            }
        });

        // ข้อมูลครบและถูกต้อง -> เปิด Pop-up 1 (ยืนยันก่อนส่ง)
        if (isValid) {
            confirmModal.classList.add('show');
        }
    });

    // ปิด Pop-up 1
    function closeConfirm() {
        confirmModal.classList.remove('show');
    }
    closeConfirmBtn.addEventListener('click', closeConfirm);
    cancelSendBtn.addEventListener('click', closeConfirm);
    confirmModal.addEventListener('click', (e) => {
        if (e.target === confirmModal) closeConfirm();
    });

    // กด "ยืนยัน" ใน Pop-up 1 -> ปิด Pop-up 1, ล้างฟอร์ม, เปิด Pop-up 2 (ส่งสำเร็จ)
    confirmSendBtn.addEventListener('click', () => {
        closeConfirm();
        form.reset();
        successModal.classList.add('show');
    });

    // ปิด Pop-up 2
    function closeSuccess() {
        successModal.classList.remove('show');
    }
    closeSuccessBtn.addEventListener('click', closeSuccess);
    successDoneBtn.addEventListener('click', closeSuccess);
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) closeSuccess();
    });
}