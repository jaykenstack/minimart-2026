// Main Application State
const appState = {
    currentUser: null,
    currentRole: null,
    products: [],
    cart: [],
    sales: [],
    cashiers: [],
    managers: [],
    customers: [],
    salesData: {},
    admin: { username: 'admin', password: 'admin123', role: 'admin' },
    productCategories: ["Food & Beverages", "Household", "Personal Care", "Electronics", "Stationery", "Other"],
    activityLogs: [],
    systemSettings: {
        systemName: "Mini Supermarket POS",
        vatRate: 16,
        lowStockThreshold: 10,
        receiptFooter: "Thank you for shopping with us!"
    },
    importData: {
        pendingProducts: [],
        importHistory: []
    },
    // New: Unclassified products array
    unclassifiedProducts: []
};

// Demo Data Initialization
function initializeDemoData() {
    // Demo Products with VAT-inclusive prices
    appState.products = [
        { id: 1, barcode: "8801234567890", name: "UHT Milk 1L", category: "Food & Beverages", price: 120.00, stock: 45, description: "Fresh UHT milk", lowStockThreshold: 10, addedBy: "Admin", status: 'In Stock' },
        { id: 2, barcode: "8801234567891", name: "Bread 400g", category: "Food & Beverages", price: 65.00, stock: 32, description: "White sliced bread", lowStockThreshold: 15, addedBy: "Admin", status: 'In Stock' },
        { id: 3, barcode: "8801234567892", name: "Cooking Oil 2L", category: "Food & Beverages", price: 450.00, stock: 18, description: "Vegetable cooking oil", lowStockThreshold: 8, addedBy: "Jane Wanjiku", status: 'Low Stock' },
        { id: 4, barcode: "8801234567893", name: "Sugar 2kg", category: "Food & Beverages", price: 280.00, stock: 22, description: "White refined sugar", lowStockThreshold: 10, addedBy: "Admin", status: 'In Stock' },
        { id: 5, barcode: "8801234567894", name: "Washing Powder 1kg", category: "Household", price: 180.00, stock: 28, description: "Laundry detergent", lowStockThreshold: 12, addedBy: "Jane Wanjiku", status: 'In Stock' },
        { id: 6, barcode: "8801234567895", name: "Toilet Paper 12 rolls", category: "Household", price: 320.00, stock: 15, description: "Soft toilet tissue", lowStockThreshold: 8, addedBy: "Admin", status: 'In Stock' },
        { id: 7, barcode: "8801234567896", name: "Toothpaste 100g", category: "Personal Care", price: 150.00, stock: 40, description: "Mint toothpaste", lowStockThreshold: 15, addedBy: "Jane Wanjiku", status: 'In Stock' },
        { id: 8, barcode: "8801234567897", name: "Soap Bar 100g", category: "Personal Care", price: 80.00, stock: 60, description: "Anti-bacterial soap", lowStockThreshold: 20, addedBy: "Admin", status: 'In Stock' },
        { id: 9, barcode: "8801234567898", name: "AA Batteries 4pcs", category: "Electronics", price: 250.00, stock: 25, description: "Long-lasting batteries", lowStockThreshold: 10, addedBy: "Jane Wanjiku", status: 'In Stock' },
        { id: 10, barcode: "8801234567899", name: "Pen Blue", category: "Stationery", price: 20.00, stock: 120, description: "Blue ballpoint pen", lowStockThreshold: 30, addedBy: "Admin", status: 'In Stock' }
    ];

    // Demo Cashiers
    appState.cashiers = [
        { id: 1, name: "Peter Mwangi", username: "peter", password: "cashier123", email: "peter@minisupermarket.com", phone: "0712345678", dateAdded: "2023-10-15", lastLogin: "2023-12-01 09:30", lastLogout: "2023-12-01 18:30", totalSales: 125400.50, todaySales: 25400.50, todayTransactions: 12, isActive: true, color: "#3498db", activities: ["Sold milk", "Logged in"], role: "cashier" },
        { id: 2, name: "Susan Kamau", username: "susan", password: "cashier456", email: "susan@minisupermarket.com", phone: "0723456789", dateAdded: "2023-11-05", lastLogin: "2023-12-01 14:20", lastLogout: "2023-12-01 22:20", totalSales: 89450.00, todaySales: 18500.00, todayTransactions: 8, isActive: true, color: "#e74c3c", activities: ["Processed payment", "Updated stock"], role: "cashier" },
        { id: 3, name: "James Omondi", username: "james", password: "cashier789", email: "james@minisupermarket.com", phone: "0734567890", dateAdded: "2023-09-22", lastLogin: "2023-11-30 16:45", lastLogout: "2023-11-30 23:45", totalSales: 156800.75, todaySales: 32400.75, todayTransactions: 15, isActive: false, color: "#2ecc71", activities: ["Viewed reports"], role: "cashier" }
    ];

    // Demo Managers
    appState.managers = [
        { id: 1, name: "Jane Wanjiku", username: "jane", password: "manager123", email: "jane@minisupermarket.com", phone: "0745678901", dateAdded: "2023-08-10", lastLogin: "2023-12-01 08:15", lastLogout: "2023-12-01 17:15", isActive: true, color: "#9b59b6", activities: ["Approved sale", "Added product"], role: "manager" }
    ];

    // Demo Customers
    appState.customers = [
        { 
            id: 1, 
            name: "John Kamau", 
            phone: "0712345678", 
            email: "john@example.com", 
            address: "Nairobi CBD",
            loyaltyPoints: 1500,
            totalSpent: 24500.00,
            totalPurchases: 8,
            lastPurchase: new Date(2024, 0, 15),
            joinDate: new Date(2023, 11, 1)
        },
        { 
            id: 2, 
            name: "Sarah Wambui", 
            phone: "0723456789", 
            email: "sarah@example.com", 
            address: "Westlands",
            loyaltyPoints: 3200,
            totalSpent: 56800.00,
            totalPurchases: 12,
            lastPurchase: new Date(2024, 0, 14),
            joinDate: new Date(2023, 10, 15)
        },
        { 
            id: 3, 
            name: "David Ochieng", 
            phone: "0734567890", 
            email: "david@example.com", 
            address: "Karen",
            loyaltyPoints: 800,
            totalSpent: 12500.00,
            totalPurchases: 4,
            lastPurchase: new Date(2024, 0, 10),
            joinDate: new Date(2023, 11, 20)
        }
    ];

    // Demo Unclassified Products
    appState.unclassifiedProducts = [
        { 
            id: 1, 
            barcode: "1234567890123", 
            name: "Special Candy", 
            price: 50.00, 
            category: "Food & Beverages", 
            description: "Imported candy", 
            cashierId: 1, 
            cashierName: "Peter Mwangi", 
            cashierUsername: "peter", 
            dateAdded: new Date(2024, 0, 10), 
            timesScanned: 3, 
            status: "pending",
            suggestedCategory: "Food & Beverages"
        },
        { 
            id: 2, 
            barcode: "9876543210987", 
            name: "Local Soap", 
            price: 120.00, 
            category: "Personal Care", 
            description: "Traditional soap", 
            cashierId: 2, 
            cashierName: "Susan Kamau", 
            cashierUsername: "susan", 
            dateAdded: new Date(2024, 0, 12), 
            timesScanned: 5, 
            status: "pending",
            suggestedCategory: "Personal Care"
        }
    ];

    // Demo Sales Data with customer information
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    appState.sales = [
        { 
            id: 1001, 
            cashierId: 1, 
            cashierName: "Peter Mwangi", 
            cashierUsername: "peter", 
            customerId: 1,
            customerName: "John Kamau",
            customerPhone: "0712345678",
            items: [
                { productId: 1, barcode: "8801234567890", name: "UHT Milk 1L", quantity: 2, price: 120, vatAmount: 16.55 },
                { productId: 2, barcode: "8801234567891", name: "Bread 400g", quantity: 1, price: 65, vatAmount: 8.97 }
            ], 
            subtotal: 305, 
            totalVat: 25.52,
            totalAmount: 305,
            paymentMethod: "mpesa", 
            cashReceived: 0,
            changeGiven: 0,
            timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 30) 
        },
        { 
            id: 1002, 
            cashierId: 2, 
            cashierName: "Susan Kamau", 
            cashierUsername: "susan", 
            customerId: 2,
            customerName: "Sarah Wambui",
            customerPhone: "0723456789",
            items: [
                { productId: 3, barcode: "8801234567892", name: "Cooking Oil 2L", quantity: 1, price: 450, vatAmount: 62.07 },
                { productId: 6, barcode: "8801234567895", name: "Toilet Paper 12 rolls", quantity: 1, price: 320, vatAmount: 44.14 }
            ], 
            subtotal: 770, 
            totalVat: 106.21,
            totalAmount: 770, 
            paymentMethod: "cash", 
            cashReceived: 800,
            changeGiven: 30,
            timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 15) 
        },
        { 
            id: 1003, 
            cashierId: 1, 
            cashierName: "Peter Mwangi", 
            cashierUsername: "peter", 
            customerId: 1,
            customerName: "John Kamau",
            customerPhone: "0712345678",
            items: [
                { productId: 7, barcode: "8801234567896", name: "Toothpaste 100g", quantity: 1, price: 150, vatAmount: 20.69 },
                { productId: 10, barcode: "8801234567899", name: "Pen Blue", quantity: 3, price: 20, vatAmount: 8.28 }
            ], 
            subtotal: 210, 
            totalVat: 28.97,
            totalAmount: 210, 
            paymentMethod: "mpesa", 
            cashReceived: 0,
            changeGiven: 0,
            timestamp: new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 14, 30) 
        }
    ];

    // Initialize activity logs
    appState.activityLogs = [
        { userId: 1, username: "peter", name: "Peter Mwangi", action: "login", timestamp: new Date(2023, 11, 1, 9, 30) },
        { userId: 1, username: "peter", name: "Peter Mwangi", action: "sale", details: "Sale #1001 completed", timestamp: new Date(2023, 11, 1, 9, 45) },
        { userId: 1, username: "peter", name: "Peter Mwangi", action: "logout", timestamp: new Date(2023, 11, 1, 18, 30) },
        { userId: 1, username: "peter", name: "Peter Mwangi", action: "login", timestamp: new Date(2023, 10, 30, 8, 45) },
        { userId: 1, username: "peter", name: "Peter Mwangi", action: "logout", timestamp: new Date(2023, 10, 30, 17, 30) },
        { userId: 1, username: "peter", name: "Peter Mwangi", action: "login", timestamp: new Date(2023, 10, 29, 10, 0) },
        { userId: 1, username: "peter", name: "Peter Mwangi", action: "sale", details: "Sale #1003 completed", timestamp: new Date(2023, 10, 29, 14, 45) },
        { userId: 1, username: "peter", name: "Peter Mwangi", action: "logout", timestamp: new Date(2023, 10, 29, 19, 15) }
    ];

    // Initialize sales data for charts
    initializeSalesData();
}

// Calculate VAT amount from VAT-inclusive price
function calculateVATFromInclusivePrice(inclusivePrice) {
    return inclusivePrice * (appState.systemSettings.vatRate / (100 + appState.systemSettings.vatRate));
}

function initializeSalesData() {
    const salesData = {};
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateString = date.toISOString().split('T')[0];
        salesData[dateString] = Math.floor(Math.random() * 10000) + 5000;
    }
    
    appState.salesData = salesData;
}

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const dashboard = document.getElementById('dashboard');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const roleSelect = document.getElementById('role');
const loggedInUser = document.getElementById('logged-in-user');
const userRole = document.getElementById('user-role');
const welcomeUser = document.getElementById('welcome-user');
const navLinks = document.querySelectorAll('.nav-link');
const contentPages = document.querySelectorAll('.content-page');
const systemDate = document.getElementById('system-date');

// POS Elements
const barcodeInput = document.getElementById('barcode-input');
const scanBtn = document.getElementById('scan-btn');
const scannerResult = document.getElementById('scanner-result');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutTotal = document.getElementById('checkout-total');
const clearCartBtn = document.getElementById('clear-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');

// Products Elements
const productsTableBody = document.getElementById('products-table-body');
const addProductBtn = document.getElementById('add-product-btn');
const importDataBtn = document.getElementById('import-data-btn');
const productSearch = document.getElementById('product-search');

// Sales Elements
const reportPeriod = document.getElementById('report-period');
const customDateRange = document.getElementById('custom-date-range');
const dateFrom = document.getElementById('date-from');
const dateTo = document.getElementById('date-to');
const generateReportBtn = document.getElementById('generate-report-btn');
const reportSummary = document.getElementById('report-summary');
const salesReportBody = document.getElementById('sales-report-body');
const exportOptions = document.getElementById('export-options');

// Checkout Modal Elements
const checkoutModal = document.getElementById('checkout-modal');
const checkoutItemsCount = document.getElementById('checkout-items-count');
const checkoutSubtotal = document.getElementById('checkout-subtotal');
const checkoutTax = document.getElementById('checkout-tax');
const checkoutTotalAmount = document.getElementById('checkout-total-amount');
const confirmCheckoutBtn = document.getElementById('confirm-checkout-btn');
const cashPaymentDetails = document.getElementById('cash-payment-details');
const mpesaPaymentDetails = document.getElementById('mpesa-payment-details');
const cashAmount = document.getElementById('cash-amount');
const changeAmount = document.getElementById('change-amount');

// Receipt Modal Elements
const receiptModal = document.getElementById('receipt-modal');
const receiptContent = document.getElementById('receipt-content');
const closeReceiptBtn = document.getElementById('close-receipt-btn');
const printReceiptBtn = document.getElementById('print-receipt-btn');

// Import Modal Elements
const importDataModal = document.getElementById('import-data-modal');
const importFileInput = document.getElementById('import-file-input');
const startImportBtn = document.getElementById('start-import-btn');
const downloadTemplateBtn = document.getElementById('download-template-btn');
const fileName = document.getElementById('file-name');
const importPreview = document.getElementById('import-preview');
const previewData = document.getElementById('preview-data');
const previewStats = document.getElementById('preview-stats');
const importResults = document.getElementById('import-results');

// Unclassified Products Elements
const unclassifiedTableBody = document.getElementById('unclassified-table-body');
const addUnclassifiedBtn = document.getElementById('add-unclassified-btn');
const unclassifiedSearch = document.getElementById('unclassified-search');

// Dashboard Charts
const salesChartCtx = document.getElementById('sales-chart').getContext('2d');
const categoryChartCtx = document.getElementById('category-chart').getContext('2d');
const salesBarChartCtx = document.getElementById('sales-bar-chart')?.getContext('2d');
const salesHistogramCtx = document.getElementById('sales-histogram')?.getContext('2d');

// Low Stock List
const lowStockList = document.getElementById('low-stock-list');

// Color schemes for different user roles
const colorSchemes = {
    admin: {
        primary: '#1e3a8a',
        secondary: '#3b82f6',
        accent: '#ef4444',
        light: '#eff6ff',
        sidebar: '#172554',
        header: '#1e3a8a'
    },
    manager: {
        primary: '#6d28d9',
        secondary: '#8b5cf6',
        accent: '#ef4444',
        light: '#f5f3ff',
        sidebar: '#4c1d95',
        header: '#6d28d9'
    },
    cashier: {
        primary: '#15803d',
        secondary: '#22c55e',
        accent: '#ef4444',
        light: '#f0fdf4',
        sidebar: '#14532d',
        header: '#15803d'
    }
};

// User-specific colors
const userColors = {
    'peter': '#3b82f6',
    'susan': '#ef4444',
    'james': '#22c55e',
    'jane': '#8b5cf6',
    'admin': '#1e3a8a'
};

// Initialize demo data on load
document.addEventListener('DOMContentLoaded', function() {
    initializeDemoData();
    updateSystemDate();
    setupEventListeners();
    
    // Display today's date
    const today = new Date();
    systemDate.textContent = today.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Set up cash amount listener for real-time change calculation
    cashAmount.addEventListener('input', calculateChange);
    
    // Setup Add User button event listener
    const addNewUserBtn = document.getElementById('add-new-user-btn');
    if (addNewUserBtn) {
        addNewUserBtn.addEventListener('click', openAddUserModal);
    }
    
    // Setup Reset All Passwords button
    const resetAllPasswordsBtn = document.getElementById('reset-all-passwords-btn');
    if (resetAllPasswordsBtn) {
        resetAllPasswordsBtn.addEventListener('click', resetAllPasswords);
    }
    
    // Setup Add Customer button
    const addCustomerBtn = document.getElementById('add-customer-btn');
    if (addCustomerBtn) {
        addCustomerBtn.addEventListener('click', openAddCustomerModal);
    }
    
    // Setup customer search
    const customerSearch = document.getElementById('customer-search');
    if (customerSearch) {
        customerSearch.addEventListener('input', filterCustomers);
    }
    
    // Setup category management
    setupCategoryManagement();
    
    // Setup settings event listeners
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', saveSystemSettings);
    }
    
    const backupDataBtn = document.getElementById('backup-data-btn');
    if (backupDataBtn) {
        backupDataBtn.addEventListener('click', backupData);
    }
    
    const clearDataBtn = document.getElementById('clear-data-btn');
    if (clearDataBtn) {
        clearDataBtn.addEventListener('click', clearAllData);
    }
    
    // Setup import data button
    if (importDataBtn) {
        importDataBtn.addEventListener('click', openImportModal);
    }
    
    // Setup import functionality
    setupImportFunctionality();
    
    // Setup unclassified products button
    if (addUnclassifiedBtn) {
        addUnclassifiedBtn.addEventListener('click', openAddUnclassifiedModal);
    }
    
    // Setup unclassified search
    if (unclassifiedSearch) {
        unclassifiedSearch.addEventListener('input', filterUnclassifiedProducts);
    }
});

// Update system date
function updateSystemDate() {
    const now = new Date();
    systemDate.textContent = now.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Calculate change in real-time
function calculateChange() {
    const cashReceived = parseFloat(cashAmount.value) || 0;
    const total = parseFloat(document.getElementById('checkout-total-amount').textContent.replace('KES ', '')) || 0;
    const change = cashReceived - total;
    
    if (change >= 0) {
        changeAmount.textContent = `KES ${change.toFixed(2)}`;
        changeAmount.style.color = '#15803d';
    } else {
        changeAmount.textContent = `KES ${Math.abs(change).toFixed(2)} (Insufficient)`;
        changeAmount.style.color = '#ef4444';
    }
}

// Set up event listeners
function setupEventListeners() {
    loginBtn.addEventListener('click', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            switchPage(pageId);
            updateActiveNav(this);
        });
    });
    
    setupPOSEventListeners();
    setupProductsEventListeners();
    setupSalesEventListeners();
    setupModalEventListeners();
    
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });
}

// Handle login
function handleLogin() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const role = roleSelect.value;
    
    if (!username || !password) {
        showNotification('Please enter username and password', 'error');
        return;
    }
    
    let authenticated = false;
    let user = null;
    
    if (role === 'admin') {
        if (username === appState.admin.username && password === appState.admin.password) {
            authenticated = true;
            user = { name: 'Admin', username: 'admin', role: 'admin' };
        }
    } else if (role === 'manager') {
        const manager = appState.managers.find(m => m.username === username && m.password === password);
        if (manager) {
            authenticated = true;
            user = { name: manager.name, username: manager.username, role: 'manager', color: manager.color };
            manager.lastLogin = new Date().toLocaleString();
        }
    } else if (role === 'cashier') {
        const cashier = appState.cashiers.find(c => c.username === username && c.password === password && c.isActive);
        if (cashier) {
            authenticated = true;
            user = { name: cashier.name, username: cashier.username, role: 'cashier', color: cashier.color };
            cashier.lastLogin = new Date().toLocaleString();
        }
    }
    
    if (authenticated && user) {
        appState.currentUser = user;
        appState.currentRole = user.role;
        
        loggedInUser.textContent = user.name;
        userRole.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
        welcomeUser.textContent = user.name;
        
        applyColorScheme(user.role, user.username);
        
        loginScreen.classList.remove('active');
        dashboard.classList.add('active');
        
        updateNavigationByRole();
        loadDashboardData();
        loadProducts();
        loadSalesReport();
        loadCustomers();
        loadSettings();
        loadUnclassifiedProducts();
        
        showNotification(`Welcome back, ${user.name}!`, 'success');
    } else {
        showNotification('Invalid username or password', 'error');
    }
}

// Apply color scheme
function applyColorScheme(role, username) {
    const scheme = colorSchemes[role];
    const userColor = userColors[username] || scheme.primary;
    
    const header = document.getElementById('dashboard-header');
    if (header) {
        header.style.backgroundColor = userColor;
        header.style.color = 'white';
    }
    
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.style.backgroundColor = scheme.sidebar;
    }
    
    document.querySelectorAll('.nav-link.active').forEach(link => {
        link.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        link.style.color = 'white';
        link.style.borderLeftColor = 'white';
    });
    
    const roleBadge = document.getElementById('user-role');
    if (roleBadge) {
        roleBadge.style.backgroundColor = role === 'admin' ? '#ef4444' : 
                                         role === 'manager' ? '#6d28d9' : '#22c55e';
        roleBadge.style.color = 'white';
    }
    
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.style.backgroundColor = userColor;
        btn.style.borderColor = userColor;
    });
    
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.style.backgroundColor = scheme.light;
        logoutBtn.style.color = scheme.primary;
        logoutBtn.style.borderColor = scheme.primary;
    }
}

// Handle logout
function handleLogout() {
    if (appState.currentRole === 'cashier') {
        const cashier = appState.cashiers.find(c => c.username === appState.currentUser.username);
        if (cashier) {
            cashier.lastLogout = new Date().toLocaleString();
        }
    } else if (appState.currentRole === 'manager') {
        const manager = appState.managers.find(m => m.username === appState.currentUser.username);
        if (manager) {
            manager.lastLogout = new Date().toLocaleString();
        }
    }

    appState.currentUser = null;
    appState.currentRole = null;
    
    usernameInput.value = '';
    passwordInput.value = '';
    roleSelect.value = 'admin';
    
    resetColors();
    
    dashboard.classList.remove('active');
    loginScreen.classList.add('active');
    
    appState.cart = [];
    updateCartDisplay();
    
    showNotification('Logged out successfully', 'info');
}

// Reset colors
function resetColors() {
    const header = document.getElementById('dashboard-header');
    if (header) {
        header.style.backgroundColor = '';
        header.style.color = '';
    }
    
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.style.backgroundColor = '';
    }
    
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.style.backgroundColor = '';
        btn.style.borderColor = '';
    });
    
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.style.backgroundColor = '';
        logoutBtn.style.color = '';
        logoutBtn.style.borderColor = '';
    }
}

// Switch between pages
function switchPage(pageId) {
    contentPages.forEach(page => {
        page.classList.remove('active');
    });
    
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    if (pageId === 'pos') {
        updateCartDisplay();
    }
    
    if (pageId === 'sales') {
        updateExportVisibility();
        updateSalesPageForRole();
    }
    
    if (pageId === 'dashboard-home') {
        updateDashboardForRole();
    }

    if (pageId === 'cashiers') {
        loadCashiers();
    }

    if (pageId === 'products') {
        loadProducts();
    }
    
    if (pageId === 'customers') {
        loadCustomers();
    }
    
    if (pageId === 'settings') {
        loadSettings();
    }
    
    if (pageId === 'unclassified-products') {
        loadUnclassifiedProducts();
    }
}

// Update active nav
function updateActiveNav(clickedLink) {
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    clickedLink.classList.add('active');
}

// Update navigation by role
function updateNavigationByRole() {
    const role = appState.currentRole;
    const unclassifiedNav = document.getElementById('unclassified-nav');
    
    if (role === 'admin') {
        navLinks.forEach(link => {
            link.style.display = 'flex';
        });
        document.getElementById('unclassified-description').textContent = "View all unclassified products from all cashiers.";
        return;
    }
    
    if (role === 'manager') {
        document.getElementById('cashiers-nav').style.display = 'none';
        document.getElementById('settings-nav').style.display = 'none';
        document.getElementById('customers-nav').style.display = 'none';
        if (unclassifiedNav) unclassifiedNav.style.display = 'none';
    }
    
    if (role === 'cashier') {
        navLinks.forEach(link => {
            const page = link.getAttribute('data-page');
            if (page !== 'pos' && page !== 'dashboard-home' && page !== 'sales' && page !== 'unclassified-products') {
                link.style.display = 'none';
            }
        });
        
        document.getElementById('sales-page-description').textContent = 'View your personal sales and performance.';
        
        // Update unclassified description for cashiers
        if (document.getElementById('unclassified-description')) {
            document.getElementById('unclassified-description').textContent = "View your unclassified products. These are products you scanned that were not in the system.";
        }
        
        switchPage('pos');
        updateActiveNav(document.querySelector('[data-page="pos"]'));
    }
}

// Update export visibility
function updateExportVisibility() {
    const exportContainer = document.getElementById('export-dropdown-container');
    if (appState.currentRole === 'admin') {
        exportContainer.style.display = 'block';
    } else {
        exportContainer.style.display = 'none';
    }
}

// Update sales page for role
function updateSalesPageForRole() {
    const adminCharts = document.getElementById('admin-charts');
    const cashierReport = document.getElementById('cashier-report');
    
    if (appState.currentRole === 'admin') {
        adminCharts.style.display = 'flex';
        cashierReport.style.display = 'none';
    } else {
        adminCharts.style.display = 'none';
        cashierReport.style.display = 'block';
    }
}

// Update dashboard for role
function updateDashboardForRole() {
    const cashierStats = document.getElementById('cashier-stats-container');
    
    if (appState.currentRole === 'cashier') {
        cashierStats.style.display = 'block';
    } else {
        cashierStats.style.display = 'none';
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    const messageSpan = document.getElementById('notification-message');
    
    messageSpan.textContent = message;
    
    let color;
    switch (type) {
        case 'success':
            color = '#22c55e';
            break;
        case 'error':
            color = '#ef4444';
            break;
        case 'warning':
            color = '#f59e0b';
            break;
        default:
            color = '#3b82f6';
    }
    
    notification.style.backgroundColor = color;
    notification.classList.add('active');
    
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// POS Event Listeners
function setupPOSEventListeners() {
    scanBtn.addEventListener('click', handleScan);
    
    barcodeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleScan();
        }
    });
    
    clearCartBtn.addEventListener('click', clearCart);
    checkoutBtn.addEventListener('click', openCheckoutModal);
    confirmCheckoutBtn.addEventListener('click', handleConfirmCheckout);
    
    // Payment method change listener
    document.querySelectorAll('input[name="payment-method"]').forEach(radio => {
        radio.addEventListener('change', handlePaymentMethodChange);
    });
}

// Handle barcode scan
function handleScan() {
    const query = barcodeInput.value.trim().toLowerCase();
    if (!query) return showNotification('Enter a barcode or product name', 'error');
    
    let product = appState.products.find(p => p.barcode === query);
    if (!product) {
        product = appState.products.find(p => p.name.toLowerCase().includes(query));
    }

    if (product) {
        addToCart(product);
        showNotification(`${product.name} added to cart`, 'success');
        barcodeInput.value = '';
        barcodeInput.focus();
    } else {
        // Check if it's in unclassified products
        let unclassifiedProduct = appState.unclassifiedProducts.find(p => p.barcode === query);
        
        if (unclassifiedProduct) {
            // Add unclassified product to cart
            addUnclassifiedToCart(unclassifiedProduct);
            showNotification(`${unclassifiedProduct.name} (unclassified) added to cart`, 'warning');
            barcodeInput.value = '';
            barcodeInput.focus();
        } else {
            // Show modal to add new unclassified product
            openScanUnclassifiedModal(query);
        }
    }
}

// Open scan unclassified modal
function openScanUnclassifiedModal(barcode) {
    const modal = document.getElementById('scan-unclassified-modal');
    if (modal) {
        document.getElementById('scanned-barcode').textContent = barcode;
        document.getElementById('scanned-barcode-input').value = barcode;
        
        // Auto-detect product type based on barcode pattern
        const productInfo = detectProductFromBarcode(barcode);
        if (productInfo) {
            document.getElementById('scanned-product-name').value = productInfo.name;
            document.getElementById('scanned-product-category').value = productInfo.category;
            document.getElementById('scanned-product-price').value = productInfo.price || '';
        } else {
            document.getElementById('scanned-product-name').value = '';
            document.getElementById('scanned-product-category').value = '';
            document.getElementById('scanned-product-price').value = '';
        }
        
        modal.style.display = 'block';
        
        // Add event listener for form submission
        const form = document.getElementById('scan-unclassified-form');
        if (form) {
            form.addEventListener('submit', handleAddScannedUnclassified);
        }
    }
}

// Detect product from barcode (simulated database lookup)
function detectProductFromBarcode(barcode) {
    // This is a simulated function that would normally connect to a barcode database
    // For now, we'll use some basic patterns
    
    const barcodeLookup = {
        '1234567890123': { name: 'Special Candy', category: 'Food & Beverages', price: 50.00 },
        '9876543210987': { name: 'Local Soap', category: 'Personal Care', price: 120.00 },
        '4567890123456': { name: 'Imported Chocolate', category: 'Food & Beverages', price: 200.00 },
        '7890123456789': { name: 'Hand Sanitizer', category: 'Personal Care', price: 150.00 },
        '2345678901234': { name: 'Notebook', category: 'Stationery', price: 80.00 },
        '3456789012345': { name: 'Battery Pack', category: 'Electronics', price: 450.00 },
        '5678901234567': { name: 'Water Bottle', category: 'Household', price: 180.00 }
    };
    
    // Check if we have this barcode in our lookup
    if (barcodeLookup[barcode]) {
        return barcodeLookup[barcode];
    }
    
    // Try to detect based on barcode patterns
    if (barcode.startsWith('0') || barcode.startsWith('1')) {
        return { name: 'Food Item', category: 'Food & Beverages', price: 100.00 };
    } else if (barcode.startsWith('2') || barcode.startsWith('3')) {
        return { name: 'Household Item', category: 'Household', price: 150.00 };
    } else if (barcode.startsWith('4') || barcode.startsWith('5')) {
        return { name: 'Personal Care Item', category: 'Personal Care', price: 120.00 };
    } else if (barcode.startsWith('6') || barcode.startsWith('7')) {
        return { name: 'Electronics Item', category: 'Electronics', price: 300.00 };
    } else if (barcode.startsWith('8') || barcode.startsWith('9')) {
        return { name: 'Stationery Item', category: 'Stationery', price: 75.00 };
    }
    
    return null;
}

// Handle add scanned unclassified product
function handleAddScannedUnclassified(e) {
    e.preventDefault();
    
    const barcode = document.getElementById('scanned-barcode-input').value;
    const name = document.getElementById('scanned-product-name').value.trim();
    const price = parseFloat(document.getElementById('scanned-product-price').value);
    const category = document.getElementById('scanned-product-category').value;
    const description = document.getElementById('scanned-product-description').value.trim();
    const addToInventory = document.getElementById('add-to-inventory')?.checked || false;
    
    if (!name || isNaN(price) || price <= 0) {
        showNotification('Please enter valid product name and price', 'error');
        return;
    }
    
    // Check if product already exists in unclassified
    let unclassifiedProduct = appState.unclassifiedProducts.find(p => p.barcode === barcode);
    
    if (unclassifiedProduct) {
        // Update existing unclassified product
        unclassifiedProduct.timesScanned += 1;
        unclassifiedProduct.price = price;
        unclassifiedProduct.category = category || unclassifiedProduct.category;
        unclassifiedProduct.description = description || unclassifiedProduct.description;
    } else {
        // Create new unclassified product
        const newUnclassified = {
            id: appState.unclassifiedProducts.length > 0 ? 
                Math.max(...appState.unclassifiedProducts.map(p => p.id)) + 1 : 1,
            barcode: barcode,
            name: name,
            price: price,
            category: category || 'Uncategorized',
            description: description,
            cashierId: appState.currentUser.username === 'admin' ? 0 : 
                      appState.cashiers.find(c => c.username === appState.currentUser.username)?.id || 0,
            cashierName: appState.currentUser.name,
            cashierUsername: appState.currentUser.username,
            dateAdded: new Date(),
            timesScanned: 1,
            status: 'pending',
            suggestedCategory: category || 'Other'
        };
        appState.unclassifiedProducts.push(newUnclassified);
        unclassifiedProduct = newUnclassified;
    }
    
    // Add to cart
    addUnclassifiedToCart(unclassifiedProduct);
    
    // If admin and selected to add to inventory, also add to main products
    if (addToInventory && appState.currentRole === 'admin') {
        addUnclassifiedToMainInventory(unclassifiedProduct);
    }
    
    // Close modal
    document.getElementById('scan-unclassified-modal').style.display = 'none';
    
    // Reset form
    document.getElementById('scan-unclassified-form').reset();
    
    showNotification(`${name} added as unclassified product`, 'success');
    
    // Update unclassified products list
    loadUnclassifiedProducts();
}

// Add unclassified product to cart
function addUnclassifiedToCart(unclassifiedProduct) {
    const vatAmount = calculateVATFromInclusivePrice(unclassifiedProduct.price);
    
    // Check if already in cart
    const existing = appState.cart.find(item => item.barcode === unclassifiedProduct.barcode && item.isUnclassified);
    if (existing) {
        existing.quantity++;
        existing.totalVat = existing.quantity * vatAmount;
    } else {
        appState.cart.push({
            id: `unclassified_${unclassifiedProduct.id}`,
            barcode: unclassifiedProduct.barcode,
            name: unclassifiedProduct.name + ' (Unclassified)',
            price: unclassifiedProduct.price,
            category: unclassifiedProduct.category,
            quantity: 1,
            vatAmount: vatAmount,
            totalVat: vatAmount,
            isUnclassified: true,
            unclassifiedId: unclassifiedProduct.id
        });
    }
    updateCartDisplay();
}

// Add unclassified product to main inventory
function addUnclassifiedToMainInventory(unclassifiedProduct) {
    // Check if product already exists in main inventory
    const existingProduct = appState.products.find(p => p.barcode === unclassifiedProduct.barcode);
    
    if (!existingProduct) {
        const newProduct = {
            id: appState.products.length > 0 ? Math.max(...appState.products.map(p => p.id)) + 1 : 1,
            barcode: unclassifiedProduct.barcode,
            name: unclassifiedProduct.name,
            category: unclassifiedProduct.category || unclassifiedProduct.suggestedCategory || 'Other',
            price: unclassifiedProduct.price,
            stock: 10, // Default stock
            description: unclassifiedProduct.description || '',
            lowStockThreshold: appState.systemSettings.lowStockThreshold,
            addedBy: appState.currentUser.name,
            status: 'In Stock',
            addedFromUnclassified: true,
            unclassifiedId: unclassifiedProduct.id
        };
        appState.products.push(newProduct);
        
        // Update unclassified product status
        unclassifiedProduct.status = 'added_to_inventory';
        
        showNotification(`${unclassifiedProduct.name} added to main inventory`, 'success');
        loadProducts();
    }
}

// Add to cart with VAT calculation
function addToCart(product) {
    if (product.stock <= 0) {
        showNotification('Product out of stock', 'error');
        return;
    }
    
    // Calculate VAT for this product
    const vatAmount = calculateVATFromInclusivePrice(product.price);
    
    const existing = appState.cart.find(item => item.id === product.id && !item.isUnclassified);
    if (existing) {
        existing.quantity++;
        existing.totalVat = existing.quantity * vatAmount;
    } else {
        appState.cart.push({ 
            ...product, 
            quantity: 1,
            vatAmount: vatAmount,
            totalVat: vatAmount,
            isUnclassified: false
        });
    }
    updateCartDisplay();
}

// Update cart display with VAT
function updateCartDisplay() {
    if (appState.cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>No items in cart. Scan or add products to begin.</p>
            </div>
        `;
    } else {
        cartItemsContainer.innerHTML = appState.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <small>${item.isUnclassified ? 'Unclassified - ' : ''}VAT: KES ${item.vatAmount.toFixed(2)}</small>
                </div>
                <div class="cart-item-qty">
                    <button onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', 1)">+</button>
                </div>
                <div class="cart-item-price">
                    KES ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button class="btn-remove" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    const itemCount = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalVat = appState.cart.reduce((sum, item) => sum + (item.totalVat || 0), 0);
    
    cartCount.textContent = itemCount;
    cartTotal.textContent = `KES ${subtotal.toFixed(2)}`;
    checkoutTotal.textContent = subtotal.toFixed(2);
}

// Update quantity
function updateQuantity(productId, change) {
    const item = appState.cart.find(item => item.id === productId);
    if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity < 1) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            item.totalVat = newQuantity * item.vatAmount;
            updateCartDisplay();
        }
    }
}

// Remove from cart
function removeFromCart(id) {
    appState.cart = appState.cart.filter(item => item.id !== id);
    updateCartDisplay();
}

// Clear cart
function clearCart() {
    if (appState.cart.length === 0) {
        showNotification('Cart is already empty', 'info');
        return;
    }
    
    if (confirm('Clear all items from cart?')) {
        appState.cart = [];
        updateCartDisplay();
        showNotification('Cart cleared', 'success');
    }
}

// Open checkout modal
function openCheckoutModal() {
    if (appState.cart.length === 0) {
        showNotification('Cart is empty', 'error');
        return;
    }

    const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalVat = appState.cart.reduce((sum, item) => sum + (item.totalVat || 0), 0);
    const total = subtotal; // Total is same as subtotal since price includes VAT

    checkoutItemsCount.textContent = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    checkoutSubtotal.textContent = `KES ${subtotal.toFixed(2)}`;
    checkoutTax.textContent = `KES ${totalVat.toFixed(2)}`;
    checkoutTotalAmount.textContent = `KES ${total.toFixed(2)}`;

    // Reset payment fields
    cashAmount.value = '';
    changeAmount.textContent = 'KES 0.00';
    changeAmount.style.color = '#15803d';
    
    checkoutModal.style.display = 'block';
}

// Handle payment method change
function handlePaymentMethodChange(e) {
    const method = e.target.value;
    cashPaymentDetails.style.display = method === 'cash' ? 'block' : 'none';
    // REMOVED: M-Pesa payment details display since we're removing the input fields
    mpesaPaymentDetails.style.display = 'none';
}

// Handle confirm checkout - UPDATED TO REMOVE M-PESA VALIDATION
function handleConfirmCheckout() {
    const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalVat = appState.cart.reduce((sum, item) => sum + (item.totalVat || 0), 0);
    const total = subtotal;

    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    let cashReceived = 0;
    let changeGiven = 0;

    // Validate payment details
    if (paymentMethod === 'cash') {
        cashReceived = parseFloat(cashAmount.value);
        if (isNaN(cashReceived) || cashReceived < total) {
            showNotification(`Insufficient amount received. Total is KES ${total.toFixed(2)}`, 'error');
            return;
        }
        changeGiven = cashReceived - total;
    } 
    // REMOVED: M-Pesa validation since we're removing the input fields
    // M-Pesa payments will be accepted without phone number or transaction code

    // Record sale
    const saleId = appState.sales.length > 0 ? Math.max(...appState.sales.map(s => s.id)) + 1 : 1001;
    
    // Prepare items for sale record
    const saleItems = appState.cart.map(item => ({ 
        productId: item.isUnclassified ? `unclassified_${item.unclassifiedId}` : item.id, 
        barcode: item.barcode,
        name: item.name, 
        quantity: item.quantity, 
        price: item.price,
        vatAmount: item.vatAmount,
        isUnclassified: item.isUnclassified || false
    }));
    
    const sale = {
        id: saleId,
        cashierId: appState.currentUser.username === 'admin' ? 0 : 
                   appState.cashiers.find(c => c.username === appState.currentUser.username)?.id || 0,
        cashierName: appState.currentUser.name,
        cashierUsername: appState.currentUser.username,
        items: saleItems,
        subtotal: subtotal,
        totalVat: totalVat,
        totalAmount: total,
        paymentMethod: paymentMethod,
        cashReceived: cashReceived,
        changeGiven: changeGiven,
        // REMOVED: mpesaNumber and transactionCode fields
        timestamp: new Date()
    };
    appState.sales.push(sale);

    // Update stock for regular products
    appState.cart.forEach(cartItem => {
        if (!cartItem.isUnclassified) {
            const product = appState.products.find(p => p.id === cartItem.id);
            if (product) {
                product.stock -= cartItem.quantity;
                if (product.stock < product.lowStockThreshold) {
                    product.status = 'Low Stock';
                } else if (product.stock <= 0) {
                    product.status = 'Out of Stock';
                }
            }
        }
    });

    // Update cashier sales
    if (appState.currentRole === 'cashier') {
        const cashier = appState.cashiers.find(c => c.username === appState.currentUser.username);
        if (cashier) {
            cashier.totalSales += total;
            cashier.todaySales += total;
            cashier.todayTransactions += 1;
        }
    }

    // Clear cart
    const cartCopy = [...appState.cart];
    appState.cart = [];
    updateCartDisplay();

    // Close checkout modal
    checkoutModal.style.display = 'none';

    // Reset payment fields
    cashAmount.value = '';
    
    // Show receipt and print
    showReceipt(sale);
    
    // Auto-print receipt
    setTimeout(() => {
        printReceipt();
    }, 1000);

    showNotification('Sale completed successfully', 'success');

    // Reload relevant data
    loadDashboardData();
    loadSalesReport();
    loadProducts();
    loadUnclassifiedProducts();
}

// Show receipt with VAT details - UPDATED TO REMOVE M-PESA DETAILS
function showReceipt(sale) {
    const receiptHTML = `
        <div class="receipt" id="printable-receipt">
            <div class="receipt-header">
                <h3>${appState.systemSettings.systemName}</h3>
                <p>Admin's Professional Business Management</p>
                <p>Receipt #${sale.id}</p>
            </div>
            <div class="receipt-details">
                <p><strong>Date:</strong> ${sale.timestamp.toLocaleString()}</p>
                <p><strong>Cashier:</strong> ${sale.cashierName}</p>
            </div>
            <div class="receipt-items">
                <table>
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${sale.items.map(item => `
                            <tr>
                                <td>${item.name}${item.isUnclassified ? ' (Unclassified)' : ''}</td>
                                <td>${item.quantity}</td>
                                <td>KES ${item.price.toFixed(2)}</td>
                                <td>KES ${(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div class="receipt-totals">
                <div class="receipt-total-row">
                    <span>Subtotal (Incl. VAT):</span>
                    <span>KES ${sale.subtotal.toFixed(2)}</span>
                </div>
                <div class="receipt-total-row">
                    <span>Total VAT (${appState.systemSettings.vatRate}%):</span>
                    <span>KES ${sale.totalVat.toFixed(2)}</span>
                </div>
                <div class="receipt-total-row total">
                    <span>Total Amount:</span>
                    <span>KES ${sale.totalAmount.toFixed(2)}</span>
                </div>
            </div>
            <div class="receipt-payment">
                <p><strong>Payment Method:</strong> ${sale.paymentMethod.toUpperCase()}</p>
                ${sale.paymentMethod === 'cash' ? `
                    <p><strong>Cash Received:</strong> KES ${sale.cashReceived.toFixed(2)}</p>
                    <p><strong>Change Given:</strong> KES ${sale.changeGiven.toFixed(2)}</p>
                ` : ''}
                ${sale.paymentMethod === 'mpesa' ? `
                    <p><strong>Payment:</strong> M-Pesa payment confirmed</p>
                ` : ''}
            </div>
            <div class="receipt-footer">
                <p>${appState.systemSettings.receiptFooter}</p>
                <p>Items are inclusive of ${appState.systemSettings.vatRate}% VAT</p>
                <p>${sale.timestamp.toLocaleDateString()} ${sale.timestamp.toLocaleTimeString()}</p>
            </div>
        </div>
    `;
    
    receiptContent.innerHTML = receiptHTML;
    receiptModal.style.display = 'block';
}

// Print receipt
function printReceipt() {
    const printWindow = window.open('', '_blank');
    const receiptContent = document.getElementById('printable-receipt').outerHTML;
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Receipt #${appState.sales[appState.sales.length - 1].id}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
                .receipt { width: 80mm; margin: 0 auto; }
                .receipt-header { text-align: center; margin-bottom: 15px; }
                .receipt-header h3 { margin: 5px 0; font-size: 18px; }
                .receipt-details { margin: 10px 0; }
                .receipt-items table { width: 100%; border-collapse: collapse; margin: 10px 0; }
                .receipt-items th, .receipt-items td { padding: 5px; border-bottom: 1px solid #ddd; }
                .receipt-items th { text-align: left; font-weight: bold; }
                .receipt-totals { margin: 15px 0; border-top: 2px solid #000; padding-top: 10px; }
                .receipt-total-row { display: flex; justify-content: space-between; margin: 5px 0; }
                .receipt-total-row.total { font-weight: bold; font-size: 18px; }
                .receipt-payment { margin: 15px 0; }
                .receipt-footer { text-align: center; margin-top: 20px; font-size: 12px; }
                @media print {
                    body { margin: 0; padding: 10px; }
                }
            </style>
        </head>
        <body>
            ${receiptContent}
            <script>
                window.onload = function() {
                    window.print();
                    setTimeout(function() {
                        window.close();
                    }, 500);
                }
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Products Event Listeners
function setupProductsEventListeners() {
    addProductBtn.addEventListener('click', openAddProductModal);
    if (importDataBtn) {
        importDataBtn.addEventListener('click', openImportModal);
    }
    productSearch.addEventListener('input', filterProducts);
}

// Load products with VAT information
function loadProducts() {
    productsTableBody.innerHTML = appState.products.map(product => {
        const vatAmount = calculateVATFromInclusivePrice(product.price);
        
        return `
            <tr>
                <td>${product.barcode}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>KES ${product.price.toFixed(2)}</td>
                <td>KES ${vatAmount.toFixed(2)}</td>
                <td>${product.stock}</td>
                <td><span class="status-${product.status.toLowerCase().replace(' ', '-')}">${product.status}</span></td>
                <td>${product.addedBy}</td>
                <td>
                    <button class="btn-small btn-edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-small btn-delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Filter products
function filterProducts() {
    const search = productSearch.value.toLowerCase();
    const filtered = appState.products.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.barcode.includes(search) ||
        p.category.toLowerCase().includes(search)
    );
    
    productsTableBody.innerHTML = filtered.map(product => {
        const vatAmount = calculateVATFromInclusivePrice(product.price);
        
        return `
            <tr>
                <td>${product.barcode}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>KES ${product.price.toFixed(2)}</td>
                <td>KES ${vatAmount.toFixed(2)}</td>
                <td>${product.stock}</td>
                <td><span class="status-${product.status.toLowerCase().replace(' ', '-')}">${product.status}</span></td>
                <td>${product.addedBy}</td>
                <td>
                    <button class="btn-small btn-edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-small btn-delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Open add product modal
function openAddProductModal() {
    const modal = document.getElementById('add-product-modal');
    if (modal) {
        modal.style.display = 'block';
        
        // Populate category dropdown with current categories
        const categorySelect = document.getElementById('product-category');
        if (categorySelect) {
            categorySelect.innerHTML = '<option value="">Select Category</option>' +
                appState.productCategories.map(cat => 
                    `<option value="${cat}">${cat}</option>`
                ).join('');
        }
        
        // Populate categories list
        const categoriesList = document.getElementById('categories-list-container');
        if (categoriesList) {
            categoriesList.innerHTML = appState.productCategories.map(cat => `
                <div class="category-item" style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-bottom: 1px solid #f3f4f6;">
                    <span>${cat}</span>
                    ${cat !== "Other" ? `<button class="btn-small btn-delete" onclick="removeCategory('${cat}')" style="padding: 4px 8px; font-size: 12px;">
                        <i class="fas fa-trash"></i> Remove
                    </button>` : ''}
                </div>
            `).join('');
        }
        
        // Add event listener for adding category
        const addCategoryBtn = document.getElementById('add-category-btn');
        if (addCategoryBtn) {
            addCategoryBtn.addEventListener('click', addNewCategory);
        }
        
        // Add event listener for form submission
        const form = document.getElementById('add-product-form');
        if (form) {
            form.addEventListener('submit', handleAddProduct);
        }
    }
}

// Handle add product form submission
function handleAddProduct(e) {
    e.preventDefault();
    
    const productName = document.getElementById('product-name').value.trim();
    const barcode = document.getElementById('product-barcode').value.trim();
    const category = document.getElementById('product-category').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value);
    const description = document.getElementById('product-description').value.trim();
    
    if (!productName || !barcode || !category || !price || !stock) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Check if barcode already exists
    if (appState.products.some(p => p.barcode === barcode)) {
        showNotification('Product with this barcode already exists', 'error');
        return;
    }
    
    const newProduct = {
        id: appState.products.length > 0 ? Math.max(...appState.products.map(p => p.id)) + 1 : 1,
        barcode: barcode,
        name: productName,
        category: category,
        price: price,
        stock: stock,
        description: description,
        lowStockThreshold: appState.systemSettings.lowStockThreshold,
        addedBy: appState.currentUser.name,
        status: stock > appState.systemSettings.lowStockThreshold ? 'In Stock' : stock > 0 ? 'Low Stock' : 'Out of Stock'
    };
    
    appState.products.push(newProduct);
    loadProducts();
    
    // Close modal
    document.getElementById('add-product-modal').style.display = 'none';
    
    // Reset form
    document.getElementById('add-product-form').reset();
    
    showNotification(`Product "${productName}" added successfully`, 'success');
}

// Add new category
function addNewCategory() {
    const newCategoryInput = document.getElementById('new-category');
    const newCategory = newCategoryInput.value.trim();
    
    if (!newCategory) {
        showNotification('Please enter a category name', 'error');
        return;
    }
    
    if (appState.productCategories.includes(newCategory)) {
        showNotification('Category already exists', 'warning');
        return;
    }
    
    appState.productCategories.push(newCategory);
    newCategoryInput.value = '';
    
    // Update category dropdown in modal
    const categorySelect = document.getElementById('product-category');
    categorySelect.innerHTML = '<option value="">Select Category</option>' +
        appState.productCategories.map(cat => 
            `<option value="${cat}">${cat}</option>`
        ).join('');
    
    // Update categories list
    const categoriesList = document.getElementById('categories-list-container');
    categoriesList.innerHTML = appState.productCategories.map(cat => `
        <div class="category-item" style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-bottom: 1px solid #f3f4f6;">
            <span>${cat}</span>
            ${cat !== "Other" ? `<button class="btn-small btn-delete" onclick="removeCategory('${cat}')" style="padding: 4px 8px; font-size: 12px;">
                <i class="fas fa-trash"></i> Remove
            </button>` : ''}
        </div>
    `).join('');
    
    showNotification(`Category "${newCategory}" added successfully`, 'success');
}

// Remove category
function removeCategory(categoryName) {
    if (categoryName === "Other") {
        showNotification('Cannot remove "Other" category', 'error');
        return;
    }
    
    if (confirm(`Are you sure you want to remove the category "${categoryName}"? Products in this category will be moved to "Other".`)) {
        // Move products to "Other" category
        appState.products.forEach(product => {
            if (product.category === categoryName) {
                product.category = "Other";
            }
        });
        
        // Remove category from list
        appState.productCategories = appState.productCategories.filter(cat => cat !== categoryName);
        
        // Update UI
        const categorySelect = document.getElementById('product-category');
        categorySelect.innerHTML = '<option value="">Select Category</option>' +
            appState.productCategories.map(cat => 
                `<option value="${cat}">${cat}</option>`
            ).join('');
        
        const categoriesList = document.getElementById('categories-list-container');
        categoriesList.innerHTML = appState.productCategories.map(cat => `
            <div class="category-item" style="display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; border-bottom: 1px solid #f3f4f6;">
                <span>${cat}</span>
                ${cat !== "Other" ? `<button class="btn-small btn-delete" onclick="removeCategory('${cat}')" style="padding: 4px 8px; font-size: 12px;">
                    <i class="fas fa-trash"></i> Remove
                </button>` : ''}
            </div>
        `).join('');
        
        loadProducts();
        showNotification(`Category "${categoryName}" removed. Products moved to "Other".`, 'success');
    }
}

// Setup category management
function setupCategoryManagement() {
    // This function is called from DOMContentLoaded
}

// Edit product
function editProduct(id) {
    const product = appState.products.find(p => p.id === id);
    if (!product) return;
    
    // For now, just show notification
    showNotification(`Editing product: ${product.name}`, 'info');
}

// Delete product
function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        appState.products = appState.products.filter(p => p.id !== id);
        loadProducts();
        showNotification('Product deleted successfully', 'success');
    }
}

// Sales Event Listeners
function setupSalesEventListeners() {
    generateReportBtn.addEventListener('click', generateSalesReport);
    reportPeriod.addEventListener('change', toggleCustomRange);
    exportOptions.addEventListener('click', handleExport);
}

// Toggle custom date range
function toggleCustomRange() {
    customDateRange.style.display = reportPeriod.value === 'custom' ? 'block' : 'none';
}

// Load sales report
function loadSalesReport() {
    generateSalesReport();
}

// Generate sales report with VAT
function generateSalesReport() {
    let filteredSales = appState.sales;
    const period = reportPeriod.value;
    
    const now = new Date();
    let start, end;
    
    if (period === 'today') {
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
    } else if (period === 'yesterday') {
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        start = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());
        end = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 23, 59, 59, 999);
    } else if (period === 'week') {
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        start = weekAgo;
        end = now;
    } else if (period === 'month') {
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    } else if (period === 'custom') {
        start = new Date(dateFrom.value);
        end = new Date(dateTo.value);
    }
    
    if (start && end) {
        filteredSales = appState.sales.filter(s => s.timestamp >= start && s.timestamp <= end);
    }
    
    salesReportBody.innerHTML = filteredSales.map(sale => `
        <tr>
            <td>${sale.id}</td>
            <td>${sale.timestamp.toLocaleString()}</td>
            <td>${sale.cashierName}</td>
            <td>${sale.items.map(item => `${item.name}${item.isUnclassified ? ' (U)' : ''} x${item.quantity}`).join(', ')}</td>
            <td>KES ${sale.totalAmount.toFixed(2)}</td>
            <td>KES ${sale.totalVat.toFixed(2)}</td>
            <td>${sale.paymentMethod.toUpperCase()}</td>
        </tr>
    `).join('');
    
    const totalSales = filteredSales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const totalVAT = filteredSales.reduce((sum, sale) => sum + sale.totalVat, 0);
    const transactionCount = filteredSales.length;
    
    reportSummary.innerHTML = `
        <div class="report-summary-cards">
            <div class="summary-card">
                <h4>Total Sales</h4>
                <p>KES ${totalSales.toFixed(2)}</p>
            </div>
            <div class="summary-card">
                <h4>Total VAT</h4>
                <p>KES ${totalVAT.toFixed(2)}</p>
            </div>
            <div class="summary-card">
                <h4>Transactions</h4>
                <p>${transactionCount}</p>
            </div>
        </div>
    `;
    
    // Generate additional charts
    generateSalesCharts(filteredSales);
}

// Generate sales charts
function generateSalesCharts(filteredSales) {
    // Sales bar chart (last 7 days)
    const last7Days = Array.from({length: 7}, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toLocaleDateString('en-US', { weekday: 'short' });
    }).reverse();
    
    const dailySales = Array(7).fill(0);
    filteredSales.forEach(sale => {
        const dayIndex = Math.floor((new Date() - sale.timestamp) / (1000 * 60 * 60 * 24));
        if (dayIndex >= 0 && dayIndex < 7) {
            dailySales[6 - dayIndex] += sale.totalAmount;
        }
    });
    
    if (salesBarChartCtx) {
        if (window.salesBarChart) {
            window.salesBarChart.destroy();
        }
        window.salesBarChart = new Chart(salesBarChartCtx, {
            type: 'bar',
            data: {
                labels: last7Days,
                datasets: [{
                    label: 'Daily Sales (KES)',
                    data: dailySales,
                    backgroundColor: 'rgba(59, 130, 246, 0.5)',
                    borderColor: 'rgb(59, 130, 246)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: value => 'KES ' + value
                        }
                    }
                }
            }
        });
    }
    
    // Sales histogram
    const salesRanges = ['0-500', '501-1000', '1001-2000', '2001-5000', '5000+'];
    const salesCount = Array(5).fill(0);
    
    filteredSales.forEach(sale => {
        const amount = sale.totalAmount;
        if (amount <= 500) salesCount[0]++;
        else if (amount <= 1000) salesCount[1]++;
        else if (amount <= 2000) salesCount[2]++;
        else if (amount <= 5000) salesCount[3]++;
        else salesCount[4]++;
    });
    
    if (salesHistogramCtx) {
        if (window.salesHistogram) {
            window.salesHistogram.destroy();
        }
        window.salesHistogram = new Chart(salesHistogramCtx, {
            type: 'bar',
            data: {
                labels: salesRanges,
                datasets: [{
                    label: 'Number of Transactions',
                    data: salesCount,
                    backgroundColor: 'rgba(16, 185, 129, 0.5)',
                    borderColor: 'rgb(16, 185, 129)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0
                        }
                    }
                }
            }
        });
    }
}

// Handle export
function handleExport(e) {
    if (e.target.classList.contains('export-option')) {
        const type = e.target.getAttribute('data-type');
        const data = appState.sales.map(sale => ({
            'Receipt No': sale.id,
            'Date': sale.timestamp.toLocaleDateString(),
            'Time': sale.timestamp.toLocaleTimeString(),
            'Cashier': sale.cashierName,
            'Items': sale.items.map(item => `${item.name}${item.isUnclassified ? ' (U)' : ''} x${item.quantity}`).join(', '),
            'Subtotal': sale.subtotal,
            'VAT': sale.totalVat,
            'Total': sale.totalAmount,
            'Payment Method': sale.paymentMethod,
            'Cash Received': sale.cashReceived || '',
            'Change Given': sale.changeGiven || '',
            // REMOVED: M-Pesa fields from export
        }));
        
        if (type === 'pdf') {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            doc.text('Sales Report', 10, 10);
            let y = 20;
            data.forEach((sale, i) => {
                if (y > 280) {
                    doc.addPage();
                    y = 20;
                }
                doc.text(`${sale['Receipt No']}: KES ${sale.Total} (VAT: KES ${sale.VAT})`, 10, y);
                y += 10;
            });
            doc.save('sales-report.pdf');
        } else if (type === 'excel') {
            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Sales Report');
            XLSX.writeFile(wb, 'sales-report.xlsx');
        } else if (type === 'csv') {
            let csv = Object.keys(data[0]).join(',') + '\n';
            data.forEach(sale => {
                csv += Object.values(sale).map(val => `"${val}"`).join(',') + '\n';
            });
            const blob = new Blob([csv], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'sales-report.csv';
            a.click();
        }
    }
}

// Setup modal event listeners
function setupModalEventListeners() {
    // Close modal buttons
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            let modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close receipt button
    closeReceiptBtn.addEventListener('click', function(e) {
        e.preventDefault();
        receiptModal.style.display = 'none';
    });
    
    // Print receipt button
    printReceiptBtn.addEventListener('click', function(e) {
        e.preventDefault();
        printReceipt();
    });
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
}

// Load dashboard data
function loadDashboardData() {
    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const todayEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999);

    const todaySales = appState.sales.filter(s => s.timestamp >= todayStart && s.timestamp <= todayEnd);
    const totalSalesAmount = todaySales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const totalTransactions = todaySales.length;

    document.getElementById('total-sales').textContent = `KES ${totalSalesAmount.toFixed(2)}`;
    document.getElementById('total-transactions').textContent = totalTransactions;

    // Low stock items
    const lowStockItems = appState.products.filter(p => p.stock < p.lowStockThreshold || p.stock < appState.systemSettings.lowStockThreshold);
    document.getElementById('low-stock-items').textContent = lowStockItems.length;
    lowStockList.innerHTML = lowStockItems.map(item => `
        <div class="alert-item">
            <div class="alert-product">
                <i class="fas fa-exclamation-circle"></i>
                <div>
                    <strong>${item.name}</strong>
                    <small>${item.category}</small>
                </div>
            </div>
            <span class="alert-stock">${item.stock} left</span>
        </div>
    `).join('');

    // Active cashiers
    const activeCashiers = appState.cashiers.filter(c => c.isActive).length;
    document.getElementById('active-cashiers').textContent = activeCashiers;

    // Recent transactions
    const recentTransactions = appState.sales.slice(-5).reverse();
    document.getElementById('recent-transactions').innerHTML = recentTransactions.map(sale => `
        <tr>
            <td>${sale.id}</td>
            <td>${sale.cashierName}</td>
            <td>${sale.items.map(item => `${item.name}${item.isUnclassified ? ' (U)' : ''} x${item.quantity}`).join(', ')}</td>
            <td>KES ${sale.totalAmount.toFixed(2)}</td>
            <td>${sale.timestamp.toLocaleTimeString()}</td>
        </tr>
    `).join('');

    // Sales trend chart
    generateSalesTrendChart();
}

// Generate sales trend chart
function generateSalesTrendChart() {
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const dates = [];
    const salesData = [];
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toLocaleDateString('en-US', { weekday: 'short' });
        dates.push(dateStr);
        
        const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const dayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
        
        const daySales = appState.sales.filter(s => s.timestamp >= dayStart && s.timestamp <= dayEnd);
        const dayTotal = daySales.reduce((sum, sale) => sum + sale.totalAmount, 0);
        salesData.push(dayTotal);
    }

    // Destroy existing chart if it exists
    if (window.salesChart) {
        window.salesChart.destroy();
    }

    window.salesChart = new Chart(salesChartCtx, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [{
                label: 'Daily Sales (KES)',
                data: salesData,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'KES ' + value;
                        }
                    }
                }
            }
        }
    });
}

// Load cashiers with password display
function loadCashiers() {
    if (appState.currentRole !== 'admin') return;
    
    const usersTableBody = document.getElementById('users-table-body');
    if (!usersTableBody) return;
    
    // Get all users (cashiers + managers + admin)
    const allUsers = [
        ...appState.cashiers.map(user => ({ ...user, type: 'cashier' })),
        ...appState.managers.map(user => ({ ...user, type: 'manager' }))
    ];
    
    // Add admin user
    allUsers.push({
        id: 0,
        name: 'Admin',
        username: 'admin',
        password: appState.admin.password,
        email: 'admin@minisupermarket.com',
        role: 'admin',
        totalSales: appState.sales.reduce((sum, sale) => sum + sale.totalAmount, 0),
        todaySales: appState.sales
            .filter(s => {
                const today = new Date();
                const saleDate = new Date(s.timestamp);
                return saleDate.getDate() === today.getDate() && 
                       saleDate.getMonth() === today.getMonth() && 
                       saleDate.getFullYear() === today.getFullYear();
            })
            .reduce((sum, sale) => sum + sale.totalAmount, 0),
        todayTransactions: appState.sales
            .filter(s => {
                const today = new Date();
                const saleDate = new Date(s.timestamp);
                return saleDate.getDate() === today.getDate() && 
                       saleDate.getMonth() === today.getMonth() && 
                       saleDate.getFullYear() === today.getFullYear();
            }).length,
        isActive: true,
        lastLogin: new Date().toLocaleString()
    });
    
    usersTableBody.innerHTML = allUsers.map(user => {
        const statusClass = user.isActive ? 'status-in-stock' : 'status-out-of-stock';
        const statusText = user.isActive ? 'Active' : 'Inactive';
        const roleText = user.role === 'admin' ? 'Admin' : 
                        user.role === 'manager' ? 'Sales Manager' : 'Cashier';
        
        return `
            <tr>
                <td>${user.id === 0 ? 'ADM001' : `CASH${user.id.toString().padStart(3, '0')}`}</td>
                <td>${user.name}</td>
                <td>${user.username}</td>
                <td>${roleText}</td>
                <td>
                    <div class="password-display">
                        <span class="password-text">${user.password}</span>
                    </div>
                </td>
                <td>KES ${(user.totalSales || 0).toFixed(2)}</td>
                <td>KES ${(user.todaySales || 0).toFixed(2)}</td>
                <td>${user.todayTransactions || 0}</td>
                <td><span class="${statusClass}">${statusText}</span></td>
                <td>${user.lastLogin || 'Never'}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button class="btn-small btn-view" onclick="viewUserActivities('${user.username}')" title="View Activities">
                            <i class="fas fa-history"></i> View Activities
                        </button>
                        <button class="btn-small btn-edit" onclick="resetUserPassword('${user.username}')" title="Reset Password">
                            <i class="fas fa-redo"></i>
                        </button>
                        ${user.username !== 'admin' ? `
                            <button class="btn-small btn-delete" onclick="deleteUser('${user.username}', '${user.role}')" title="Delete User">
                                <i class="fas fa-trash"></i>
                            </button>
                        ` : ''}
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Open Add User Modal
function openAddUserModal() {
    const modal = document.getElementById('add-user-modal');
    if (modal) {
        modal.style.display = 'block';
        
        // Generate initial password
        const passwordField = document.getElementById('new-user-password');
        if (passwordField) {
            passwordField.value = generatePassword();
        }
        
        // Add event listener for generate password button
        const generatePasswordBtn = document.getElementById('generate-password-btn');
        if (generatePasswordBtn) {
            generatePasswordBtn.addEventListener('click', function() {
                document.getElementById('new-user-password').value = generatePassword();
            });
        }
        
        // Add event listener for form submission
        const form = document.getElementById('add-user-form');
        if (form) {
            form.addEventListener('submit', handleAddUser);
        }
    }
}

// Handle add user form submission
function handleAddUser(e) {
    e.preventDefault();
    
    const name = document.getElementById('new-user-name').value.trim();
    const username = document.getElementById('new-user-username').value.trim();
    const role = document.getElementById('new-user-role').value;
    const password = document.getElementById('new-user-password').value;
    const email = document.getElementById('new-user-email').value.trim();
    const phone = document.getElementById('new-user-phone').value.trim();
    const status = document.getElementById('new-user-status').value;
    
    // Check if username already exists
    const allUsernames = [
        ...appState.cashiers.map(c => c.username),
        ...appState.managers.map(m => m.username),
        appState.admin.username
    ];
    
    if (allUsernames.includes(username)) {
        showNotification('Username already exists. Please choose a different one.', 'error');
        return;
    }
    
    const newUser = {
        id: role === 'cashier' ? appState.cashiers.length + 1 : appState.managers.length + 1,
        name: name,
        username: username,
        password: password,
        email: email || `${username}@minisupermarket.com`,
        phone: phone || 'Not provided',
        dateAdded: new Date().toISOString().split('T')[0],
        lastLogin: null,
        lastLogout: null,
        isActive: status === 'active',
        role: role
    };
    
    if (role === 'cashier') {
        newUser.totalSales = 0;
        newUser.todaySales = 0;
        newUser.todayTransactions = 0;
        newUser.activities = [];
        appState.cashiers.push(newUser);
    } else if (role === 'manager') {
        appState.managers.push(newUser);
    }
    
    loadCashiers();
    
    // Close modal
    document.getElementById('add-user-modal').style.display = 'none';
    
    // Reset form
    document.getElementById('add-user-form').reset();
    
    showNotification(`${name} (${role}) added successfully with password: ${password}`, 'success');
}

// Generate random password
function generatePassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 8; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

// Reset all passwords
function resetAllPasswords() {
    if (confirm('Reset all user passwords to new auto-generated passwords?')) {
        // Reset admin password
        appState.admin.password = generatePassword();
        
        // Reset cashier passwords
        appState.cashiers.forEach(cashier => {
            cashier.password = generatePassword();
        });
        
        // Reset manager passwords
        appState.managers.forEach(manager => {
            manager.password = generatePassword();
        });
        
        loadCashiers();
        showNotification('All passwords reset to new auto-generated passwords', 'success');
    }
}

// Reset user password
function resetUserPassword(username) {
    if (username === 'admin') {
        const newPassword = generatePassword();
        if (confirm(`Reset admin password to: ${newPassword}?`)) {
            appState.admin.password = newPassword;
            loadCashiers();
            showNotification(`Admin password reset to: ${newPassword}`, 'success');
        }
        return;
    }
    
    // Find user in cashiers or managers
    let user = appState.cashiers.find(c => c.username === username);
    let userType = 'cashier';
    
    if (!user) {
        user = appState.managers.find(m => m.username === username);
        userType = 'manager';
    }
    
    if (!user) return;
    
    const newPassword = generatePassword();
    user.password = newPassword;
    
    loadCashiers();
    showNotification(`Password for ${user.name} reset to: ${newPassword}`, 'success');
}

// Delete user
function deleteUser(username, role) {
    if (username === 'admin') {
        showNotification('Cannot delete admin account', 'error');
        return;
    }
    
    if (confirm(`Are you sure you want to delete this ${role}?`)) {
        if (role === 'cashier') {
            appState.cashiers = appState.cashiers.filter(c => c.username !== username);
        } else if (role === 'manager') {
            appState.managers = appState.managers.filter(m => m.username !== username);
        }
        
        loadCashiers();
        showNotification('User deleted successfully', 'success');
    }
}

// View user activities
function viewUserActivities(username) {
    const userActivities = appState.activityLogs.filter(log => log.username === username);
    const user = [...appState.cashiers, ...appState.managers].find(u => u.username === username) || 
                 (username === 'admin' ? { name: 'Admin', username: 'admin', role: 'admin' } : null);
    
    if (!user) return;
    
    // Calculate total hours
    const loginLogoutPairs = [];
    let currentLogin = null;
    
    userActivities.forEach(log => {
        if (log.action === 'login') {
            currentLogin = log.timestamp;
        } else if (log.action === 'logout' && currentLogin) {
            const duration = (log.timestamp - currentLogin) / (1000 * 60 * 60); // Convert to hours
            loginLogoutPairs.push({
                login: currentLogin,
                logout: log.timestamp,
                duration: duration
            });
            currentLogin = null;
        }
    });
    
    const totalHours = loginLogoutPairs.reduce((sum, pair) => sum + pair.duration, 0);
    
    const activityModal = document.getElementById('activity-modal');
    const activityContent = document.getElementById('activity-log-content');
    
    activityContent.innerHTML = `
        <div class="activity-log">
            <h4>${user.name} (${user.username})</h4>
            <p><strong>Role:</strong> ${user.role}</p>
            <p><strong>Total Hours:</strong> ${totalHours.toFixed(2)} hours</p>
            
            <div class="login-history">
                <h5>Login/Logout History</h5>
                ${loginLogoutPairs.length > 0 ? loginLogoutPairs.map((pair, index) => `
                    <div class="login-session">
                        <p><i class="fas fa-sign-in-alt"></i> Login: ${pair.login.toLocaleString()}</p>
                        <p><i class="fas fa-sign-out-alt"></i> Logout: ${pair.logout.toLocaleString()}</p>
                        <p><i class="fas fa-clock"></i> Duration: ${pair.duration.toFixed(2)} hours</p>
                    </div>
                `).join('') : '<p>No login/logout history available.</p>'}
            </div>
            
            <div class="other-activities">
                <h5>Other Activities</h5>
                ${userActivities.filter(log => log.action !== 'login' && log.action !== 'logout').length > 0 ? 
                    userActivities.filter(log => log.action !== 'login' && log.action !== 'logout').map(log => `
                        <div class="activity-item">
                            <p><i class="fas fa-check-circle"></i> ${log.action.toUpperCase()}: ${log.details || 'No details'}</p>
                            <p><small>${log.timestamp.toLocaleString()}</small></p>
                        </div>
                    `).join('') : '<p>No other activities recorded.</p>'
                }
            </div>
        </div>
    `;
    
    activityModal.style.display = 'block';
}

// Load customers
function loadCustomers() {
    if (appState.currentRole !== 'admin') return;
    
    const customersTableBody = document.getElementById('customers-table-body');
    if (!customersTableBody) return;
    
    customersTableBody.innerHTML = appState.customers.map(customer => {
        // Calculate customer purchases from sales
        const customerPurchases = appState.sales.filter(sale => sale.customerId === customer.id);
        const totalSpent = customerPurchases.reduce((sum, sale) => sum + sale.totalAmount, 0);
        const totalPurchases = customerPurchases.length;
        const lastPurchase = customerPurchases.length > 0 ? 
            new Date(Math.max(...customerPurchases.map(p => new Date(p.timestamp)))) : null;
        
        return `
            <tr>
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.phone}</td>
                <td>${customer.email || 'N/A'}</td>
                <td>KES ${totalSpent.toFixed(2)}</td>
                <td>${totalPurchases}</td>
                <td>${lastPurchase ? lastPurchase.toLocaleDateString() : 'No purchases'}</td>
                <td>
                    <button class="btn-small btn-view" onclick="viewCustomerPurchases(${customer.id})" title="View Purchases">
                        <i class="fas fa-shopping-bag"></i> View Purchases
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Filter customers
function filterCustomers() {
    const search = document.getElementById('customer-search').value.toLowerCase();
    const filtered = appState.customers.filter(c => 
        c.name.toLowerCase().includes(search) || 
        c.phone.includes(search) ||
        (c.email && c.email.toLowerCase().includes(search))
    );
    
    const customersTableBody = document.getElementById('customers-table-body');
    customersTableBody.innerHTML = filtered.map(customer => {
        const customerPurchases = appState.sales.filter(sale => sale.customerId === customer.id);
        const totalSpent = customerPurchases.reduce((sum, sale) => sum + sale.totalAmount, 0);
        const totalPurchases = customerPurchases.length;
        const lastPurchase = customerPurchases.length > 0 ? 
            new Date(Math.max(...customerPurchases.map(p => new Date(p.timestamp)))) : null;
        
        return `
            <tr>
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.phone}</td>
                <td>${customer.email || 'N/A'}</td>
                <td>KES ${totalSpent.toFixed(2)}</td>
                <td>${totalPurchases}</td>
                <td>${lastPurchase ? lastPurchase.toLocaleDateString() : 'No purchases'}</td>
                <td>
                    <button class="btn-small btn-view" onclick="viewCustomerPurchases(${customer.id})" title="View Purchases">
                        <i class="fas fa-shopping-bag"></i> View Purchases
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// View customer purchases
function viewCustomerPurchases(customerId) {
    const customer = appState.customers.find(c => c.id === customerId);
    if (!customer) return;
    
    const customerPurchases = appState.sales.filter(sale => sale.customerId === customerId);
    const totalSpent = customerPurchases.reduce((sum, sale) => sum + sale.totalAmount, 0);
    
    const modal = document.getElementById('customer-purchases-modal');
    const content = document.getElementById('customer-purchases-content');
    
    content.innerHTML = `
        <div class="customer-purchases">
            <h4>${customer.name} - Purchase History</h4>
            <p><strong>Phone:</strong> ${customer.phone}</p>
            <p><strong>Total Spent:</strong> KES ${totalSpent.toFixed(2)}</p>
            <p><strong>Total Purchases:</strong> ${customerPurchases.length}</p>
            
            <div class="purchases-list">
                <h5>Items Purchased:</h5>
                ${customerPurchases.length > 0 ? customerPurchases.map(purchase => `
                    <div class="purchase-item" style="margin-bottom: 20px; padding: 15px; border: 1px solid #e5e7eb; border-radius: 8px;">
                        <p><strong>Receipt #${purchase.id}</strong> - ${purchase.timestamp.toLocaleString()}</p>
                        <p><strong>Cashier:</strong> ${purchase.cashierName}</p>
                        <p><strong>Payment Method:</strong> ${purchase.paymentMethod.toUpperCase()}</p>
                        <p><strong>Total Amount:</strong> KES ${purchase.totalAmount.toFixed(2)}</p>
                        
                        <table style="width: 100%; margin-top: 10px; border-collapse: collapse;">
                            <thead>
                                <tr style="background-color: #f9fafb;">
                                    <th style="padding: 8px; text-align: left; border-bottom: 1px solid #e5e7eb;">Item</th>
                                    <th style="padding: 8px; text-align: left; border-bottom: 1px solid #e5e7eb;">Barcode</th>
                                    <th style="padding: 8px; text-align: left; border-bottom: 1px solid #e5e7eb;">Quantity</th>
                                    <th style="padding: 8px; text-align: left; border-bottom: 1px solid #e5e7eb;">Price (KES)</th>
                                    <th style="padding: 8px; text-align: left; border-bottom: 1px solid #e5e7eb;">Total (KES)</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${purchase.items.map(item => `
                                    <tr>
                                        <td style="padding: 8px; border-bottom: 1px solid #f3f4f6;">${item.name}${item.isUnclassified ? ' (Unclassified)' : ''}</td>
                                        <td style="padding: 8px; border-bottom: 1px solid #f3f4f6;">${item.barcode}</td>
                                        <td style="padding: 8px; border-bottom: 1px solid #f3f4f6;">${item.quantity}</td>
                                        <td style="padding: 8px; border-bottom: 1px solid #f3f4f6;">${item.price.toFixed(2)}</td>
                                        <td style="padding: 8px; border-bottom: 1px solid #f3f4f6;">${(item.price * item.quantity).toFixed(2)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `).join('') : '<p>No purchases found for this customer.</p>'
            }
        </div>
    `;
    
    modal.style.display = 'block';
}

// Open Add Customer Modal
function openAddCustomerModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-user-plus"></i> Add New Customer</h3>
                <span class="close-modal">&times;</span>
            </div>
            <div class="modal-body">
                <form id="add-customer-form">
                    <div class="form-group">
                        <label for="customer-name">Full Name *</label>
                        <input type="text" id="customer-name" required>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="customer-phone">Phone Number *</label>
                            <input type="tel" id="customer-phone" required pattern="[0-9]{10}" placeholder="07XXXXXXXX">
                        </div>
                        <div class="form-group">
                            <label for="customer-email">Email</label>
                            <input type="email" id="customer-email">
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="customer-address">Address</label>
                        <textarea id="customer-address" rows="2"></textarea>
                    </div>
                    
                    <div class="form-actions">
                        <button type="button" class="btn-secondary close-modal">Cancel</button>
                        <button type="submit" class="btn-primary">Add Customer</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Event listeners
    modal.querySelector('.close-modal').addEventListener('click', () => modal.remove());
    modal.querySelector('#add-customer-form').addEventListener('submit', (e) => {
        e.preventDefault();
        addNewCustomer(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Add new customer
function addNewCustomer(modal) {
    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    
    if (!name || !phone) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Check if customer with same phone already exists
    if (appState.customers.some(c => c.phone === phone)) {
        showNotification('Customer with this phone number already exists', 'error');
        return;
    }
    
    const newCustomer = {
        id: appState.customers.length > 0 ? Math.max(...appState.customers.map(c => c.id)) + 1 : 1,
        name: name,
        phone: phone,
        email: email,
        address: address,
        loyaltyPoints: 0,
        totalSpent: 0,
        totalPurchases: 0,
        lastPurchase: null,
        joinDate: new Date()
    };
    
    appState.customers.push(newCustomer);
    loadCustomers();
    
    modal.remove();
    showNotification(`Customer "${name}" added successfully`, 'success');
}

// Load unclassified products
function loadUnclassifiedProducts() {
    const tableBody = document.getElementById('unclassified-table-body');
    if (!tableBody) return;
    
    let filteredProducts = appState.unclassifiedProducts;
    
    // Filter by current user role
    if (appState.currentRole === 'cashier') {
        filteredProducts = filteredProducts.filter(product => 
            product.cashierUsername === appState.currentUser.username
        );
    }
    
    tableBody.innerHTML = filteredProducts.map(product => {
        const statusClass = product.status === 'added_to_inventory' ? 'status-in-stock' : 
                          product.status === 'pending' ? 'status-low-stock' : 'status-out-of-stock';
        const statusText = product.status === 'added_to_inventory' ? 'Added to Inventory' : 
                          product.status === 'pending' ? 'Pending' : 'Unknown';
        
        return `
            <tr>
                <td>${product.barcode}</td>
                <td>${product.name}</td>
                <td>KES ${product.price.toFixed(2)}</td>
                <td>${product.cashierName}</td>
                <td>${product.dateAdded.toLocaleDateString()}</td>
                <td>${product.timesScanned}</td>
                <td><span class="${statusClass}">${statusText}</span></td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button class="btn-small btn-view" onclick="viewUnclassifiedProduct(${product.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        ${appState.currentRole === 'admin' && product.status === 'pending' ? `
                            <button class="btn-small btn-edit" onclick="addToMainInventory(${product.id})" title="Add to Inventory">
                                <i class="fas fa-plus"></i>
                            </button>
                        ` : ''}
                        <button class="btn-small btn-delete" onclick="deleteUnclassifiedProduct(${product.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
    
    // Update system information
    if (document.getElementById('system-unclassified-count')) {
        document.getElementById('system-unclassified-count').textContent = appState.unclassifiedProducts.length;
    }
}

// Filter unclassified products
function filterUnclassifiedProducts() {
    const search = unclassifiedSearch.value.toLowerCase();
    let filteredProducts = appState.unclassifiedProducts;
    
    // Filter by current user role
    if (appState.currentRole === 'cashier') {
        filteredProducts = filteredProducts.filter(product => 
            product.cashierUsername === appState.currentUser.username
        );
    }
    
    // Apply search filter
    filteredProducts = filteredProducts.filter(product => 
        product.name.toLowerCase().includes(search) || 
        product.barcode.includes(search) ||
        product.cashierName.toLowerCase().includes(search)
    );
    
    const tableBody = document.getElementById('unclassified-table-body');
    tableBody.innerHTML = filteredProducts.map(product => {
        const statusClass = product.status === 'added_to_inventory' ? 'status-in-stock' : 
                          product.status === 'pending' ? 'status-low-stock' : 'status-out-of-stock';
        const statusText = product.status === 'added_to_inventory' ? 'Added to Inventory' : 
                          product.status === 'pending' ? 'Pending' : 'Unknown';
        
        return `
            <tr>
                <td>${product.barcode}</td>
                <td>${product.name}</td>
                <td>KES ${product.price.toFixed(2)}</td>
                <td>${product.cashierName}</td>
                <td>${product.dateAdded.toLocaleDateString()}</td>
                <td>${product.timesScanned}</td>
                <td><span class="${statusClass}">${statusText}</span></td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button class="btn-small btn-view" onclick="viewUnclassifiedProduct(${product.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        ${appState.currentRole === 'admin' && product.status === 'pending' ? `
                            <button class="btn-small btn-edit" onclick="addToMainInventory(${product.id})" title="Add to Inventory">
                                <i class="fas fa-plus"></i>
                            </button>
                        ` : ''}
                        <button class="btn-small btn-delete" onclick="deleteUnclassifiedProduct(${product.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Open add unclassified modal
function openAddUnclassifiedModal() {
    const modal = document.getElementById('add-unclassified-modal');
    if (modal) {
        modal.style.display = 'block';
        
        // Add event listener for form submission
        const form = document.getElementById('add-unclassified-form');
        if (form) {
            form.addEventListener('submit', handleAddUnclassified);
        }
    }
}

// Handle add unclassified form submission
function handleAddUnclassified(e) {
    e.preventDefault();
    
    const barcode = document.getElementById('unclassified-barcode').value.trim();
    const name = document.getElementById('unclassified-name').value.trim();
    const price = parseFloat(document.getElementById('unclassified-price').value);
    const category = document.getElementById('unclassified-category').value.trim();
    const description = document.getElementById('unclassified-description').value.trim();
    
    if (!barcode || !name || isNaN(price) || price <= 0) {
        showNotification('Please fill in all required fields with valid data', 'error');
        return;
    }
    
    // Check if product already exists in unclassified
    const existingUnclassified = appState.unclassifiedProducts.find(p => p.barcode === barcode);
    if (existingUnclassified) {
        showNotification('Product with this barcode already exists in unclassified products', 'warning');
        return;
    }
    
    // Check if product already exists in main inventory
    const existingProduct = appState.products.find(p => p.barcode === barcode);
    if (existingProduct) {
        showNotification('Product with this barcode already exists in main inventory', 'warning');
        return;
    }
    
    const newUnclassified = {
        id: appState.unclassifiedProducts.length > 0 ? 
            Math.max(...appState.unclassifiedProducts.map(p => p.id)) + 1 : 1,
        barcode: barcode,
        name: name,
        price: price,
        category: category || 'Uncategorized',
        description: description,
        cashierId: appState.currentUser.username === 'admin' ? 0 : 
                  appState.cashiers.find(c => c.username === appState.currentUser.username)?.id || 0,
        cashierName: appState.currentUser.name,
        cashierUsername: appState.currentUser.username,
        dateAdded: new Date(),
        timesScanned: 0,
        status: 'pending',
        suggestedCategory: category || 'Other'
    };
    
    appState.unclassifiedProducts.push(newUnclassified);
    loadUnclassifiedProducts();
    
    // Close modal
    document.getElementById('add-unclassified-modal').style.display = 'none';
    
    // Reset form
    document.getElementById('add-unclassified-form').reset();
    
    showNotification(`${name} added to unclassified products`, 'success');
}

// View unclassified product details
function viewUnclassifiedProduct(id) {
    const product = appState.unclassifiedProducts.find(p => p.id === id);
    if (!product) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-eye"></i> Unclassified Product Details</h3>
                <span class="close-modal">&times;</span>
            </div>
            <div class="modal-body">
                <div class="product-details">
                    <div class="detail-row">
                        <strong>Barcode:</strong> ${product.barcode}
                    </div>
                    <div class="detail-row">
                        <strong>Product Name:</strong> ${product.name}
                    </div>
                    <div class="detail-row">
                        <strong>Price:</strong> KES ${product.price.toFixed(2)}
                    </div>
                    <div class="detail-row">
                        <strong>Suggested Category:</strong> ${product.suggestedCategory || product.category || 'Not specified'}
                    </div>
                    <div class="detail-row">
                        <strong>Added by:</strong> ${product.cashierName}
                    </div>
                    <div class="detail-row">
                        <strong>Date Added:</strong> ${product.dateAdded.toLocaleString()}
                    </div>
                    <div class="detail-row">
                        <strong>Times Scanned:</strong> ${product.timesScanned}
                    </div>
                    <div class="detail-row">
                        <strong>Status:</strong> ${product.status === 'pending' ? 'Pending' : 'Added to Inventory'}
                    </div>
                    ${product.description ? `
                        <div class="detail-row">
                            <strong>Description:</strong> ${product.description}
                        </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Event listeners
    modal.querySelector('.close-modal').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Add unclassified product to main inventory
function addToMainInventory(id) {
    if (appState.currentRole !== 'admin') {
        showNotification('Only admin can add products to main inventory', 'error');
        return;
    }
    
    const product = appState.unclassifiedProducts.find(p => p.id === id);
    if (!product) return;
    
    if (confirm(`Add "${product.name}" to main inventory?`)) {
        addUnclassifiedToMainInventory(product);
        loadUnclassifiedProducts();
        loadProducts();
    }
}

// Delete unclassified product
function deleteUnclassifiedProduct(id) {
    if (confirm('Are you sure you want to delete this unclassified product?')) {
        appState.unclassifiedProducts = appState.unclassifiedProducts.filter(p => p.id !== id);
        loadUnclassifiedProducts();
        showNotification('Unclassified product deleted successfully', 'success');
    }
}

// Load settings
function loadSettings() {
    if (appState.currentRole !== 'admin') return;
    
    // Load accounts table
    const accountsTableBody = document.getElementById('accounts-table-body');
    if (accountsTableBody) {
        // Get all users (cashiers + managers + admin)
        const allUsers = [
            ...appState.cashiers.map(user => ({ ...user, type: 'cashier' })),
            ...appState.managers.map(user => ({ ...user, type: 'manager' }))
        ];
        
        // Add admin user
        allUsers.push({
            username: 'admin',
            password: appState.admin.password,
            role: 'admin',
            isActive: true,
            lastLogin: new Date().toLocaleString()
        });
        
        accountsTableBody.innerHTML = allUsers.map(user => {
            const statusText = user.isActive ? 'Active' : 'Inactive';
            const roleText = user.role === 'admin' ? 'Admin' : 
                            user.role === 'manager' ? 'Sales Manager' : 'Cashier';
            
            return `
                <tr>
                    <td>${user.username}</td>
                    <td>${roleText}</td>
                    <td>
                        <div class="password-display">
                            <span class="password-text">${user.password}</span>
                        </div>
                    </td>
                    <td>${statusText}</td>
                    <td>${user.lastLogin || 'Never'}</td>
                    <td>
                        <div style="display: flex; gap: 8px;">
                            <button class="btn-small btn-edit" onclick="resetUserPassword('${user.username}')" title="Reset Password">
                                <i class="fas fa-redo"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    // Load system configuration
    document.getElementById('system-name').value = appState.systemSettings.systemName;
    document.getElementById('vat-rate').value = appState.systemSettings.vatRate;
    document.getElementById('low-stock-threshold').value = appState.systemSettings.lowStockThreshold;
    document.getElementById('receipt-footer').value = appState.systemSettings.receiptFooter;
    
    // Update system information
    document.getElementById('system-products-count').textContent = appState.products.length;
    document.getElementById('system-total-sales').textContent = `KES ${appState.sales.reduce((sum, sale) => sum + sale.totalAmount, 0).toFixed(2)}`;
    document.getElementById('system-customers-count').textContent = appState.customers.length;
    document.getElementById('system-unclassified-count').textContent = appState.unclassifiedProducts.length;
}

// Save system settings
function saveSystemSettings() {
    const systemName = document.getElementById('system-name').value.trim();
    const vatRate = parseFloat(document.getElementById('vat-rate').value);
    const lowStockThreshold = parseInt(document.getElementById('low-stock-threshold').value);
    const receiptFooter = document.getElementById('receipt-footer').value.trim();
    
    if (!systemName || isNaN(vatRate) || isNaN(lowStockThreshold)) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    appState.systemSettings = {
        systemName: systemName,
        vatRate: vatRate,
        lowStockThreshold: lowStockThreshold,
        receiptFooter: receiptFooter
    };
    
    // Update low stock thresholds for existing products
    appState.products.forEach(product => {
        product.lowStockThreshold = lowStockThreshold;
        if (product.stock < lowStockThreshold) {
            product.status = 'Low Stock';
        }
    });
    
    showNotification('System settings saved successfully', 'success');
    loadDashboardData();
}

// Backup data
function backupData() {
    const backupData = {
        products: appState.products,
        cashiers: appState.cashiers,
        managers: appState.managers,
        customers: appState.customers,
        sales: appState.sales,
        unclassifiedProducts: appState.unclassifiedProducts,
        systemSettings: appState.systemSettings
    };
    
    const dataStr = JSON.stringify(backupData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `minisupermarket-backup-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('Data backup created successfully', 'success');
}

// Clear all data
function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone!')) {
        appState.products = [];
        appState.sales = [];
        appState.customers = [];
        appState.cashiers = [];
        appState.managers = [];
        appState.cart = [];
        appState.activityLogs = [];
        appState.unclassifiedProducts = [];
        
        // Keep admin user
        appState.cashiers = [
            { id: 1, name: "Peter Mwangi", username: "peter", password: "cashier123", email: "peter@minisupermarket.com", phone: "0712345678", dateAdded: new Date().toISOString().split('T')[0], lastLogin: null, lastLogout: null, totalSales: 0, todaySales: 0, todayTransactions: 0, isActive: true, color: "#3498db", activities: [], role: "cashier" }
        ];
        
        // Add some default products
        appState.products = [
            { id: 1, barcode: "8801234567890", name: "UHT Milk 1L", category: "Food & Beverages", price: 120.00, stock: 45, description: "Fresh UHT milk", lowStockThreshold: appState.systemSettings.lowStockThreshold, addedBy: "Admin", status: 'In Stock' },
            { id: 2, barcode: "8801234567891", name: "Bread 400g", category: "Food & Beverages", price: 65.00, stock: 32, description: "White sliced bread", lowStockThreshold: appState.systemSettings.lowStockThreshold, addedBy: "Admin", status: 'In Stock' }
        ];
        
        loadDashboardData();
        loadProducts();
        loadSalesReport();
        loadCustomers();
        loadCashiers();
        loadSettings();
        loadUnclassifiedProducts();
        
        showNotification('All data cleared successfully', 'success');
    }
}

// ==================== IMPORT DATA FUNCTIONALITY ====================

// Setup import functionality
function setupImportFunctionality() {
    // File input change listener
    if (importFileInput) {
        importFileInput.addEventListener('change', handleFileSelect);
    }
    
    // Start import button
    if (startImportBtn) {
        startImportBtn.addEventListener('click', startImport);
    }
    
    // Download template button
    if (downloadTemplateBtn) {
        downloadTemplateBtn.addEventListener('click', downloadTemplate);
    }
}

// Open import modal
function openImportModal() {
    if (importDataModal) {
        importDataModal.style.display = 'block';
        resetImportModal();
    }
}

// Reset import modal
function resetImportModal() {
    if (importFileInput) importFileInput.value = '';
    if (fileName) fileName.textContent = 'No file chosen';
    if (importPreview) importPreview.style.display = 'none';
    if (importResults) {
        importResults.style.display = 'none';
        importResults.innerHTML = '';
        importResults.className = 'import-results';
    }
    if (startImportBtn) startImportBtn.disabled = true;
    appState.importData.pendingProducts = [];
}

// Handle file selection
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    // Update file name display
    if (fileName) {
        fileName.textContent = file.name;
    }
    
    // Validate file type
    const validExtensions = ['.xlsx', '.xls', '.csv'];
    const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
        showNotification('Please select an Excel file (.xlsx, .xls) or CSV file', 'error');
        resetImportModal();
        return;
    }
    
    // Read and preview file
    readAndPreviewFile(file);
}

// Read and preview file
function readAndPreviewFile(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const data = e.target.result;
            const workbook = XLSX.read(data, { type: 'binary' });
            const firstSheet = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheet];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
            
            // Validate and process data
            processImportData(jsonData, file.name);
        } catch (error) {
            console.error('Error reading file:', error);
            showNotification('Error reading file. Please check the file format.', 'error');
            resetImportModal();
        }
    };
    
    reader.onerror = function() {
        showNotification('Error reading file', 'error');
        resetImportModal();
    };
    
    reader.readAsBinaryString(file);
}

// Process import data
function processImportData(data, fileName) {
    // Check if data is valid
    if (!data || data.length < 2) {
        showNotification('File is empty or has no data', 'error');
        resetImportModal();
        return;
    }
    
    // Get headers (first row)
    const headers = data[0].map(h => h ? h.toString().trim() : '');
    
    // Check required columns
    const requiredColumns = ['barcode', 'name', 'category', 'price', 'stock'];
    const columnMapping = {};
    let hasAllRequired = true;
    
    // Map column indices
    headers.forEach((header, index) => {
        const headerLower = header.toLowerCase();
        if (headerLower.includes('barcode') || headerLower.includes('code')) {
            columnMapping.barcode = index;
        } else if (headerLower.includes('name') || headerLower.includes('product')) {
            columnMapping.name = index;
        } else if (headerLower.includes('category') || headerLower.includes('type')) {
            columnMapping.category = index;
        } else if (headerLower.includes('price') || headerLower.includes('cost')) {
            columnMapping.price = index;
        } else if (headerLower.includes('stock') || headerLower.includes('quantity') || headerLower.includes('qty')) {
            columnMapping.stock = index;
        } else if (headerLower.includes('description') || headerLower.includes('desc')) {
            columnMapping.description = index;
        }
    });
    
    // Check if all required columns are present
    for (const col of requiredColumns) {
        if (columnMapping[col] === undefined) {
            showNotification(`Missing required column: ${col}`, 'error');
            hasAllRequired = false;
            break;
        }
    }
    
    if (!hasAllRequired) {
        resetImportModal();
        return;
    }
    
    // Process rows
    const products = [];
    const errors = [];
    const warnings = [];
    
    for (let i = 1; i < Math.min(data.length, 11); i++) { // Preview first 10 rows
        const row = data[i];
        if (!row || row.length === 0) continue;
        
        try {
            const barcode = row[columnMapping.barcode] ? row[columnMapping.barcode].toString().trim() : '';
            const name = row[columnMapping.name] ? row[columnMapping.name].toString().trim() : '';
            const category = row[columnMapping.category] ? row[columnMapping.category].toString().trim() : '';
            const price = parseFloat(row[columnMapping.price]) || 0;
            const stock = parseInt(row[columnMapping.stock]) || 0;
            const description = columnMapping.description !== undefined ? 
                (row[columnMapping.description] ? row[columnMapping.description].toString().trim() : '') : '';
            
            // Validate row data
            if (!barcode || !name || !category) {
                warnings.push(`Row ${i}: Missing required fields`);
                continue;
            }
            
            if (price <= 0) {
                warnings.push(`Row ${i}: Invalid price`);
                continue;
            }
            
            if (stock < 0) {
                warnings.push(`Row ${i}: Invalid stock value`);
                continue;
            }
            
            // Check for duplicates in current import
            const isDuplicate = products.some(p => p.barcode === barcode);
            if (isDuplicate) {
                warnings.push(`Row ${i}: Duplicate barcode in import file`);
                continue;
            }
            
            // Check if product already exists in system
            const existingProduct = appState.products.find(p => p.barcode === barcode);
            const updateExisting = document.getElementById('update-existing')?.checked || false;
            const skipDuplicates = document.getElementById('skip-duplicates')?.checked || false;
            
            if (existingProduct && !updateExisting && skipDuplicates) {
                warnings.push(`Row ${i}: Product with barcode ${barcode} already exists (skipped)`);
                continue;
            }
            
            // Create product object
            const product = {
                id: existingProduct ? existingProduct.id : (appState.products.length > 0 ? 
                    Math.max(...appState.products.map(p => p.id)) + products.length + 1 : 
                    products.length + 1),
                barcode: barcode,
                name: name,
                category: category,
                price: price,
                stock: existingProduct && updateExisting ? existingProduct.stock + stock : stock,
                description: description || (existingProduct && updateExisting ? existingProduct.description : ''),
                lowStockThreshold: appState.systemSettings.lowStockThreshold,
                addedBy: existingProduct && updateExisting ? existingProduct.addedBy : appState.currentUser?.name || 'System Import',
                status: (existingProduct && updateExisting ? existingProduct.stock + stock : stock) > 
                       appState.systemSettings.lowStockThreshold ? 'In Stock' : 
                       (existingProduct && updateExisting ? existingProduct.stock + stock : stock) > 0 ? 'Low Stock' : 'Out of Stock',
                isUpdate: existingProduct && updateExisting
            };
            
            products.push(product);
            
        } catch (error) {
            errors.push(`Row ${i}: ${error.message}`);
        }
    }
    
    // Store pending products
    appState.importData.pendingProducts = products;
    
    // Show preview
    showImportPreview(products, errors, warnings, data.length - 1);
    
    // Enable import button if we have valid products
    if (startImportBtn) {
        startImportBtn.disabled = products.length === 0;
    }
}

// Show import preview
function showImportPreview(products, errors, warnings, totalRows) {
    if (!importPreview || !previewData || !previewStats) return;
    
    // Show preview data
    previewData.innerHTML = products.map((product, index) => `
        <tr>
            <td>${product.barcode}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>KES ${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td><span class="status-${product.status.toLowerCase().replace(' ', '-')}">${product.status}</span></td>
        </tr>
    `).join('');
    
    // Show stats
    const validRows = products.length;
    const errorCount = errors.length;
    const warningCount = warnings.length;
    
    previewStats.innerHTML = `
        <div class="stats-grid">
            <div class="stat-item">
                <strong>Total Rows</strong>
                <span>${totalRows}</span>
            </div>
            <div class="stat-item">
                <strong>Valid Products</strong>
                <span>${validRows}</span>
            </div>
            <div class="stat-item">
                <strong>Errors</strong>
                <span style="color: ${errorCount > 0 ? '#dc2626' : '#15803d'}">${errorCount}</span>
            </div>
            <div class="stat-item">
                <strong>Warnings</strong>
                <span style="color: ${warningCount > 0 ? '#d97706' : '#15803d'}">${warningCount}</span>
            </div>
        </div>
        ${validRows > 10 ? `
            <p style="margin-top: 10px; font-size: 12px; color: #6b7280;">
                Showing first 10 of ${validRows} products
            </p>
        ` : ''}
    `;
    
    // Show errors and warnings if any
    if (errorCount > 0 || warningCount > 0) {
        if (importResults) {
            importResults.innerHTML = `
                <div class="result-summary">
                    <h5><i class="fas fa-exclamation-triangle"></i> Import Validation Results</h5>
                    ${errorCount > 0 ? `
                        <div class="result-details">
                            <h6>Errors (${errorCount}):</h6>
                            ${errors.map(error => 
                                `<div class="result-item error">${error}</div>`
                            ).join('')}
                        </div>
                    ` : ''}
                    ${warningCount > 0 ? `
                        <div class="result-details">
                            <h6>Warnings (${warningCount}):</h6>
                            ${warnings.map(warning => 
                                `<div class="result-item warning">${warning}</div>`
                            ).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
            importResults.style.display = 'block';
            importResults.className = 'import-results import-warning';
        }
    }
    
    // Show preview section
    importPreview.style.display = 'block';
}

// Start import
function startImport() {
    const pendingProducts = appState.importData.pendingProducts;
    if (pendingProducts.length === 0) {
        showNotification('No products to import', 'error');
        return;
    }
    
    const updateExisting = document.getElementById('update-existing')?.checked || false;
    let importedCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;
    const importErrors = [];
    const newCategories = new Set();
    
    pendingProducts.forEach(product => {
        try {
            // Check if product already exists
            const existingIndex = appState.products.findIndex(p => p.barcode === product.barcode);
            
            if (existingIndex !== -1) {
                // Update existing product
                if (updateExisting) {
                    appState.products[existingIndex] = {
                        ...appState.products[existingIndex],
                        name: product.name,
                        category: product.category,
                        price: product.price,
                        stock: product.stock,
                        description: product.description || appState.products[existingIndex].description,
                        status: product.stock > appState.systemSettings.lowStockThreshold ? 'In Stock' : 
                               product.stock > 0 ? 'Low Stock' : 'Out of Stock'
                    };
                    updatedCount++;
                } else {
                    skippedCount++;
                    return;
                }
            } else {
                // Add new product
                appState.products.push({
                    ...product,
                    id: appState.products.length > 0 ? Math.max(...appState.products.map(p => p.id)) + 1 : 1,
                    addedBy: appState.currentUser?.name || 'System Import',
                    importDate: new Date()
                });
                importedCount++;
                
                // Track new categories
                if (!appState.productCategories.includes(product.category)) {
                    newCategories.add(product.category);
                }
            }
            
        } catch (error) {
            importErrors.push(`Error importing ${product.barcode}: ${error.message}`);
        }
    });
    
    // Add new categories to system
    newCategories.forEach(category => {
        appState.productCategories.push(category);
    });
    
    // Show results
    showImportResults(importedCount, updatedCount, skippedCount, importErrors, newCategories.size);
    
    // Clear pending products
    appState.importData.pendingProducts = [];
    
    // Update product list
    loadProducts();
    
    // Update dashboard
    loadDashboardData();
    
    // Disable import button
    if (startImportBtn) {
        startImportBtn.disabled = true;
    }
}

// Show import results
function showImportResults(imported, updated, skipped, errors, newCategories) {
    if (!importResults) return;
    
    let resultClass = 'import-success';
    let resultIcon = 'fas fa-check-circle';
    let resultTitle = 'Import Complete';
    
    if (errors.length > 0) {
        resultClass = 'import-warning';
        resultIcon = 'fas fa-exclamation-triangle';
        resultTitle = 'Import Completed with Issues';
    }
    
    importResults.innerHTML = `
        <div class="result-summary">
            <h5><i class="${resultIcon}"></i> ${resultTitle}</h5>
            <div class="stats-grid">
                <div class="stat-item">
                    <strong>Imported</strong>
                    <span style="color: #15803d">${imported}</span>
                </div>
                <div class="stat-item">
                    <strong>Updated</strong>
                    <span style="color: #3b82f6">${updated}</span>
                </div>
                <div class="stat-item">
                    <strong>Skipped</strong>
                    <span style="color: #6b7280">${skipped}</span>
                </div>
                <div class="stat-item">
                    <strong>New Categories</strong>
                    <span style="color: #d97706">${newCategories}</span>
                </div>
            </div>
            
            ${errors.length > 0 ? `
                <div class="result-details" style="margin-top: 15px;">
                    <h6>Errors (${errors.length}):</h6>
                    ${errors.map((error, index) => `
                        <div class="result-item error">${error}</div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${newCategories > 0 ? `
                <div class="result-details" style="margin-top: 15px;">
                    <h6>New Categories Added:</h6>
                    <div class="result-item success">${Array.from(newCategories).join(', ')}</div>
                </div>
            ` : ''}
        </div>
    `;
    
    importResults.style.display = 'block';
    importResults.className = `import-results ${resultClass}`;
    
    // Auto-scroll to results
    importResults.scrollIntoView({ behavior: 'smooth' });
    
    // Show notification
    if (errors.length === 0) {
        showNotification(`Successfully imported ${imported} products and updated ${updated} products`, 'success');
    } else {
        showNotification(`Import completed with ${errors.length} errors`, 'warning');
    }
}

// Download template
function downloadTemplate(e) {
    e.preventDefault();
    
    // Create template data
    const templateData = [
        ['Barcode', 'Name', 'Category', 'Price', 'Stock', 'Description'],
        ['8801234567001', 'UHT Milk 1L', 'Food & Beverages', '120.00', '50', 'Fresh UHT milk'],
        ['8801234567002', 'Bread 400g', 'Food & Beverages', '65.00', '30', 'White sliced bread'],
        ['8801234567003', 'Cooking Oil 2L', 'Food & Beverages', '450.00', '20', 'Vegetable cooking oil'],
        ['8801234567004', 'Sugar 2kg', 'Food & Beverages', '280.00', '25', 'White refined sugar'],
        ['8801234567005', 'Washing Powder 1kg', 'Household', '180.00', '40', 'Laundry detergent']
    ];
    
    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(templateData);
    
    // Set column widths
    const wscols = [
        {wch: 15}, // Barcode
        {wch: 25}, // Name
        {wch: 20}, // Category
        {wch: 12}, // Price
        {wch: 10}, // Stock
        {wch: 30}  // Description
    ];
    ws['!cols'] = wscols;
    
    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Products Template');
    
    // Generate file
    XLSX.writeFile(wb, 'product_import_template.xlsx');
    
    showNotification('Template downloaded successfully', 'success');
}