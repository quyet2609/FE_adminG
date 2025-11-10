import { useState, useMemo } from 'react';
import { Search, Eye, Package, ShoppingCart, DollarSign, Clock, TrendingUp, Filter, X } from 'lucide-react';

interface Order {
  id: number;
  customer: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  paymentMethod: 'cod' | 'bank' | 'card' | 'wallet';
}

export default function Orders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [paymentMethodFilter, setPaymentMethodFilter] = useState<string>('all');

  // Lấy ngày hôm nay
  const today = new Date().toISOString().split('T')[0];

  const orders: Order[] = [
    { id: 1001, customer: 'Nguyễn Văn A', total: 1250000, status: 'delivered', date: today, paymentMethod: 'cod' },
    { id: 1002, customer: 'Trần Thị B', total: 850000, status: 'shipped', date: today, paymentMethod: 'bank' },
    { id: 1003, customer: 'Lê Văn C', total: 2100000, status: 'processing', date: today, paymentMethod: 'card' },
    { id: 1004, customer: 'Phạm Thị D', total: 450000, status: 'pending', date: today, paymentMethod: 'wallet' },
    { id: 1005, customer: 'Hoàng Văn E', total: 3200000, status: 'cancelled', date: '2024-01-12', paymentMethod: 'card' },
    { id: 1006, customer: 'Nguyễn Thị F', total: 1800000, status: 'delivered', date: today, paymentMethod: 'bank' },
    { id: 1007, customer: 'Trần Văn G', total: 950000, status: 'processing', date: today, paymentMethod: 'cod' },
    { id: 1008, customer: 'Lê Thị H', total: 1250000, status: 'pending', date: '2024-01-14', paymentMethod: 'wallet' },
    { id: 1009, customer: 'Phạm Văn I', total: 2750000, status: 'delivered', date: today, paymentMethod: 'card' },
    { id: 1010, customer: 'Hoàng Thị K', total: 650000, status: 'shipped', date: '2024-01-13', paymentMethod: 'bank' },
  ];

  // Tính toán thống kê
  const stats = useMemo(() => {
    const todayOrders = orders.filter(order => order.date === today);
    const totalToday = todayOrders.length;
    const revenueToday = todayOrders.reduce((sum, order) => sum + order.total, 0);
    const processingOrders = orders.filter(order => order.status === 'processing').length;
    const pendingOrders = orders.filter(order => order.status === 'pending').length;
    const completedOrders = orders.filter(order => order.status === 'delivered').length;
    const completionRate = orders.length > 0 ? (completedOrders / orders.length) * 100 : 0;

    return {
      totalToday,
      revenueToday,
      processingOrders,
      pendingOrders,
      completionRate,
    };
  }, [orders, today]);

  // Lọc đơn hàng
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = 
        order.id.toString().includes(searchQuery) ||
        order.customer.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      
      // Lọc theo thời gian
      let matchesDate = true;
      
      // Ưu tiên lọc theo khoảng ngày (từ - đến) nếu có
      if (dateFrom || dateTo) {
        const orderDate = new Date(order.date);
        orderDate.setHours(0, 0, 0, 0);
        
        if (dateFrom && dateTo) {
          const fromDate = new Date(dateFrom);
          const toDate = new Date(dateTo);
          fromDate.setHours(0, 0, 0, 0);
          toDate.setHours(23, 59, 59, 999);
          matchesDate = orderDate >= fromDate && orderDate <= toDate;
        } else if (dateFrom) {
          const fromDate = new Date(dateFrom);
          fromDate.setHours(0, 0, 0, 0);
          matchesDate = orderDate >= fromDate;
        } else if (dateTo) {
          const toDate = new Date(dateTo);
          toDate.setHours(23, 59, 59, 999);
          matchesDate = orderDate <= toDate;
        }
      } else {
        // Nếu không có khoảng ngày, sử dụng bộ lọc thời gian nhanh
        if (dateFilter === 'today') {
          matchesDate = order.date === today;
        } else if (dateFilter === 'week') {
          const orderDate = new Date(order.date);
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          weekAgo.setHours(0, 0, 0, 0);
          matchesDate = orderDate >= weekAgo;
        } else if (dateFilter === 'month') {
          const orderDate = new Date(order.date);
          const monthAgo = new Date();
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          monthAgo.setHours(0, 0, 0, 0);
          matchesDate = orderDate >= monthAgo;
        }
      }

      // Lọc theo tổng tiền
      let matchesAmount = true;
      if (minAmount) {
        matchesAmount = order.total >= parseFloat(minAmount) * 1000000; // Chuyển từ M sang số
      }
      if (maxAmount && matchesAmount) {
        matchesAmount = order.total <= parseFloat(maxAmount) * 1000000;
      }

      // Lọc theo phương thức thanh toán
      const matchesPayment = paymentMethodFilter === 'all' || order.paymentMethod === paymentMethodFilter;

      return matchesSearch && matchesStatus && matchesDate && matchesAmount && matchesPayment;
    });
  }, [orders, searchQuery, statusFilter, dateFilter, dateFrom, dateTo, minAmount, maxAmount, paymentMethodFilter, today]);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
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

  const clearFilters = () => {
    setDateFrom('');
    setDateTo('');
    setMinAmount('');
    setMaxAmount('');
    setPaymentMethodFilter('all');
    setDateFilter('all');
    setStatusFilter('all');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Quản lý đơn hàng</h1>

      {/* Thống kê */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tổng số đơn hôm nay</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalToday}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Doanh thu hôm nay</p>
              <p className="text-2xl font-bold text-gray-900">
                {(stats.revenueToday / 1000000).toFixed(1)}M₫
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Đơn đang xử lý</p>
              <p className="text-2xl font-bold text-gray-900">{stats.processingOrders}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Đơn chờ duyệt</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingOrders}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Package className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tỷ lệ hoàn thành</p>
              <p className="text-2xl font-bold text-gray-900">{stats.completionRate.toFixed(1)}%</p>
            </div>
            <div className="bg-emerald-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Bộ lọc và tìm kiếm */}
      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="p-4 border-b border-gray-200 space-y-4">
          {/* Hàng đầu: Tìm kiếm và lọc nhanh */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm đơn hàng..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex gap-2">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="pending">Chờ duyệt</option>
                  <option value="processing">Đang xử lý</option>
                  <option value="shipped">Đã giao hàng</option>
                  <option value="delivered">Đã nhận hàng</option>
                  <option value="cancelled">Đã hủy</option>
                </select>
              </div>

              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tất cả thời gian</option>
                <option value="today">Hôm nay</option>
                <option value="week">7 ngày qua</option>
                <option value="month">30 ngày qua</option>
              </select>
            </div>
          </div>

          {/* Hàng thứ hai: Các bộ lọc nâng cao */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
            {/* Lọc theo khoảng ngày */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Khoảng ngày (từ - đến)
              </label>
              <div className="flex gap-2">
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Từ ngày"
                />
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Đến ngày"
                />
              </div>
            </div>

            {/* Lọc theo tổng tiền */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tổng tiền (triệu VNĐ)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={minAmount}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Cho phép rỗng hoặc số >= 0
                    if (value === '') {
                      setMinAmount('');
                    } else {
                      const numValue = parseFloat(value);
                      if (!isNaN(numValue) && numValue >= 0) {
                        setMinAmount(value);
                        // Nếu giá trị "Từ" lớn hơn giá trị "Đến", tự động cập nhật "Đến"
                        if (maxAmount && numValue > parseFloat(maxAmount)) {
                          setMaxAmount(value);
                        }
                      }
                    }
                  }}
                  onKeyDown={(e) => {
                    // Ngăn nhập dấu trừ
                    if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                      e.preventDefault();
                    }
                  }}
                  placeholder="Từ"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <input
                  type="number"
                  min={minAmount || "0"}
                  step="0.1"
                  value={maxAmount}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Cho phép rỗng
                    if (value === '') {
                      setMaxAmount('');
                    } else {
                      const numValue = parseFloat(value);
                      if (!isNaN(numValue) && numValue >= 0) {
                        // Kiểm tra nếu giá trị "Đến" nhỏ hơn giá trị "Từ"
                        const minValue = minAmount ? parseFloat(minAmount) : 0;
                        // Chỉ cho phép cập nhật nếu "Đến" >= "Từ"
                        if (numValue >= minValue) {
                          setMaxAmount(value);
                        }
                      }
                    }
                  }}
                  onKeyDown={(e) => {
                    // Ngăn nhập dấu trừ
                    if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                      e.preventDefault();
                    }
                  }}
                  placeholder="Đến"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  title={minAmount ? `Giá trị phải >= ${minAmount} triệu VNĐ` : ''}
                />
              </div>
            </div>

            {/* Lọc theo phương thức thanh toán */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phương thức thanh toán
              </label>
              <select
                value={paymentMethodFilter}
                onChange={(e) => setPaymentMethodFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">Tất cả</option>
                <option value="cod">Thanh toán khi nhận hàng</option>
                <option value="bank">Chuyển khoản ngân hàng</option>
                <option value="card">Thẻ tín dụng/Ghi nợ</option>
                <option value="wallet">Ví điện tử</option>
              </select>
            </div>

            {/* Nút xóa bộ lọc */}
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <X className="w-4 h-4" />
                Xóa bộ lọc
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mã đơn
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Khách hàng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tổng tiền
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phương thức thanh toán
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày đặt
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    Không tìm thấy đơn hàng nào
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.total.toLocaleString('vi-VN')}₫
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {getPaymentMethodText(order.paymentMethod)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Package className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


