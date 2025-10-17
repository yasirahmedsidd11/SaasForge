# SaaSForge - Enterprise React Boilerplate

A robust, production-ready React boilerplate for building enterprise SaaS applications.

## ✨ Key Highlights

### ⚙️ Ant Design Integration
- **50+ Professional Components** - Complete UI component library
- **Custom Theme System** - Configurable tokens for light/dark modes
- **Responsive Grid** - Advanced layout system
- **Form Components** - Complex form handling with validation
- **Data Display** - Tables, Cards, Statistics, Charts ready

### 🔄 State Management
- **Redux Toolkit** - Modern Redux with less boilerplate
- **RTK Query** - Powerful data fetching and caching
- **Custom Middleware** - Logging, analytics, error tracking
- **Optimistic Updates** - Instant UI feedback

### 🌐 API Management
- **Axios Base Query** - Custom query with interceptors
- **Request/Response Interceptors** - Global error handling
- **Token Refresh** - Automatic JWT refresh
- **Retry Logic** - Automatic retry on failures
- **Request ID Tracking** - Unique ID per request

### 🌗 Dark & Light Mode
- **Ant Design Theme** - Seamless theme switching
- **CSS Variables** - Global styling support
- **Persistent Storage** - Theme preference saved
- **Smooth Transitions** - Animated theme changes

### 🌎 Internationalization (i18n)
- **i18next** - Industry-standard i18n library
- **Multi-language** - Easy language switching
- **Translation Files** - JSON-based translations
- **Runtime Switching** - Change language without reload

### 💥 Error Handling
- **Error Boundaries** - React error catching
- **Global Handler** - Centralized error management
- **Error Tracking** - Ready for Sentry integration
- **User-Friendly Messages** - Graceful error displays

### 🧠 Code Splitting
- **Route-Level** - Each route lazy loaded
- **Component-Level** - Large components loaded on demand
- **Suspense** - Loading states for lazy loads
- **Bundle Optimization** - Smaller initial bundle

### 🎞 Framer Motion
- **Page Transitions** - Smooth route animations
- **Component Animations** - FadeIn, SlideIn, ScaleIn
- **Stagger Animations** - Sequential list animations
- **Custom Timing** - Configurable duration and easing

### 🔐 Authentication & Security
- **Complete Auth Flow** - Login, Register, Password Reset
- **Route Guards** - Auth, Role, Permission guards
- **RBAC** - Role-based access control
- **JWT Tokens** - Secure token management

### 🧱 Architecture
- **Feature-Based** - Scalable folder structure
- **Modular Design** - Reusable components
- **Separation of Concerns** - Clean code organization
- **Best Practices** - Industry standards throughout

## 🛠 Tech Stack

- **React 19** - Latest React with concurrent features
- **Ant Design 5** - Enterprise-grade UI components
- **Redux Toolkit** - Modern state management
- **RTK Query** - Data fetching and caching
- **React Router 6** - Client-side routing
- **Axios** - HTTP client with interceptors
- **i18next** - Internationalization
- **Yup** - Schema validation
- **Framer Motion** - Smooth animations
- **Vite** - Lightning-fast build tool

## Project Structure

```
src/
├── app/
│   ├── App.jsx              # Root: wraps providers (Redux, Router, i18n, Theme)
│   ├── Main.jsx             # Main layout, routes, suspense, guards
│   ├── AppRouter.jsx        # Route definitions
│   ├── ErrorBoundary.jsx    # Global React error boundary
│   ├── i18n.js              # i18next setup
│   └── theme.js             # Theme tokens (light/dark)
│
├── redux/
│   ├── store.js             # Redux store configuration
│   ├── rootReducer.js       # Combines all slices
│   ├── slices/              # Redux Toolkit slices (UI, Auth, etc.)
│   ├── api/                 # RTK Query + Axios integration
│   │   ├── axiosBaseQuery.js
│   │   ├── baseApi.js
│   │   └── endpoints/
│   ├── middleware/          # Custom middleware
│   └── index.js
│
├── components/
│   ├── common/              # Shared components (buttons, modals, etc.)
│   ├── layout/              # Header, Sidebar, Footer, etc.
│   ├── errors/              # Error/Fallback components
│   └── index.js
│
├── features/
│   ├── auth/                # Login, Register, Forgot Password
│   ├── dashboard/           # Dashboard pages
│   ├── users/               # User management
│   └── settings/            # Preferences, profile, etc.
│
├── hooks/                   # Custom React hooks (theme, auth, lang)
├── services/                # Axios instance, notifications, storage helpers
├── guards/                  # Route protection (Auth, Role, Permission)
├── config/                  # Configuration files
├── validators/              # Validation schemas
├── context/                 # React Context providers
├── lib/                     # Third-party library wrappers
├── utils/                   # Helpers, constants, permissions
├── styles/                  # Global styles
├── mocks/                   # Mock data for development
└── main.jsx                 # React root render
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd SaaSForge
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your configuration

5. Start development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:5173](http://localhost:5173) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Configuration

### Environment Variables

Key environment variables (see `.env.example` for full list):

- `VITE_API_BASE_URL` - Backend API URL
- `VITE_ENABLE_ANALYTICS` - Enable/disable analytics
- `VITE_ENABLE_ERROR_TRACKING` - Enable/disable error tracking

### Feature Flags

Feature flags are configured in `src/config/features.config.js`:

```javascript
export const FEATURES = {
  SOCIAL_LOGIN: true,
  TWO_FACTOR_AUTH: true,
  DARK_MODE: true,
  // ...more features
};
```

## Usage Examples

### Using Guards

```jsx
import { AuthGuard, RoleGuard } from './guards';

<Route
  path="/admin"
  element={
    <AuthGuard>
      <RoleGuard allowedRoles={['admin']}>
        <AdminPage />
      </RoleGuard>
    </AuthGuard>
  }
/>
```

### Using Custom Hooks

```jsx
import { useAuth, useTheme } from './hooks';

function MyComponent() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### API Calls with Services

```jsx
import { ApiService } from './services';

const fetchUsers = async () => {
  try {
    const response = await ApiService.get('/users');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch users', error);
  }
};
```

## Customization

### Adding New Features

1. Create feature folder: `src/features/my-feature/`
2. Add pages, components, and logic
3. Define routes in `src/app/AppRouter.jsx`
4. Create API endpoints in `src/redux/api/endpoints/`

### Styling

The boilerplate uses CSS Variables for theming. Customize in:
- `src/styles/variables.css` - Design tokens
- `src/styles/global.css` - Base styles

### Adding Third-party Services

Wrappers are available in `src/lib/`:
- `analytics.js` - Add your analytics service (GA, Mixpanel, etc.)
- `errorTracking.js` - Add error tracking (Sentry, Bugsnag, etc.)

## Best Practices

1. **Keep features isolated** - Each feature should be self-contained
2. **Use barrel exports** - Export from `index.js` files for clean imports
3. **Follow naming conventions** - Components: PascalCase, utilities: camelCase
4. **Write reusable code** - Abstract common logic into hooks/utilities
5. **Handle errors gracefully** - Use error boundaries and try-catch blocks
6. **Validate user input** - Use validation schemas consistently

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ for the developer community
