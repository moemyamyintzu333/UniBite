# Menu Management UI Contract

## Create Menu Item
**Endpoint**: Client-side function `createMenuItem(itemData)`  
**Method**: JavaScript function call  
**Location**: Staff menu management page

### Request Format
```javascript
{
  name: string,         // Required, max 100 characters
  description: string,  // Optional, max 500 characters
  price: number,        // Required, positive number
  available: boolean    // Required, default true
}
```

### Response Format
```javascript
// Success
{
  success: true,
  item: {
    id: string,
    name: string,
    description: string,
    price: number,
    available: boolean,
    createdAt: string,
    updatedAt: string
  }
}

// Failure
{
  success: false,
  error: string         // "Invalid price" or "Name required"
}
```

## Update Menu Item
**Endpoint**: Client-side function `updateMenuItem(id, itemData)`  
**Method**: JavaScript function call  
**Location**: Staff menu management page

### Request Format
```javascript
{
  id: string,           // Required, existing item ID
  name: string,         // Required, max 100 characters
  description: string,  // Optional, max 500 characters
  price: number,        // Required, positive number
  available: boolean    // Required
}
```

### Response Format
```javascript
// Success
{
  success: true,
  item: {
    id: string,
    name: string,
    description: string,
    price: number,
    available: boolean,
    createdAt: string,
    updatedAt: string
  }
}

// Failure
{
  success: false,
  error: string         // "Item not found" or "Invalid data"
}
```

## Delete Menu Item
**Endpoint**: Client-side function `deleteMenuItem(id)`  
**Method**: JavaScript function call  
**Location**: Staff menu management page

### Request Format
```javascript
{
  id: string            // Required, existing item ID
}
```

### Response Format
```javascript
// Success
{
  success: true,
  message: "Item deleted successfully"
}

// Failure
{
  success: false,
  error: string         // "Item not found" or "Cannot delete item with pending orders"
}
```

## Get All Menu Items
**Endpoint**: Client-side function `getAllMenuItems()`  
**Method**: JavaScript function call  
**Location**: Menu display page, staff management page

### Response Format
```javascript
{
  success: true,
  items: [
    {
      id: string,
      name: string,
      description: string,
      price: number,
      available: boolean,
      createdAt: string,
      updatedAt: string
    }
  ]
}
```