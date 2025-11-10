// UniBite - Menu Management Functions
// Handles CRUD operations for menu items

/**
 * Menu Management Module
 * Provides CRUD operations for menu items with admin access control
 */

const Menu = {
    
    // Create new menu item
    createItem(itemData) {
        console.log('Creating menu item:', itemData);
        
        // Check admin access
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        // Validate item data
        const validation = this.validateItemData(itemData);
        if (!validation.valid) {
            return { success: false, error: validation.error };
        }
        
        // Create menu item
        const newItem = {
            id: Storage.generateId(),
            name: itemData.name.trim(),
            description: itemData.description ? itemData.description.trim() : '',
            price: parseFloat(itemData.price),
            available: itemData.available !== false, // Default to true
            createdAt: Storage.formatDate(),
            updatedAt: Storage.formatDate()
        };
        
        // Save item
        const saved = Storage.saveMenuItem(newItem);
        if (!saved) {
            return { success: false, error: 'Failed to save menu item' };
        }
        
        console.log('Menu item created:', newItem.name);
        
        return {
            success: true,
            item: newItem
        };
    },
    
    // Get all menu items
    getAllItems() {
        return Storage.getMenuItems().sort((a, b) => a.name.localeCompare(b.name));
    },
    
    // Get available menu items (for students)
    getAvailableItems() {
        return this.getAllItems().filter(item => item.available !== false);
    },
    
    // Get menu item by ID
    getItemById(id) {
        return Storage.getMenuItemById(id);
    },
    
    // Update menu item
    updateItem(id, itemData) {
        console.log('Updating menu item:', id, itemData);
        
        // Check admin access
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        // Get existing item
        const existingItem = Storage.getMenuItemById(id);
        if (!existingItem) {
            return { success: false, error: 'Menu item not found' };
        }
        
        // Validate new data
        const validation = this.validateItemData(itemData);
        if (!validation.valid) {
            return { success: false, error: validation.error };
        }
        
        // Update item
        const updatedItem = {
            ...existingItem,
            name: itemData.name.trim(),
            description: itemData.description ? itemData.description.trim() : '',
            price: parseFloat(itemData.price),
            available: itemData.available !== false,
            updatedAt: Storage.formatDate()
        };
        
        // Save updated item
        const saved = Storage.updateMenuItem(updatedItem);
        if (!saved) {
            return { success: false, error: 'Failed to update menu item' };
        }
        
        console.log('Menu item updated:', updatedItem.name);
        
        return {
            success: true,
            item: updatedItem
        };
    },
    
    // Delete menu item
    deleteItem(id) {
        console.log('Deleting menu item:', id);
        
        // Check admin access
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        // Get item to check if it exists
        const item = Storage.getMenuItemById(id);
        if (!item) {
            return { success: false, error: 'Menu item not found' };
        }
        
        // Check if item is in any pending orders
        const orders = Storage.getOrders();
        const pendingOrders = orders.filter(order => 
            order.status === 'pending' && 
            order.items.some(orderItem => orderItem.menuItemId === id)
        );
        
        if (pendingOrders.length > 0) {
            return { 
                success: false, 
                error: `Cannot delete item. It has ${pendingOrders.length} pending order(s)` 
            };
        }
        
        // Delete item
        const deleted = Storage.deleteMenuItem(id);
        if (!deleted) {
            return { success: false, error: 'Failed to delete menu item' };
        }
        
        console.log('Menu item deleted:', item.name);
        
        return {
            success: true,
            message: `${item.name} deleted successfully`
        };
    },
    
    // Toggle item availability
    toggleAvailability(id) {
        const item = Storage.getMenuItemById(id);
        if (!item) {
            return { success: false, error: 'Menu item not found' };
        }
        
        const updatedItem = {
            ...item,
            available: !item.available,
            updatedAt: Storage.formatDate()
        };
        
        const saved = Storage.updateMenuItem(updatedItem);
        if (!saved) {
            return { success: false, error: 'Failed to update availability' };
        }
        
        return {
            success: true,
            item: updatedItem,
            message: `${item.name} is now ${updatedItem.available ? 'available' : 'unavailable'}`
        };
    },
    
    // Validation functions
    validateItemData(itemData) {
        // Name validation
        if (!itemData.name || itemData.name.trim().length === 0) {
            return { valid: false, error: 'Item name is required' };
        }
        
        if (itemData.name.trim().length > 100) {
            return { valid: false, error: 'Item name must be 100 characters or less' };
        }
        
        // Description validation (optional)
        if (itemData.description && itemData.description.trim().length > 500) {
            return { valid: false, error: 'Description must be 500 characters or less' };
        }
        
        // Price validation
        if (!itemData.price || itemData.price === '') {
            return { valid: false, error: 'Price is required' };
        }
        
        const price = parseFloat(itemData.price);
        if (isNaN(price)) {
            return { valid: false, error: 'Price must be a valid number' };
        }
        
        if (price < 0) {
            return { valid: false, error: 'Price cannot be negative' };
        }
        
        if (price > 999.99) {
            return { valid: false, error: 'Price cannot exceed $999.99' };
        }
        
        return { valid: true };
    },
    
    // Search menu items
    searchItems(query) {
        const allItems = this.getAllItems();
        const lowercaseQuery = query.toLowerCase();
        
        return allItems.filter(item => 
            item.name.toLowerCase().includes(lowercaseQuery) ||
            item.description.toLowerCase().includes(lowercaseQuery)
        );
    },
    
    // Get menu statistics (for admin)
    getMenuStats() {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        const items = this.getAllItems();
        const orders = Storage.getOrders();
        
        // Calculate item popularity
        const itemPopularity = {};
        orders.forEach(order => {
            order.items.forEach(orderItem => {
                itemPopularity[orderItem.menuItemId] = 
                    (itemPopularity[orderItem.menuItemId] || 0) + orderItem.quantity;
            });
        });
        
        // Get most popular items
        const popularItems = items
            .map(item => ({
                ...item,
                totalOrdered: itemPopularity[item.id] || 0
            }))
            .sort((a, b) => b.totalOrdered - a.totalOrdered)
            .slice(0, 5);
        
        const stats = {
            totalItems: items.length,
            availableItems: items.filter(item => item.available).length,
            unavailableItems: items.filter(item => !item.available).length,
            averagePrice: items.reduce((sum, item) => sum + item.price, 0) / items.length || 0,
            mostExpensive: items.reduce((max, item) => item.price > max.price ? item : max, items[0]),
            leastExpensive: items.reduce((min, item) => item.price < min.price ? item : min, items[0]),
            popularItems: popularItems,
            recentItems: items
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 5)
        };
        
        return { success: true, stats };
    },
    
    // Bulk operations (for admin)
    bulkUpdateAvailability(itemIds, available) {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        let updated = 0;
        const errors = [];
        
        itemIds.forEach(id => {
            const result = this.updateItem(id, { 
                ...this.getItemById(id), 
                available 
            });
            
            if (result.success) {
                updated++;
            } else {
                errors.push(`${id}: ${result.error}`);
            }
        });
        
        return {
            success: errors.length === 0,
            updated,
            errors: errors.length > 0 ? errors : undefined,
            message: `Updated ${updated} items${errors.length > 0 ? `, ${errors.length} errors` : ''}`
        };
    },
    
    // Export menu data (for backup)
    exportMenu() {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        const items = this.getAllItems();
        const exportData = {
            exportDate: Storage.formatDate(),
            itemCount: items.length,
            items: items
        };
        
        return {
            success: true,
            data: exportData,
            downloadName: `unibite-menu-${new Date().toISOString().split('T')[0]}.json`
        };
    },
    
    // Import menu data (for backup restore)
    importMenu(importData) {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        try {
            const data = typeof importData === 'string' ? JSON.parse(importData) : importData;
            
            if (!data.items || !Array.isArray(data.items)) {
                return { success: false, error: 'Invalid import data format' };
            }
            
            let imported = 0;
            const errors = [];
            
            data.items.forEach(item => {
                // Generate new ID to avoid conflicts
                const importItem = {
                    ...item,
                    id: Storage.generateId(),
                    createdAt: Storage.formatDate(),
                    updatedAt: Storage.formatDate()
                };
                
                const result = this.createItem(importItem);
                if (result.success) {
                    imported++;
                } else {
                    errors.push(`${item.name}: ${result.error}`);
                }
            });
            
            return {
                success: errors.length === 0,
                imported,
                errors: errors.length > 0 ? errors : undefined,
                message: `Imported ${imported} items${errors.length > 0 ? `, ${errors.length} errors` : ''}`
            };
        } catch (error) {
            return { success: false, error: 'Failed to parse import data' };
        }
    }
};

// Make Menu available globally
window.Menu = Menu;