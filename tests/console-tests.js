// UniBite - Browser Console Testing Commands
// Open browser console (F12) and run these commands to test functionality

/**
 * Console Testing Suite for UniBite
 * Use these commands to validate data operations and debug issues
 */

window.ConsoleTests = {
    
    // === Data Validation Tests ===
    
    testStorageOperations() {
        console.log('=== Testing Storage Operations ===');
        
        // Test user operations
        const testUser = {
            id: Storage.generateId(),
            username: 'testuser_console',
            password: 'test123',
            role: 'student',
            createdAt: Storage.formatDate()
        };
        
        console.log('1. Saving test user:', testUser);
        Storage.saveUser(testUser);
        
        console.log('2. Retrieving users:', Storage.getUsers());
        console.log('3. Finding user by username:', Storage.getUserByUsername('testuser_console'));
        console.log('4. Validating credentials:', Storage.validateCredentials('testuser_console', 'test123'));
        
        // Test menu item operations
        const testMenuItem = {
            id: Storage.generateId(),
            name: 'Console Test Meal',
            description: 'Created via console testing',
            price: 7.50,
            createdAt: Storage.formatDate(),
            updatedAt: Storage.formatDate()
        };
        
        console.log('5. Saving test menu item:', testMenuItem);
        Storage.saveMenuItem(testMenuItem);
        console.log('6. All menu items:', Storage.getMenuItems());
        
        return 'Storage operations test completed - check results above';
    },
    
    testAuthenticationFlow() {
        console.log('=== Testing Authentication Flow ===');
        
        // Test signup process
        const newUser = {
            username: 'auth_test_user',
            password: 'auth123',
            role: 'admin'
        };
        
        console.log('1. Testing user signup...');
        
        // Check if user already exists
        const existingUser = Storage.getUserByUsername(newUser.username);
        if (existingUser) {
            console.log('User already exists:', existingUser);
        } else {
            const userToSave = {
                id: Storage.generateId(),
                ...newUser,
                createdAt: Storage.formatDate()
            };
            Storage.saveUser(userToSave);
            console.log('New user created:', userToSave);
        }
        
        // Test login
        console.log('2. Testing login...');
        const loginResult = Storage.validateCredentials(newUser.username, newUser.password);
        if (loginResult) {
            Storage.setCurrentUser(loginResult);
            console.log('Login successful:', loginResult);
        } else {
            console.log('Login failed');
        }
        
        console.log('3. Current user:', Storage.getCurrentUser());
        
        return 'Authentication flow test completed';
    },
    
    testCartOperations() {
        console.log('=== Testing Cart Operations ===');
        
        // Ensure we have menu items to add to cart
        const menuItems = Storage.getMenuItems();
        if (menuItems.length === 0) {
            console.log('No menu items found. Creating test items...');
            this.createTestMenuItems();
        }
        
        const testCart = [
            {
                id: Storage.generateId(),
                menuItemId: menuItems[0]?.id || 'test-item-1',
                quantity: 2,
                price: 8.99
            },
            {
                id: Storage.generateId(),
                menuItemId: menuItems[1]?.id || 'test-item-2',
                quantity: 1,
                price: 12.50
            }
        ];
        
        console.log('1. Saving test cart:', testCart);
        Storage.saveCart(testCart);
        
        console.log('2. Retrieved cart:', Storage.getCart());
        
        // Test cart total calculation
        const total = testCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        console.log('3. Calculated total: $' + total.toFixed(2));
        
        return 'Cart operations test completed';
    },
    
    testOrderCreation() {
        console.log('=== Testing Order Creation ===');
        
        const currentUser = Storage.getCurrentUser();
        if (!currentUser) {
            console.log('No current user. Running auth test first...');
            this.testAuthenticationFlow();
        }
        
        const cart = Storage.getCart();
        if (cart.length === 0) {
            console.log('Empty cart. Adding test items...');
            this.testCartOperations();
        }
        
        const order = {
            id: Storage.generateId(),
            userId: Storage.getCurrentUser()?.id || 'test-user-id',
            items: Storage.getCart(),
            totalAmount: Storage.getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'pending',
            createdAt: Storage.formatDate()
        };
        
        console.log('1. Creating test order:', order);
        Storage.saveOrder(order);
        
        console.log('2. All orders:', Storage.getOrders());
        console.log('3. User orders:', Storage.getOrdersByUserId(order.userId));
        
        // Clear cart after order
        Storage.clearCart();
        console.log('4. Cart cleared:', Storage.getCart());
        
        return 'Order creation test completed';
    },
    
    // === Utility Functions ===
    
    createTestMenuItems() {
        const testItems = [
            {
                id: Storage.generateId(),
                name: 'Test Burger',
                description: 'Delicious test burger',
                price: 8.99,
                createdAt: Storage.formatDate(),
                updatedAt: Storage.formatDate()
            },
            {
                id: Storage.generateId(),
                name: 'Test Pizza',
                description: 'Cheesy test pizza',
                price: 12.50,
                createdAt: Storage.formatDate(),
                updatedAt: Storage.formatDate()
            },
            {
                id: Storage.generateId(),
                name: 'Test Salad',
                description: 'Fresh test salad',
                price: 6.75,
                createdAt: Storage.formatDate(),
                updatedAt: Storage.formatDate()
            }
        ];
        
        testItems.forEach(item => Storage.saveMenuItem(item));
        console.log('Test menu items created:', testItems);
        return testItems;
    },
    
    // === Data Inspection ===
    
    inspectAllData() {
        console.log('=== Complete Data Inspection ===');
        console.log('1. Users:', Storage.getUsers());
        console.log('2. Menu Items:', Storage.getMenuItems());
        console.log('3. Current User:', Storage.getCurrentUser());
        console.log('4. Cart:', Storage.getCart());
        console.log('5. Orders:', Storage.getOrders());
        console.log('6. Storage Info:', Storage.getStorageInfo());
        return 'Data inspection completed';
    },
    
    // === Performance Tests ===
    
    testPerformance() {
        console.log('=== Performance Testing ===');
        
        console.time('Create 100 users');
        for (let i = 0; i < 100; i++) {
            Storage.saveUser({
                id: Storage.generateId(),
                username: `perftest_user_${i}`,
                password: 'password123',
                role: i % 2 === 0 ? 'student' : 'admin',
                createdAt: Storage.formatDate()
            });
        }
        console.timeEnd('Create 100 users');
        
        console.time('Retrieve all users');
        const users = Storage.getUsers();
        console.timeEnd('Retrieve all users');
        console.log(`Retrieved ${users.length} users`);
        
        console.time('Find user by username');
        const foundUser = Storage.getUserByUsername('perftest_user_50');
        console.timeEnd('Find user by username');
        console.log('Found user:', foundUser);
        
        return 'Performance test completed';
    },
    
    // === Error Testing ===
    
    testErrorHandling() {
        console.log('=== Error Handling Tests ===');
        
        // Test with invalid data
        console.log('1. Testing invalid data saves...');
        
        try {
            Storage.save('invalid_key', undefined);
            console.log('Save undefined: handled gracefully');
        } catch (error) {
            console.error('Save undefined error:', error);
        }
        
        try {
            const result = Storage.load('nonexistent_key');
            console.log('Load nonexistent key result:', result);
        } catch (error) {
            console.error('Load nonexistent key error:', error);
        }
        
        // Test duplicate username
        console.log('2. Testing duplicate username...');
        const testUser = {
            id: Storage.generateId(),
            username: 'duplicate_test',
            password: 'test123',
            role: 'student',
            createdAt: Storage.formatDate()
        };
        
        Storage.saveUser(testUser);
        const existingUser = Storage.getUserByUsername('duplicate_test');
        console.log('Duplicate username test - existing user:', existingUser);
        
        return 'Error handling tests completed';
    },
    
    // === Quick Setup Functions ===
    
    setupTestEnvironment() {
        console.log('=== Setting Up Test Environment ===');
        
        // Clear existing data
        Storage.clear();
        Storage.initializeData();
        
        // Create test users
        const testUsers = [
            {
                id: Storage.generateId(),
                username: 'admin',
                password: 'admin123',
                role: 'admin',
                createdAt: Storage.formatDate()
            },
            {
                id: Storage.generateId(),
                username: 'student',
                password: 'student123',
                role: 'student',
                createdAt: Storage.formatDate()
            }
        ];
        
        testUsers.forEach(user => Storage.saveUser(user));
        console.log('Test users created:', testUsers);
        
        // Create test menu items
        this.createTestMenuItems();
        
        // Login test student
        Storage.setCurrentUser(testUsers[1]);
        console.log('Logged in as student');
        
        console.log('Test environment ready!');
        return 'Test environment setup completed';
    },
    
    // === Run All Tests ===
    
    runAllTests() {
        console.log('🧪 Running Complete Test Suite...\n');
        
        const tests = [
            'testStorageOperations',
            'testAuthenticationFlow', 
            'testCartOperations',
            'testOrderCreation',
            'testPerformance',
            'testErrorHandling'
        ];
        
        tests.forEach((testName, index) => {
            console.log(`\n--- Test ${index + 1}/${tests.length}: ${testName} ---`);
            try {
                const result = this[testName]();
                console.log(`✅ ${result}`);
            } catch (error) {
                console.error(`❌ ${testName} failed:`, error);
            }
        });
        
        console.log('\n🎉 Complete test suite finished!');
        console.log('📊 Final data inspection:');
        this.inspectAllData();
        
        return 'All tests completed - check results above';
    }
};

// Quick access commands
window.test = window.ConsoleTests.runAllTests.bind(window.ConsoleTests);
window.setup = window.ConsoleTests.setupTestEnvironment.bind(window.ConsoleTests);
window.inspect = window.ConsoleTests.inspectAllData.bind(window.ConsoleTests);

console.log('🔧 Console Testing Tools Loaded!');
console.log('Available commands:');
console.log('- test() - Run all tests');
console.log('- setup() - Setup test environment');
console.log('- inspect() - View all data');
console.log('- ConsoleTests.* - Individual test methods');
console.log('');
console.log('Example usage:');
console.log('  setup()    // Create test data');
console.log('  test()     // Run all tests');
console.log('  inspect()  // View results');