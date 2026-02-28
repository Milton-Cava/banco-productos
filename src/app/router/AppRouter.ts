import { ADMIN_ROUTES } from './constant';

export const APP_ROUTES = [
    {
        path: '',
        pathMatch: 'full' as const,
        redirectTo: ADMIN_ROUTES.producto_nav
    },
    {
        path: ADMIN_ROUTES.producto_nav,
        loadComponent: () => import('../producto/page/TableProductoPage/TableProductoPage').then(m => m.TableProductoPage)
    },
    {
        path: ADMIN_ROUTES.producto_crear,
        loadComponent:()=> import('../producto/page/saveProductosPage/saveProductoPage').then(m => m.SaveProductoPage)
    },
    {
        path: ADMIN_ROUTES.producto_editar,
        loadComponent: () => import('../producto/page/editarProdutosPage/editarProductoPage').then(m => m.EditarProductoPage)
    },
    
    // Puedes agregar más rutas aquí
];