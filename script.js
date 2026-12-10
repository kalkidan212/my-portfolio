
// Active navigation link
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(item => {
            item.classList.remove('active');
        });

        link.classList.add('active');
    });
});

// Scroll animation
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});

// Footer current year
document.querySelector('footer p').innerHTML =
    `© ${new Date().getFullYear()} Kalkidan. All Rights Reserved.`;


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;

    const mailLink =
        `mailto:sgetnet282@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

    window.location.href = mailLink;
});
