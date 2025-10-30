import { http, HttpResponse } from 'msw'
import { users, transactions, products } from './data'

export type ColumnType = 'text' | 'date' | 'currency' | 'status'

export type SortOrder = 'asc' | 'desc'

export interface Column {
    key: string
    label: string
    type: ColumnType
    align?: 'left' | 'right' | 'center'
}

export interface PaginationInfo {
    page: number
    pageSize: number
    totalPages: number
    totalItems: number
}

export interface DataResponse<T> {
    data: T[]
    pagination: PaginationInfo
}

export interface User {
    id: string
    name: string
    email: string
    status: 'approved' | 'rejected' | 'review'
    lastActive: string
}

export interface Transaction {
    id: string
    amount: number
    fee: number
    merchant: string
    status: 'approved' | 'rejected' | 'review'
    date: string
}

export interface Product {
    id: string
    name: string
    category: string
    price: number
    stock: number
    supplier: string
}

function sortData<T>(
    data: T[],
    sortBy: keyof T,
    sortOrder: SortOrder
): T[] {
    if (!sortBy || sortBy === 'none') {
        return data
    }

    return [...data].sort((a, b) => {
        const aVal = a[sortBy]
        const bVal = b[sortBy]

        if (aVal === bVal) return 0

        const comparison = aVal > bVal ? 1 : -1
        return sortOrder === 'asc' ? comparison : -comparison
    })
}

function paginateData<T>(data: T[], page: number, limit: number): T[] {
    const start = (page - 1) * limit
    return data.slice(start, start + limit)
}

function createPaginationInfo(
    page: number,
    limit: number,
    totalItems: number
): PaginationInfo {
    return {
        page,
        pageSize: limit,
        totalPages: Math.ceil(totalItems / limit),
        totalItems
    }
}

export const handlers = [
    http.get('/api/users/columns', () => {
        const columns: Column[] = [
            { key: 'id', label: 'ID', type: 'text' },
            { key: 'name', label: 'Name', type: 'text' },
            { key: 'email', label: 'Email', type: 'text' },
            { key: 'status', label: 'Status', type: 'status' },
            { key: 'lastActive', label: 'Last Active', type: 'date' }
        ]
        return HttpResponse.json({ columns })
    }),

    http.get('/api/transactions/columns', () => {
        const columns: Column[] = [
            { key: 'id', label: 'Trans. ID', type: 'text' },
            { key: 'amount', label: 'Amount', type: 'currency', align: 'right' },
            { key: 'fee', label: 'Fee', type: 'currency', align: 'right' },
            { key: 'merchant', label: 'Merchant', type: 'text' },
            { key: 'status', label: 'Status', type: 'status' },
            { key: 'date', label: 'Date', type: 'date' }
        ]
        return HttpResponse.json({ columns })
    }),

    http.get('/api/products/columns', () => {
        const columns: Column[] = [
            { key: 'id', label: 'SKU', type: 'text' },
            { key: 'name', label: 'Product', type: 'text' },
            { key: 'category', label: 'Category', type: 'text' },
            { key: 'price', label: 'Price', type: 'currency', align: 'right' },
            { key: 'stock', label: 'Stock', type: 'text' },
            { key: 'supplier', label: 'Supplier', type: 'text' }
        ]
        return HttpResponse.json({ columns })
    }),

    http.get('/api/users', ({ request }) => {
        const url = new URL(request.url)
        const page = Number(url.searchParams.get('page') || 1)
        const limit = Number(url.searchParams.get('limit') || 10)
        const sortBy = (url.searchParams.get('sortBy') || 'name') as keyof User
        const sortOrder = (url.searchParams.get('sortOrder') || 'asc') as SortOrder

        const sortedData = sortData<User>(users, sortBy, sortOrder)
        const paginatedData = paginateData<User>(sortedData, page, limit)
        const pagination = createPaginationInfo(page, limit, users.length)

        return HttpResponse.json<DataResponse<User>>({
            data: paginatedData,
            pagination
        })
    }),

    http.get('/api/transactions', ({ request }) => {
        const url = new URL(request.url)
        const page = Number(url.searchParams.get('page') || 1)
        const limit = Number(url.searchParams.get('limit') || 10)
        const sortBy = (url.searchParams.get('sortBy') || 'date') as keyof Transaction
        const sortOrder = (url.searchParams.get('sortOrder') || 'desc') as SortOrder

        const sortedData = sortData<Transaction>(transactions, sortBy, sortOrder)
        const paginatedData = paginateData<Transaction>(sortedData, page, limit)
        const pagination = createPaginationInfo(page, limit, transactions.length)

        return HttpResponse.json<DataResponse<Transaction>>({
            data: paginatedData,
            pagination
        })
    }),

    http.get('/api/products', ({ request }) => {
        const url = new URL(request.url)
        const page = Number(url.searchParams.get('page') || 1)
        const limit = Number(url.searchParams.get('limit') || 10)
        const sortBy = (url.searchParams.get('sortBy') || 'name') as keyof Product
        const sortOrder = (url.searchParams.get('sortOrder') || 'asc') as SortOrder

        const sortedData = sortData<Product>(products, sortBy, sortOrder)
        const paginatedData = paginateData<Product>(sortedData, page, limit)
        const pagination = createPaginationInfo(page, limit, products.length)

        return HttpResponse.json<DataResponse<Product>>({
            data: paginatedData,
            pagination
        })
    })
]
