// UniBite - Test Data Initialization
// Provides sample data for development and testing

/**
 * Test Data Manager
 * Creates sample users, menu items, and orders for development/testing
 */

window.TestData = {
    
    // Sample Users
    users: [
        {
            id: 'user_admin_001',
            username: 'admin',
            password: 'admin123',
            role: 'admin',
            createdAt: '2025-10-04T10:00:00.000Z'
        },
        {
            id: 'user_student_001',
            username: 'john_doe',
            password: 'student123',
            role: 'student',
            createdAt: '2025-10-04T10:05:00.000Z'
        },
        {
            id: 'user_student_002',
            username: 'jane_smith',
            password: 'jane456',
            role: 'student',
            createdAt: '2025-10-04T10:10:00.000Z'
        }
    ],
    
        // Sample Menu Items - Thai Food & Drinks
    menuItems: [
        // Thai Food
        {
            id: 'menu_001',
            name: 'Fried Rice with Egg',
            description: 'Delicious Thai-style fried rice with fresh egg and vegetables',
            price: 40,
            category: 'food',
            createdAt: '2025-10-04T09:00:00.000Z',
            updatedAt: '2025-10-04T09:00:00.000Z'
        },
        {
            id: 'menu_002',
            name: 'Chicken Rice',
            description: 'Tender chicken served over fragrant jasmine rice',
            price: 50,
            category: 'food',
            createdAt: '2025-10-04T09:05:00.000Z',
            updatedAt: '2025-10-04T09:05:00.000Z'
        },
        {
            id: 'menu_003',
            name: 'Pork Rice',
            description: 'Grilled pork served with steamed rice and vegetables',
            price: 50,
            category: 'food',
            createdAt: '2025-10-04T09:10:00.000Z',
            updatedAt: '2025-10-04T09:10:00.000Z'
        },
        {
            id: 'menu_004',
            name: 'TomYum Soup',
            description: 'Spicy and sour Thai soup with shrimp and mushrooms',
            price: 60,
            category: 'food',
            createdAt: '2025-10-04T09:15:00.000Z',
            updatedAt: '2025-10-04T09:15:00.000Z'
        },
        {
            id: 'menu_005',
            name: 'PadThai',
            description: 'Classic Thai stir-fried noodles with tamarind sauce',
            price: 50,
            category: 'food',
            createdAt: '2025-10-04T09:20:00.000Z',
            updatedAt: '2025-10-04T09:20:00.000Z'
        },
        {
            id: 'menu_006',
            name: 'Fried Chicken',
            description: 'Crispy golden fried chicken with Thai herbs and spices',
            price: 50,
            category: 'food',
            createdAt: '2025-10-04T09:25:00.000Z',
            updatedAt: '2025-10-04T09:25:00.000Z'
        },
        {
            id: 'menu_007',
            name: 'Noodle',
            description: 'Traditional Thai noodle soup with your choice of toppings',
            price: 45,
            category: 'food',
            createdAt: '2025-10-04T09:30:00.000Z',
            updatedAt: '2025-10-04T09:30:00.000Z'
        },
        {
            id: 'menu_008',
            name: 'Sushi',
            description: 'Fresh sushi rolls with premium ingredients',
            price: 70,
            category: 'food',
            createdAt: '2025-10-04T09:35:00.000Z',
            updatedAt: '2025-10-04T09:35:00.000Z'
        },
        // Thai Drinks
        {
            id: 'menu_009',
            name: 'Thai Tea',
            description: 'Sweet and creamy traditional Thai iced tea',
            price: 25,
            category: 'drink',
            createdAt: '2025-10-04T09:40:00.000Z',
            updatedAt: '2025-10-04T09:40:00.000Z'
        },
        {
            id: 'menu_010',
            name: 'Coffee',
            description: 'Freshly brewed hot coffee',
            price: 15,
            category: 'drink',
            createdAt: '2025-10-04T09:45:00.000Z',
            updatedAt: '2025-10-04T09:45:00.000Z'
        },
        {
            id: 'menu_011',
            name: 'Cola',
            description: 'Refreshing cold cola drink',
            price: 20,
            category: 'drink',
            createdAt: '2025-10-04T09:50:00.000Z',
            updatedAt: '2025-10-04T09:50:00.000Z'
        },
        {
            id: 'menu_012',
            name: 'Water',
            description: 'Pure drinking water',
            price: 10,
            category: 'drink',
            createdAt: '2025-10-04T09:55:00.000Z',
            updatedAt: '2025-10-04T09:55:00.000Z'
        }
    ],
    
    // Sample Orders
    orders: [
        {
            id: 'order_001',
            userId: 'user_student_001',
            items: [
                {
                    id: 'cart_item_001',
                    menuItemId: 'menu_001',
                    quantity: 1,
                    price: 8.99
                },
                {
                    id: 'cart_item_002',
                    menuItemId: 'menu_008',
                    quantity: 1,
                    price: 3.50
                }
            ],
            totalAmount: 12.49,
            status: 'pending',
            createdAt: '2025-10-04T11:30:00.000Z'
        },
        {
            id: 'order_002',
            userId: 'user_student_002',
            items: [
                {
                    id: 'cart_item_003',
                    menuItemId: 'menu_002',
                    quantity: 1,
                    price: 7.50
                }
            ],
            totalAmount: 7.50,
            status: 'confirmed',
            createdAt: '2025-10-04T12:00:00.000Z'
        }
    ],
    
    // Initialize all test data
    loadAllTestData() {
        console.log('Loading test data...');
        
        // Clear existing data first
        Storage.clear();
        Storage.initializeData();
        
        // Load users
        this.users.forEach(user => Storage.saveUser(user));
        console.log(`✓ Loaded ${this.users.length} test users`);
        
        // Load menu items
        this.menuItems.forEach(item => Storage.saveMenuItem(item));
        console.log(`✓ Loaded ${this.menuItems.length} test menu items`);
        
        // Load orders
        this.orders.forEach(order => Storage.saveOrder(order));
        console.log(`✓ Loaded ${this.orders.length} test orders`);
        
        console.log('🎉 Test data loaded successfully!');
        console.log('Available test accounts:');
        console.log('  Admin: admin / admin123');
        console.log('  Student: john_doe / student123');
        console.log('  Student: jane_smith / jane456');
        
        return {
            users: this.users.length,
            menuItems: this.menuItems.length,
            orders: this.orders.length
        };
    },
    
    // Load only users (for basic auth testing)
    loadTestUsers() {
        this.users.forEach(user => Storage.saveUser(user));
        console.log('Test users loaded');
        return this.users;
    },
    
    // Load only menu items (for menu testing)
    loadTestMenuItems() {
        this.menuItems.forEach(item => Storage.saveMenuItem(item));
        console.log('Test menu items loaded');
        return this.menuItems;
    },
    
    // Create additional random test data
    generateRandomMenuItems(count = 5) {
        const mealTypes = ['Burger', 'Pizza', 'Salad', 'Sandwich', 'Pasta', 'Soup', 'Wrap'];
        const adjectives = ['Delicious', 'Spicy', 'Fresh', 'Crispy', 'Creamy', 'Savory'];
        const descriptions = [
            'A delightful combination of fresh ingredients',
            'Perfectly seasoned and expertly prepared',
            'A customer favorite with premium ingredients',
            'Traditional recipe with a modern twist',
            'Hearty and satisfying meal'
        ];
        
        const randomItems = [];
        
        for (let i = 0; i < count; i++) {
            const mealType = mealTypes[Math.floor(Math.random() * mealTypes.length)];
            const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
            const description = descriptions[Math.floor(Math.random() * descriptions.length)];
            const price = (Math.random() * 15 + 3).toFixed(2); // $3-$18
            
            const item = {
                id: Storage.generateId(),
                name: `${adjective} ${mealType}`,
                description: description,
                price: parseFloat(price),
                createdAt: Storage.formatDate(),
                updatedAt: Storage.formatDate()
            };
            
            randomItems.push(item);
            Storage.saveMenuItem(item);
        }
        
        console.log(`Generated ${count} random menu items`);
        return randomItems;
    },
    
    // Auto-login as specific user
    loginAsUser(username) {
        const user = Storage.getUserByUsername(username);
        if (user) {
            Storage.setCurrentUser(user);
            console.log(`Logged in as: ${username} (${user.role})`);
            return user;
        } else {
            console.error(`User ${username} not found`);
            return null;
        }
    },
    
    // Create sample cart for current user
    createSampleCart() {
        const currentUser = Storage.getCurrentUser();
        if (!currentUser) {
            console.error('No user logged in');
            return null;
        }
        
        const menuItems = Storage.getMenuItems();
        if (menuItems.length < 2) {
            console.error('Not enough menu items for sample cart');
            return null;
        }
        
        const sampleCart = [
            {
                id: Storage.generateId(),
                menuItemId: menuItems[0].id,
                quantity: 1,
                price: menuItems[0].price
            },
            {
                id: Storage.generateId(),
                menuItemId: menuItems[1].id,
                quantity: 2,
                price: menuItems[1].price
            }
        ];
        
        Storage.saveCart(sampleCart);
        console.log('Sample cart created:', sampleCart);
        return sampleCart;
    },
    
    // Reset to clean state
    reset() {
        Storage.clear();
        Storage.initializeData();
        console.log('All data cleared and reset');
    },
    
    // Get summary of current data
    getDataSummary() {
        return {
            users: Storage.getUsers().length,
            menuItems: Storage.getMenuItems().length,
            orders: Storage.getOrders().length,
            currentUser: Storage.getCurrentUser()?.username || 'none',
            cartItems: Storage.getCart().length
        };
    }
};

// Auto-load test data if none exists (development mode)
document.addEventListener('DOMContentLoaded', function() {
    // Only auto-load if no data exists (first time)
    const existingUsers = Storage.getUsers();
    const existingMenuItems = Storage.getMenuItems();
    
    if (existingUsers.length === 0 && existingMenuItems.length === 0) {
        // Check if we're in development mode (running from file://)
        if (window.location.protocol === 'file:' || window.location.hostname === 'localhost') {
            console.log('🔧 Development mode detected - loading test data');
            TestData.loadAllTestData();
        }
    }
});

// Make TestData available globally
window.TestData = TestData;

// Console shortcuts
window.loadTestData = TestData.loadAllTestData.bind(TestData);
window.resetData = TestData.reset.bind(TestData);
window.loginAdmin = () => TestData.loginAsUser('admin');
window.loginStudent = () => TestData.loginAsUser('john_doe');