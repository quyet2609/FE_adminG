import { useState, useMemo } from 'react';
import { Search, Eye, Package, ShoppingCart, DollarSign, Clock, TrendingUp, Filter, X, Wallet, FileSpreadsheet } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import * as XLSX from 'xlsx';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  customer: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  paymentMethod: 'cod' | 'bank' | 'card' | 'wallet';
  address: string;
  phone: string;
  items: OrderItem[];
  note?: string;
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
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const orders: Order[] = [
    {
      id: 1001,
      customer: 'Nguyễn Văn A',
      total: 1250000,
      status: 'delivered',
      date: today,
      paymentMethod: 'cod',
      address: '12 Nguyễn Thị Minh Khai, Q1, TP.HCM',
      phone: '0901 234 567',
      items: [
        { name: 'Áo thun basic', quantity: 2, price: 250000 },
        { name: 'Quần jean xanh', quantity: 1, price: 750000 },
      ],
      note: 'Giao trong giờ hành chính.',
    },
    {
      id: 1002,
      customer: 'Trần Thị B',
      total: 850000,
      status: 'shipped',
      date: today,
      paymentMethod: 'bank',
      address: '45 Lê Lợi, Q1, TP.HCM',
      phone: '0902 888 999',
      items: [
        { name: 'Đầm công sở', quantity: 1, price: 850000 },
      ],
    },
    {
      id: 1003,
      customer: 'Lê Văn C',
      total: 2100000,
      status: 'processing',
      date: today,
      paymentMethod: 'card',
      address: '88 Hàm Nghi, Q1, TP.HCM',
      phone: '0987 654 321',
      items: [
        { name: 'Laptop sleeve', quantity: 1, price: 500000 },
        { name: 'Chuột Logitech', quantity: 1, price: 700000 },
        { name: 'Bàn phím cơ', quantity: 1, price: 900000 },
      ],
    },
    {
      id: 1004,
      customer: 'Phạm Thị D',
      total: 450000,
      status: 'pending',
      date: today,
      paymentMethod: 'wallet',
      address: '23 Nguyễn Du, Q1, TP.HCM',
      phone: '0911 222 333',
      items: [
        { name: 'Son dưỡng 3CE', quantity: 1, price: 250000 },
        { name: 'Phấn nước Laneige', quantity: 1, price: 200000 },
      ],
    },
    {
      id: 1005,
      customer: 'Hoàng Văn E',
      total: 3200000,
      status: 'cancelled',
      date: '2024-01-12',
      paymentMethod: 'card',
      address: '99 Pasteur, Q3, TP.HCM',
      phone: '0933 444 555',
      items: [{ name: 'Samsung Galaxy Buds2', quantity: 2, price: 1600000 }],
    },
    {
      id: 1006,
      customer: 'Nguyễn Thị F',
      total: 1800000,
      status: 'delivered',
      date: today,
      paymentMethod: 'bank',
      address: '18 Cách Mạng Tháng 8, Q3, TP.HCM',
      phone: '0977 123 456',
      items: [
        { name: 'Giày running Nike', quantity: 1, price: 1800000 },
      ],
    },
    {
      id: 1007,
      customer: 'Trần Văn G',
      total: 950000,
      status: 'processing',
      date: today,
      paymentMethod: 'cod',
      address: '56 Trường Chinh, Tân Bình, TP.HCM',
      phone: '0903 555 111',
      items: [
        { name: 'Loa bluetooth JBL', quantity: 1, price: 950000 },
      ],
    },
    {
      id: 1008,
      customer: 'Lê Thị H',
      total: 1250000,
      status: 'pending',
      date: '2024-01-14',
      paymentMethod: 'wallet',
      address: '14 Lý Thường Kiệt, Q10, TP.HCM',
      phone: '0904 777 888',
      items: [
        { name: 'Set đồ ngủ lụa', quantity: 1, price: 1250000 },
      ],
    },
    {
      id: 1009,
      customer: 'Phạm Văn I',
      total: 2750000,
      status: 'delivered',
      date: today,
      paymentMethod: 'card',
      address: '5A Điện Biên Phủ, Q1, TP.HCM',
      phone: '0905 789 000',
      items: [
        { name: 'Tai nghe AirPods Pro', quantity: 1, price: 550000 },
        { name: 'Macbook Air M2', quantity: 1, price: 2200000 },
      ],
      note: 'Khách cần xuất hoá đơn VAT.',
    },
    {
      id: 1010,
      customer: 'Hoàng Thị K',
      total: 650000,
      status: 'shipped',
      date: '2024-01-13',
      paymentMethod: 'bank',
      address: '277A Nguyễn Văn Đậu, Bình Thạnh, TP.HCM',
      phone: '0906 888 222',
      items: [
        { name: 'Balo thời trang', quantity: 1, price: 650000 },
      ],
    },
  ];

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

  const paymentChartData = useMemo(() => {
    const methods = [
      { key: 'cod', label: 'Tiền mặt (COD)', color: '#f97316' },
      { key: 'bank', label: 'Chuyển khoản', color: '#0ea5e9' },
      { key: 'card', label: 'Thẻ ngân hàng', color: '#8b5cf6' },
      { key: 'wallet', label: 'Ví điện tử', color: '#10b981' },
    ];
    const todayOrders = orders.filter((order) => order.date === today);
    return methods.map((method) => ({
      method: method.label,
      total: todayOrders
        .filter((order) => order.paymentMethod === method.key)
        .reduce((sum, order) => sum + order.total, 0),
      color: method.color,
    }));
  }, [orders, today]);

  const cashSummary = useMemo(() => {
    const todayOrders = orders.filter((order) => order.date === today && order.paymentMethod === 'cod');
    const received = todayOrders
      .filter((order) => order.status === 'delivered')
      .reduce((sum, order) => sum + order.total, 0);
    const awaiting = todayOrders
      .filter((order) => order.status !== 'delivered' && order.status !== 'cancelled')
      .reduce((sum, order) => sum + order.total, 0);
    return {
      received,
      awaiting,
      total: todayOrders.reduce((sum, order) => sum + order.total, 0),
      count: todayOrders.length,
    };
  }, [orders, today]);

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = 
        order.id.toString().includes(searchQuery) ||
        order.customer.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      
      let matchesDate = true;
      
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

      let matchesAmount = true;
      if (minAmount) {
        matchesAmount = order.total >= parseFloat(minAmount) * 1000000; 
      }
      if (maxAmount && matchesAmount) {
        matchesAmount = order.total <= parseFloat(maxAmount) * 1000000;
      }

      const matchesPayment = paymentMethodFilter === 'all' || order.paymentMethod === paymentMethodFilter;

      return matchesSearch && matchesStatus && matchesDate && matchesAmount && matchesPayment;
    });
  }, [orders, searchQuery, statusFilter, dateFilter, dateFrom, dateTo, minAmount, maxAmount, paymentMethodFilter, today]);

  const getStatusBadgeClass = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    const colorClass = colors[status] || 'bg-gray-100 text-gray-800';
    return 'px-2 py-1 text-xs font-semibold rounded-full ' + colorClass;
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

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setShowDetailModal(true);
  };

  const closeDetailModal = () => {
    setSelectedOrder(null);
    setShowDetailModal(false);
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

  const handleExportOrders = () => {
    // Tạo dữ liệu cho Excel
    const data: any[] = [];
    
    // Header
    data.push(['Mã đơn', 'Khách hàng', 'Số điện thoại', 'Địa chỉ', 'Tổng tiền (VNĐ)', 'Trạng thái', 'Phương thức thanh toán', 'Ngày đặt', 'Số lượng sản phẩm']);

    // Thêm dữ liệu từng đơn hàng
    filteredOrders.forEach(order => {
      const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
      
      // Dòng chính của đơn hàng
      data.push([
        order.id,
        order.customer,
        order.phone,
        order.address,
        order.total,
        getStatusText(order.status),
        getPaymentMethodText(order.paymentMethod),
        order.date,
        itemCount
      ]);

      // Thêm chi tiết sản phẩm cho mỗi đơn hàng
      if (order.items.length > 0) {
        data.push(['', 'Chi tiết sản phẩm', 'Số lượng', 'Giá', 'Tổng']);
        order.items.forEach((item) => {
          data.push(['', item.name, item.quantity, `${item.price}₫`, `${item.price * item.quantity}₫`]);
        });
      }

      if (order.note) {
        data.push(['', `Ghi chú: ${order.note}`, '', '', '']);
      }

      data.push([]); // Dòng trống giữa các đơn hàng
    });

    // Tạo workbook và worksheet
    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Đơn hàng');
    
    // Download file
    const date = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `don-hang-export-${date}.xlsx`);
  };

  return (
    <>
      <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý đơn hàng</h1>
        <button
          onClick={handleExportOrders}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <FileSpreadsheet className="w-5 h-5" />
          Xuất đơn hàng
        </button>
      </div>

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

      <div className="grid grid-cols-1 lg:grid-cols-[2fr,1fr] gap-6">
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wide">Doanh thu theo phương thức</p>
              <h2 className="text-xl font-semibold text-gray-900">Phân bổ thanh toán hôm nay</h2>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={paymentChartData} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="method" tick={{ fontSize: 12 }} />
                <YAxis
                  tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value: number) => `${value.toLocaleString('vi-VN')}₫`}
                  contentStyle={{ borderRadius: 12, borderColor: '#e5e7eb' }}
                />
                <Bar dataKey="total" radius={[8, 8, 0, 0]}>
                  {paymentChartData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200 p-6 flex flex-col justify-between">
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide">Tiền mặt (COD)</p>
            <h2 className="text-xl font-semibold text-gray-900">Thực nhận trong ngày</h2>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs text-gray-500 mb-1">Đã thu về</p>
                <p className="text-3xl font-bold text-emerald-600">
                  {cashSummary.received.toLocaleString('vi-VN')}₫
                </p>
              </div>
              <div className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3">
                <p className="text-xs text-amber-600 uppercase">Đang chờ thu</p>
                <p className="text-lg font-semibold text-amber-700">
                  {cashSummary.awaiting.toLocaleString('vi-VN')}₫
                </p>
                <p className="text-xs text-amber-600 mt-1">
                  {cashSummary.count} đơn COD hôm nay
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Wallet className="w-4 h-4" />
                <span>Tổng tiền mặt hôm nay: {cashSummary.total.toLocaleString('vi-VN')}₫</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-8">
            Chỉ tính các đơn có trạng thái đã giao và shipper xác nhận đã thu tiền khách.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="p-4 border-b border-gray-200 space-y-4">  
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">  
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
                <tr
                  key={order.id}
                  className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                  onClick={() => handleViewOrder(order)}
                >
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
                    <span className={getStatusBadgeClass(order.status)}>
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
                      <button
                        className="text-blue-600 hover:text-blue-900"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewOrder(order);
                        }}
                      >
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

      {showDetailModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-400">Chi tiết đơn hàng</p>
              <h3 className="text-2xl font-semibold text-gray-900">#{selectedOrder.id}</h3>
              <div className="mt-2 flex items-center gap-3 text-sm text-gray-500">
                <span className={getStatusBadgeClass(selectedOrder.status)}>
                  {getStatusText(selectedOrder.status)}
                </span>
                <span>{selectedOrder.date}</span>
              </div>
            </div>
            <button
              onClick={closeDetailModal}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6 px-6 py-6">
            <div className="space-y-4">
              <div className="rounded-xl border border-gray-100 p-4">
                <p className="text-xs text-gray-500 uppercase mb-2">Khách hàng</p>
                <p className="text-lg font-semibold text-gray-900">{selectedOrder.customer}</p>
                <p className="text-sm text-gray-600">{selectedOrder.phone}</p>
                <p className="text-sm text-gray-600 mt-2">{selectedOrder.address}</p>
              </div>
              <div className="rounded-xl border border-gray-100 p-4">
                <p className="text-xs text-gray-500 uppercase mb-2">Thanh toán</p>
                <p className="text-lg font-semibold text-gray-900 mb-1">
                  {selectedOrder.total.toLocaleString('vi-VN')}₫
                </p>
                <p className="text-sm text-gray-600">{getPaymentMethodText(selectedOrder.paymentMethod)}</p>
                {selectedOrder.paymentMethod === 'cod' && selectedOrder.status === 'delivered' && (
                  <p className="text-xs text-emerald-600 mt-2">Đã xác nhận thu tiền từ shipper</p>
                )}
              </div>
            </div>
            <div className="rounded-xl border border-gray-100 p-4">
              <p className="text-xs text-gray-500 uppercase mb-3">Sản phẩm</p>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b border-gray-100 pb-2 last:border-b-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500">Số lượng: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {(item.price * item.quantity).toLocaleString('vi-VN')}₫
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-3">
                <span className="text-sm text-gray-600">Tổng cộng</span>
                <span className="text-lg font-semibold text-gray-900">
                  {selectedOrder.total.toLocaleString('vi-VN')}₫
                </span>
              </div>
            </div>
          </div>
          {selectedOrder.note && (
            <div className="px-6 pb-6">
              <p className="text-xs text-gray-500 uppercase mb-2">Ghi chú</p>
              <p className="text-sm text-gray-700 bg-gray-50 rounded-xl px-4 py-3">{selectedOrder.note}</p>
            </div>
          )}
          </div>
        </div>
      )}
    </>
  );
}


