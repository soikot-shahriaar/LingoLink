// LingoLink Interactive Language Quiz
document.addEventListener('DOMContentLoaded', function() {
    // Quiz state
    let currentQuestion = 1;
    let answers = {};
    
    // Language recommendations based on quiz answers
    const languageRecommendations = {
        'travel-spanish': {
            language: 'Spanish',
            flag: '🇪🇸',
            reason: 'Perfect for exploring Latin America, Spain, and connecting with over 500 million speakers worldwide!',
            description: 'Spanish is one of the most widely spoken languages globally and opens doors to rich cultures across multiple continents.'
        },
        'travel-french': {
            language: 'French',
            flag: '🇫🇷',
            reason: 'Ideal for traveling to France, Canada, and many African countries. The language of love and diplomacy!',
            description: 'French is spoken on five continents and is an official language of many international organizations.'
        },
        'career-mandarin': {
            language: 'Chinese (Mandarin)',
            flag: '🇨🇳',
            reason: 'Essential for business opportunities in the world\'s second-largest economy. High demand in international business!',
            description: 'Mandarin Chinese is the most spoken language globally and crucial for global business success.'
        },
        'career-german': {
            language: 'German',
            flag: '🇩🇪',
            reason: 'Great for European business, engineering, and technology sectors. Germany is Europe\'s economic powerhouse!',
            description: 'German is the most widely spoken native language in Europe and valuable for technical careers.'
        },
        'family-heritage': {
            language: 'Your Heritage Language',
            flag: '🌍',
            reason: 'Reconnecting with your roots and family heritage is one of the most meaningful language learning journeys!',
            description: 'Learning your family\'s language strengthens cultural bonds and preserves traditions for future generations.'
        },
        'hobby-japanese': {
            language: 'Japanese',
            flag: '🇯🇵',
            reason: 'Perfect for anime, manga, technology, and understanding one of the world\'s most unique cultures!',
            description: 'Japanese offers insights into fascinating pop culture, technology, and ancient traditions.'
        },
        'hobby-italian': {
            language: 'Italian',
            flag: '🇮🇹',
            reason: 'The language of art, music, cuisine, and romance. Perfect for culture enthusiasts and food lovers!',
            description: 'Italian is beautiful to speak and opens doors to incredible art, history, and culinary traditions.'
        }
    };
    
    // Quiz logic
    function showQuestion(questionNumber) {
        // Hide all questions
        document.querySelectorAll('.quiz-question').forEach(q => {
            q.classList.add('d-none');
        });
        
        // Show current question
        const currentQ = document.getElementById(`question-${questionNumber}`);
        if (currentQ) {
            currentQ.classList.remove('d-none');
        }
    }
    
    function getLanguageRecommendation() {
        const motivation = answers.motivation;
        const time = answers.time;
        const content = answers.content;
        
        // Simple recommendation logic based on answers
        if (motivation === 'travel') {
            if (time === '5min' || time === '15min') {
                return 'travel-spanish';
            } else {
                return 'travel-french';
            }
        } else if (motivation === 'career') {
            if (content === 'business') {
                return 'career-mandarin';
            } else {
                return 'career-german';
            }
        } else if (motivation === 'family') {
            return 'family-heritage';
        } else if (motivation === 'hobby') {
            if (content === 'culture') {
                return 'hobby-italian';
            } else {
                return 'hobby-japanese';
            }
        }
        
        // Default recommendation
        return 'travel-spanish';
    }
    
    function showResult() {
        const recommendation = getLanguageRecommendation();
        const lang = languageRecommendations[recommendation];
        
        // Hide all questions
        document.querySelectorAll('.quiz-question').forEach(q => {
            q.classList.add('d-none');
        });
        
        // Show result
        const resultDiv = document.getElementById('quiz-result');
        const resultContent = document.getElementById('result-content');
        
        resultContent.innerHTML = `
            <div class="result-card">
                <div class="result-flag">${lang.flag}</div>
                <h3>${lang.language}</h3>
                <p class="result-reason">${lang.reason}</p>
                <p class="result-description">${lang.description}</p>
                <div class="result-actions">
                    <button class="btn btn-primary btn-lg me-3" onclick="startLearning('${lang.language}')">Start Learning ${lang.language}</button>
                    <button class="btn btn-outline-primary btn-lg" onclick="restartQuiz()">Try Another Language</button>
                </div>
            </div>
        `;
        
        resultDiv.classList.remove('d-none');
        
        // Scroll to result
        resultDiv.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Event listeners for quiz options
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', function() {
            const answer = this.getAttribute('data-answer');
            
            // Store answer based on current question
            if (currentQuestion === 1) {
                answers.motivation = answer;
            } else if (currentQuestion === 2) {
                answers.time = answer;
            } else if (currentQuestion === 3) {
                answers.content = answer;
            }
            
            // Add visual feedback
            this.style.backgroundColor = '#FFC107';
            this.style.borderColor = '#FFC107';
            this.style.color = '#1A365D';
            
            // Disable all options in current question
            const currentQuestionDiv = this.closest('.quiz-question');
            currentQuestionDiv.querySelectorAll('.quiz-option').forEach(opt => {
                opt.disabled = true;
            });
            
            // Move to next question or show result
            setTimeout(() => {
                if (currentQuestion < 3) {
                    currentQuestion++;
                    showQuestion(currentQuestion);
                } else {
                    showResult();
                }
            }, 1000);
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation to language cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe language cards and step cards
    document.querySelectorAll('.language-card, .step-card, .testimonial-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Add hover effects to pricing cards
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (this.classList.contains('premium')) {
                this.style.transform = 'scale(1.05)';
            } else {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
    
    // Counter animation for learner count
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start).toLocaleString() + ' Million Learners';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString() + ' Million Learners';
            }
        }
        
        updateCounter();
    }
    
    // Start counter animation when page loads
    setTimeout(() => {
        const learnerCountElement = document.querySelector('.learner-count');
        if (learnerCountElement) {
            animateCounter(learnerCountElement, 5);
        }
    }, 1000);
});

// Global functions for quiz
function restartQuiz() {
    // Reset quiz state
    currentQuestion = 1;
    answers = {};
    
    // Hide result
    document.getElementById('quiz-result').classList.add('d-none');
    
    // Reset all quiz options
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.disabled = false;
        option.style.backgroundColor = '';
        option.style.borderColor = '';
        option.style.color = '';
    });
    
    // Show first question
    document.querySelectorAll('.quiz-question').forEach(q => {
        q.classList.add('d-none');
    });
    document.getElementById('question-1').classList.remove('d-none');
    
    // Scroll to quiz
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
}

function startLearning(language) {
    // Simulate starting learning process
    alert(`Great choice! Starting your ${language} learning journey with LingoLink. You'll be redirected to sign up and begin your first lesson.`);
    
    // In a real application, this would redirect to signup/learning page
    // window.location.href = '/signup?language=' + encodeURIComponent(language);
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add click effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});
