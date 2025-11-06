import { DollarSign, ShoppingCart, Users, TrendingUp } from 'lucide-react';

const stats = [
  {
    name: 'Tổng doanh thu',
    value: '125,000,000₫',
    change: '+12.5%',
    icon: DollarSign,
    color: 'bg-green-500',
  },
  {
    name: 'Đơn hàng',
    value: '1,234',
    change: '+8.2%',
    icon: ShoppingCart,
    color: 'bg-blue-500',
  },
  {
    name: 'Khách hàng',
    value: '5,678',
    change: '+15.3%',
    icon: Users,
    color: 'bg-purple-500',
  },
  {
    name: 'Tăng trưởng',
    value: '23.5%',
    change: '+2.1%',
    icon: TrendingUp,
    color: 'bg-orange-500',
  },
];

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white rounded-lg shadow p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Đơn hàng gần đây</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Đơn hàng #{1000 + i}</p>
                  <p className="text-sm text-gray-500">Khách hàng {i}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{(i * 250000).toLocaleString('vi-VN')}₫</p>
                  <p className="text-sm text-green-600">Đã giao</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Sản phẩm bán chạy</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 py-2 border-b border-gray-100">
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Sản phẩm {i}</p>
                  <p className="text-sm text-gray-500">{i * 10} đã bán</p>
                </div>
                <p className="font-medium text-gray-900">{(i * 50000).toLocaleString('vi-VN')}₫</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


