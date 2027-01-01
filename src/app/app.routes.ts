import { Routes } from '@angular/router';
import { EmptyLayout } from './layout/empty-layout/empty-layout';
import { MainLayout } from './layout/main-layout/main-layout';
import { NotFound } from './features/not-found/not-found';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: '',
        component: EmptyLayout,
        children: [
            // login page
        ]
    },
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: 'home',
                loadComponent: () => import('./features/home/home').then(c => c.Home)
            },
            {
                path: 'products',
                loadChildren: () => import('./features/products/Products.routes').then(r => r.PRODUCTS_ROUTES)
            },
            {
                path: 'favorites',
                loadComponent: () => import('./features/favorites/favorites').then(c => c.Favorites)
            },
            {
                path: 'cart',
                loadComponent: () => import('./features/cart/cart').then(c => c.Cart)
            }
        ]
    },
    {
        path: '**',
        component: NotFound
    }
];
