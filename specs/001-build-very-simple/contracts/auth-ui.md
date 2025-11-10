# Authentication UI Contract

## Login Form
**Endpoint**: Client-side function `authenticate(email, password)`  
**Method**: JavaScript function call  
**Location**: Login modal/page

### Request Format
```javascript
{
  email: string,     // Required, email format
  password: string   // Required, minimum 1 character
}
```

### Response Format
```javascript
// Success
{
  success: true,
  user: {
    id: string,
    email: string,
    role: string
  }
}

// Failure
{
  success: false,
  error: string      // "Invalid credentials" or "User not found"
}
```

## Registration Form
**Endpoint**: Client-side function `register(email, password, role)`  
**Method**: JavaScript function call  
**Location**: Registration modal/page

### Request Format
```javascript
{
  email: string,      // Required, email format, must be unique
  password: string,   // Required, minimum 1 character
  role: string        // "customer" or "staff"
}
```

### Response Format
```javascript
// Success
{
  success: true,
  user: {
    id: string,
    email: string,
    role: string
  }
}

// Failure
{
  success: false,
  error: string       // "Email already exists" or "Invalid email format"
}
```

## Logout
**Endpoint**: Client-side function `logout()`  
**Method**: JavaScript function call  
**Location**: Navigation/header

### Response Format
```javascript
{
  success: true
}
```

## Authentication State Check
**Endpoint**: Client-side function `getCurrentUser()`  
**Method**: JavaScript function call  
**Location**: App initialization

### Response Format
```javascript
// Authenticated
{
  isAuthenticated: true,
  user: {
    id: string,
    email: string,
    role: string
  }
}

// Not authenticated
{
  isAuthenticated: false,
  user: null
}
```