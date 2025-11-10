import { useState, useEffect } from 'react';
import { Search, Mail, ShoppingBag, TrendingUp, Clock, Star, RefreshCw } from 'lucide-react';

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
  joinDate: string;
  lastPurchaseDate: string;
  purchaseFrequency: number; // Số lần mua trong 30 ngày
  averageOrderValue: number;
  returnRate: number; // Tỷ lệ quay lại (%)
  customerType: 'vip' | 'regular' | 'occasional' | 'new';
}

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'vip' | 'regular' | 'occasional' | 'new'>('all');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const customers: Customer[] = [
    {
      id: 1,
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@example.com',
      phone: '0901234567',
      orders: 12,
      totalSpent: 4500000,
      joinDate: '2023-12-01',
      lastPurchaseDate: '2024-01-18',
      purchaseFrequency: 8,
      averageOrderValue: 375000,
      returnRate: 85,
      customerType: 'vip',
    },
    {
      id: 2,
      name: 'Trần Thị B',
      email: 'tranthib@example.com',
      phone: '0902345678',
      orders: 6,
      totalSpent: 1800000,
      joinDate: '2024-01-05',
      lastPurchaseDate: '2024-01-15',
      purchaseFrequency: 5,
      averageOrderValue: 300000,
      returnRate: 75,
      customerType: 'regular',
    },
    {
      id: 3,
      name: 'Lê Văn C',
      email: 'levanc@example.com',
      phone: '0903456789',
      orders: 15,
      totalSpent: 6200000,
      joinDate: '2023-11-15',
      lastPurchaseDate: '2024-01-20',
      purchaseFrequency: 10,
      averageOrderValue: 413333,
      returnRate: 92,
      customerType: 'vip',
    },
    {
      id: 4,
      name: 'Phạm Thị D',
      email: 'phamthid@example.com',
      phone: '0904567890',
      orders: 2,
      totalSpent: 500000,
      joinDate: '2024-01-10',
      lastPurchaseDate: '2024-01-12',
      purchaseFrequency: 2,
      averageOrderValue: 250000,
      returnRate: 50,
      customerType: 'new',
    },
    {
      id: 5,
      name: 'Hoàng Văn E',
      email: 'hoangvane@example.com',
      phone: '0905678901',
      orders: 4,
      totalSpent: 1200000,
      joinDate: '2023-12-20',
      lastPurchaseDate: '2024-01-05',
      purchaseFrequency: 3,
      averageOrderValue: 300000,
      returnRate: 45,
      customerType: 'occasional',
    },
  ];

  const getDaysSinceLastPurchase = (lastPurchaseDate: string): number => {
    const today = new Date();
    const lastPurchase = new Date(lastPurchaseDate);
    const diffTime = Math.abs(today.getTime() - lastPurchase.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getCustomerTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      vip: 'bg-purple-100 text-purple-800',
      regular: 'bg-blue-100 text-blue-800',
      occasional: 'bg-yellow-100 text-yellow-800',
      new: 'bg-green-100 text-green-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getCustomerTypeText = (type: string) => {
    const texts: Record<string, string> = {
      vip: 'VIP',
      regular: 'Thường xuyên',
      occasional: 'Thỉnh thoảng',
      new: 'Mới',
    };
    return texts[type] || type;
  };

  // Cập nhật thời gian hiện tại mỗi giây
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Tự động refresh dữ liệu mỗi 30 giây
  useEffect(() => {
    const interval = setInterval(() => {
      setIsRefreshing(true);
      // Simulate API call
      setTimeout(() => {
        setLastUpdate(new Date());
        setIsRefreshing(false);
      }, 1000);
    }, 30000); // 30 giây

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLastUpdate(new Date());
    setIsRefreshing(false);
  };

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.id.toString().includes(searchTerm);
    const matchesType = filterType === 'all' || customer.customerType === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý khách hàng</h1>
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>
                Cập nhật: {lastUpdate.toLocaleTimeString('vi-VN')} |{' '}
                {currentTime.toLocaleTimeString('vi-VN')}
              </span>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Làm mới dữ liệu"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Đang cập nhật...' : 'Làm mới'}
          </button>
        </div>
      </div>

      {/* Thống kê tổng quan */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tổng khách hàng</p>
              <p className="text-2xl font-bold text-gray-900">{customers.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Khách hàng VIP</p>
              <p className="text-2xl font-bold text-gray-900">
                {customers.filter((c) => c.customerType === 'vip').length}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tỷ lệ quay lại TB</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(
                  customers.reduce((sum, c) => sum + c.returnRate, 0) / customers.length
                )}
                %
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tần suất TB (30 ngày)</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(
                  customers.reduce((sum, c) => sum + c.purchaseFrequency, 0) / customers.length
                )}
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm khách hàng..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tất cả loại</option>
              <option value="vip">VIP</option>
              <option value="regular">Thường xuyên</option>
              <option value="occasional">Thỉnh thoảng</option>
              <option value="new">Mới</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Khách hàng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Đơn hàng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tần suất (30 ngày)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tỷ lệ quay lại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lần mua cuối
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tổng chi tiêu
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => {
                const daysSince = getDaysSinceLastPurchase(customer.lastPurchaseDate);
                return (
                  <tr key={customer.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {customer.name.charAt(0)}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                          <div className="text-sm text-gray-500">ID: #{customer.id}</div>
                          <div className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                            <Mail className="w-3 h-3" />
                            {customer.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${getCustomerTypeColor(
                          customer.customerType
                        )}`}
                      >
                        {getCustomerTypeText(customer.customerType)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{customer.orders} đơn</div>
                      <div className="text-xs text-gray-500">
                        TB: {customer.averageOrderValue.toLocaleString('vi-VN')}₫
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[60px]">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${Math.min((customer.purchaseFrequency / 10) * 100, 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {customer.purchaseFrequency}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[60px]">
                          <div
                            className={`h-2 rounded-full ${
                              customer.returnRate >= 70
                                ? 'bg-green-600'
                                : customer.returnRate >= 40
                                ? 'bg-yellow-600'
                                : 'bg-red-600'
                            }`}
                            style={{ width: `${customer.returnRate}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {customer.returnRate}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(customer.lastPurchaseDate).toLocaleDateString('vi-VN')}
                      </div>
                      <div
                        className={`text-xs ${
                          daysSince <= 7
                            ? 'text-green-600'
                            : daysSince <= 30
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }`}
                      >
                        {daysSince === 0
                          ? 'Hôm nay'
                          : daysSince === 1
                          ? 'Hôm qua'
                          : `${daysSince} ngày trước`}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {customer.totalSpent.toLocaleString('vi-VN')}₫
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <ShoppingBag className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>Không tìm thấy khách hàng nào</p>
          </div>
        )}
      </div>
    </div>
  );
}
