// UniBite Testing Guide
// Manual testing instructions for the multi-page application

console.log(`
🚀 UNIBITE TESTING GUIDE
========================

Your UniBite application is now running at: http://localhost:8000

📋 TESTING STEPS:

1. LANDING PAGE TEST:
   • Visit: http://localhost:8000
   • Should see the UniBite landing page
   • Click "Get Started" → should go to login.html
   • Click "Create Account" → should go to signup.html

2. SIGNUP TEST:
   • Visit: http://localhost:8000/signup.html
   • Fill in the form:
     - Username: testuser
     - Password: test123
     - Confirm Password: test123
     - Role: Student
   • Click "Create Account"
   • Should show success message and redirect to login

3. LOGIN TEST (with test account):
   • Visit: http://localhost:8000/login.html
   • Use existing test account:
     - Username: admin
     - Password: admin123
   • Click "Login"
   • Should redirect to admin.html

4. LOGIN TEST (with student account):
   • Visit: http://localhost:8000/login.html
   • Use existing test account:
     - Username: john_doe
     - Password: student123
   • Click "Login"
   • Should redirect to student.html

5. ADMIN DASHBOARD TEST:
   • Should see menu management interface
   • Should see orders list
   • Should be able to add/edit menu items

6. STUDENT DASHBOARD TEST:
   • Should see menu items
   • Should be able to add items to cart
   • Should be able to place orders

🔧 DEBUGGING TOOLS:

Open browser console (F12) and use these commands:

• loadTestData() - Load sample data
• resetData() - Clear all data
• loginAdmin() - Quick admin login
• loginStudent() - Quick student login
• Storage.getUsers() - See all users
• Storage.getMenuItems() - See all menu items

🎯 PRE-LOADED TEST ACCOUNTS:

Admin Account:
- Username: admin
- Password: admin123

Student Accounts:
- Username: john_doe
- Password: student123
- Username: jane_smith
- Password: jane456

If you can't sign up or log in, check:
1. Browser console for errors (F12)
2. Try refreshing the page
3. Try using pre-loaded test accounts first
4. Use resetData() in console to clear any corrupted data

Happy testing! 🎉
`);

// Initialize test data if not already loaded
if (typeof Storage !== 'undefined') {
    const users = Storage.getUsers();
    if (users.length === 0) {
        console.log('No users found, loading test data...');
        if (typeof TestData !== 'undefined') {
            TestData.loadAllTestData();
        }
    } else {
        console.log(`Found ${users.length} existing users`);
    }
}