// Contact button modal functionality
const contactBtn = document.getElementById('contactBtn');
const contactModal = document.getElementById('contactModal');
const closeBtn = document.querySelector('.close');

// Open modal when button is clicked
contactBtn.addEventListener('click', function () {
    contactModal.style.display = 'block';
});

// Close modal when close button is clicked
closeBtn.addEventListener('click', function () {
    contactModal.style.display = 'none';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', function (event) {
    if (event.target == contactModal) {
        contactModal.style.display = 'none';
    }
});

// Attach handlers to close the modal when a contact option is clicked
// let the anchor's default behavior (mailto/tel) execute normally
const emailLink = document.querySelector('.email-option');
const phoneLink = document.querySelector('.phone-option');

if (emailLink) {
    emailLink.addEventListener('click', function () {
        contactModal.style.display = 'none';
    });
}

if (phoneLink) {
    phoneLink.addEventListener('click', function () {
        contactModal.style.display = 'none';
    });
}

// Simple smooth scroll effect
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});