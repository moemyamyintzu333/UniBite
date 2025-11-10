// UniBite - Authentication Functions
// Handles user signup, login, logout, and session management

/**
 * Authentication Module
 * Manages user authentication, registration, and session state
 */

const Auth = {
    
    // Current user state
    currentUser: null,
    
    // Initialize authentication system
    init() {
        // Check for existing session
        this.currentUser = Storage.getCurrentUser();
        console.log('Auth initialized:', this.currentUser ? 'User logged in' : 'No active session');
        return this.currentUser;
    },
    
    // User registration
    signup(username, password, role) {
        console.log('Attempting signup:', { username, role });
        
        // Validation
        const validation = this.validateSignupData(username, password, role);
        if (!validation.valid) {
            return { success: false, error: validation.error };
        }
        
        // Check if user already exists
        const existingUser = Storage.getUserByUsername(username);
        if (existingUser) {
            return { success: false, error: 'Username already exists' };
        }
        
        // Create new user
        const newUser = {
            id: Storage.generateId(),
            username: username.trim(),
            password: password, // In real app, this would be hashed
            role: role,
            createdAt: Storage.formatDate()
        };
        
        // Save user
        const saved = Storage.saveUser(newUser);
        if (!saved) {
            return { success: false, error: 'Failed to save user data' };
        }
        
        console.log('User created successfully:', newUser.username);
        
        // Auto-login after successful signup
        return this.login(username, password);
    },
    
    // User login
    login(username, password) {
        console.log('Attempting login:', username);
        
        // Validation
        if (!username || !password) {
            return { success: false, error: 'Username and password are required' };
        }
        
        // Validate credentials
        const user = Storage.validateCredentials(username.trim(), password);
        if (!user) {
            return { success: false, error: 'Invalid credentials' };
        }
        
        // Set current user
        this.currentUser = user;
        Storage.setCurrentUser(user);
        
        console.log('Login successful:', user.username, user.role);
        
        return {
            success: true,
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        };
    },
    
    // User logout
    logout() {
        console.log('Logging out user:', this.currentUser?.username);
        
        this.currentUser = null;
        Storage.clearCurrentUser();
        
        // Clear cart on logout (optional - depends on requirements)
        Storage.clearCart();
        
        return { success: true };
    },
    
    // Get current user
    getCurrentUser() {
        return this.currentUser;
    },
    
    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null;
    },
    
    // Check if current user has specific role
    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    },
    
    // Check if current user is admin
    isAdmin() {
        return this.hasRole('admin');
    },
    
    // Check if current user is student
    isStudent() {
        return this.hasRole('student');
    },
    
    // Validation functions
    validateSignupData(username, password, role) {
        // Username validation
        if (!username || username.trim().length === 0) {
            return { valid: false, error: 'Username is required' };
        }
        
        if (username.trim().length < 3) {
            return { valid: false, error: 'Username must be at least 3 characters' };
        }
        
        if (username.trim().length > 20) {
            return { valid: false, error: 'Username must be 20 characters or less' };
        }
        
        // Check for valid username characters
        if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
            return { valid: false, error: 'Username can only contain letters, numbers, and underscores' };
        }
        
        // Password validation
        if (!password || password.length === 0) {
            return { valid: false, error: 'Password is required' };
        }
        
        if (password.length < 6) {
            return { valid: false, error: 'Password must be at least 6 characters' };
        }
        
        if (password.length > 50) {
            return { valid: false, error: 'Password must be 50 characters or less' };
        }
        
        // Role validation
        if (!role || !['admin', 'student'].includes(role)) {
            return { valid: false, error: 'Please select a valid role' };
        }
        
        return { valid: true };
    },
    
    // Change password (for current user)
    changePassword(currentPassword, newPassword) {
        if (!this.currentUser) {
            return { success: false, error: 'No user logged in' };
        }
        
        // Verify current password
        if (this.currentUser.password !== currentPassword) {
            return { success: false, error: 'Current password is incorrect' };
        }
        
        // Validate new password
        const validation = this.validateSignupData(this.currentUser.username, newPassword, this.currentUser.role);
        if (!validation.valid) {
            return { success: false, error: validation.error };
        }
        
        // Update password
        const updatedUser = {
            ...this.currentUser,
            password: newPassword,
            updatedAt: Storage.formatDate()
        };
        
        const saved = Storage.updateUser(updatedUser);
        if (!saved) {
            return { success: false, error: 'Failed to update password' };
        }
        
        // Update current user
        this.currentUser = updatedUser;
        Storage.setCurrentUser(updatedUser);
        
        return { success: true };
    },
    
    // Get user statistics (for admin)
    getUserStats() {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        const users = Storage.getUsers();
        const orders = Storage.getOrders();
        
        const stats = {
            totalUsers: users.length,
            adminUsers: users.filter(u => u.role === 'admin').length,
            studentUsers: users.filter(u => u.role === 'student').length,
            totalOrders: orders.length,
            recentUsers: users
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 5)
                .map(u => ({ username: u.username, role: u.role, createdAt: u.createdAt }))
        };
        
        return { success: true, stats };
    },
    
    // Session management
    refreshSession() {
        // Check if session is still valid
        const storedUser = Storage.getCurrentUser();
        if (storedUser && !this.currentUser) {
            this.currentUser = storedUser;
            return true;
        }
        return false;
    },
    
    // Clear all user data (admin only - for testing)
    clearAllUsers() {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        // Don't delete the current admin user
        const users = Storage.getUsers();
        const nonAdminUsers = users.filter(u => u.role !== 'admin' || u.id === this.currentUser.id);
        
        Storage.save(Storage.KEYS.USERS, nonAdminUsers);
        
        return { success: true, message: 'All non-admin users cleared' };
    }
};

// Initialize authentication on load
document.addEventListener('DOMContentLoaded', function() {
    Auth.init();
});

// Make Auth available globally
window.Auth = Auth;