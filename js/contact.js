// ========== CONTACT FORM HANDLING ==========

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    // Allow optional phone number, but validate format if provided
    if (!phone) return true;
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function validateMessage(message) {
    // Minimum 10 characters
    return message.trim().length >= 10;
}

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Real-time validation
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');

        if (emailInput) {
            emailInput.addEventListener('blur', () => {
                const value = emailInput.value.trim();
                if (value && !validateEmail(value)) {
                    emailInput.classList.add('error');
                    showToast('✗ Invalid email format');
                } else {
                    emailInput.classList.remove('error');
                }
            });
        }

        if (phoneInput) {
            phoneInput.addEventListener('blur', () => {
                const value = phoneInput.value.trim();
                if (value && !validatePhone(value)) {
                    phoneInput.classList.add('error');
                    showToast('✗ Please enter a valid phone number');
                } else {
                    phoneInput.classList.remove('error');
                }
            });
        }

        if (messageInput) {
            messageInput.addEventListener('input', () => {
                const charCount = messageInput.value.length;
                const minChars = 10;
                const counter = document.getElementById('charCount');
                
                if (counter) {
                    counter.textContent = `${charCount}/${minChars} characters`;
                    if (charCount < minChars) {
                        counter.style.color = '#ff6b6b';
                        messageInput.classList.add('error');
                    } else {
                        counter.style.color = '#51cf66';
                        messageInput.classList.remove('error');
                    }
                }
            });
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                subject: document.getElementById('subject').value.trim(),
                message: document.getElementById('message').value.trim()
            };
            
            // Validate required fields
            if (!formData.name) {
                showToast('✗ Please enter your name');
                document.getElementById('name').classList.add('error');
                return;
            }

            if (!formData.email) {
                showToast('✗ Please enter your email');
                emailInput.classList.add('error');
                return;
            }

            if (!formData.subject) {
                showToast('✗ Please enter a subject');
                document.getElementById('subject').classList.add('error');
                return;
            }

            if (!formData.message) {
                showToast('✗ Please enter a message');
                messageInput.classList.add('error');
                return;
            }
            
            // Email validation
            if (!validateEmail(formData.email)) {
                showToast('✗ Please enter a valid email address');
                emailInput.classList.add('error');
                return;
            }

            // Phone validation (optional field)
            if (!validatePhone(formData.phone)) {
                showToast('✗ Please enter a valid phone number');
                phoneInput.classList.add('error');
                return;
            }

            // Message length validation
            if (!validateMessage(formData.message)) {
                showToast('✗ Message must be at least 10 characters');
                messageInput.classList.add('error');
                return;
            }

            // Save to localStorage for demo purposes
            try {
                let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
                messages.push({
                    ...formData,
                    id: Date.now(),
                    timestamp: new Date().toISOString()
                });
                localStorage.setItem('contactMessages', JSON.stringify(messages));
                
                // Show success message
                showToast('✓ Message sent successfully! We will get back to you soon.');
                
                // Reset form and remove error states
                contactForm.reset();
                contactForm.querySelectorAll('input, textarea').forEach(field => {
                    field.classList.remove('error');
                });
                
                // Reset character counter
                const charCounter = document.getElementById('charCount');
                if (charCounter) {
                    charCounter.textContent = '0/10 characters';
                    charCounter.style.color = '#666';
                }
                
                console.log('✓ Contact message saved:', formData);
            } catch (error) {
                console.error('Error saving message:', error);
                showToast('✗ Error sending message. Please try again.');
            }
        });
    }

    console.log('✓ Contact form initialized');
});