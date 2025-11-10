// Debug order completion issue
console.log('=== Order Completion Debug Script ===');

function debugOrderCompletion() {
    // Check if all modules are loaded
    console.log('1. Checking modules...');
    console.log('Orders module:', typeof Orders);
    console.log('Auth module:', typeof Auth);
    console.log('Storage module:', typeof Storage);
    console.log('Messages module:', typeof Messages);
    
    // Check current user
    console.log('\n2. Checking authentication...');
    const currentUser = Auth.getCurrentUser();
    console.log('Current user:', currentUser);
    console.log('Is admin:', Auth.isAdmin());
    
    // Get all orders
    console.log('\n3. Checking orders...');
    const allOrders = Orders.getAllOrders();
    console.log('All orders:', allOrders);
    
    // Check Storage directly
    console.log('\n4. Checking Storage directly...');
    const ordersFromStorage = Storage.getOrders();
    console.log('Orders from Storage:', ordersFromStorage);
    
    // Test getOrderById for each order
    if (allOrders.length > 0) {
        console.log('\n5. Testing getOrderById...');
        allOrders.forEach(order => {
            const foundOrder = Storage.getOrderById(order.id);
            console.log(`Order ${order.id} found:`, foundOrder);
        });
        
        // Test status transition for pending orders
        const pendingOrders = allOrders.filter(order => order.status === 'pending');
        if (pendingOrders.length > 0) {
            console.log('\n6. Testing status transitions...');
            pendingOrders.forEach(order => {
                const validation = Orders.validateStatusTransition(order.status, 'completed');
                console.log(`Transition ${order.status} -> completed for order ${order.id}:`, validation);
            });
        }
    }
}

// Auto-run when loaded in browser
if (typeof window !== 'undefined') {
    window.debugOrderCompletion = debugOrderCompletion;
    console.log('Debug function loaded. Run debugOrderCompletion() in console.');
}