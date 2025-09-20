// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const setTheme = (theme) => {
    body.classList.toggle('light-mode', theme === 'light');
    localStorage.setItem('theme', theme);
};
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);
themeToggle.addEventListener('click', () => {
    setTheme(body.classList.contains('light-mode') ? 'dark' : 'light');
});

// Typed.js Animation
document.addEventListener('DOMContentLoaded', () => {
    new Typed('.typed-text', {
        strings: ['DevOps Developer', 'AWS Specialist', 'AI Innovator', 'Cloud Architect'],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 1500,
        loop: true,
    });
});

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('opacity-0', window.scrollY <= 200);
    backToTopBtn.classList.toggle('invisible', window.scrollY <= 200);
    backToTopBtn.classList.toggle('opacity-100', window.scrollY > 200);
    backToTopBtn.classList.toggle('visible', window.scrollY > 200);
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('#message-body').value.trim();
    if (name && email && message) {
        formMessage.textContent = 'Message sent successfully! (Simulated)';
        formMessage.classList.remove('text-red-500', 'hidden');
        formMessage.classList.add('text-green-500');
        contactForm.reset();
        setTimeout(() => formMessage.classList.add('hidden'), 3000);
    } else {
        formMessage.textContent = 'Please fill all required fields.';
        formMessage.classList.remove('text-green-500', 'hidden');
        formMessage.classList.add('text-red-500');
    }
});

// AI Subject Suggestion (Simulated)
const aiSubjectButton = document.getElementById('ai-subject-button');
const messageBody = document.getElementById('message-body');
const subjectLineInput = document.getElementById('subject-line');
aiSubjectButton.addEventListener('click', async () => {
    const message = messageBody.value.trim();
    if (!message) {
        formMessage.textContent = 'Please enter a message to generate a subject.';
        formMessage.classList.remove('text-green-500', 'hidden');
        formMessage.classList.add('text-red-500');
        setTimeout(() => formMessage.classList.add('hidden'), 3000);
        return;
    }
    aiSubjectButton.disabled = true;
    aiSubjectButton.textContent = 'Generating...';
    // Simulated AI response
    await new Promise(resolve => setTimeout(resolve, 1000));
    subjectLineInput.value = `Inquiry: ${message.split(' ').slice(0, 5).join(' ')}...`;
    aiSubjectButton.disabled = false;
    aiSubjectButton.textContent = 'Suggest Subject ✨';
});