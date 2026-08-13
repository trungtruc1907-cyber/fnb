import React, { useState } from 'react';
import {
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Bike,
  QrCode,
  Receipt,
  ShoppingBag,
  ShoppingCart,
  Utensils,
  Wallet,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ActivityItem,
  CategoryPerformance,
  HourlyData,
  MetricCardData,
  MenuItem,
} from '../types';

interface OverviewTabProps {
  metrics: MetricCardData;
  hourlyData: HourlyData[];
  categoryPerformance: CategoryPerformance[];
  topItems: MenuItem[];
  activities: ActivityItem[];
  timeRange: string;
  setTimeRange: (range: string) => void;
  selectedBranch: string;
  setSelectedBranch: (branch: string) => void;
  onOpenQuickLinkModal?: (type: 'delivery' | 'qr' | 'loan') => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  metrics,
  hourlyData,
  categoryPerformance,
  topItems,
  activities,
  timeRange,
  setTimeRange,
  selectedBranch,
  setSelectedBranch,
  onOpenQuickLinkModal,
}) => {
  const [revenueSubTab, setRevenueSubTab] = useState<'hour' | 'day' | 'dayofweek'>('hour');
  const [customerSubTab, setCustomerSubTab] = useState<'hour' | 'day' | 'dayofweek'>('hour');
  const [menuGroupType, setMenuGroupType] = useState<'group' | 'type'>('group');
  const [selectedCategoryGroup, setSelectedCategoryGroup] = useState<string>('SÚP');

  // Filter top items by selected category
  const filteredTopItems = topItems.filter((item) =>
    selectedCategoryGroup === 'ALL' ? true : item.category === selectedCategoryGroup
  );

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat('vi-VN').format(amount);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Title & Branch Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 font-['Hanken_Grotesk']">
          Bức tranh kinh doanh
        </h1>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md py-1.5 pl-3 pr-8 text-sm font-medium text-gray-700 shadow-2xs focus:outline-none focus:ring-2 focus:ring-kiot-navy"
            >
              <option value="all">Tất cả chi nhánh</option>
              <option value="b1">Chi nhánh trung tâm</option>
              <option value="b2">Chi nhánh Quận 1</option>
              <option value="b3">Chi nhánh Cầu Giấy</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Main Grid: Left Column 3/4, Right Column 1/4 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left 3 Columns */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top 3 Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Doanh thu hôm nay */}
            <div className="bg-[#e7eeff] rounded-lg p-5 border border-[#d8e3fa] relative overflow-hidden shadow-2xs">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#1b0b55]"></div>
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-sm font-medium text-gray-700 flex items-center">
                  Doanh thu hôm nay
                  <span className="text-xs text-gray-500 font-normal ml-1 flex items-center">
                    Bao gồm VAT <Info className="w-3 h-3 ml-0.5" />
                  </span>
                </h3>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1 font-['Hanken_Grotesk'] font-mono-num">
                {formatVND(metrics.todayRevenue)}
              </div>
              <div className="text-xs font-semibold text-emerald-600 mb-4 flex items-center">
                <ArrowUp className="w-3.5 h-3.5 mr-0.5" />
                {metrics.revenueVsYesterdayPercent}%{' '}
                <span className="text-gray-500 font-normal ml-1">So với Hôm qua</span>
              </div>
              <div className="border-t border-[#d8e3fa] pt-2 space-y-1 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Giảm giá hóa đơn</span>
                  <span className="font-semibold text-gray-900">
                    {formatVND(metrics.discountTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Trả hàng (0)</span>
                  <span className="font-semibold text-gray-900">
                    {formatVND(metrics.returnsTotal)}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Số lượng đơn hôm nay */}
            <div className="bg-[#f0fdf4] rounded-lg p-5 border border-[#dcfce7] relative overflow-hidden shadow-2xs">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500"></div>
              <h3 className="text-sm font-medium text-gray-700 mb-1">Số lượng đơn hôm nay</h3>
              <div className="text-2xl font-bold text-gray-900 mb-1 font-['Hanken_Grotesk'] font-mono-num">
                {metrics.todayOrdersCount}
              </div>
              <div className="text-xs font-semibold text-emerald-600 mb-4 flex items-center">
                <ArrowUp className="w-3.5 h-3.5 mr-0.5" />
                {metrics.ordersVsYesterdayPercent}%{' '}
                <span className="text-gray-500 font-normal ml-1">So với Hôm qua</span>
              </div>
              <div className="border-t border-[#bbf7d0] pt-2 space-y-1 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Trung bình đơn</span>
                  <span className="font-semibold text-gray-900">
                    {formatVND(metrics.averagePerOrder)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Số khách/đơn</span>
                  <span className="font-semibold text-gray-900 flex items-center">
                    {metrics.customersPerOrder} <Info className="w-3 h-3 ml-1 text-gray-400" />
                  </span>
                </div>
              </div>
            </div>

            {/* 3. Tỷ lệ phủ bàn */}
            <div className="bg-[#ffddb0] rounded-lg p-5 border border-[#fcbb51] relative overflow-hidden shadow-2xs">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ffbd54]"></div>
              <h3 className="text-sm font-medium text-[#734d00] mb-1">Tỷ lệ phủ bàn</h3>
              <div className="text-2xl font-bold text-[#291800] mb-1 font-['Hanken_Grotesk'] font-mono-num">
                {metrics.occupancyPercent}%
              </div>
              <div className="text-xs text-[#614000] mb-4 font-medium">
                {metrics.tablesInUse}/{metrics.totalTables} bàn đang sử dụng
              </div>
              <div className="border-t border-[#fcbb51] pt-2 space-y-1 text-xs">
                <div className="flex justify-between text-[#614000]">
                  <span>Đơn đang phục vụ ({metrics.servingOrdersCount})</span>
                  <span className="font-semibold text-[#291800]">
                    {metrics.servingOrdersCount}
                  </span>
                </div>
                <div className="flex justify-between text-[#614000]">
                  <span>Khách đang phục vụ</span>
                  <span className="font-semibold text-[#291800]">
                    {metrics.servingCustomersCount}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Revenue Bar Chart */}
            <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-2xs">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 flex items-center">
                    Doanh thu thuần <Info className="w-4 h-4 text-gray-400 ml-1" />
                  </h3>
                  <div className="text-lg font-bold text-gray-900 font-['Hanken_Grotesk'] font-mono-num">
                    14,981,000{' '}
                    <span className="text-xs font-normal text-gray-500">(12 hóa đơn)</span>
                  </div>
                </div>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="text-xs border border-gray-300 rounded-md bg-gray-50 py-1 px-2 text-gray-700"
                >
                  <option value="7days">7 ngày qua</option>
                  <option value="today">Hôm nay</option>
                  <option value="thisweek">Tuần này</option>
                  <option value="thismonth">Tháng này</option>
                </select>
              </div>

              {/* Sub-tabs */}
              <div className="border-b border-gray-200 mb-4">
                <nav className="-mb-px flex space-x-6 text-xs font-medium">
                  <button
                    onClick={() => setRevenueSubTab('hour')}
                    className={`py-2 border-b-2 font-semibold ${
                      revenueSubTab === 'hour'
                        ? 'border-[#ffbd54] text-[#1b0b55]'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Theo giờ
                  </button>
                  <button
                    onClick={() => setRevenueSubTab('day')}
                    className={`py-2 border-b-2 ${
                      revenueSubTab === 'day'
                        ? 'border-[#ffbd54] text-[#1b0b55] font-semibold'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Theo ngày
                  </button>
                  <button
                    onClick={() => setRevenueSubTab('dayofweek')}
                    className={`py-2 border-b-2 ${
                      revenueSubTab === 'dayofweek'
                        ? 'border-[#ffbd54] text-[#1b0b55] font-semibold'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Theo thứ
                  </button>
                </nav>
              </div>

              {/* Chart */}
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis
                      dataKey="time"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#6b7280', fontSize: 11 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => (val === 0 ? '0' : `${val} Tr`)}
                      tick={{ fill: '#6b7280', fontSize: 11 }}
                    />
                    <Tooltip
                      formatter={(val: number) => [`${val} Triệu VNĐ`, 'Doanh thu']}
                      contentStyle={{
                        backgroundColor: '#1b0b55',
                        color: '#fff',
                        borderRadius: '6px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="revenue" fill="#1b0b55" radius={[4, 4, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Customer Count Area Chart */}
            <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-2xs">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-base font-semibold text-gray-900">Lượng khách hàng</h3>
                  <div className="text-lg font-bold text-gray-900 font-['Hanken_Grotesk'] font-mono-num">
                    43 lượt khách
                  </div>
                </div>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="text-xs border border-gray-300 rounded-md bg-gray-50 py-1 px-2 text-gray-700"
                >
                  <option value="7days">7 ngày qua</option>
                  <option value="today">Hôm nay</option>
                  <option value="thisweek">Tuần này</option>
                  <option value="thismonth">Tháng này</option>
                </select>
              </div>

              {/* Sub-tabs */}
              <div className="border-b border-gray-200 mb-4">
                <nav className="-mb-px flex space-x-6 text-xs font-medium">
                  <button
                    onClick={() => setCustomerSubTab('hour')}
                    className={`py-2 border-b-2 font-semibold ${
                      customerSubTab === 'hour'
                        ? 'border-[#ffbd54] text-[#1b0b55]'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Theo giờ
                  </button>
                  <button
                    onClick={() => setCustomerSubTab('day')}
                    className={`py-2 border-b-2 ${
                      customerSubTab === 'day'
                        ? 'border-[#ffbd54] text-[#1b0b55] font-semibold'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Theo ngày
                  </button>
                  <button
                    onClick={() => setCustomerSubTab('dayofweek')}
                    className={`py-2 border-b-2 ${
                      customerSubTab === 'dayofweek'
                        ? 'border-[#ffbd54] text-[#1b0b55] font-semibold'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Theo thứ
                  </button>
                </nav>
              </div>

              {/* Area Chart */}
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="custColor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ffbd54" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#ffbd54" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="time"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#6b7280', fontSize: 11 }}
                    />
                    <YAxis tickLine={false} axisLine={false} tick={{ fill: '#6b7280', fontSize: 11 }} />
                    <Tooltip
                      formatter={(val: number) => [`${val} khách`, 'Lượt khách']}
                      contentStyle={{
                        backgroundColor: '#734d00',
                        color: '#fff',
                        borderRadius: '6px',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="customers"
                      stroke="#ffbd54"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#custColor)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Menu Performance Section ("Hiệu quả thực đơn") */}
          <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-gray-900">Hiệu quả thực đơn</h3>
              <div className="flex items-center space-x-3">
                <div className="bg-gray-100 p-1 rounded-md inline-flex text-xs font-semibold">
                  <button
                    onClick={() => setMenuGroupType('group')}
                    className={`px-3 py-1 rounded transition-colors ${
                      menuGroupType === 'group'
                        ? 'bg-[#ffbd54] text-[#734d00] shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Theo nhóm
                  </button>
                  <button
                    onClick={() => setMenuGroupType('type')}
                    className={`px-3 py-1 rounded transition-colors ${
                      menuGroupType === 'type'
                        ? 'bg-[#ffbd54] text-[#734d00] shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Theo loại
                  </button>
                </div>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="text-xs border border-gray-300 rounded-md bg-gray-50 py-1.5 px-2 text-gray-700"
                >
                  <option value="7days">7 ngày qua</option>
                  <option value="today">Hôm nay</option>
                  <option value="thismonth">Tháng này</option>
                </select>
              </div>
            </div>

            {/* 3 Average metric pills */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-3 bg font-sans bg-gray-50 rounded-lg border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-purple-100 text-kiot-navy flex items-center justify-center text-lg">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 flex items-center">
                    Giá trị trung bình/món <Info className="w-3 h-3 ml-1 text-gray-400" />
                  </div>
                  <div className="text-lg font-bold text-gray-900 font-['Hanken_Grotesk'] font-mono-num">
                    61,265
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xl select-none">
                  🍔
                </div>
                <div>
                  <div className="text-xs text-gray-500 flex items-center">
                    Giá trị trung bình/đồ ăn <Info className="w-3 h-3 ml-1 text-gray-400" />
                  </div>
                  <div className="text-lg font-bold text-gray-900 font-['Hanken_Grotesk'] font-mono-num">
                    0
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl select-none">
                  🥤
                </div>
                <div>
                  <div className="text-xs text-gray-500 flex items-center">
                    Giá trị trung bình/đồ uống <Info className="w-3 h-3 ml-1 text-gray-400" />
                  </div>
                  <div className="text-lg font-bold text-gray-900 font-['Hanken_Grotesk'] font-mono-num">
                    0
                  </div>
                </div>
              </div>
            </div>

            {/* Split: Donut Chart Left & Table Right */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category Donut Chart */}
              <div className="border border-gray-200 rounded-lg p-4 flex flex-col items-center">
                <h4 className="text-sm font-semibold text-gray-800 self-start mb-2">Nhóm món</h4>
                <div className="h-48 w-48 relative mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryPerformance}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {categoryPerformance.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-gray-600 font-medium">
                  {categoryPerformance.map((item) => (
                    <div key={item.name} className="flex items-center">
                      <span
                        className="w-3 h-3 rounded-2xs mr-1.5"
                        style={{ backgroundColor: item.color }}
                      ></span>
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* Group Details Table */}
              <div className="border border-gray-200 rounded-lg overflow-hidden flex flex-col">
                <div className="p-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-800">Chi tiết từng nhóm món</h4>
                  <select
                    value={selectedCategoryGroup}
                    onChange={(e) => setSelectedCategoryGroup(e.target.value)}
                    className="text-xs border border-gray-300 rounded px-2 py-1 bg-white text-gray-800 font-medium"
                  >
                    <option value="SÚP">SÚP</option>
                    <option value="MÓN KHAI VỊ">MÓN KHAI VỊ</option>
                    <option value="TEA">TEA</option>
                    <option value="CLASSIC COCKTAILS">CLASSIC COCKTAILS</option>
                    <option value="BIA & THUỐC LÁ">BIA & THUỐC LÁ</option>
                    <option value="ALL">TẤT CẢ NHÓM</option>
                  </select>
                </div>

                <div className="overflow-x-auto flex-1">
                  <table className="min-w-full divide-y divide-gray-200 text-xs">
                    <thead className="bg-white text-gray-500 font-semibold">
                      <tr>
                        <th className="px-3 py-2 text-left w-10">STT</th>
                        <th className="px-3 py-2 text-left">Top 10 món bán chạy</th>
                        <th className="px-3 py-2 text-right">Số lượng bán</th>
                        <th className="px-3 py-2 text-right">Doanh thu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      {filteredTopItems.slice(0, 5).map((item, idx) => (
                        <tr
                          key={item.id}
                          className={idx % 2 === 0 ? 'bg-gray-50/50 hover:bg-gray-100/60' : 'hover:bg-gray-100/60'}
                        >
                          <td className="px-3 py-2 text-gray-500">{idx + 1}</td>
                          <td className="px-3 py-2 font-medium text-gray-900 truncate max-w-[150px]">
                            {item.name}
                          </td>
                          <td className="px-3 py-2 text-right font-semibold text-gray-800 font-mono-num">
                            {item.soldCount}
                          </td>
                          <td className="px-3 py-2 text-right text-gray-500 font-mono-num">-</td>
                        </tr>
                      ))}
                      {filteredTopItems.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-3 py-4 text-center text-gray-400">
                            Chưa có dữ liệu cho nhóm này
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="px-3 py-2 bg-white border-t border-gray-200 text-xs text-gray-500 flex items-center justify-between">
                  <span>1-{Math.min(3, filteredTopItems.length)} trong {filteredTopItems.length}</span>
                  <div className="flex space-x-1">
                    <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column (Side Widgets) */}
        <div className="space-y-6">
          {/* Quick Action Links Widget */}
          <div className="bg-white rounded-lg border border-gray-200 p-2 shadow-2xs space-y-1">
            {/* Grab / Delivery */}
            <div
              onClick={() => onOpenQuickLinkModal?.('delivery')}
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-purple-100 text-kiot-navy flex items-center justify-center text-sm font-semibold">
                  <Bike className="w-5 h-5 text-kiot-navy" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 group-hover:text-kiot-navy">
                    Giao món siêu tốc
                  </div>
                  <div className="text-xs text-gray-500">Grab, Ahamove, XanhSM</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
            </div>

            {/* QR Payment */}
            <div
              onClick={() => onOpenQuickLinkModal?.('qr')}
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm font-semibold">
                  <QrCode className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 group-hover:text-amber-700">
                    Thanh toán
                  </div>
                  <div className="text-xs text-gray-500">Cài đặt QR ting ting miễn phí</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
            </div>

            {/* KiotViet Capital Loan */}
            <div
              onClick={() => onOpenQuickLinkModal?.('loan')}
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-purple-100 text-kiot-navy flex items-center justify-center text-sm font-semibold">
                  <Wallet className="w-5 h-5 text-kiot-navy" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 group-hover:text-kiot-navy">
                    Vay vốn
                  </div>
                  <div className="text-xs text-gray-500">Giải ngân tới 1 tỷ đồng chỉ trong 24H</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
            </div>
          </div>

          {/* Activity Stream Feed ("Hoạt động gần đây") */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-2xs flex flex-col h-[520px]">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900">Hoạt động gần đây</h3>
              <span className="text-2xs bg-purple-100 text-kiot-navy px-2 py-0.5 rounded-full font-medium">
                Live
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar">
              {activities.map((act, index) => (
                <div key={act.id} className="flex items-start space-x-3 relative">
                  {/* Icon bubble */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 z-10 shadow-2xs ${
                      act.type === 'sale'
                        ? 'bg-purple-100 text-kiot-navy'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {act.type === 'sale' ? (
                      <ShoppingCart className="w-4 h-4" />
                    ) : (
                      <Receipt className="w-4 h-4" />
                    )}
                  </div>

                  {/* Vertical connecting line */}
                  {index < activities.length - 1 && (
                    <div className="absolute top-8 bottom-[-20px] left-4 w-px bg-gray-200 z-0"></div>
                  )}

                  {/* Activity Content */}
                  <div>
                    <p className="text-xs text-gray-800 leading-snug">
                      <span className="font-semibold text-kiot-navy">{act.user}</span> vừa{' '}
                      <span className="font-semibold text-kiot-navy">{act.action}</span> với giá trị{' '}
                      <span className="font-semibold font-mono-num">{formatVND(act.amount)} đ</span> tại{' '}
                      {act.location}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-1">{act.timeAgo}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
