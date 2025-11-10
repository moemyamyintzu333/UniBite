# QuickStart: UniBite Testing Guide

## Overview
Manual testing guide for UniBite canteen menu and pre-order platform. Tests core functionality using browser developer tools and manual user interactions.

## Setup
1. Open `index.html` in a modern web browser
2. Open browser Developer Tools (F12)
3. Navigate to Console tab for logging output
4. Clear browser localStorage: `localStorage.clear()`

## Test Scenarios

### Scenario 1: User Registration and Authentication
**Objective**: Verify new user can register and log in

1. **Register New Customer**
   - Navigate to registration form
   - Enter email: `customer@test.com`
   - Enter password: `password123`
   - Select role: `customer`
   - Click Register
   - **Expected**: Success message, user logged in, redirect to menu page

2. **Register Staff User**
   - Log out if needed
   - Navigate to registration form
   - Enter email: `staff@test.com`
   - Enter password: `staff123`
   - Select role: `staff`
   - Click Register
   - **Expected**: Success message, user logged in, access to staff features

3. **Login Existing User**
   - Log out
   - Navigate to login form
   - Enter email: `customer@test.com`
   - Enter password: `password123`
   - Click Login
   - **Expected**: Successful login, appropriate UI based on role

4. **Invalid Login**
   - Try login with email: `wrong@test.com`
   - Enter any password
   - **Expected**: Error message "Invalid credentials"

### Scenario 2: Menu Management (Staff Only)
**Objective**: Verify staff can manage menu items

1. **Login as Staff**
   - Use `staff@test.com` / `staff123`
   - Navigate to menu management section

2. **Create Menu Item**
   - Click "Add Menu Item"
   - Enter name: `Chicken Sandwich`
   - Enter description: `Grilled chicken with lettuce and tomato`
   - Enter price: `8.99`
   - Set available: `true`
   - Click Save
   - **Expected**: Item appears in menu list

3. **Update Menu Item**
   - Find created item in management list
   - Click Edit
   - Change price to: `9.99`
   - Update description
   - Click Save
   - **Expected**: Changes reflected in menu display

4. **Delete Menu Item**
   - Find an item with no pending orders
   - Click Delete
   - Confirm deletion
   - **Expected**: Item removed from menu

### Scenario 3: Order Placement (Customer)
**Objective**: Verify customers can place and view orders

1. **Login as Customer**
   - Use `customer@test.com` / `password123`
   - Navigate to menu page

2. **Browse Menu**
   - View available menu items
   - Check prices and descriptions
   - **Expected**: All available items displayed

3. **Place Order**
   - Select menu item: `Chicken Sandwich`
   - Set quantity: `2`
   - Add to cart
   - Select another item: `Coffee`
   - Set quantity: `1`
   - Click Place Order
   - **Expected**: Order created, confirmation message, total calculated correctly

4. **View Order History**
   - Navigate to "My Orders" section
   - **Expected**: Recent order displayed with correct items and total

### Scenario 4: Order Management (Staff)
**Objective**: Verify staff can view and manage all orders

1. **Login as Staff**
   - Use `staff@test.com` / `staff123`
   - Navigate to order management section

2. **View All Orders**
   - **Expected**: All customer orders displayed with user email, items, and status

3. **Update Order Status**
   - Find a pending order
   - Change status to "confirmed"
   - **Expected**: Status updated, change reflected in customer view

### Scenario 5: Data Persistence
**Objective**: Verify data persists between browser sessions

1. **Create Data**
   - Register user, create menu items, place orders
   - Note data in localStorage via Developer Tools

2. **Refresh Browser**
   - Reload the page (F5)
   - **Expected**: User remains logged in, all data intact

3. **Close and Reopen Browser**
   - Close browser completely
   - Reopen and navigate to UniBite
   - **Expected**: All data persists, login state maintained

## Error Testing

### Invalid Input Validation
1. **Registration with Invalid Email**
   - Try: `invalid-email`
   - **Expected**: Error message about email format

2. **Duplicate Email Registration**
   - Try registering with existing email
   - **Expected**: Error message "Email already exists"

3. **Menu Item with Invalid Price**
   - Try negative price: `-5.99`
   - **Expected**: Error message about positive price required

4. **Order Without Login**
   - Log out
   - Try to place order directly
   - **Expected**: Redirect to login or error message

### Role-Based Access
1. **Customer Accessing Staff Features**
   - Login as customer
   - Try to access menu management URL directly
   - **Expected**: Access denied or feature hidden

2. **Unauthenticated Access**
   - Ensure logged out
   - Try accessing protected features
   - **Expected**: Redirect to login

## Developer Console Testing

### Data Verification
```javascript
// Check localStorage data
console.log('Users:', JSON.parse(localStorage.getItem('unibite_users')));
console.log('Menu Items:', JSON.parse(localStorage.getItem('unibite_menu_items')));
console.log('Orders:', JSON.parse(localStorage.getItem('unibite_orders')));
console.log('Current User:', JSON.parse(localStorage.getItem('unibite_current_user')));
```

### Function Testing
```javascript
// Test authentication
authenticate('customer@test.com', 'password123');

// Test menu operations
createMenuItem({name: 'Test Item', description: 'Test', price: 5.99, available: true});
getAllMenuItems();

// Test order operations
createOrder({items: [{menuItemId: 'item_id', quantity: 1}]});
getUserOrders('user_id');
```

## Success Criteria
- All scenarios complete without errors
- Data persists correctly in localStorage
- Role-based access control works
- UI updates reflect data changes
- Basic input validation prevents invalid data
- Console shows no JavaScript errors during normal operations