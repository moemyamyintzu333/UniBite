// UniBite - Form Validation and UI Enhancements
// Enhanced form validation and user experience improvements

/**
 * Form Validation and UI Enhancement Module
 * Provides comprehensive form validation and improved user experience
 */

const Validation = {
    
    // Enhanced login form validation
    validateLoginForm(username, password) {
        const errors = [];
        
        // Username validation
        if (!username || username.trim().length === 0) {
            errors.push('Username is required');
        } else if (username.trim().length < 3) {
            errors.push('Username must be at least 3 characters long');
        } else if (username.trim().length > 20) {
            errors.push('Username must be 20 characters or less');
        } else if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
            errors.push('Username can only contain letters, numbers, and underscores');
        }
        
        // Password validation
        if (!password || password.length === 0) {
            errors.push('Password is required');
        } else if (password.length < 4) {
            errors.push('Password must be at least 4 characters long');
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    },
    
    // Enhanced signup form validation
    validateSignupForm(username, password, confirmPassword, role) {
        const errors = [];
        
        // Username validation (same as login plus uniqueness check)
        const usernameValidation = this.validateLoginForm(username, password);
        if (!usernameValidation.valid) {
            // Filter out password errors since we'll validate those separately
            const usernameErrors = usernameValidation.errors.filter(error => 
                !error.toLowerCase().includes('password')
            );
            errors.push(...usernameErrors);
        }
        
        // Check username uniqueness
        if (username && Storage.getUserByUsername(username.trim())) {
            errors.push('Username already exists');
        }
        
        // Password validation (enhanced)
        if (!password || password.length === 0) {
            errors.push('Password is required');
        } else if (password.length < 4) {
            errors.push('Password must be at least 4 characters long');
        } else if (password.length > 50) {
            errors.push('Password must be 50 characters or less');
        }
        
        // Confirm password validation
        if (!confirmPassword || confirmPassword.length === 0) {
            errors.push('Please confirm your password');
        } else if (password !== confirmPassword) {
            errors.push('Passwords do not match');
        }
        
        // Role validation
        const trimmedRole = role ? role.trim() : '';
        
        if (!role || trimmedRole.length === 0) {
            errors.push('Please select a role');
        } else if (!['student', 'admin'].includes(trimmedRole)) {
            errors.push('Invalid role selected');
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    },
    
    // Menu item form validation
    validateMenuItemForm(name, description, price) {
        const errors = [];
        
        // Name validation
        if (!name || name.trim().length === 0) {
            errors.push('Menu item name is required');
        } else if (name.trim().length < 2) {
            errors.push('Menu item name must be at least 2 characters long');
        } else if (name.trim().length > 100) {
            errors.push('Menu item name must be 100 characters or less');
        }
        
        // Description validation (optional but if provided, validate)
        if (description && description.trim().length > 500) {
            errors.push('Description must be 500 characters or less');
        }
        
        // Price validation
        if (!price || price === '') {
            errors.push('Price is required');
        } else {
            const priceNum = parseFloat(price);
            if (isNaN(priceNum)) {
                errors.push('Price must be a valid number');
            } else if (priceNum < 0) {
                errors.push('Price cannot be negative');
            } else if (priceNum > 999.99) {
                errors.push('Price cannot exceed $999.99');
            } else if (!/^\d+(\.\d{1,2})?$/.test(price)) {
                errors.push('Price must have at most 2 decimal places');
            }
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    },
    
    // Quantity validation for cart operations
    validateQuantity(quantity) {
        const errors = [];
        
        if (!quantity || quantity === '') {
            errors.push('Quantity is required');
        } else {
            const qty = parseInt(quantity);
            if (isNaN(qty)) {
                errors.push('Quantity must be a number');
            } else if (qty < 1) {
                errors.push('Quantity must be at least 1');
            } else if (qty > 10) {
                errors.push('Maximum quantity per item is 10');
            }
        }
        
        return {
            valid: errors.length === 0,
            errors: errors,
            quantity: errors.length === 0 ? parseInt(quantity) : null
        };
    },
    
    // Real-time form validation helpers
    addRealTimeValidation() {
        // Login form real-time validation
        const loginUsername = document.getElementById('loginUsername');
        const loginPassword = document.getElementById('loginPassword');
        
        if (loginUsername) {
            loginUsername.addEventListener('blur', () => {
                this.validateField(loginUsername, (value) => {
                    if (!value || value.trim().length === 0) {
                        return 'Username is required';
                    }
                    if (value.trim().length < 3) {
                        return 'Username must be at least 3 characters long';
                    }
                    if (!/^[a-zA-Z0-9_]+$/.test(value.trim())) {
                        return 'Username can only contain letters, numbers, and underscores';
                    }
                    return null;
                });
            });
        }
        
        if (loginPassword) {
            loginPassword.addEventListener('blur', () => {
                this.validateField(loginPassword, (value) => {
                    if (!value || value.length === 0) {
                        return 'Password is required';
                    }
                    if (value.length < 4) {
                        return 'Password must be at least 4 characters long';
                    }
                    return null;
                });
            });
        }
        
        // Signup form real-time validation
        const signupUsername = document.getElementById('signupUsername');
        const signupPassword = document.getElementById('signupPassword');
        const signupConfirmPassword = document.getElementById('signupConfirmPassword');
        
        if (signupUsername) {
            signupUsername.addEventListener('blur', () => {
                this.validateField(signupUsername, (value) => {
                    if (!value || value.trim().length === 0) {
                        return 'Username is required';
                    }
                    if (value.trim().length < 3) {
                        return 'Username must be at least 3 characters long';
                    }
                    if (!/^[a-zA-Z0-9_]+$/.test(value.trim())) {
                        return 'Username can only contain letters, numbers, and underscores';
                    }
                    if (Storage.getUserByUsername(value.trim())) {
                        return 'Username already exists';
                    }
                    return null;
                });
            });
        }
        
        if (signupPassword) {
            signupPassword.addEventListener('blur', () => {
                this.validateField(signupPassword, (value) => {
                    if (!value || value.length === 0) {
                        return 'Password is required';
                    }
                    if (value.length < 4) {
                        return 'Password must be at least 4 characters long';
                    }
                    return null;
                });
            });
        }
        
        if (signupConfirmPassword) {
            signupConfirmPassword.addEventListener('blur', () => {
                this.validateField(signupConfirmPassword, (value) => {
                    const password = signupPassword ? signupPassword.value : '';
                    if (!value || value.length === 0) {
                        return 'Please confirm your password';
                    }
                    if (password !== value) {
                        return 'Passwords do not match';
                    }
                    return null;
                });
            });
        }
        
        // Menu form real-time validation
        const mealName = document.getElementById('meal-name');
        const mealPrice = document.getElementById('meal-price');
        
        if (mealName) {
            mealName.addEventListener('blur', () => {
                this.validateField(mealName, (value) => {
                    if (!value || value.trim().length === 0) {
                        return 'Menu item name is required';
                    }
                    if (value.trim().length < 2) {
                        return 'Menu item name must be at least 2 characters long';
                    }
                    return null;
                });
            });
        }
        
        if (mealPrice) {
            mealPrice.addEventListener('blur', () => {
                this.validateField(mealPrice, (value) => {
                    if (!value || value === '') {
                        return 'Price is required';
                    }
                    const priceNum = parseFloat(value);
                    if (isNaN(priceNum)) {
                        return 'Price must be a valid number';
                    }
                    if (priceNum < 0) {
                        return 'Price cannot be negative';
                    }
                    if (priceNum > 999.99) {
                        return 'Price cannot exceed $999.99';
                    }
                    return null;
                });
            });
        }
    },
    
    // Validate individual field and show error
    validateField(field, validator) {
        const error = validator(field.value);
        this.showFieldError(field, error);
        return error === null;
    },
    
    // Show/hide field error
    showFieldError(field, error) {
        // Remove existing error
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        
        // Remove error styling
        field.classList.remove('error');
        
        if (error) {
            // Add error styling
            field.classList.add('error');
            
            // Add error message
            const errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            errorElement.textContent = error;
            field.parentNode.appendChild(errorElement);
        }
    },
    
    // Clear all field errors in a form
    clearFormErrors(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        // Remove all error messages
        const errorElements = form.querySelectorAll('.field-error');
        errorElements.forEach(element => element.remove());
        
        // Remove error styling
        const errorFields = form.querySelectorAll('.error');
        errorFields.forEach(field => field.classList.remove('error'));
    },
    
    // Show multiple errors in a form
    showFormErrors(formId, errors) {
        this.clearFormErrors(formId);
        
        if (errors.length > 0) {
            // Create and show error summary
            const form = document.getElementById(formId);
            if (form) {
                const errorSummary = document.createElement('div');
                errorSummary.className = 'form-error-summary';
                errorSummary.innerHTML = `
                    <ul>
                        ${errors.map(error => `<li>${error}</li>`).join('')}
                    </ul>
                `;
                form.insertBefore(errorSummary, form.firstChild);
                
                // Auto-remove after 5 seconds
                setTimeout(() => {
                    if (errorSummary.parentNode) {
                        errorSummary.remove();
                    }
                }, 5000);
            }
        }
    }
};

// Enhanced message system for better user feedback
const Messages = {
    
    // Show success message
    showSuccess(message, duration = 3000) {
        this.showMessage(message, 'success', duration);
    },
    
    // Show error message
    showError(message, duration = 5000) {
        this.showMessage(message, 'error', duration);
    },
    
    // Show info message
    showInfo(message, duration = 3000) {
        this.showMessage(message, 'info', duration);
    },
    
    // Show warning message
    showWarning(message, duration = 4000) {
        this.showMessage(message, 'warning', duration);
    },
    
    // Generic message display
    showMessage(message, type = 'info', duration = 3000) {
        // Remove existing messages
        this.clearMessages();
        
        // Create message element
        const messageElement = document.createElement('div');
        messageElement.className = `message message-${type}`;
        messageElement.innerHTML = `
            <span class="message-text">${message}</span>
            <button class="message-close" onclick="this.parentNode.remove()">&times;</button>
        `;
        
        // Add to page
        document.body.appendChild(messageElement);
        
        // Add animation
        setTimeout(() => {
            messageElement.classList.add('message-show');
        }, 10);
        
        // Auto-remove after duration
        if (duration > 0) {
            setTimeout(() => {
                this.removeMessage(messageElement);
            }, duration);
        }
    },
    
    // Remove message with animation
    removeMessage(messageElement) {
        if (messageElement && messageElement.parentNode) {
            messageElement.classList.remove('message-show');
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.remove();
                }
            }, 300);
        }
    },
    
    // Clear all messages
    clearMessages() {
        const messages = document.querySelectorAll('.message');
        messages.forEach(message => this.removeMessage(message));
    },
    
    // Show confirmation dialog
    showConfirmation(message, onConfirm, onCancel) {
        const result = confirm(message);
        if (result && onConfirm) {
            onConfirm();
        } else if (!result && onCancel) {
            onCancel();
        }
        return result;
    }
};

// Loading state management
const Loading = {
    
    // Show loading state
    show(message = 'Loading...') {
        this.hide(); // Remove any existing loader
        
        const loader = document.createElement('div');
        loader.id = 'app-loader';
        loader.className = 'loader-overlay';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <div class="loader-message">${message}</div>
            </div>
        `;
        
        document.body.appendChild(loader);
    },
    
    // Hide loading state
    hide() {
        const loader = document.getElementById('app-loader');
        if (loader) {
            loader.remove();
        }
    },
    
    // Show loading for a specific element
    showForElement(element, message = 'Loading...') {
        if (!element) return;
        
        element.classList.add('loading');
        element.setAttribute('data-original-content', element.innerHTML);
        element.innerHTML = `<span class="inline-loader">${message}</span>`;
    },
    
    // Hide loading for a specific element
    hideForElement(element) {
        if (!element) return;
        
        element.classList.remove('loading');
        const originalContent = element.getAttribute('data-original-content');
        if (originalContent) {
            element.innerHTML = originalContent;
            element.removeAttribute('data-original-content');
        }
    }
};

// Make modules available globally
window.Validation = Validation;
window.Messages = Messages;
window.Loading = Loading;

// Initialize validation when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Validation.addRealTimeValidation();
});