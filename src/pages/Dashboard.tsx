import { useState } from 'react';
import { DollarSign, ShoppingCart, Users, TrendingUp, ArrowUpRight, ArrowDownRight, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, ReferenceLine, PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar } from 'recharts';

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

// Mục tiêu cố định cho từng loại view
const TARGET_DAILY = 3500000; // 3.5M mỗi ngày
const TARGET_MONTHLY = 100000000; // 100M mỗi tháng
const TARGET_YEARLY = 1000000000; // 1B mỗi năm

// Dữ liệu doanh thu theo ngày (30 ngày gần nhất)
const generateDailyData = () => {
  const data = [];
  const today = new Date();
  // Base revenue với xu hướng tăng nhẹ và biến động tự nhiên
  let baseRevenue = 3500000; // Bắt đầu từ 3.5M
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    
    // Xu hướng tăng nhẹ theo thời gian
    const trend = (29 - i) * 50000; // Tăng 50k mỗi ngày
    // Biến động tự nhiên (cuối tuần thấp hơn, giữa tuần cao hơn)
    const dayOfWeek = date.getDay();
    const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? -0.15 : 0.1;
    // Biến động ngẫu nhiên nhẹ
    const randomVariation = (Math.random() - 0.5) * 800000;
    
    const revenue = Math.max(2000000, baseRevenue + trend + (baseRevenue * weekendFactor) + randomVariation);
    
    data.push({
      date: `${day}/${month}`,
      revenue: Math.round(revenue),
    });
  }
  return data;
};

// Dữ liệu doanh thu theo tháng - có xu hướng tăng trưởng tự nhiên
const revenueDataMonthly = [
  { period: 'T1', revenue: 105000000 },
  { period: 'T2', revenue: 112000000 },
  { period: 'T3', revenue: 108000000 },
  { period: 'T4', revenue: 118000000 },
  { period: 'T5', revenue: 125000000 },
  { period: 'T6', revenue: 130000000 },
];

// Dữ liệu doanh thu theo năm - xu hướng tăng trưởng ổn định
const revenueDataYearly = [
  { period: '2020', revenue: 1280000000 },
  { period: '2021', revenue: 1420000000 },
  { period: '2022', revenue: 1580000000 },
  { period: '2023', revenue: 1720000000 },
  { period: '2024', revenue: 1880000000 },
];

// Dữ liệu phân bổ doanh thu theo danh mục
const revenueByCategory = [
  { name: 'Điện tử', value: 45000000, color: '#10b981' },
  { name: 'Thời trang', value: 35000000, color: '#3b82f6' },
  { name: 'Gia dụng', value: 25000000, color: '#8b5cf6' },
  { name: 'Thực phẩm', value: 20000000, color: '#f59e0b' },
];

// Dữ liệu tăng trưởng theo tuần
const growthData = [
  { week: 'Tuần 1', growth: 12.5, revenue: 28000000 },
  { week: 'Tuần 2', growth: 15.2, revenue: 32000000 },
  { week: 'Tuần 3', growth: 18.7, revenue: 35000000 },
  { week: 'Tuần 4', growth: 23.5, revenue: 40000000 },
];

// Dữ liệu khách hàng
const customerData = [
  { period: 'Tháng 1', total: 4500, new: 320, returning: 4180 },
  { period: 'Tháng 2', total: 4800, new: 380, returning: 4420 },
  { period: 'Tháng 3', total: 5100, new: 420, returning: 4680 },
  { period: 'Tháng 4', total: 5400, new: 450, returning: 4950 },
  { period: 'Tháng 5', total: 5600, new: 480, returning: 5120 },
  { period: 'Tháng 6', total: 5678, new: 520, returning: 5158 },
];

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

export default function Dashboard() {
  const [viewType, setViewType] = useState<'day' | 'month' | 'year'>('month');
  const [dailyData] = useState(generateDailyData());
  const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

  const getChartData = () => {
    switch (viewType) {
      case 'day':
        return dailyData;
      case 'month':
        return revenueDataMonthly;
      case 'year':
        return revenueDataYearly;
      default:
        return revenueDataMonthly;
    }
  };

  const getXAxisKey = () => {
    switch (viewType) {
      case 'day':
        return 'date';
      case 'month':
      case 'year':
        return 'period';
      default:
        return 'period';
    }
  };

  const getChartTitle = () => {
    switch (viewType) {
      case 'day':
        return 'Doanh thu theo ngày';
      case 'month':
        return 'Doanh thu theo tháng';
      case 'year':
        return 'Doanh thu theo năm';
      default:
        return 'Doanh thu';
    }
  };

  const formatYAxis = (value: number) => {
    if (viewType === 'year') {
      return `${(value / 1000000000).toFixed(1)}B`;
    }
    return `${(value / 1000000).toFixed(0)}M`;
  };

  const formatTooltip = (value: number) => {
    if (viewType === 'year') {
      return `${(value / 1000000000).toFixed(2)}B₫`;
    }
    return `${(value / 1000000).toFixed(1)}M₫`;
  };

  // Lấy mục tiêu cố định dựa trên view type
  const getTargetValue = () => {
    switch (viewType) {
      case 'day':
        return TARGET_DAILY;
      case 'month':
        return TARGET_MONTHLY;
      case 'year':
        return TARGET_YEARLY;
      default:
        return TARGET_MONTHLY;
    }
  };

  // Custom Tooltip Content
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    const revenueEntries = payload.filter((p: any) => p.dataKey === 'revenue');
    const revenueEntry = revenueEntries.length > 0 ? revenueEntries[0] : null;
    const targetValue = getTargetValue();

    if (!revenueEntry) return null;

    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
        <p className="font-semibold text-gray-900 mb-2">{label}</p>
        {revenueEntry && (
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-600">Doanh thu thực tế:</span>
            <span className="text-sm font-semibold text-gray-900">
              {formatTooltip(revenueEntry.value)}
            </span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span className="text-sm text-gray-600">Mục tiêu:</span>
          <span className="text-sm font-semibold text-gray-900">
            {formatTooltip(targetValue)}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      
      {/* Thống kê tổng quan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.change.startsWith('+') ? (
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-600" />
                    )}
                    <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </p>
                    <span className="text-sm text-gray-500">so với tháng trước</span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Phần Doanh thu - chỉ có biểu đồ */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-900">{getChartTitle()}</h2>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Toggle buttons */}
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewType('day')}
                  className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                    viewType === 'day'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Ngày
                </button>
                <button
                  onClick={() => setViewType('month')}
                  className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                    viewType === 'month'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Tháng
                </button>
                <button
                  onClick={() => setViewType('year')}
                  className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                    viewType === 'year'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Năm
                </button>
              </div>
              {/* Legend */}
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-gray-600">Doanh thu thực tế</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-gray-600">Mục tiêu</span>
                </div>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={getChartData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey={getXAxisKey()} stroke="#6b7280" />
              <YAxis 
                stroke="#6b7280"
                tickFormatter={formatYAxis}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                formatter={(value) => {
                  // Chỉ hiển thị legend cho các tên hợp lệ
                  if (value === "Doanh thu thực tế" || value === "Mục tiêu") {
                    return value;
                  }
                  return "";
                }}
              />
              {/* Đường mục tiêu cố định (ReferenceLine) - màu đỏ */}
              <ReferenceLine 
                y={getTargetValue()} 
                stroke="#ef4444" 
                strokeWidth={2}
                strokeDasharray="5 5"
                label={{ value: "Mục tiêu", position: "right", fill: "#ef4444", fontSize: 12 }}
              />
              {/* Đường doanh thu thực tế - màu xanh lá cây */}
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 5 }}
                activeDot={{ r: 7 }}
                name="Doanh thu thực tế"
              />
            </LineChart>
          </ResponsiveContainer>
      </div>

      {/* Grid cho biểu đồ tròn và bảng khách hàng */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Biểu đồ phân bổ doanh thu */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Phân bổ doanh thu theo danh mục</h2>
            <button
              onClick={() => setChartType(chartType === 'pie' ? 'bar' : 'pie')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title={chartType === 'pie' ? 'Chuyển sang biểu đồ cột' : 'Chuyển sang biểu đồ tròn'}
            >
              {chartType === 'pie' ? (
                <BarChart3 className="w-5 h-5 text-gray-600" />
              ) : (
                <PieChartIcon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            {chartType === 'pie' ? (
              <PieChart>
                <Pie
                  data={revenueByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {revenueByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `${(value / 1000000).toFixed(1)}M₫`}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
              </PieChart>
            ) : (
              <BarChart data={revenueByCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis 
                  stroke="#6b7280"
                  tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                />
                <Tooltip 
                  formatter={(value: number) => `${(value / 1000000).toFixed(1)}M₫`}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {revenueByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {revenueByCategory.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: COLORS[index] }}></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">{(item.value / 1000000).toFixed(1)}M₫</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bảng khách hàng */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Thống kê khách hàng</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thời kỳ</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Tổng KH</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">KH mới</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">KH quay lại</th>
                </tr>
              </thead>
              <tbody>
                {customerData.map((row, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-900">{row.period}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-gray-900">
                      {row.total.toLocaleString('vi-VN')}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-green-600 font-medium">
                      +{row.new.toLocaleString('vi-VN')}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-blue-600">
                      {row.returning.toLocaleString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50">
                  <td className="py-3 px-4 text-sm font-semibold text-gray-900">Tổng cộng</td>
                  <td className="py-3 px-4 text-sm text-right font-semibold text-gray-900">
                    {customerData.reduce((sum, row) => sum + row.total, 0).toLocaleString('vi-VN')}
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-semibold text-green-600">
                    +{customerData.reduce((sum, row) => sum + row.new, 0).toLocaleString('vi-VN')}
                  </td>
                  <td className="py-3 px-4 text-sm text-right font-semibold text-blue-600">
                    {customerData.reduce((sum, row) => sum + row.returning, 0).toLocaleString('vi-VN')}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* Phần Tăng trưởng chuyên nghiệp */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Tăng trưởng doanh thu</h2>
            <p className="text-sm text-gray-500 mt-1">Theo dõi xu hướng tăng trưởng theo tuần</p>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-600 rounded"></div>
              <span className="text-gray-600">Tỷ lệ tăng trưởng (%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-gray-600">Doanh thu (M₫)</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={growthData}>
            <defs>
              <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="week" stroke="#6b7280" />
            <YAxis 
              yAxisId="left"
              stroke="#10b981"
              label={{ value: 'Tăng trưởng (%)', angle: -90, position: 'insideLeft' }}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="#3b82f6"
              tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
              label={{ value: 'Doanh thu (M₫)', angle: 90, position: 'insideRight' }}
            />
            <Tooltip 
              formatter={(value: number, name: string) => {
                if (name === 'growth') return `${value.toFixed(1)}%`;
                return `${(value / 1000000).toFixed(1)}M₫`;
              }}
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Legend />
            <Area 
              yAxisId="left"
              type="monotone" 
              dataKey="growth" 
              stroke="#10b981" 
              fillOpacity={1} 
              fill="url(#colorGrowth)"
              name="Tỷ lệ tăng trưởng (%)"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="revenue" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 5 }}
              activeDot={{ r: 7 }}
              name="Doanh thu (M₫)"
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          {growthData.map((item, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">{item.week}</p>
              <p className="text-2xl font-bold text-gray-900">{item.growth.toFixed(1)}%</p>
              <p className="text-xs text-gray-500 mt-1">Doanh thu: {(item.revenue / 1000000).toFixed(1)}M₫</p>
            </div>
          ))}
        </div>
      </div>

      {/* Đơn hàng gần đây và sản phẩm bán chạy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Đơn hàng gần đây</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 hover:bg-gray-50 transition-colors rounded px-2">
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

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Sản phẩm bán chạy</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 py-2 border-b border-gray-100 hover:bg-gray-50 transition-colors rounded px-2">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg"></div>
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


