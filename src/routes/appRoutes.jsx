import { useRoutes } from 'react-router-dom';
import MainLayout from '../layout/mainLayout';
import ProductListPage from '../pages/products/ProductListPage';
import ProductDetailPage from '../pages/products/ProductDetailPage';

export default function AppRoutes() {
  const Routes = useRoutes([
    {
      path: '/',
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <ProductListPage />,
        },
        {
          path: 'product/:id',
          element: <ProductDetailPage />,
        },
      ],
    },
    {
      path: '*',
      element: <div className="p-6">404 - Page Not Found</div>,
    },
  ]);

  return Routes;
}
