// Simple test to verify order completion functionality
console.log('=== Testing Order Completion Functionality ===');

// Test the order completion in the browser console
function testOrderCompletion() {
    console.log('1. Checking if Orders module is available...');
    if (typeof Orders === 'undefined') {
        console.error('Orders module not found!');
        return;
    }
    
    console.log('2. Checking if Auth module is available...');
    if (typeof Auth === 'undefined') {
        console.error('Auth module not found!');
        return;
    }
    
    console.log('3. Getting current user...');
    const currentUser = Auth.getCurrentUser();
    console.log('Current user:', currentUser);
    
    if (!currentUser) {
        console.error('No user logged in!');
        return;
    }
    
    console.log('4. Checking if user is admin...');
    console.log('Is admin:', Auth.isAdmin());
    
    console.log('5. Getting all orders...');
    const orders = Orders.getAllOrders();
    console.log('All orders:', orders);
    
    const pendingOrders = orders.filter(order => order.status === 'pending');
    console.log('Pending orders:', pendingOrders);
    
    if (pendingOrders.length > 0) {
        const testOrderId = pendingOrders[0].id;
        console.log('6. Testing order completion for order:', testOrderId);
        
        const result = Orders.completeOrder(testOrderId);
        console.log('Order completion result:', result);
        
        if (result.success) {
            console.log('✅ Order completion successful!');
            console.log('Updated order:', result.order);
        } else {
            console.error('❌ Order completion failed:', result.error);
        }
    } else {
        console.log('No pending orders to test with');
    }
}

// Instructions
console.log('To test order completion:');
console.log('1. Make sure you are logged in as admin');
console.log('2. Run: testOrderCompletion()');
console.log('3. Check the console output for results');