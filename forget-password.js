document.addEventListener('DOMContentLoaded', function() {
    // Constants
    const CORRECT_CODE = '1315';
    const CONTACT_NUMBER = 'vinodpatel';
    
    // Elements
    const forgetPasswordLink = document.getElementById('forgetPasswordLink');
    const forgetPasswordOverlay = document.getElementById('forgetPasswordOverlay');
    const closeForgetPasswordBtn = document.getElementById('closeForgetPassword');
    const codeInputs = document.querySelectorAll('.code-input');
    const verifyCodeBtn = document.getElementById('verifyCodeBtn');
    const passwordResult = document.getElementById('passwordResult');
    const contactNumberSpan = document.getElementById('contactNumber');
    
    // Show forget password popup
    if (forgetPasswordLink) {
        forgetPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            forgetPasswordOverlay.classList.add('active');
            // Focus first input when popup opens
            if (codeInputs.length > 0) {
                codeInputs[0].focus();
            }
        });
    }
    
    // Close forget password popup
    if (closeForgetPasswordBtn) {
        closeForgetPasswordBtn.addEventListener('click', function() {
            forgetPasswordOverlay.classList.remove('active');
            resetForgetPasswordForm();
        });
    }
    
    // Close when clicking outside popup
    forgetPasswordOverlay.addEventListener('click', function(e) {
        if (e.target === forgetPasswordOverlay) {
            forgetPasswordOverlay.classList.remove('active');
            resetForgetPasswordForm();
        }
    });
    
    // Handle code input - auto move to next input
    codeInputs.forEach((input, index) => {
        input.addEventListener('input', function() {
            if (this.value.length === 1) {
                if (index < codeInputs.length - 1) {
                    codeInputs[index + 1].focus();
                }
            }
        });
        
        // Handle backspace to move to previous input
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.length === 0) {
                if (index > 0) {
                    codeInputs[index - 1].focus();
                }
            }
        });
    });
    
    // Verify code button
    if (verifyCodeBtn) {
        verifyCodeBtn.addEventListener('click', function() {
            const enteredCode = Array.from(codeInputs).map(input => input.value).join('');
            
            if (enteredCode === CORRECT_CODE) {
                // Show success message with password
                passwordResult.textContent = `Your password is: ${enteredCode === '1315' ? 'owner123' : 'guest123'}`;
                passwordResult.className = 'password-result success';
                contactNumberSpan.textContent = '';
            } else {
                // Show error message with contact number
                passwordResult.textContent = `Incorrect code. Please contact:vinod patel`;
                passwordResult.className = 'password-result error';
                contactNumberSpan.textContent = CONTACT_NUMBER;
            }
        });
    }
    
    // Reset forget password form
    function resetForgetPasswordForm() {
        codeInputs.forEach(input => {
            input.value = '';
        });
        passwordResult.textContent = '';
        passwordResult.className = 'password-result';
        contactNumberSpan.textContent = '';
    }
});