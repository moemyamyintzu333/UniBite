# Order Management UI Contract

## Create Order
**Endpoint**: Client-side function `createOrder(orderData)`  
**Method**: JavaScript function call  
**Location**: Customer menu page

### Request Format
```javascript
{
  items: [
    {
      menuItemId: string,  // Required, existing menu item ID
      quantity: number     // Required, positive integer
    }
  ]
}
```

### Response Format
```javascript
// Success
{
  success: true,
  order: {
    id: string,
    userId: string,
    items: [
      {
        menuItemId: string,
        quantity: number,
        price: number
      }
    ],
    totalAmount: number,
    status: string,
    createdAt: string
  }
}

// Failure
{
  success: false,
  error: string           // "Must be logged in" or "Invalid menu item"
}
```

## Get User Orders
**Endpoint**: Client-side function `getUserOrders(userId)`  
**Method**: JavaScript function call  
**Location**: Customer order history page

### Request Format
```javascript
{
  userId: string          // Required, current user ID
}
```

### Response Format
```javascript
{
  success: true,
  orders: [
    {
      id: string,
      userId: string,
      items: [
        {
          menuItemId: string,
          quantity: number,
          price: number,
          menuItemName: string    // Populated from menu items
        }
      ],
      totalAmount: number,
      status: string,
      createdAt: string
    }
  ]
}
```

## Get All Orders (Staff Only)
**Endpoint**: Client-side function `getAllOrders()`  
**Method**: JavaScript function call  
**Location**: Staff order management page

### Response Format
```javascript
{
  success: true,
  orders: [
    {
      id: string,
      userId: string,
      userEmail: string,      // Populated from user data
      items: [
        {
          menuItemId: string,
          quantity: number,
          price: number,
          menuItemName: string
        }
      ],
      totalAmount: number,
      status: string,
      createdAt: string
    }
  ]
}
```

## Update Order Status (Staff Only)
**Endpoint**: Client-side function `updateOrderStatus(orderId, status)`  
**Method**: JavaScript function call  
**Location**: Staff order management page

### Request Format
```javascript
{
  orderId: string,        // Required, existing order ID
  status: string          // Required, "pending", "confirmed", "completed"
}
```

### Response Format
```javascript
// Success
{
  success: true,
  order: {
    id: string,
    status: string,
    updatedAt: string
  }
}

// Failure
{
  success: false,
  error: string           // "Order not found" or "Unauthorized"
}
```