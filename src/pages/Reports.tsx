import { useState } from 'react';
import { BarChart3, TrendingUp, TrendingDown, DollarSign, BarChart as BarChartIcon, PieChart as PieChartIcon } from 'lucide-react';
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

export default function Reports() {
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
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="doanhThu"
                    nameKey="month"
                  >
                    {revenueData.map((entry, index) => (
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
                    formatter={(value: number, name: string, props: any) => {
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
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Tổng quan</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Tổng doanh thu</p>
                <p className="text-2xl font-bold text-gray-900">500,000,000₫</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Tổng đơn hàng</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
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
      </div>
    </div>
  );
}


