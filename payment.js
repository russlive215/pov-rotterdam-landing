// Stripe configuration
const STRIPE_PUBLISHABLE_KEY = 'pk_live_51IO7K9Gc2aGLPwqRhhSIvLk6IRmQXVCHMDHz6AvbKOQEkF3sI40FOBOT7LFJMDnrBD2fHcBgyvV64GuUO0BocHFZ00qcNiKfPH';

// Initialize Stripe
const stripe = Stripe(STRIPE_PUBLISHABLE_KEY);
const elements = stripe.elements();

// Custom styling to match the website design
const style = {
    base: {
        color: '#1a1a1a',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
        fontSmoothing: 'antialiased',
        fontSize: '16px',
        '::placeholder': {
            color: '#aab7c4'
        }
    },
    invalid: {
        color: '#DC143C',
        iconColor: '#DC143C'
    }
};

// Create an instance of the card Element
const card = elements.create('card', {style: style});

// Add an instance of the card Element into the `card-element` div
card.mount('#card-element');

// Handle real-time validation errors from the card Element
card.on('change', ({error}) => {
    const displayError = document.getElementById('card-errors');
    if (error) {
        displayError.textContent = error.message;
        displayError.classList.add('show');
    } else {
        displayError.textContent = '';
        displayError.classList.remove('show');
    }
});

// Handle form submission
const form = document.getElementById('payment-form');
const submitButton = document.getElementById('submit-button');
const buttonText = document.getElementById('button-text');
const spinner = document.getElementById('spinner');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    
    // Disable the submit button and show spinner
    setLoading(true);
    
    const {token, error} = await stripe.createToken(card);
    
    if (error) {
        // Show error to customer
        showError(error.message);
        setLoading(false);
    } else {
        // Send the token to your server
        handlePayment(token);
    }
});

function setLoading(isLoading) {
    if (isLoading) {
        submitButton.disabled = true;
        buttonText.classList.add('hidden');
        spinner.classList.remove('hidden');
    } else {
        submitButton.disabled = false;
        buttonText.classList.remove('hidden');
        spinner.classList.add('hidden');
    }
}

function showError(message) {
    const displayError = document.getElementById('card-errors');
    displayError.textContent = message;
    displayError.classList.add('show');
}

function showSuccess() {
    const form = document.getElementById('payment-form');
    const successDiv = document.getElementById('payment-success');
    
    form.classList.add('hidden');
    successDiv.classList.remove('hidden');
}

async function handlePayment(token) {
    try {
        const email = document.getElementById('email').value;
        
        // Send payment to Vercel serverless function
        const response = await fetch('/api/process-payment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                token: token,
                email: email
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showSuccess();
        } else {
            showError(result.error || 'Payment failed. Please try again.');
            setLoading(false);
        }
    } catch (error) {
        console.error('Payment error:', error);
        showError('Network error. Please check your connection and try again.');
        setLoading(false);
    }
}

// Add some interactive enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll to purchase section when clicking buy buttons
    const purchaseButtons = document.querySelectorAll('a[href*="purchase"], .cta-button');
    purchaseButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const purchaseSection = document.querySelector('.purchase-section');
            if (purchaseSection) {
                e.preventDefault();
                purchaseSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        });
    });
    
    // Form validation enhancements
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('blur', function() {
        if (this.value && !isValidEmail(this.value)) {
            this.setCustomValidity('Please enter a valid email address');
            this.reportValidity();
        } else {
            this.setCustomValidity('');
        }
    });
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Configuration status
console.log('✅ Stripe Integration Ready');
console.log('🚀 Deploy to Vercel to enable payments');
console.log('📝 Don\'t forget to add your STRIPE_SECRET_KEY environment variable!');