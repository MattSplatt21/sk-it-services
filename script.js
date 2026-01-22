// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const answer = this.nextElementSibling;
            
            // Close all other FAQ items
            faqQuestions.forEach(q => {
                if (q !== this) {
                    q.setAttribute('aria-expanded', 'false');
                    q.nextElementSibling.style.display = 'none';
                }
            });
            
            // Toggle current FAQ item
            if (isExpanded) {
                this.setAttribute('aria-expanded', 'false');
                answer.style.display = 'none';
            } else {
                this.setAttribute('aria-expanded', 'true');
                answer.style.display = 'block';
            }
        });
    });
    
    // Handle form submission
    const enquiryForm = document.getElementById('enquiryForm');
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Create mailto link
            const subject = encodeURIComponent('Support Enquiry from ' + name);
            const body = encodeURIComponent('Name: ' + name + '\n\nEmail: ' + email + '\n\nMessage:\n' + message);
            const mailtoLink = 'mailto:matteokemsley2021@gmail.com?subject=' + subject + '&body=' + body;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message (optional)
            alert('Thank you for your enquiry! Your email client should open now. If it doesn\'t, please email us directly at matteokemsley2021@gmail.com');
        });
    }

    const obfuscatedLinks = document.querySelectorAll('.obfuscated');
    obfuscatedLinks.forEach(link => {
        const mask = link.dataset.mask || '********';
        const displayNode = link.querySelector('.obfuscated-text') || link;

        displayNode.textContent = mask;
        link.setAttribute('href', '#');
        link.setAttribute('aria-label', link.dataset.label || 'Click to reveal contact details');

        const reveal = (event) => {
            event.preventDefault();
            if (link.dataset.revealed === 'true') {
                return;
            }

            const value = link.dataset.value || '';
            const linkTarget = link.dataset.link || value;
            displayNode.textContent = value;
            link.dataset.revealed = 'true';
            link.classList.add('revealed');

            if (link.dataset.type === 'email') {
                link.setAttribute('href', 'mailto:' + linkTarget);
            } else if (link.dataset.type === 'tel') {
                link.setAttribute('href', 'tel:' + linkTarget);
            }
        };

        link.addEventListener('click', reveal);
        link.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                reveal(event);
            }
        });
    });
});

