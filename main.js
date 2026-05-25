// ============================================
//   FocusAI - Main JavaScript
// ============================================

// --- Initialize Lucide Icons ---
lucide.createIcons();

// --- Navbar blur effect on scroll ---
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) {
        navbar.classList.add('bg-[#010409]/80', 'backdrop-blur-md');
    } else {
        navbar.classList.remove('bg-[#010409]/80', 'backdrop-blur-md');
    }
});

// --- Form Submit — Netlify Forms ---
async function handleFormSubmit(event) {
    event.preventDefault();

    const form       = document.getElementById('demoForm');
    const emailInput = document.getElementById('emailInput');
    const submitBtn  = document.getElementById('submitBtn');
    const btnText    = document.getElementById('btnText');
    const btnIcon    = document.getElementById('btnIcon');
    const feedback   = document.getElementById('formFeedback');

    if (!emailInput.value) return;

    // Loading state
    emailInput.disabled = true;
    submitBtn.disabled  = true;
    submitBtn.classList.replace('bg-indigo-600', 'bg-indigo-800');
    btnText.innerText = 'Memproses...';
    btnIcon.setAttribute('data-lucide', 'loader-2');
    btnIcon.classList.add('animate-spin');
    lucide.createIcons();

    try {
        const formData = new FormData(form);
        const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString(),
        });

        if (response.ok) {
            // Success state
            btnText.innerText = 'Terkirim!';
            btnIcon.classList.remove('animate-spin');
            btnIcon.setAttribute('data-lucide', 'check-circle');
            submitBtn.classList.replace('bg-indigo-800', 'bg-emerald-600');
            lucide.createIcons();

            feedback.innerText = 'Terima kasih! Tim kami akan segera menghubungi Anda.';
            feedback.classList.remove('text-red-400');
            feedback.classList.add('text-emerald-400', 'opacity-100');

            setTimeout(() => {
                emailInput.value = '';
                emailInput.disabled = false;
                submitBtn.disabled  = false;
                submitBtn.classList.replace('bg-emerald-600', 'bg-indigo-600');
                btnText.innerText = 'Dapatkan Demo';
                btnIcon.setAttribute('data-lucide', 'arrow-right');
                lucide.createIcons();
                feedback.classList.remove('opacity-100', 'text-emerald-400');
            }, 3000);

        } else {
            throw new Error('Gagal mengirim');
        }

    } catch (error) {
        // Error state
        btnText.innerText = 'Gagal Kirim';
        btnIcon.classList.remove('animate-spin');
        btnIcon.setAttribute('data-lucide', 'x-circle');
        submitBtn.classList.replace('bg-indigo-800', 'bg-red-600');
        lucide.createIcons();

        feedback.innerText = 'Terjadi kesalahan. Silakan coba lagi.';
        feedback.classList.add('text-red-400', 'opacity-100');

        setTimeout(() => {
            emailInput.disabled = false;
            submitBtn.disabled  = false;
            submitBtn.classList.replace('bg-red-600', 'bg-indigo-600');
            btnText.innerText = 'Dapatkan Demo';
            btnIcon.setAttribute('data-lucide', 'arrow-right');
            lucide.createIcons();
            feedback.classList.remove('opacity-100', 'text-red-400');
        }, 3000);
    }
}

// --- Re-trigger bar chart animation when dashboard scrolls into view ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.bar-grow');
            bars.forEach(bar => {
                bar.style.animation = 'none';
                bar.offsetHeight; /* trigger reflow */
                bar.style.animation = null;
            });
        }
    });
}, observerOptions);

document.querySelectorAll('#dashboard').forEach(section => {
    observer.observe(section);
});
