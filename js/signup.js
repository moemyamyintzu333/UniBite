// UniBite - Signup Page Controller
// Handles signup form functionality

const SignupController = {
    
    init() {
        // Check if user is already logged in
        const currentUser = Auth.getCurrentUser();
        if (currentUser) {
            // Redirect to appropriate dashboard
            this.redirectToDashboard(currentUser.role);
            return;
        }
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize real-time validation
        Validation.addRealTimeValidation();
        
        console.log('Signup page initialized');
    },
    
    setupEventListeners() {
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignup();
            });
        }
    },
    
    handleSignup() {
        const username = document.getElementById('signupUsername').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        const role = document.getElementById('signupRole').value;
        
        // Clear previous errors
        Validation.clearFormErrors('signupForm');
        
        // Validate form
        const validation = Validation.validateSignupForm(username, password, confirmPassword, role);
        if (!validation.valid) {
            Validation.showFormErrors('signupForm', validation.errors);
            this.showSimpleMessage('Please fix the errors below.', 'error');
            return;
        }
        
        // Show loading
        this.showSimpleMessage('Creating your account...', 'info');
        
        // Simulate async operation for better UX
        setTimeout(() => {
            const result = Auth.signup(username, password, role);
            
            this.hideSimpleMessage();
            
            if (result.success) {
                this.showSimpleMessage('Account created successfully! Redirecting to login...', 'success');
                
                // Clear form
                document.getElementById('signupForm').reset();
                
                // Redirect to login after short delay
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                this.showSimpleMessage(result.error, 'error');
            }
        }, 1000);
    },
    
    redirectToDashboard(role) {
        if (role === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'student.html';
        }
    },
    
    // Simple message system for this page
    showSimpleMessage(message, type = 'info') {
        this.hideSimpleMessage();
        
        const messageDiv = document.createElement('div');
        messageDiv.id = 'simple-message';
        messageDiv.className = `simple-message simple-message-${type}`;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
    },
    
    hideSimpleMessage() {
        const existing = document.getElementById('simple-message');
        if (existing) {
            existing.remove();
        }
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Signup page DOM loaded');
    SignupController.init();
});

// Make available globally
window.SignupController = SignupController;