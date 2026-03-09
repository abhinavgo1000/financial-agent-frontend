import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
    {
        path: '/',
        lazy: () => import('./pages/Dashboard.tsx').then(module => ({ Component: module.Dashboard })),
    }
]);
