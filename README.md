# Angular User Management Page

A responsive Angular application for managing users, built to match a Figma design specification. This project demonstrates Angular best practices, clean architecture, and pixel-perfect UI implementation.

## Features

- **User List Display**: Fetch and display users from JSONPlaceholder API in a card grid layout
- **Search Functionality**: Real-time search by name or username
- **Status Filtering**: Filter users by status (All, Active, In-Active)
- **Role Filtering**: Filter users by role (Admin, Staff, Student)
- **Summary Cards**: Display counts for Admins, Staff, and Students with active/inactive breakdown
- **User Details**: View detailed information for each user
- **Responsive Design**: Fully responsive layout for desktop, tablet, and mobile devices
- **Loading States**: Loading spinner during API calls
- **Error Handling**: Error messages with retry functionality

## Tech Stack

- **Angular** 12+
- **TypeScript**
- **RxJS** (Observables for API calls)
- **SCSS** (Custom styling, no UI libraries)
- **Angular Router** (Navigation)

## Project Structure

```
src/app/
├── shared/
│   ├── components/
│   │   ├── header/          # Top header with search and user profile
│   │   ├── sidebar/         # Left navigation sidebar
│   │   ├── user-list/       # Main user list component
│   │   ├── user-card/       # Individual user card component
│   │   └── user-detail/     # User detail view component
│   ├── model/
│   │   └── user.model.ts    # User interface and types
│   └── services/
│       ├── users.service.ts # API service for fetching users
│       └── sidebar.service.ts # Sidebar state management
├── app.component.*          # Root component
├── app.module.ts            # Root module
└── app-routing.module.ts    # Routing configuration
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Angular CLI (v12 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user_management_page
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

```bash
ng build
```

For a production build:

```bash
ng build --configuration production
```

## Running Unit Tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

```bash
ng test
```

## API Endpoint

The application fetches users from:
```
GET https://jsonplaceholder.typicode.com/users
```

### User Object Structure

```typescript
{
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string };
}
```

**Note**: The application adds mock `status` (Active/In-Active) and `role` (Admin/Staff/Student) fields locally since the API doesn't provide these.

## Features Breakdown

### 1. User List
- Displays users in a responsive grid layout
- Each card shows: name, ID, phone number, role label, status indicator
- Cards have hover effects and smooth transitions

### 2. Search
- Search input in the top-right of the user list section
- Filters users in real-time by name or username
- Case-insensitive search

### 3. Status Tabs
- Three tabs: All, Active, In-Active
- Active tab highlighted with purple background
- Filters users based on their status

### 4. Role Filter
- Dropdown to filter by role: All Roles, Admins, Staff, Students
- Shows count of users per role in summary cards

### 5. Summary Cards
- Three cards showing counts for Admins, Staff, and Students
- Each card displays:
  - Total count
  - Active count (blue dot)
  - In-Active count (orange dot)

### 6. User Details
- Click "View Profile" on any user card
- Navigates to `/users/:id` route
- Displays detailed information:
  - Avatar with initials
  - Name and role
  - Username, email, phone
  - Company name, city, website

## Responsive Behavior

- **Desktop (>1024px)**: Full sidebar, 3-column summary cards, multi-column user grid
- **Tablet (768px-1024px)**: Collapsible sidebar, 2-column summary cards, 2-column user grid
- **Mobile (<768px)**: Hamburger menu, single column layout, stacked cards

## Architecture Highlights

- **Smart/Dumb Components**: UserCardComponent is a presentational component
- **Service Layer**: UsersService handles all API calls and data transformation
- **Reactive Programming**: Uses RxJS Observables for async operations
- **Type Safety**: TypeScript interfaces for all data models
- **Separation of Concerns**: Clear separation between components, services, and models

## Code Quality

- No logic in templates
- Proper use of async pipe where applicable
- Error handling for API failures
- Loading states for better UX
- Accessible HTML structure
- Clean SCSS with BEM-like naming conventions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Code Generation

```bash
# Generate a new component
ng generate component component-name

# Generate a new service
ng generate service service-name
```

### Further Help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

## License

This project is for educational/demonstration purposes.
