// UniBite - Login Page Controller
// Handles login form functionality

const LoginController = {
    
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
        
        console.log('Login page initialized');
    },
    
    setupEventListeners() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
    },
    
    handleLogin() {
        console.log('Login form submitted');
        
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        console.log('Login data:', { username, password: '***' });
        
        // Clear previous errors
        Validation.clearFormErrors('loginForm');
        
        // Validate form
        const validation = Validation.validateLoginForm(username, password);
        if (!validation.valid) {
            console.log('Login validation failed:', validation.errors);
            Validation.showFormErrors('loginForm', validation.errors);
            this.showSimpleMessage('Please fix the errors below.', 'error');
            return;
        }
        
        // Show loading
        console.log('Starting login process...');
        this.showSimpleMessage('Signing in...', 'info');
        
        // Simulate async operation for better UX
        setTimeout(() => {
            console.log('Calling Auth.login...');
            const result = Auth.login(username, password);
            console.log('Login result:', result);
            
            this.hideSimpleMessage();
            
            if (result.success) {
                this.showSimpleMessage('Login successful! Redirecting...', 'success');
                
                // Redirect after short delay
                setTimeout(() => {
                    this.redirectToDashboard(result.user.role);
                }, 1000);
            } else {
                this.showSimpleMessage(result.error, 'error');
            }
        }, 800);
    },
    
    redirectToDashboard(role) {
        console.log('Redirecting to dashboard for role:', role);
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
    console.log('Login page DOM loaded');
    LoginController.init();
});

// Make available globally
window.LoginController = LoginController;