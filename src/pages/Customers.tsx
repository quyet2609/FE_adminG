import { useState, useEffect, useMemo } from 'react';
import { Search, Mail, ShoppingBag, Star, RefreshCw, X, Package, DollarSign, Calendar, Phone, MapPin } from 'lucide-react';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface CustomerOrder {
  id: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  paymentMethod: 'cod' | 'bank' | 'card' | 'wallet';
  items: OrderItem[];
}

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
  joinDate: string;
  lastPurchaseDate: string;
  averageOrderValue: number;
  customerType: 'potential' | 'regular' | 'occasional' | 'new';
  successfulOrdersLast30Days: number;
  orderHistory: CustomerOrder[];
}

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'potential' | 'regular' | 'occasional' | 'new'>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);

  // Mock data với order history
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
      averageOrderValue: 375000,
      successfulOrdersLast30Days: 11,
      customerType: 'potential',
      orderHistory: [
        {
          id: 1001,
          total: 1250000,
          status: 'delivered',
          date: '2024-01-18',
          paymentMethod: 'cod',
          items: [
            { name: 'Áo thun basic', quantity: 2, price: 250000 },
            { name: 'Quần jean xanh', quantity: 1, price: 750000 },
          ],
        },
        {
          id: 1002,
          total: 850000,
          status: 'delivered',
          date: '2024-01-15',
          paymentMethod: 'bank',
          items: [{ name: 'Đầm công sở', quantity: 1, price: 850000 }],
        },
        {
          id: 1003,
          total: 2100000,
          status: 'delivered',
          date: '2024-01-10',
          paymentMethod: 'card',
          items: [
            { name: 'Laptop sleeve', quantity: 1, price: 500000 },
            { name: 'Chuột Logitech', quantity: 1, price: 700000 },
            { name: 'Bàn phím cơ', quantity: 1, price: 900000 },
          ],
        },
      ],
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
      averageOrderValue: 300000,
      successfulOrdersLast30Days: 5,
      customerType: 'regular',
      orderHistory: [
        {
          id: 2001,
          total: 850000,
          status: 'delivered',
          date: '2024-01-15',
          paymentMethod: 'bank',
          items: [{ name: 'Đầm công sở', quantity: 1, price: 850000 }],
        },
        {
          id: 2002,
          total: 450000,
          status: 'delivered',
          date: '2024-01-08',
          paymentMethod: 'wallet',
          items: [
            { name: 'Son dưỡng 3CE', quantity: 1, price: 250000 },
            { name: 'Phấn nước Laneige', quantity: 1, price: 200000 },
          ],
        },
      ],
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
      averageOrderValue: 413333,
      successfulOrdersLast30Days: 12,
      customerType: 'potential',
      orderHistory: [
        {
          id: 3001,
          total: 2750000,
          status: 'delivered',
          date: '2024-01-20',
          paymentMethod: 'card',
          items: [
            { name: 'Tai nghe AirPods Pro', quantity: 1, price: 550000 },
            { name: 'Macbook Air M2', quantity: 1, price: 2200000 },
          ],
        },
        {
          id: 3002,
          total: 1800000,
          status: 'delivered',
          date: '2024-01-12',
          paymentMethod: 'bank',
          items: [{ name: 'Giày running Nike', quantity: 1, price: 1800000 }],
        },
      ],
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
      averageOrderValue: 250000,
      successfulOrdersLast30Days: 2,
      customerType: 'new',
      orderHistory: [
        {
          id: 4001,
          total: 450000,
          status: 'delivered',
          date: '2024-01-12',
          paymentMethod: 'wallet',
          items: [
            { name: 'Son dưỡng 3CE', quantity: 1, price: 250000 },
            { name: 'Phấn nước Laneige', quantity: 1, price: 200000 },
          ],
        },
      ],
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
      averageOrderValue: 300000,
      successfulOrdersLast30Days: 3,
      customerType: 'occasional',
      orderHistory: [
        {
          id: 5001,
          total: 950000,
          status: 'delivered',
          date: '2024-01-05',
          paymentMethod: 'cod',
          items: [{ name: 'Loa bluetooth JBL', quantity: 1, price: 950000 }],
        },
      ],
    },
  ];

  // Tính toán lại customerType dựa trên successfulOrdersLast30Days
  const customersWithType = useMemo(() => {
    return customers.map((customer) => {
      let customerType: Customer['customerType'] = customer.customerType;
      
      // Nếu có hơn 10 đơn thành công trong 30 ngày => khách hàng tiềm năng
      if (customer.successfulOrdersLast30Days > 10) {
        customerType = 'potential';
      } else if (customer.orders >= 5) {
        customerType = 'regular';
      } else if (customer.orders >= 2) {
        customerType = 'occasional';
      } else {
        customerType = 'new';
      }
      
      return { ...customer, customerType };
    });
  }, []);

  const getDaysSinceLastPurchase = (lastPurchaseDate: string): number => {
    const today = new Date();
    const lastPurchase = new Date(lastPurchaseDate);
    const diffTime = Math.abs(today.getTime() - lastPurchase.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getCustomerTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      potential: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
      regular: 'bg-blue-100 text-blue-800',
      occasional: 'bg-yellow-100 text-yellow-800',
      new: 'bg-green-100 text-green-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getCustomerTypeText = (type: string) => {
    const texts: Record<string, string> = {
      potential: 'Tiềm năng',
      regular: 'Thường xuyên',
      occasional: 'Thỉnh thoảng',
      new: 'Mới',
    };
    return texts[type] || type;
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const handleCustomerClick = (customer: Customer) => {
    setSelectedCustomer(customer);
    setShowOrderModal(true);
  };

  const closeOrderModal = () => {
    setSelectedCustomer(null);
    setShowOrderModal(false);
  };

  const getStatusBadgeClass = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return 'px-2 py-1 text-xs font-semibold rounded-full ' + (colors[status] || 'bg-gray-100 text-gray-800');
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      pending: 'Chờ xử lý',
      processing: 'Đang xử lý',
      shipped: 'Đã giao hàng',
      delivered: 'Đã nhận hàng',
      cancelled: 'Đã hủy',
    };
    return texts[status] || status;
  };

  const getPaymentMethodText = (method: string) => {
    const texts: Record<string, string> = {
      cod: 'Thanh toán khi nhận hàng',
      bank: 'Chuyển khoản ngân hàng',
      card: 'Thẻ tín dụng/Ghi nợ',
      wallet: 'Ví điện tử',
    };
    return texts[method] || method;
  };

  const filteredCustomers = customersWithType.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.id.toString().includes(searchTerm);
    const matchesType = filterType === 'all' || customer.customerType === filterType;
    return matchesSearch && matchesType;
  });

  const potentialCustomersCount = customersWithType.filter((c) => c.customerType === 'potential').length;

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Quản lý khách hàng</h1>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            title="Làm mới dữ liệu"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Đang cập nhật...' : 'Làm mới'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Tổng khách hàng</p>
                <p className="text-3xl font-bold text-gray-900">{customers.length}</p>
                <p className="text-xs text-gray-500 mt-1">Tất cả khách hàng trong hệ thống</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                <ShoppingBag className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Khách hàng tiềm năng</p>
                <p className="text-3xl font-bold text-gray-900">{potentialCustomersCount}</p>
                <p className="text-xs text-gray-500 mt-1">Hơn 10 đơn thành công trong 30 ngày</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
                <Star className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Tìm kiếm khách hàng theo tên, email hoặc ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
              >
                <option value="all">Tất cả loại</option>
                <option value="potential">Tiềm năng</option>
                <option value="regular">Thường xuyên</option>
                <option value="occasional">Thỉnh thoảng</option>
                <option value="new">Mới</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Khách hàng
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Loại
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Đơn hàng
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Lần mua cuối
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Tổng chi tiêu
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredCustomers.map((customer) => {
                  const daysSince = getDaysSinceLastPurchase(customer.lastPurchaseDate);
                  return (
                    <tr
                      key={customer.id}
                      onClick={() => handleCustomerClick(customer)}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 cursor-pointer transition-all group"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-110 transition-transform">
                            {customer.name.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                              {customer.name}
                            </div>
                            <div className="text-xs text-gray-500">ID: #{customer.id}</div>
                            <div className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                              <Mail className="w-3 h-3" />
                              {customer.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1.5 text-xs font-semibold rounded-full shadow-sm ${getCustomerTypeColor(
                            customer.customerType
                          )}`}
                        >
                          {getCustomerTypeText(customer.customerType)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">{customer.orders} đơn</div>
                        <div className="text-xs text-gray-500">
                          TB: {customer.averageOrderValue.toLocaleString('vi-VN')}₫
                        </div>
                        {customer.customerType === 'potential' && (
                          <div className="text-xs text-purple-600 font-medium mt-1">
                            {customer.successfulOrdersLast30Days} đơn thành công (30 ngày)
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {new Date(customer.lastPurchaseDate).toLocaleDateString('vi-VN')}
                        </div>
                        <div
                          className={`text-xs font-medium ${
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
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-gray-900">
                          {customer.totalSpent.toLocaleString('vi-VN')}₫
                        </div>
                        <div className="text-xs text-gray-500">Tổng cộng</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredCustomers.length === 0 && (
            <div className="p-12 text-center">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-500 font-medium">Không tìm thấy khách hàng nào</p>
              <p className="text-sm text-gray-400 mt-1">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            </div>
          )}
        </div>
      </div>

      {showOrderModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedCustomer.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getCustomerTypeColor(selectedCustomer.customerType)}`}>
                      {getCustomerTypeText(selectedCustomer.customerType)}
                    </span>
                    <span className="text-sm text-gray-500">ID: #{selectedCustomer.id}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={closeOrderModal}
                className="p-2 rounded-full hover:bg-gray-200 text-gray-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-4 border-b border-gray-200 bg-white">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{selectedCustomer.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{selectedCustomer.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{selectedCustomer.orders} đơn hàng</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-semibold text-gray-900">
                    {selectedCustomer.totalSpent.toLocaleString('vi-VN')}₫
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Lịch sử đơn hàng</h4>
              {selectedCustomer.orderHistory.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-gray-500">Khách hàng chưa có đơn hàng nào</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedCustomer.orderHistory.map((order) => (
                    <div
                      key={order.id}
                      className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow bg-white"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="text-lg font-bold text-gray-900">#{order.id}</span>
                            <span className={getStatusBadgeClass(order.status)}>
                              {getStatusText(order.status)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(order.date).toLocaleDateString('vi-VN')}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-gray-900">
                            {order.total.toLocaleString('vi-VN')}₫
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {getPaymentMethodText(order.paymentMethod)}
                          </div>
                        </div>
                      </div>
                      <div className="border-t border-gray-100 pt-3 mt-3">
                        <p className="text-xs text-gray-500 uppercase mb-2">Sản phẩm</p>
                        <div className="space-y-2">
                          {order.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between text-sm"
                            >
                              <span className="text-gray-700">
                                {item.name} <span className="text-gray-400">x{item.quantity}</span>
                              </span>
                              <span className="font-semibold text-gray-900">
                                {(item.price * item.quantity).toLocaleString('vi-VN')}₫
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
