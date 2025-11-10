// UniBite - Order Management Functions
// Handles order operations for both students and admins

/**
 * Order Management Module
 * Provides order tracking and management functionality
 */

const Orders = {
    
    // Create new order
    createOrder(orderData) {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to place order' };
        }
        
        // Validate order data
        if (!orderData.items || !Array.isArray(orderData.items) || orderData.items.length === 0) {
            return { success: false, error: 'Order must contain at least one item' };
        }
        
        // Calculate total
        let total = 0;
        const validatedItems = [];
        
        for (const item of orderData.items) {
            const menuItem = Menu.getItemById(item.menuItemId);
            if (!menuItem) {
                return { success: false, error: `Menu item not found: ${item.menuItemId}` };
            }
            
            if (!menuItem.available) {
                return { success: false, error: `Item not available: ${menuItem.name}` };
            }
            
            const quantity = parseInt(item.quantity) || 1;
            const itemTotal = menuItem.price * quantity;
            total += itemTotal;
            
            validatedItems.push({
                menuItemId: item.menuItemId,
                menuItemName: menuItem.name,
                quantity: quantity,
                price: menuItem.price,
                subtotal: itemTotal
            });
        }
        
        // Create order object
        const newOrder = {
            id: Storage.generateId(),
            userId: currentUser.id,
            userName: currentUser.username,
            items: validatedItems,
            total: Math.round(total * 100) / 100,
            status: 'pending',
            createdAt: Storage.formatDate(),
            updatedAt: Storage.formatDate(),
            statusHistory: [{
                status: 'pending',
                timestamp: Storage.formatDate(),
                note: 'Order placed'
            }]
        };
        
        // Save order
        const saved = Storage.saveOrder(newOrder);
        if (!saved) {
            return { success: false, error: 'Failed to save order' };
        }
        
        return {
            success: true,
            order: newOrder,
            message: `Order placed successfully! Order ID: ${newOrder.id}`
        };
    },
    
    // Get all orders (admin only)
    getAllOrders() {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        return Storage.getOrders().sort((a, b) => 
            new Date(b.createdAt) - new Date(a.createdAt)
        );
    },
    
    // Get orders for current user
    getUserOrders() {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to view orders' };
        }
        
        if (currentUser.role === 'admin') {
            return this.getAllOrders();
        }
        
        return Storage.getOrders()
            .filter(order => order.userId === currentUser.id)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    
    // Get order by ID
    getOrderById(orderId) {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to view order' };
        }
        
        const order = Storage.getOrderById(orderId);
        if (!order) {
            return { success: false, error: 'Order not found' };
        }
        
        // Check access rights
        if (currentUser.role !== 'admin' && order.userId !== currentUser.id) {
            return { success: false, error: 'Access denied' };
        }
        
        return { success: true, order: order };
    },
    
    // Update order status (admin only)
    updateOrderStatus(orderId, newStatus) {
        console.log('Updating order status:', orderId, newStatus);
        
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        // Validate status
        const validStatuses = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];
        if (!validStatuses.includes(newStatus)) {
            return { success: false, error: 'Invalid order status' };
        }
        
        const order = Storage.getOrderById(orderId);
        if (!order) {
            return { success: false, error: 'Order not found' };
        }
        
        // Check status transition rules
        const statusValidation = this.validateStatusTransition(order.status, newStatus);
        if (!statusValidation.valid) {
            return { success: false, error: statusValidation.error };
        }
        
        // Update order
        const updatedOrder = {
            ...order,
            status: newStatus,
            updatedAt: Storage.formatDate()
        };
        
        // Add status history
        if (!updatedOrder.statusHistory) {
            updatedOrder.statusHistory = [];
        }
        
        updatedOrder.statusHistory.push({
            status: newStatus,
            timestamp: Storage.formatDate(),
            updatedBy: Auth.getCurrentUser().username
        });
        
        const saved = Storage.updateOrder(updatedOrder);
        if (!saved) {
            return { success: false, error: 'Failed to update order status' };
        }
        
        console.log('Order status updated:', orderId, newStatus);
        
        return {
            success: true,
            order: updatedOrder,
            message: `Order ${orderId} status updated to ${newStatus}`
        };
    },
    
    // Cancel order
    cancelOrder(orderId) {
        console.log('Cancelling order:', orderId);
        
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to cancel order' };
        }
        
        const order = Storage.getOrderById(orderId);
        if (!order) {
            return { success: false, error: 'Order not found' };
        }
        
        // Check access rights
        if (currentUser.role !== 'admin' && order.userId !== currentUser.id) {
            return { success: false, error: 'Access denied' };
        }
        
        // Check if order can be cancelled
        if (!['pending', 'preparing'].includes(order.status)) {
            return { 
                success: false, 
                error: `Cannot cancel order with status: ${order.status}` 
            };
        }
        
        // Update order status to cancelled
        return this.updateOrderStatus(orderId, 'cancelled');
    },
    
    // Get order statistics (admin only)
    getOrderStats() {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        const orders = this.getAllOrders();
        const today = new Date().toDateString();
        
        // Basic stats
        const totalOrders = orders.length;
        const todayOrders = orders.filter(order => 
            new Date(order.createdAt).toDateString() === today
        );
        
        // Status breakdown
        const statusBreakdown = {};
        orders.forEach(order => {
            statusBreakdown[order.status] = (statusBreakdown[order.status] || 0) + 1;
        });
        
        // Revenue stats
        const totalRevenue = orders
            .filter(order => order.status === 'completed')
            .reduce((sum, order) => sum + order.total, 0);
        
        const todayRevenue = todayOrders
            .filter(order => order.status === 'completed')
            .reduce((sum, order) => sum + order.total, 0);
        
        // Popular items
        const itemPopularity = {};
        orders.forEach(order => {
            order.items.forEach(item => {
                const key = item.menuItemName;
                itemPopularity[key] = (itemPopularity[key] || 0) + item.quantity;
            });
        });
        
        const popularItems = Object.entries(itemPopularity)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([name, count]) => ({ name, count }));
        
        // Average order value
        const completedOrders = orders.filter(order => order.status === 'completed');
        const averageOrderValue = completedOrders.length > 0 
            ? totalRevenue / completedOrders.length 
            : 0;
        
        const stats = {
            totalOrders,
            todayOrders: todayOrders.length,
            statusBreakdown,
            totalRevenue: Math.round(totalRevenue * 100) / 100,
            todayRevenue: Math.round(todayRevenue * 100) / 100,
            averageOrderValue: Math.round(averageOrderValue * 100) / 100,
            popularItems,
            pendingOrders: statusBreakdown.pending || 0,
            activeOrders: (statusBreakdown.preparing || 0) + (statusBreakdown.ready || 0)
        };
        
        return { success: true, stats };
    },
    
    // Get pending orders (admin view)
    getPendingOrders() {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        return this.getAllOrders().filter(order => order.status === 'pending');
    },
    
    // Get orders by status
    getOrdersByStatus(status) {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to view orders' };
        }
        
        let orders;
        if (currentUser.role === 'admin') {
            orders = this.getAllOrders();
        } else {
            orders = this.getUserOrders();
        }
        
        return orders.filter(order => order.status === status);
    },
    
    // Search orders
    searchOrders(query) {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to search orders' };
        }
        
        let orders;
        if (currentUser.role === 'admin') {
            orders = this.getAllOrders();
        } else {
            orders = this.getUserOrders();
        }
        
        const lowercaseQuery = query.toLowerCase();
        
        return orders.filter(order => 
            order.id.toLowerCase().includes(lowercaseQuery) ||
            order.userName.toLowerCase().includes(lowercaseQuery) ||
            order.status.toLowerCase().includes(lowercaseQuery) ||
            order.items.some(item => 
                item.menuItemName.toLowerCase().includes(lowercaseQuery)
            )
        );
    },
    
    // Get recent orders
    getRecentOrders(limit = 10) {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to view orders' };
        }
        
        let orders;
        if (currentUser.role === 'admin') {
            orders = this.getAllOrders();
        } else {
            orders = this.getUserOrders();
        }
        
        return orders.slice(0, limit);
    },
    
    // Validate status transitions
    validateStatusTransition(currentStatus, newStatus) {
        const validTransitions = {
            'pending': ['preparing', 'completed', 'cancelled'], // Allow direct completion
            'preparing': ['ready', 'completed', 'cancelled'], // Allow skip to completed
            'ready': ['completed', 'cancelled'], // Allow cancellation from ready
            'completed': [], // No transitions from completed
            'cancelled': [] // No transitions from cancelled
        };
        
        if (!validTransitions[currentStatus]) {
            return { valid: false, error: 'Invalid current status' };
        }
        
        if (!validTransitions[currentStatus].includes(newStatus)) {
            return { 
                valid: false, 
                error: `Cannot change status from ${currentStatus} to ${newStatus}` 
            };
        }
        
        return { valid: true };
    },
    
    // Get order details with menu item info
    getOrderDetails(orderId) {
        const orderResult = this.getOrderById(orderId);
        if (!orderResult.success) {
            return orderResult;
        }
        
        const order = orderResult.order;
        
        // Add current menu item details to order items
        const enhancedItems = order.items.map(orderItem => {
            const currentMenuItem = Menu.getItemById(orderItem.menuItemId);
            return {
                ...orderItem,
                currentMenuItem: currentMenuItem, // May be null if item was deleted
                isDeleted: !currentMenuItem,
                currentPrice: currentMenuItem ? currentMenuItem.price : null,
                priceChanged: currentMenuItem ? 
                    currentMenuItem.price !== orderItem.price : false
            };
        });
        
        const enhancedOrder = {
            ...order,
            items: enhancedItems
        };
        
        return { success: true, order: enhancedOrder };
    },
    
    // Get user order history with stats
    getUserOrderHistory() {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            return { success: false, error: 'Please log in to view order history' };
        }
        
        if (currentUser.role === 'admin') {
            return { success: false, error: 'Admin accounts do not have order history' };
        }
        
        const orders = this.getUserOrders();
        
        // Calculate user stats
        const totalOrders = orders.length;
        const completedOrders = orders.filter(order => order.status === 'completed');
        const totalSpent = completedOrders.reduce((sum, order) => sum + order.total, 0);
        const averageOrderValue = completedOrders.length > 0 
            ? totalSpent / completedOrders.length 
            : 0;
        
        // Favorite items
        const itemCounts = {};
        completedOrders.forEach(order => {
            order.items.forEach(item => {
                itemCounts[item.menuItemName] = 
                    (itemCounts[item.menuItemName] || 0) + item.quantity;
            });
        });
        
        const favoriteItems = Object.entries(itemCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3)
            .map(([name, count]) => ({ name, count }));
        
        const stats = {
            totalOrders,
            completedOrders: completedOrders.length,
            totalSpent: Math.round(totalSpent * 100) / 100,
            averageOrderValue: Math.round(averageOrderValue * 100) / 100,
            favoriteItems
        };
        
        return {
            success: true,
            orders: orders,
            stats: stats
        };
    },
    
    // Complete order (admin only)
    completeOrder(orderId) {
        console.log('Orders.completeOrder called with orderId:', orderId);
        const result = this.updateOrderStatus(orderId, 'completed');
        console.log('Orders.completeOrder result:', result);
        return result;
    },
    
    // Delete order (admin only, for cancelled orders)
    deleteOrder(orderId) {
        if (!Auth.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }
        
        const order = Storage.getOrderById(orderId);
        if (!order) {
            return { success: false, error: 'Order not found' };
        }
        
        // Only allow deletion of cancelled orders
        if (order.status !== 'cancelled') {
            return { 
                success: false, 
                error: 'Can only delete cancelled orders' 
            };
        }
        
        const deleted = Storage.deleteOrder(orderId);
        if (!deleted) {
            return { success: false, error: 'Failed to delete order' };
        }
        
        return {
            success: true,
            message: `Order ${orderId} deleted successfully`
        };
    }
};

// Make Orders available globally
window.Orders = Orders;