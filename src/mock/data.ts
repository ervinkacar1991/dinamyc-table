import type { User, Transaction, Product } from './handlers.ts'

export const users: User[] = [
    {
        id: 'USR-001',
        name: 'Alice Johnson',
        email: 'alice.johnson@example.com',
        status: 'approved',
        lastActive: '2025-10-27T14:32:00Z'
    },
    {
        id: 'USR-002',
        name: 'Bob Smith',
        email: 'bob.smith@example.com',
        status: 'review',
        lastActive: '2025-10-26T09:15:00Z'
    },
    {
        id: 'USR-003',
        name: 'Charlie Brown',
        email: 'charlie.brown@example.com',
        status: 'rejected',
        lastActive: '2025-10-25T16:45:00Z'
    },
    {
        id: 'USR-004',
        name: 'Diana Prince',
        email: 'diana.prince@example.com',
        status: 'approved',
        lastActive: '2025-10-27T11:20:00Z'
    },
    {
        id: 'USR-005',
        name: 'Ethan Hunt',
        email: 'ethan.hunt@example.com',
        status: 'approved',
        lastActive: '2025-10-24T08:00:00Z'
    },
    {
        id: 'USR-006',
        name: 'Fiona Green',
        email: 'fiona.green@example.com',
        status: 'review',
        lastActive: '2025-10-27T13:55:00Z'
    },
    {
        id: 'USR-007',
        name: 'George Miller',
        email: 'george.miller@example.com',
        status: 'approved',
        lastActive: '2025-10-23T10:30:00Z'
    },
    {
        id: 'USR-008',
        name: 'Hannah White',
        email: 'hannah.white@example.com',
        status: 'rejected',
        lastActive: '2025-10-22T17:20:00Z'
    },
    {
        id: 'USR-009',
        name: 'Ian Black',
        email: 'ian.black@example.com',
        status: 'approved',
        lastActive: '2025-10-27T15:40:00Z'
    },
    {
        id: 'USR-010',
        name: 'Julia Roberts',
        email: 'julia.roberts@example.com',
        status: 'review',
        lastActive: '2025-10-26T12:10:00Z'
    },
    {
        id: 'USR-011',
        name: 'Kevin Hart',
        email: 'kevin.hart@example.com',
        status: 'approved',
        lastActive: '2025-10-27T09:25:00Z'
    },
    {
        id: 'USR-012',
        name: 'Laura Palmer',
        email: 'laura.palmer@example.com',
        status: 'approved',
        lastActive: '2025-10-21T14:50:00Z'
    },
    {
        id: 'USR-013',
        name: 'Michael Scott',
        email: 'michael.scott@example.com',
        status: 'rejected',
        lastActive: '2025-10-20T11:05:00Z'
    },
    {
        id: 'USR-014',
        name: 'Nancy Drew',
        email: 'nancy.drew@example.com',
        status: 'approved',
        lastActive: '2025-10-27T16:35:00Z'
    },
    {
        id: 'USR-015',
        name: 'Oliver Twist',
        email: 'oliver.twist@example.com',
        status: 'review',
        lastActive: '2025-10-26T10:45:00Z'
    },
    {
        id: 'USR-016',
        name: 'Pamela Anderson',
        email: 'pamela.anderson@example.com',
        status: 'approved',
        lastActive: '2025-10-25T13:15:00Z'
    },
    {
        id: 'USR-017',
        name: 'Quentin Tarantino',
        email: 'quentin.tarantino@example.com',
        status: 'approved',
        lastActive: '2025-10-27T08:50:00Z'
    },
    {
        id: 'USR-018',
        name: 'Rachel Green',
        email: 'rachel.green@example.com',
        status: 'rejected',
        lastActive: '2025-10-24T15:30:00Z'
    },
    {
        id: 'USR-019',
        name: 'Sam Wilson',
        email: 'sam.wilson@example.com',
        status: 'approved',
        lastActive: '2025-10-27T12:40:00Z'
    },
    {
        id: 'USR-020',
        name: 'Tina Turner',
        email: 'tina.turner@example.com',
        status: 'review',
        lastActive: '2025-10-26T14:20:00Z'
    },
    {
        id: 'USR-021',
        name: 'Uma Thurman',
        email: 'uma.thurman@example.com',
        status: 'approved',
        lastActive: '2025-10-23T09:10:00Z'
    },
    {
        id: 'USR-022',
        name: 'Victor Stone',
        email: 'victor.stone@example.com',
        status: 'approved',
        lastActive: '2025-10-27T10:05:00Z'
    },
    {
        id: 'USR-023',
        name: 'Wendy Williams',
        email: 'wendy.williams@example.com',
        status: 'rejected',
        lastActive: '2025-10-22T11:55:00Z'
    },
    {
        id: 'USR-024',
        name: 'Xavier Knight',
        email: 'xavier.knight@example.com',
        status: 'approved',
        lastActive: '2025-10-27T13:25:00Z'
    },
    {
        id: 'USR-025',
        name: 'Yara Martinez',
        email: 'yara.martinez@example.com',
        status: 'review',
        lastActive: '2025-10-26T16:00:00Z'
    }
]

export const transactions: Transaction[] = [
    {
        id: 'TXN-1001',
        amount: 4250.50,
        fee: 12.75,
        merchant: 'Amazon',
        status: 'approved',
        date: '2025-10-27T14:30:00Z'
    },
    {
        id: 'TXN-1002',
        amount: 150.00,
        fee: 3.50,
        merchant: 'Starbucks',
        status: 'approved',
        date: '2025-10-27T09:15:00Z'
    },
    {
        id: 'TXN-1003',
        amount: 899.99,
        fee: 26.99,
        merchant: 'Best Buy',
        status: 'review',
        date: '2025-10-26T16:45:00Z'
    },
    {
        id: 'TXN-1004',
        amount: 2500.00,
        fee: 75.00,
        merchant: 'Apple Store',
        status: 'approved',
        date: '2025-10-26T11:20:00Z'
    },
    {
        id: 'TXN-1005',
        amount: 45.75,
        fee: 1.37,
        merchant: 'Uber',
        status: 'rejected',
        date: '2025-10-25T18:30:00Z'
    },
    {
        id: 'TXN-1006',
        amount: 1250.00,
        fee: 37.50,
        merchant: 'Nike',
        status: 'approved',
        date: '2025-10-25T13:00:00Z'
    },
    {
        id: 'TXN-1007',
        amount: 75.50,
        fee: 2.27,
        merchant: 'Whole Foods',
        status: 'approved',
        date: '2025-10-24T10:45:00Z'
    },
    {
        id: 'TXN-1008',
        amount: 3200.00,
        fee: 96.00,
        merchant: 'Delta Airlines',
        status: 'review',
        date: '2025-10-24T08:15:00Z'
    },
    {
        id: 'TXN-1009',
        amount: 199.99,
        fee: 6.00,
        merchant: 'Target',
        status: 'approved',
        date: '2025-10-23T15:30:00Z'
    },
    {
        id: 'TXN-1010',
        amount: 550.00,
        fee: 16.50,
        merchant: 'Home Depot',
        status: 'approved',
        date: '2025-10-23T12:20:00Z'
    },
    {
        id: 'TXN-1011',
        amount: 89.99,
        fee: 2.70,
        merchant: 'Netflix',
        status: 'rejected',
        date: '2025-10-22T19:00:00Z'
    },
    {
        id: 'TXN-1012',
        amount: 1750.00,
        fee: 52.50,
        merchant: 'Airbnb',
        status: 'approved',
        date: '2025-10-22T14:10:00Z'
    },
    {
        id: 'TXN-1013',
        amount: 325.50,
        fee: 9.77,
        merchant: 'Walmart',
        status: 'review',
        date: '2025-10-21T11:45:00Z'
    },
    {
        id: 'TXN-1014',
        amount: 4800.00,
        fee: 144.00,
        merchant: 'Tesla',
        status: 'approved',
        date: '2025-10-21T09:30:00Z'
    },
    {
        id: 'TXN-1015',
        amount: 125.00,
        fee: 3.75,
        merchant: 'Spotify',
        status: 'approved',
        date: '2025-10-20T16:20:00Z'
    },
    {
        id: 'TXN-1016',
        amount: 675.99,
        fee: 20.28,
        merchant: 'Microsoft',
        status: 'approved',
        date: '2025-10-20T13:00:00Z'
    },
    {
        id: 'TXN-1017',
        amount: 2100.00,
        fee: 63.00,
        merchant: 'Marriott',
        status: 'rejected',
        date: '2025-10-19T10:15:00Z'
    },
    {
        id: 'TXN-1018',
        amount: 450.00,
        fee: 13.50,
        merchant: 'PlayStation Store',
        status: 'approved',
        date: '2025-10-19T08:45:00Z'
    },
    {
        id: 'TXN-1019',
        amount: 95.50,
        fee: 2.87,
        merchant: 'Chipotle',
        status: 'review',
        date: '2025-10-18T12:30:00Z'
    },
    {
        id: 'TXN-1020',
        amount: 1500.00,
        fee: 45.00,
        merchant: 'Samsung',
        status: 'approved',
        date: '2025-10-18T09:00:00Z'
    },
    {
        id: 'TXN-1021',
        amount: 380.00,
        fee: 11.40,
        merchant: 'Adidas',
        status: 'approved',
        date: '2025-10-17T15:45:00Z'
    },
    {
        id: 'TXN-1022',
        amount: 5200.00,
        fee: 156.00,
        merchant: 'Louis Vuitton',
        status: 'review',
        date: '2025-10-17T11:20:00Z'
    },
    {
        id: 'TXN-1023',
        amount: 225.75,
        fee: 6.77,
        merchant: 'Costco',
        status: 'approved',
        date: '2025-10-16T14:00:00Z'
    },
    {
        id: 'TXN-1024',
        amount: 850.00,
        fee: 25.50,
        merchant: 'Peloton',
        status: 'rejected',
        date: '2025-10-16T10:30:00Z'
    },
    {
        id: 'TXN-1025',
        amount: 165.00,
        fee: 4.95,
        merchant: 'Sephora',
        status: 'approved',
        date: '2025-10-15T16:50:00Z'
    },
    {
        id: 'TXN-1026',
        amount: 3500.00,
        fee: 105.00,
        merchant: 'Booking.com',
        status: 'approved',
        date: '2025-10-15T13:15:00Z'
    },
    {
        id: 'TXN-1027',
        amount: 720.00,
        fee: 21.60,
        merchant: 'Zara',
        status: 'approved',
        date: '2025-10-14T11:00:00Z'
    },
    {
        id: 'TXN-1028',
        amount: 290.50,
        fee: 8.72,
        merchant: 'IKEA',
        status: 'review',
        date: '2025-10-14T09:25:00Z'
    },
    {
        id: 'TXN-1029',
        amount: 4100.00,
        fee: 123.00,
        merchant: 'Sony',
        status: 'approved',
        date: '2025-10-13T15:40:00Z'
    },
    {
        id: 'TXN-1030',
        amount: 540.00,
        fee: 16.20,
        merchant: 'H&M',
        status: 'approved',
        date: '2025-10-13T12:10:00Z'
    }
]

export const products: Product[] = [
    {
        id: 'SKU-1001',
        name: 'Wireless Bluetooth Headphones',
        category: 'Electronics',
        price: 79.99,
        stock: 145,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1002',
        name: 'Ergonomic Office Chair',
        category: 'Furniture',
        price: 299.99,
        stock: 42,
        supplier: 'Comfort Living'
    },
    {
        id: 'SKU-1003',
        name: 'Stainless Steel Water Bottle',
        category: 'Home & Kitchen',
        price: 24.99,
        stock: 327,
        supplier: 'EcoProducts Inc'
    },
    {
        id: 'SKU-1004',
        name: 'Yoga Mat Premium',
        category: 'Sports',
        price: 45.00,
        stock: 89,
        supplier: 'FitGear'
    },
    {
        id: 'SKU-1005',
        name: 'LED Desk Lamp',
        category: 'Electronics',
        price: 34.50,
        stock: 203,
        supplier: 'Lighting Solutions'
    },
    {
        id: 'SKU-1006',
        name: 'Cotton Bed Sheets Set',
        category: 'Home & Kitchen',
        price: 89.99,
        stock: 67,
        supplier: 'Comfort Living'
    },
    {
        id: 'SKU-1007',
        name: 'Running Shoes Pro',
        category: 'Sports',
        price: 129.99,
        stock: 156,
        supplier: 'FitGear'
    },
    {
        id: 'SKU-1008',
        name: 'Portable Phone Charger',
        category: 'Electronics',
        price: 29.99,
        stock: 412,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1009',
        name: 'Coffee Maker Deluxe',
        category: 'Home & Kitchen',
        price: 149.99,
        stock: 78,
        supplier: 'Kitchen Masters'
    },
    {
        id: 'SKU-1010',
        name: 'Laptop Stand Aluminum',
        category: 'Electronics',
        price: 49.99,
        stock: 234,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1011',
        name: 'Resistance Bands Set',
        category: 'Sports',
        price: 19.99,
        stock: 445,
        supplier: 'FitGear'
    },
    {
        id: 'SKU-1012',
        name: 'Throw Pillow Set',
        category: 'Home & Kitchen',
        price: 39.99,
        stock: 189,
        supplier: 'Comfort Living'
    },
    {
        id: 'SKU-1013',
        name: 'Mechanical Keyboard RGB',
        category: 'Electronics',
        price: 119.99,
        stock: 92,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1014',
        name: 'Cookware Set 10-Piece',
        category: 'Home & Kitchen',
        price: 199.99,
        stock: 54,
        supplier: 'Kitchen Masters'
    },
    {
        id: 'SKU-1015',
        name: 'Smart Watch Fitness',
        category: 'Electronics',
        price: 249.99,
        stock: 167,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1016',
        name: 'Dumbbell Set Adjustable',
        category: 'Sports',
        price: 299.99,
        stock: 38,
        supplier: 'FitGear'
    },
    {
        id: 'SKU-1017',
        name: 'Air Purifier HEPA',
        category: 'Home & Kitchen',
        price: 179.99,
        stock: 101,
        supplier: 'EcoProducts Inc'
    },
    {
        id: 'SKU-1018',
        name: 'Gaming Mouse Wireless',
        category: 'Electronics',
        price: 69.99,
        stock: 278,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1019',
        name: 'Backpack Travel',
        category: 'Sports',
        price: 59.99,
        stock: 321,
        supplier: 'Adventure Gear'
    },
    {
        id: 'SKU-1020',
        name: 'Blender High Speed',
        category: 'Home & Kitchen',
        price: 89.99,
        stock: 143,
        supplier: 'Kitchen Masters'
    },
    {
        id: 'SKU-1021',
        name: 'USB-C Hub Multiport',
        category: 'Electronics',
        price: 44.99,
        stock: 267,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1022',
        name: 'Camping Tent 4-Person',
        category: 'Sports',
        price: 189.99,
        stock: 45,
        supplier: 'Adventure Gear'
    },
    {
        id: 'SKU-1023',
        name: 'Standing Desk Adjustable',
        category: 'Furniture',
        price: 399.99,
        stock: 29,
        supplier: 'Comfort Living'
    },
    {
        id: 'SKU-1024',
        name: 'Wireless Earbuds Pro',
        category: 'Electronics',
        price: 159.99,
        stock: 198,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1025',
        name: 'Dining Table Set',
        category: 'Furniture',
        price: 599.99,
        stock: 18,
        supplier: 'Comfort Living'
    },
    {
        id: 'SKU-1026',
        name: 'Electric Kettle',
        category: 'Home & Kitchen',
        price: 39.99,
        stock: 356,
        supplier: 'Kitchen Masters'
    },
    {
        id: 'SKU-1027',
        name: 'Webcam HD 1080p',
        category: 'Electronics',
        price: 79.99,
        stock: 187,
        supplier: 'TechSupply Co'
    },
    {
        id: 'SKU-1028',
        name: 'Basketball Official',
        category: 'Sports',
        price: 34.99,
        stock: 412,
        supplier: 'FitGear'
    },
    {
        id: 'SKU-1029',
        name: 'Wall Mirror Large',
        category: 'Home & Kitchen',
        price: 119.99,
        stock: 76,
        supplier: 'Comfort Living'
    },
    {
        id: 'SKU-1030',
        name: 'Tablet 10-inch',
        category: 'Electronics',
        price: 349.99,
        stock: 94,
        supplier: 'TechSupply Co'
    }
]
