# UniBite Manual Testing Checklist

## Overview
This document provides a comprehensive manual testing guide for UniBite platform functionality. Follow these test cases to verify all features work correctly.

## Pre-Test Setup
1. Open `index.html` in a modern web browser
2. Open Browser Developer Tools (F12)
3. Navigate to Console tab for logging
4. Clear localStorage: `localStorage.clear()` in console
5. Refresh the page to start fresh

## Test Suite 1: Authentication Flow

### Test Case 1.1: User Registration
**Objective**: Verify new users can create accounts

**Steps**:
1. Navigate to Sign Up tab
2. Enter username: `testuser1`
3. Enter password: `password123`
4. Select role: `student`
5. Click Sign Up

**Expected Result**: 
- Success message appears
- User is automatically logged in
- Student view is displayed
- CurrentUser stored in localStorage

**Verification**:
```javascript
// Check in console
console.log(Storage.getCurrentUser());
console.log(Storage.getUsers());
```

### Test Case 1.2: Admin Registration
**Steps**:
1. Logout if logged in
2. Sign up with username: `admin1`, password: `admin123`, role: `admin`

**Expected Result**:
- Admin view displayed with menu management

### Test Case 1.3: Login with Existing User
**Steps**:
1. Logout
2. Login with: `testuser1` / `password123`

**Expected Result**:
- Successful login
- Student view shown

### Test Case 1.4: Invalid Login
**Steps**:
1. Try login with: `wronguser` / `wrongpass`

**Expected Result**:
- Error message: "Invalid credentials"
- Remains on login screen

### Test Case 1.5: Duplicate Username Prevention
**Steps**:
1. Try to signup with existing username: `testuser1`

**Expected Result**:
- Error message about duplicate username

## Test Suite 2: Admin Menu Management

### Test Case 2.1: Add New Meal
**Prerequisite**: Login as admin

**Steps**:
1. Click "Add New Meal" button
2. Enter name: `Chicken Sandwich`
3. Enter description: `Grilled chicken with lettuce and tomato`
4. Enter price: `8.99`
5. Click Save Meal

**Expected Result**:
- Meal appears in admin menu list
- Form closes
- Success message shown

**Verification**:
```javascript
console.log(Storage.getMenuItems());
```

### Test Case 2.2: Edit Existing Meal
**Steps**:
1. Click Edit button on a meal
2. Change price to `9.99`
3. Update description
4. Click Save Meal

**Expected Result**:
- Changes reflected in menu list
- Updated data in localStorage

### Test Case 2.3: Delete Meal
**Steps**:
1. Click Delete button on a meal
2. Confirm deletion

**Expected Result**:
- Meal removed from list
- Data removed from localStorage

### Test Case 2.4: Form Validation
**Steps**:
1. Try to add meal with empty name
2. Try to add meal with negative price

**Expected Result**:
- Validation errors shown
- Form doesn't submit

## Test Suite 3: Student Menu and Cart

### Test Case 3.1: View Menu
**Prerequisite**: Login as student, ensure some meals exist

**Steps**:
1. Navigate to Menu tab

**Expected Result**:
- All available meals displayed
- Prices shown correctly
- Add to Cart buttons visible

### Test Case 3.2: Add Items to Cart
**Steps**:
1. Click "Add to Cart" on `Chicken Sandwich`
2. Add multiple different items
3. Add same item multiple times

**Expected Result**:
- Cart count updates in navigation
- Items stored in cart

**Verification**:
```javascript
console.log(Storage.getCart());
```

### Test Case 3.3: View Cart
**Steps**:
1. Navigate to Cart tab

**Expected Result**:
- All added items displayed
- Quantities shown correctly
- Total amount calculated
- Remove buttons available

### Test Case 3.4: Update Cart Quantities
**Steps**:
1. Use +/- buttons to change quantities
2. Click remove button on an item

**Expected Result**:
- Quantities update immediately
- Total recalculates
- Items removed when quantity = 0

### Test Case 3.5: Confirm Pre-Order
**Steps**:
1. Add items to cart
2. Click "Confirm Pre-Order"

**Expected Result**:
- Order created and saved
- Cart cleared
- Success message shown
- Order appears in "My Orders"

**Verification**:
```javascript
console.log(Storage.getOrders());
```

## Test Suite 4: Order Management

### Test Case 4.1: View User Orders (Student)
**Steps**:
1. Navigate to "My Orders" tab

**Expected Result**:
- Personal orders displayed
- Order details shown (items, total, date)

### Test Case 4.2: View All Orders (Admin)
**Steps**:
1. Login as admin
2. Check orders management section

**Expected Result**:
- All customer orders visible
- Customer usernames shown
- Order details accessible

## Test Suite 5: Data Persistence

### Test Case 5.1: Browser Refresh
**Steps**:
1. Create users, meals, orders
2. Refresh browser (F5)

**Expected Result**:
- User remains logged in
- All data intact
- App state preserved

### Test Case 5.2: Browser Restart
**Steps**:
1. Close browser completely
2. Reopen and navigate to UniBite

**Expected Result**:
- Data persists in localStorage
- Can login with created users
- Menu items remain

## Test Suite 6: Role-Based Access

### Test Case 6.1: Student Access Restrictions
**Steps**:
1. Login as student
2. Try to access admin features (check UI)

**Expected Result**:
- No admin controls visible
- Only student features available

### Test Case 6.2: Admin Full Access
**Steps**:
1. Login as admin

**Expected Result**:
- Menu management visible
- Order management accessible
- All admin features available

## Test Suite 7: Error Handling

### Test Case 7.1: Empty Form Submissions
**Steps**:
1. Try submitting forms with empty required fields

**Expected Result**:
- HTML5 validation prevents submission
- Error messages shown

### Test Case 7.2: Invalid Data Input
**Steps**:
1. Enter non-numeric values in price field
2. Enter extremely long text in name field

**Expected Result**:
- Input validation prevents invalid data
- User-friendly error messages

## Test Suite 8: Responsive Design

### Test Case 8.1: Mobile View
**Steps**:
1. Resize browser to mobile width
2. Test all functionality on mobile layout

**Expected Result**:
- Layout adapts properly
- All features remain accessible
- Touch-friendly interface

## Console Testing Commands

### Data Inspection
```javascript
// Check all data
console.log('Users:', Storage.getUsers());
console.log('Menu Items:', Storage.getMenuItems());
console.log('Current User:', Storage.getCurrentUser());
console.log('Cart:', Storage.getCart());
console.log('Orders:', Storage.getOrders());

// Storage info
console.log('Storage Info:', Storage.getStorageInfo());
```

### Data Manipulation (for testing)
```javascript
// Clear specific data
Storage.clearCart();
Storage.clearCurrentUser();

// Add test data
Storage.saveMenuItem({
    id: Storage.generateId(),
    name: 'Test Meal',
    description: 'Test Description',
    price: 5.99,
    createdAt: Storage.formatDate()
});
```

### Reset Everything
```javascript
// Complete reset
localStorage.clear();
location.reload();
```

## Test Completion Checklist
- [ ] All authentication flows work
- [ ] Admin can manage menu items (CRUD)
- [ ] Students can browse menu and manage cart
- [ ] Orders are created and stored properly
- [ ] Data persists across browser sessions
- [ ] Role-based access control works
- [ ] Forms validate input properly
- [ ] Error handling works as expected
- [ ] Mobile responsive design functions
- [ ] No console errors during normal operation

## Bug Reporting Template
**Bug ID**: [Unique identifier]  
**Test Case**: [Which test case failed]  
**Steps to Reproduce**: [Exact steps]  
**Expected Result**: [What should happen]  
**Actual Result**: [What actually happened]  
**Browser**: [Chrome/Firefox/Safari/Edge + version]  
**Console Errors**: [Any errors in console]