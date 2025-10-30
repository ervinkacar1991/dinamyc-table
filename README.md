## Overview

Your task is to create a reusable, composable DataTable component. This component will be used across multiple sections of the application with different data types, API endpoints, and UI requirements.

## The Task

Application requires three tables (Users, Transactions, and Products) that all share common functionality but have differences:
- Different API endpoints
- Dynamic columns that come from the backend
- Different UI requirements per column type
- Backend-handled sorting and pagination

Your task is to create a `<DataTable />` component that can handle variations without becoming a mess.

## Starting Point

### Tech Stack
The project is set up with the following libraries:
- **React 19** with **TypeScript** (strict mode enabled)
- **Tailwind v4** for styling
- **Vite** for bundling
- **@tanstack/react-table** - for table functionality
- **@tanstack/react-query** - for data fetching
- **MSW (Mock Service Worker)** - providing mock APIs
- **Axios** - for HTTP requests

### Mock API Endpoints

We've provided working mock APIs that simulate our production environment:
#### Endpoints
- `GET /api/users/columns`
- `GET /api/transactions/columns`
- `GET /api/products/columns`
- `GET /api/users?page=1&limit=10&sortBy=name&sortOrder=asc`
- `GET /api/transactions?page=1&limit=10&sortBy=name&sortOrder=asc`
- `GET /api/products?page=1&limit=10&sortBy=name&sortOrder=asc`

All endpoints use the same query parameters:
- `page` (number) - Page number (1-indexed)
- `limit` (number) - Items per page
- `sortBy` (string) - Column key to sort by
- `sortOrder` ('asc' | 'desc') - Sort direction

## Requirements

### Core Functionality
1. **Single Reusable Component**: Create one `<DataTable />` component that can be used for all three table types.
2. **Sorting**: Single column sorting (backend-handled - your component should trigger new API calls)
3. **Pagination**: Backend-handled pagination with different pagination formats
4. **Custom Cell Rendering**: Different column types (currency, date, status badges, etc.) should render appropriately
5. **TypeScript**: Full type safety is required - no `any` types without strong justification

### Things to think about
Think about:
- **Composition vs Configuration**: How will you make the component flexible enough for different use cases (Shared common functionality with different table specific logic and UI)?
- **Type Safety with Dynamic Columns**: How do you maintain type safety?
- **Future Extensibility**: What happens when a new column type is added by the backend (Do we require both UI and Backend changes, what's your approach)?

### What's required
1. **Abstraction Design**: How you separate concerns between data fetching, table logic, and UI rendering
2. **Type Safety**: Proper TypeScript usage
3. **Code Organization**: Clear file structure and separation of concerns (feature based file structure)
4. **Composability**: How easy is it to add a new table type?
5. **UI Aspects**: Follow the basic UI design guidelines, UI must have proper proximity, alignment, spacing, etc...

### Nice to have
1. Include Unit Tests if you have the time with vitest and react testing library

### Column Types
Backend will return columns which contain `type` property that needs specific rendering:
- `text` - show the cell as is
- `date` - format the value in the following format: `Oct 27 2025`
- `currency` - format the value in the following format: `$4.2K`, align the cell value to the right
- `status` - will contain `approved`, `rejected` and `review` which will show green, red, and yellow text color respectively

### Expected UI
- No need to add any client side routing
- Showing the Table usage can be as simple as them being one below the other

## Deliverables

### Required
- [ ] Working `<DataTable />` component that's clean to work with and extend
- [ ] Three implementations: Users, Transactions, and Products tables
- [ ] Proper TypeScript types
- [ ] Sorting and pagination working with the backend
- [ ] Different cell renderers for different column types
- [ ] Basic loading state
- [ ] Basic error handling if something breaks (just show a simple error message)

## Getting Started
```bash
# Install dependencies
pnpm install

# Start the development server (MSW will automatically start)
pnpm dev

# The app will be available at http://localhost:5173
```

The mock API is already configured and will intercept all `/api/*` requests. You can see the handlers in `src/mocks/handlers.ts`.

## Project Notes

### Git Commits
- Make **meaningful, atomic commits** that tell the story of your solution
- Use conventional commit format (e.g., `feat: add DataTable component`, `fix: sorting parameter mapping`)
- Commit regularly

### Time Management
- This assessment should take **8 hours**
- Focus on core functionality first, then enhance if you have the time

### Mindset
- Consider performance implications
- Think about maintainability
- Consider the developer experience for your team who will need to work on this component

If you have any questions, we're here to clarify and answer questions about the test. Good luck.
