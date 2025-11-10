/**
 * Messages Module
 * Handles user notifications and confirmations
 */
window.Messages = (function() {
    'use strict';

    // Create and style message container
    function createMessageContainer() {
        let container = document.getElementById('message-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'message-container';
            container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                max-width: 400px;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            `;
            document.body.appendChild(container);
        }
        return container;
    }

    // Create message element
    function createMessage(text, type = 'info') {
        const message = document.createElement('div');
        message.className = `message message-${type}`;
        
        const colors = {
            success: { bg: '#10b981', text: '#ffffff' },
            error: { bg: '#ef4444', text: '#ffffff' },
            warning: { bg: '#f59e0b', text: '#ffffff' },
            info: { bg: '#3b82f6', text: '#ffffff' }
        };

        const color = colors[type] || colors.info;
        
        message.style.cssText = `
            background: linear-gradient(135deg, ${color.bg}, ${color.bg}dd);
            color: ${color.text};
            padding: 12px 16px;
            margin-bottom: 10px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            animation: slideIn 0.3s ease-out;
            position: relative;
            cursor: pointer;
            transition: all 0.3s ease;
        `;

        message.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span>${text}</span>
                <span style="margin-left: 10px; opacity: 0.7; font-size: 18px;">&times;</span>
            </div>
        `;

        // Add CSS animation
        if (!document.getElementById('message-animations')) {
            const style = document.createElement('style');
            style.id = 'message-animations';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
                .message:hover {
                    transform: scale(1.02);
                    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
                }
            `;
            document.head.appendChild(style);
        }

        // Auto remove after 5 seconds
        setTimeout(() => {
            removeMessage(message);
        }, 5000);

        // Click to remove
        message.addEventListener('click', () => {
            removeMessage(message);
        });

        return message;
    }

    // Remove message with animation
    function removeMessage(message) {
        if (message && message.parentNode) {
            message.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (message.parentNode) {
                    message.parentNode.removeChild(message);
                }
            }, 300);
        }
    }

    // Public methods
    return {
        showSuccess(text) {
            const container = createMessageContainer();
            const message = createMessage(text, 'success');
            container.appendChild(message);
        },

        showError(text) {
            const container = createMessageContainer();
            const message = createMessage(text, 'error');
            container.appendChild(message);
        },

        showWarning(text) {
            const container = createMessageContainer();
            const message = createMessage(text, 'warning');
            container.appendChild(message);
        },

        showInfo(text) {
            const container = createMessageContainer();
            const message = createMessage(text, 'info');
            container.appendChild(message);
        },

        showConfirmation(title, message, onConfirm, onCancel) {
            return new Promise((resolve) => {
                // Create modal overlay
                const overlay = document.createElement('div');
                overlay.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.5);
                    backdrop-filter: blur(5px);
                    z-index: 10001;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    animation: fadeIn 0.3s ease-out;
                `;

                // Create modal
                const modal = document.createElement('div');
                modal.style.cssText = `
                    background: linear-gradient(135deg, #ffffff, #f8fafc);
                    border-radius: 12px;
                    padding: 24px;
                    max-width: 400px;
                    margin: 20px;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    animation: scaleIn 0.3s ease-out;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                `;

                modal.innerHTML = `
                    <h3 style="margin: 0 0 12px 0; color: #1f2937; font-size: 18px; font-weight: 600;">${title}</h3>
                    <p style="margin: 0 0 20px 0; color: #6b7280; line-height: 1.5;">${message}</p>
                    <div style="display: flex; gap: 12px; justify-content: flex-end;">
                        <button id="cancel-btn" style="
                            padding: 8px 16px;
                            border: 1px solid #d1d5db;
                            background: #ffffff;
                            color: #6b7280;
                            border-radius: 6px;
                            cursor: pointer;
                            font-size: 14px;
                            transition: all 0.2s ease;
                        ">Cancel</button>
                        <button id="confirm-btn" style="
                            padding: 8px 16px;
                            border: none;
                            background: linear-gradient(135deg, #ef4444, #dc2626);
                            color: white;
                            border-radius: 6px;
                            cursor: pointer;
                            font-size: 14px;
                            transition: all 0.2s ease;
                        ">Confirm</button>
                    </div>
                `;

                // Add CSS animations
                if (!document.getElementById('modal-animations')) {
                    const style = document.createElement('style');
                    style.id = 'modal-animations';
                    style.textContent = `
                        @keyframes fadeIn {
                            from { opacity: 0; }
                            to { opacity: 1; }
                        }
                        @keyframes scaleIn {
                            from { transform: scale(0.9); opacity: 0; }
                            to { transform: scale(1); opacity: 1; }
                        }
                    `;
                    document.head.appendChild(style);
                }

                overlay.appendChild(modal);
                document.body.appendChild(overlay);

                // Handle buttons
                const cancelBtn = modal.querySelector('#cancel-btn');
                const confirmBtn = modal.querySelector('#confirm-btn');

                cancelBtn.addEventListener('mouseover', () => {
                    cancelBtn.style.background = '#f3f4f6';
                    cancelBtn.style.borderColor = '#9ca3af';
                });
                cancelBtn.addEventListener('mouseout', () => {
                    cancelBtn.style.background = '#ffffff';
                    cancelBtn.style.borderColor = '#d1d5db';
                });

                confirmBtn.addEventListener('mouseover', () => {
                    confirmBtn.style.background = 'linear-gradient(135deg, #dc2626, #b91c1c)';
                });
                confirmBtn.addEventListener('mouseout', () => {
                    confirmBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                });

                function closeModal(result) {
                    overlay.style.animation = 'fadeIn 0.3s ease-out reverse';
                    setTimeout(() => {
                        if (overlay.parentNode) {
                            overlay.parentNode.removeChild(overlay);
                        }
                    }, 300);
                    resolve(result);
                }

                cancelBtn.addEventListener('click', () => {
                    console.log('Cancel button clicked');
                    if (onCancel) {
                        console.log('Calling onCancel callback');
                        onCancel();
                    }
                    closeModal(false);
                });

                confirmBtn.addEventListener('click', () => {
                    console.log('Confirm button clicked');
                    if (onConfirm) {
                        console.log('Calling onConfirm callback');
                        onConfirm();
                    }
                    closeModal(true);
                });

                // Close on overlay click
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) {
                        if (onCancel) onCancel();
                        closeModal(false);
                    }
                });

                // Close on Escape key
                const handleEscape = (e) => {
                    if (e.key === 'Escape') {
                        document.removeEventListener('keydown', handleEscape);
                        if (onCancel) onCancel();
                        closeModal(false);
                    }
                };
                document.addEventListener('keydown', handleEscape);
            });
        }
    };
})();