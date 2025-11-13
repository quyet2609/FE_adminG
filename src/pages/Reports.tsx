import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, DollarSign, BarChart as BarChartIcon, PieChart as PieChartIcon, Users, UserPlus, ShoppingCart, Package, Percent, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Tháng 1', doanhThu: 50000000 },
  { month: 'Tháng 2', doanhThu: 100000000 },
  { month: 'Tháng 3', doanhThu: 150000000 },
  { month: 'Tháng 4', doanhThu: 200000000 },
  { month: 'Tháng 5', doanhThu: 180000000 },
  { month: 'Tháng 6', doanhThu: 220000000 },
];

const trendData = [
  { month: 'Tháng 1', doanhThu: 45000000, donHang: 320, huyDon: 15 },
  { month: 'Tháng 2', doanhThu: 52000000, donHang: 380, huyDon: 18 },
  { month: 'Tháng 3', doanhThu: 48000000, donHang: 350, huyDon: 12 },
  { month: 'Tháng 4', doanhThu: 60000000, donHang: 420, huyDon: 10 },
  { month: 'Tháng 5', doanhThu: 65000000, donHang: 450, huyDon: 8 },
  { month: 'Tháng 6', doanhThu: 70000000, donHang: 480, huyDon: 7 },
];

const customerData = [
  { month: 'Tháng 1', tongKhachHang: 1200, khachHangMoi: 150, khachHangQuayLai: 850 },
  { month: 'Tháng 2', tongKhachHang: 1350, khachHangMoi: 180, khachHangQuayLai: 920 },
  { month: 'Tháng 3', tongKhachHang: 1520, khachHangMoi: 200, khachHangQuayLai: 1050 },
  { month: 'Tháng 4', tongKhachHang: 1680, khachHangMoi: 220, khachHangQuayLai: 1180 },
  { month: 'Tháng 5', tongKhachHang: 1850, khachHangMoi: 250, khachHangQuayLai: 1320 },
  { month: 'Tháng 6', tongKhachHang: 2050, khachHangMoi: 280, khachHangQuayLai: 1480 },
];

export default function Reports() {
  const navigate = useNavigate();
  const [chartType, setChartType] = useState<'bar' | 'pie'>('bar');

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Báo cáo & Thống kê</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Doanh thu theo tháng</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setChartType('bar')}
                className={`p-2 rounded-lg transition-colors ${
                  chartType === 'bar'
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                title="Biểu đồ cột"
              >
                <BarChartIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => setChartType('pie')}
                className={`p-2 rounded-lg transition-colors ${
                  chartType === 'pie'
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                title="Biểu đồ tròn"
              >
                <PieChartIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                    tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '8px'
                    }}
                    formatter={(value: number) => [`${(value / 1000000).toFixed(1)}M ₫`, 'Doanh thu']}
                  />
                  <Bar 
                    dataKey="doanhThu" 
                    fill="#3b82f6" 
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              ) : (
                <PieChart>
                  <Pie
                    data={revenueData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(props: any) => {
                      const { name, percent } = props;
                      return `${name}: ${((percent as number) * 100).toFixed(0)}%`;
                    }}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="doanhThu"
                    nameKey="month"
                  >
                    {revenueData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '8px'
                    }}
                    formatter={(value: number, _name: string, props: any) => {
                      return [`${(value / 1000000).toFixed(1)}M ₫`, props.payload.month];
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: '12px' }}
                  />
                </PieChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Sản phẩm bán chạy</h2>
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-500 w-6">#{i}</span>
                  <span className="text-sm text-gray-900">Sản phẩm {i}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">{i * 25} đã bán</span>
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Tổng quan</h2>
            <span className="text-sm text-gray-500">Cập nhật lần cuối: Hôm nay</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Tổng doanh thu */}
            <div className="relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-100 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +12.5%
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Tổng doanh thu</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">500,000,000₫</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span className="text-green-600 font-medium">+55.5M₫</span>
                  <span className="text-gray-500">so với tháng trước</span>
                </p>
              </div>
            </div>

            {/* Tổng đơn hàng */}
            <div 
              onClick={() => navigate('/orders')}
              className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-100 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +6.7%
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Tổng đơn hàng</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">1,234</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-blue-600" />
                  <span className="text-blue-600 font-medium">+78 đơn</span>
                  <span className="text-gray-500">so với tháng trước</span>
                </p>
              </div>
            </div>

            {/* Tổng khách hàng */}
            <div 
              onClick={() => navigate('/customers')}
              className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border border-purple-100 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-purple-700 bg-purple-100 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +15.8%
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Tổng khách hàng</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">2,050</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-purple-600" />
                  <span className="text-purple-600 font-medium">+280 khách hàng</span>
                  <span className="text-gray-500">tháng này</span>
                </p>
              </div>
            </div>

            {/* Giá trị đơn hàng trung bình */}
            <div 
              onClick={() => navigate('/orders')}
              className="relative overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5 border border-orange-100 hover:shadow-lg transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-orange-100 rounded-lg group-hover:bg-orange-200 transition-colors">
                  <Package className="w-5 h-5 text-orange-600" />
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-orange-700 bg-orange-100 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +5.4%
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Đơn hàng trung bình</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">405,200₫</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-orange-600" />
                  <span className="text-orange-600 font-medium">+20,800₫</span>
                  <span className="text-gray-500">so với tháng trước</span>
                </p>
              </div>
            </div>
          </div>

          {/* Thống kê bổ sung */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Percent className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Tỷ lệ chuyển đổi</p>
                  <p className="text-lg font-semibold text-gray-900">3.2%</p>
                </div>
              </div>
              <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +0.3%
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <UserPlus className="w-4 h-4 text-pink-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Khách hàng mới</p>
                  <p className="text-lg font-semibold text-gray-900">280</p>
                </div>
              </div>
              <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +12%
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Tỷ lệ hoàn trả</p>
                  <p className="text-lg font-semibold text-gray-900">2.1%</p>
                </div>
              </div>
              <span className="text-xs text-red-600 font-medium flex items-center gap-1">
                <ArrowDownRight className="w-3 h-3" />
                -0.5%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Xu hướng</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  yAxisId="left"
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '8px'
                  }}
                  formatter={(value: number, name: string) => {
                    if (name === 'doanhThu') {
                      return [`${(value / 1000000).toFixed(1)}M ₫`, 'Doanh thu'];
                    }
                    return [value, name === 'donHang' ? 'Đơn hàng' : 'Hủy đơn'];
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '12px' }}
                  formatter={(value) => {
                    const labels: Record<string, string> = {
                      doanhThu: 'Doanh thu',
                      donHang: 'Đơn hàng',
                      huyDon: 'Hủy đơn'
                    };
                    return labels[value] || value;
                  }}
                />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="doanhThu" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="doanhThu"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="donHang" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="donHang"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="huyDon" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  dot={{ fill: '#ef4444', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="huyDon"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Thống kê khách hàng</h2>
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Tổng khách hàng</p>
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">2,050</p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +15.8% so với tháng trước
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Khách hàng mới</p>
                <UserPlus className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">280</p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +12% so với tháng trước
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Khách hàng quay lại</p>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">1,480</p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +12.1% so với tháng trước
              </p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={customerData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    padding: '8px'
                  }}
                  formatter={(value: number, name: string) => {
                    const labels: Record<string, string> = {
                      tongKhachHang: 'Tổng khách hàng',
                      khachHangMoi: 'Khách hàng mới',
                      khachHangQuayLai: 'Khách hàng quay lại'
                    };
                    return [value, labels[name] || name];
                  }}
                />
                <Legend 
                  wrapperStyle={{ fontSize: '12px' }}
                  formatter={(value) => {
                    const labels: Record<string, string> = {
                      tongKhachHang: 'Tổng khách hàng',
                      khachHangMoi: 'Khách hàng mới',
                      khachHangQuayLai: 'Khách hàng quay lại'
                    };
                    return labels[value] || value;
                  }}
                />
                <Bar 
                  dataKey="tongKhachHang" 
                  fill="#8b5cf6" 
                  radius={[8, 8, 0, 0]}
                  name="tongKhachHang"
                />
                <Bar 
                  dataKey="khachHangMoi" 
                  fill="#3b82f6" 
                  radius={[8, 8, 0, 0]}
                  name="khachHangMoi"
                />
                <Bar 
                  dataKey="khachHangQuayLai" 
                  fill="#10b981" 
                  radius={[8, 8, 0, 0]}
                  name="khachHangQuayLai"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}


