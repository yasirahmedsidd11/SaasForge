# Installation Guide

## Quick Start

Follow these steps to get your SaaSForge application up and running:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- React & React DOM
- Redux Toolkit & React Redux
- React Router DOM
- Axios
- i18next & react-i18next
- Yup (validation)
- Framer Motion (animations)

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and configure your settings:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Feature Flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_ERROR_TRACKING=false
VITE_ENABLE_DEBUG_LOGS=true
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:5173](http://localhost:5173)

## What's Included

Your boilerplate now includes:

✅ **Complete folder structure** with all necessary directories
✅ **Redux store** with slices for auth and UI
✅ **RTK Query** setup for API calls
✅ **React Router** with protected routes
✅ **Authentication system** (login, register, forgot password pages)
✅ **Route guards** (AuthGuard, RoleGuard, PermissionGuard)
✅ **Custom hooks** (useAuth, useTheme, useDebounce, etc.)
✅ **Reusable components** (Button, Input, Modal)
✅ **Layout components** (Header, Footer)
✅ **Services** (API, Storage, Auth, Notifications)
✅ **Validation schemas** with Yup
✅ **Error boundary** for global error handling
✅ **Theme support** (light/dark mode)
✅ **i18n support** for multiple languages
✅ **Utility functions** (helpers, permissions, constants)
✅ **Mock data** for development
✅ **Global styles** with CSS variables

## Next Steps

### 1. Configure Your Backend API

Update the API base URL in `.env`:

```env
VITE_API_BASE_URL=https://your-api-domain.com/api
```

### 2. Customize Theme

Edit `src/styles/variables.css` to customize colors, fonts, spacing, etc.:

```css
:root {
  --color-primary: #3b82f6;
  --color-secondary: #8b5cf6;
  /* ...more variables */
}
```

### 3. Add Your Features

Create new feature modules in `src/features/`:

```
src/features/
├── your-feature/
│   ├── pages/
│   ├── components/
│   ├── hooks/
│   └── api/
```

### 4. Set Up Analytics & Error Tracking

#### Google Analytics (Example)

1. Install the package:
   ```bash
   npm install react-ga4
   ```

2. Update `src/lib/analytics.js`:
   ```javascript
   import ReactGA from 'react-ga4';
   
   init() {
     if (!this.enabled) return;
     ReactGA.initialize(ENV.ANALYTICS_ID);
     this.initialized = true;
   }
   ```

#### Sentry (Example)

1. Install the package:
   ```bash
   npm install @sentry/react
   ```

2. Update `src/lib/errorTracking.js`:
   ```javascript
   import * as Sentry from '@sentry/react';
   
   init() {
     if (!this.enabled) return;
     Sentry.init({
       dsn: ENV.SENTRY_DSN,
       environment: ENV.NODE_ENV,
     });
     this.initialized = true;
   }
   ```

### 5. Add Testing (Optional)

Install testing libraries:

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

Add test script to `package.json`:

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui"
  }
}
```

### 6. Configure Mock Service Worker (Optional)

For API mocking during development:

```bash
npm install --save-dev msw
```

Uncomment the MSW handlers in `src/mocks/handlers.js` and set up the worker.

## Project Structure Explained

```
src/
├── app/                     # Application core
│   ├── App.jsx             # Root component with providers
│   ├── Main.jsx            # Layout and routing wrapper
│   ├── AppRouter.jsx       # Route definitions
│   ├── ErrorBoundary.jsx   # Global error handler
│   ├── i18n.js             # Internationalization config
│   └── theme.js            # Theme configuration
│
├── redux/                   # State management
│   ├── store.js            # Redux store
│   ├── slices/             # Redux slices (auth, ui)
│   ├── api/                # RTK Query APIs
│   └── middleware/         # Custom middleware
│
├── features/                # Feature modules
│   ├── auth/               # Authentication
│   ├── dashboard/          # Dashboard
│   ├── users/              # User management
│   └── settings/           # Settings
│
├── components/              # Shared components
│   ├── common/             # Reusable UI components
│   ├── layout/             # Layout components
│   └── errors/             # Error pages
│
├── hooks/                   # Custom React hooks
├── services/                # API and service layers
├── guards/                  # Route protection
├── config/                  # Configuration files
├── validators/              # Validation schemas
├── context/                 # React Context providers
├── lib/                     # Third-party wrappers
├── utils/                   # Utility functions
├── styles/                  # Global styles
├── mocks/                   # Mock data
├── locales/                 # Translation files
└── main.jsx                # Application entry point
```

## Common Issues

### Port Already in Use

If port 5173 is already in use, you can change it in `vite.config.js`:

```javascript
export default defineConfig({
  server: {
    port: 3000, // Change to your preferred port
  },
});
```

### CORS Issues

If you encounter CORS issues with your API, configure the Vite proxy in `vite.config.js`:

```javascript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});
```

### Module Not Found Errors

Make sure all dependencies are installed:

```bash
npm install
```

If issues persist, try clearing the cache:

```bash
rm -rf node_modules
rm package-lock.json
npm install
```

## Build for Production

```bash
npm run build
```

The production build will be created in the `dist/` folder.

Preview the production build:

```bash
npm run preview
```

## Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

### Docker (Optional)

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

Build and run:

```bash
docker build -t saasforge .
docker run -p 5173:5173 saasforge
```

## Support

For questions or issues:
- Check the README.md for detailed documentation
- Open an issue on GitHub
- Refer to the official documentation for dependencies

Happy coding! 🚀

