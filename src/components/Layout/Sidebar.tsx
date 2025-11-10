import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  FolderTree,
  Users,
  Settings,
  BarChart3,
  Image,
  UserCog,
  Star
} from 'lucide-react';

interface MenuItem {
  name: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

const menuItems: MenuItem[] = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Sản phẩm', path: '/products', icon: Package },
  { name: 'Đơn hàng', path: '/orders', icon: ShoppingCart },
  { name: 'Danh mục', path: '/categories', icon: FolderTree },
  { name: 'Banner', path: '/banners', icon: Image },
  { name: 'Khách hàng', path: '/customers', icon: Users },
  { name: 'Tài khoản', path: '/accounts', icon: UserCog },
  { name: 'Đánh giá', path: '/reviews', icon: Star },
  { name: 'Báo cáo', path: '/reports', icon: BarChart3 },
  { name: 'Cài đặt', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-white">E-Commerce Admin</h1>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}


