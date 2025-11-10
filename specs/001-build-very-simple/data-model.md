# Data Model: UniBite Client-Side Data Structures

## Overview
Data structures for client-side storage using LocalStorage. All data stored as JSON strings in browser LocalStorage.

## Core Entities

### User
```javascript
{
  id: string,           // Unique identifier (timestamp-based)
  email: string,        // User email (unique)
  password: string,     // Plain text (not secure, demo only)
  role: string,         // "customer" or "staff"
  createdAt: string     // ISO timestamp
}
```

**Storage Key**: `unibite_users`  
**Storage Format**: Array of User objects as JSON string

### MenuItem
```javascript
{
  id: string,           // Unique identifier (timestamp-based)
  name: string,         // Item name
  description: string,  // Item description
  price: number,        // Price in decimal format
  available: boolean,   // Availability status
  createdAt: string,    // ISO timestamp
  updatedAt: string     // ISO timestamp
}
```

**Storage Key**: `unibite_menu_items`  
**Storage Format**: Array of MenuItem objects as JSON string

### Order
```javascript
{
  id: string,           // Unique identifier (timestamp-based)
  userId: string,       // Reference to User.id
  items: Array<{        // Ordered items
    menuItemId: string, // Reference to MenuItem.id
    quantity: number,   // Quantity ordered
    price: number       // Price at time of order
  }>,
  totalAmount: number,  // Total order amount
  status: string,       // "pending", "confirmed", "completed"
  createdAt: string     // ISO timestamp
}
```

**Storage Key**: `unibite_orders`  
**Storage Format**: Array of Order objects as JSON string

## Application State

### CurrentUser
```javascript
{
  isAuthenticated: boolean,
  user: User | null     // Current logged-in user
}
```

**Storage Key**: `unibite_current_user`  
**Storage Format**: CurrentUser object as JSON string

## Data Operations

### CRUD Functions
Each entity will have standard operations:
- `create<Entity>(data)` - Add new record
- `read<Entity>s()` - Get all records
- `read<Entity>(id)` - Get single record by ID
- `update<Entity>(id, data)` - Update existing record
- `delete<Entity>(id)` - Remove record

### Validation Rules
- **Email**: Must be valid format and unique for users
- **Price**: Must be positive number
- **Required Fields**: All fields except description are required
- **ID Generation**: Use timestamp + random suffix for uniqueness

## Storage Management

### Data Initialization
- Check for existing data on app load
- Initialize empty arrays if no data exists
- Seed with default admin user and sample menu items

### Data Persistence
- Save to LocalStorage immediately after any CRUD operation
- No caching layer needed for simple operations
- Error handling for LocalStorage quota exceeded

### Data Migration
- Simple version checking with localStorage key
- Migrate data structure if needed during updates