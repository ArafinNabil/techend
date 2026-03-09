// ========== FAQ ACCORDION FUNCTIONALITY ==========

// Debounce function for search performance
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Helper function to highlight matching text
function highlightMatches(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

document.addEventListener('DOMContentLoaded', () => {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    // Close all initially
    faqQuestions.forEach(question => {
        question.classList.remove('active');
        const faqAnswer = question.closest('.faq-item').querySelector('.faq-answer');
        faqAnswer.classList.remove('show');
    });
    
    // Accordion functionality
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.closest('.faq-item');
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = question.classList.contains('active');
            
            // Close all other FAQ items in the same category
            const category = faqItem.closest('.faq-category');
            const allQuestions = category.querySelectorAll('.faq-question');
            const allAnswers = category.querySelectorAll('.faq-answer');
            
            allQuestions.forEach(q => q.classList.remove('active'));
            allAnswers.forEach(a => a.classList.remove('show'));
            
            // Toggle current item
            if (!isActive) {
                question.classList.add('active');
                faqAnswer.classList.add('show');
            }
        });
    });
    
    // ========== FAQ SEARCH FUNCTIONALITY ==========
    const searchInput = document.getElementById('faq-search');
    
    if (searchInput) {
        // Debounced search function
        const performSearch = debounce((searchTerm) => {
            const faqCategories = document.querySelectorAll('.faq-category');
            let visibleItemCount = 0;
            
            faqCategories.forEach(category => {
                const items = category.querySelectorAll('.faq-item');
                let categoryHasVisibleItems = false;
                
                items.forEach(item => {
                    const questionElement = item.querySelector('.faq-question');
                    const questionSpan = questionElement.querySelector('span:first-child');
                    const questionText = questionSpan.textContent;
                    const answerElement = item.querySelector('.faq-answer');
                    const answerText = answerElement.textContent;
                    
                    const matchesSearch = questionText.toLowerCase().includes(searchTerm) || 
                                         answerText.toLowerCase().includes(searchTerm);
                    
                    if (searchTerm === '' || matchesSearch) {
                        item.classList.remove('hidden');
                        categoryHasVisibleItems = true;
                        visibleItemCount++;
                        
                        // Highlight matches
                        if (searchTerm !== '') {
                            questionSpan.innerHTML = highlightMatches(questionText, searchTerm);
                        } else {
                            questionSpan.textContent = questionText;
                        }
                    } else {
                        item.classList.add('hidden');
                    }
                });
                
                // Show/hide category based on visible items
                if (categoryHasVisibleItems || searchTerm === '') {
                    category.classList.remove('empty-category');
                } else {
                    category.classList.add('empty-category');
                }
            });
            
            // Display no results message
            const noResultsMsg = document.getElementById('faq-no-results');
            if (noResultsMsg) {
                if (visibleItemCount === 0 && searchTerm !== '') {
                    noResultsMsg.style.display = 'block';
                } else {
                    noResultsMsg.style.display = 'none';
                }
            }
        }, 300);
        
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            performSearch(searchTerm);
        });
    }
});

console.log('✓ FAQ accordion and search functionality initialized');