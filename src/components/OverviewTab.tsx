import React, { useState } from 'react';
import {
  ArrowUpRight,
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
  TrendingUp,
  Users,
  Grid,
  Calendar,
  Sparkles,
  ArrowRight,
  Pizza,
  Coffee,
  CheckCircle2,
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
  CartesianGrid,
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
  onOpenPosModal?: () => void;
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
  onOpenPosModal,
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

  // Custom Chart Tooltips
  const CustomRevenueTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg shadow-xl border border-slate-800 text-xs">
          <div className="text-slate-400 font-medium">{label}</div>
          <div className="text-sm font-bold text-amber-400 font-mono-num mt-0.5">
            {payload[0].value} Tr VNĐ
          </div>
          <div className="text-[10px] text-slate-400">Doanh thu thuần</div>
        </div>
      );
    }
    return null;
  };

  const CustomCustomerTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white px-3 py-2 rounded-lg shadow-xl border border-slate-800 text-xs">
          <div className="text-slate-400 font-medium">{label}</div>
          <div className="text-sm font-bold text-emerald-400 font-mono-num mt-0.5">
            {payload[0].value} lượt khách
          </div>
          <div className="text-[10px] text-slate-400">Lượng khách hàng</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner / Dashboard Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-['Hanken_Grotesk']">
              Bức tranh kinh doanh
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-[#1877f2] border border-blue-100">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1877f2] mr-1.5 animate-pulse"></span>
              Thời gian thực
            </span>
          </div>
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Hôm nay: {new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
          </p>
        </div>
      </div>

      {/* Main 4-Column Layout (3 Cols Main Content + 1 Col Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left 3 Columns */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top 3 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Card 1: Doanh thu hôm nay */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1877f2] flex items-center justify-center font-bold">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-600">
                      Doanh thu hôm nay
                    </h3>
                    <span className="text-[10px] text-slate-400">Bao gồm VAT</span>
                  </div>
                </div>
                <div className="flex items-center space-x-0.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-100">
                  <ArrowUpRight className="w-3 h-3" />
                  <span>{metrics.revenueVsYesterdayPercent}%</span>
                </div>
              </div>

              <div className="text-2xl font-black text-slate-900 mb-4 font-['Hanken_Grotesk'] font-mono-num tracking-tight">
                {formatVND(metrics.todayRevenue)} <span className="text-sm font-bold text-slate-500">đ</span>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Giảm giá hóa đơn</span>
                  <span className="font-semibold text-slate-800 font-mono-num">
                    {formatVND(metrics.discountTotal)} đ
                  </span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Trả hàng</span>
                  <span className="font-semibold text-slate-800 font-mono-num">
                    {formatVND(metrics.returnsTotal)} đ
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2: Số lượng đơn hôm nay */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-600">
                      Số lượng đơn
                    </h3>
                    <span className="text-[10px] text-slate-400">Hoàn thành hôm nay</span>
                  </div>
                </div>
                <div className="flex items-center space-x-0.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-100">
                  <ArrowUpRight className="w-3 h-3" />
                  <span>+{metrics.todayOrdersCount}</span>
                </div>
              </div>

              <div className="text-2xl font-black text-slate-900 mb-4 font-['Hanken_Grotesk'] font-mono-num tracking-tight">
                {metrics.todayOrdersCount} <span className="text-sm font-bold text-slate-500">hóa đơn</span>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Trung bình đơn</span>
                  <span className="font-semibold text-slate-800 font-mono-num">
                    {formatVND(metrics.averagePerOrder)} đ
                  </span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Khách / đơn</span>
                  <span className="font-semibold text-slate-800 font-mono-num">
                    {metrics.customersPerOrder} khách
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3: Tỷ lệ phủ bàn */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <Grid className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-slate-600">
                      Tỷ lệ phủ bàn
                    </h3>
                    <span className="text-[10px] text-slate-400">{metrics.tablesInUse}/{metrics.totalTables} bàn đang dùng</span>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
                  {metrics.totalTables - metrics.tablesInUse} bàn trống
                </span>
              </div>

              <div className="text-2xl font-black text-slate-900 mb-2 font-['Hanken_Grotesk'] font-mono-num tracking-tight">
                {metrics.occupancyPercent}%
              </div>

              {/* Mini progress bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full mb-3 overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(4, metrics.occupancyPercent)}%` }}
                ></div>
              </div>

              <div className="border-t border-slate-100 pt-2 space-y-1 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Đang phục vụ</span>
                  <span className="font-semibold text-slate-800 font-mono-num">
                    {metrics.servingOrdersCount} đơn ({metrics.servingCustomersCount} khách)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue & Customer Charts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Revenue Bar Chart */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1">
                    Doanh thu thuần
                    <Info className="w-3.5 h-3.5 text-slate-400" />
                  </h3>
                  <div className="text-lg font-black text-slate-900 font-['Hanken_Grotesk'] font-mono-num mt-0.5">
                    14.981.000 <span className="text-xs font-medium text-slate-500">(12 hóa đơn)</span>
                  </div>
                </div>

                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="text-xs border border-slate-200 rounded-lg bg-slate-50 py-1 px-2.5 text-slate-700 font-medium focus:outline-none"
                >
                  <option value="7days">7 ngày qua</option>
                  <option value="today">Hôm nay</option>
                  <option value="thismonth">Tháng này</option>
                </select>
              </div>

              {/* Sub-tab pills */}
              <div className="flex space-x-1.5 p-1 bg-slate-100 rounded-xl mb-4 self-start text-xs font-semibold">
                <button
                  onClick={() => setRevenueSubTab('hour')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    revenueSubTab === 'hour'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Theo giờ
                </button>
                <button
                  onClick={() => setRevenueSubTab('day')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    revenueSubTab === 'day'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Theo ngày
                </button>
                <button
                  onClick={() => setRevenueSubTab('dayofweek')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    revenueSubTab === 'dayofweek'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Theo thứ
                </button>
              </div>

              {/* Recharts Bar */}
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                      dataKey="time"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#64748b', fontSize: 11 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => (val === 0 ? '0' : `${val} Tr`)}
                      tick={{ fill: '#64748b', fontSize: 11 }}
                    />
                    <Tooltip content={<CustomRevenueTooltip />} />
                    <Bar
                      dataKey="revenue"
                      fill="#1877f2"
                      radius={[6, 6, 0, 0]}
                      barSize={20}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 2. Customers Area Chart */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Lượng khách hàng</h3>
                  <div className="text-lg font-black text-slate-900 font-['Hanken_Grotesk'] font-mono-num mt-0.5">
                    43 <span className="text-xs font-medium text-slate-500">lượt khách</span>
                  </div>
                </div>

                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="text-xs border border-slate-200 rounded-lg bg-slate-50 py-1 px-2.5 text-slate-700 font-medium focus:outline-none"
                >
                  <option value="7days">7 ngày qua</option>
                  <option value="today">Hôm nay</option>
                  <option value="thismonth">Tháng này</option>
                </select>
              </div>

              {/* Sub-tab pills */}
              <div className="flex space-x-1.5 p-1 bg-slate-100 rounded-xl mb-4 self-start text-xs font-semibold">
                <button
                  onClick={() => setCustomerSubTab('hour')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    customerSubTab === 'hour'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Theo giờ
                </button>
                <button
                  onClick={() => setCustomerSubTab('day')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    customerSubTab === 'day'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Theo ngày
                </button>
                <button
                  onClick={() => setCustomerSubTab('dayofweek')}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    customerSubTab === 'dayofweek'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Theo thứ
                </button>
              </div>

              {/* Recharts Area */}
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hourlyData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="customerGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                      dataKey="time"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#64748b', fontSize: 11 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#64748b', fontSize: 11 }}
                    />
                    <Tooltip content={<CustomCustomerTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="customers"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#customerGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Menu Performance Section ("Hiệu quả thực đơn") */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Hiệu quả thực đơn</h3>
                <p className="text-xs text-slate-500">Phân tích giá trị trung bình món và nhóm hàng bán chạy</p>
              </div>

              <div className="flex items-center space-x-2">
                <div className="bg-slate-100 p-1 rounded-xl inline-flex text-xs font-semibold">
                  <button
                    onClick={() => setMenuGroupType('group')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      menuGroupType === 'group'
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Theo nhóm
                  </button>
                  <button
                    onClick={() => setMenuGroupType('type')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      menuGroupType === 'type'
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Theo loại
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Average Value Metric Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center space-x-3 p-3.5 bg-slate-50/80 rounded-xl border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1877f2] flex items-center justify-center">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Giá trị TB / món</div>
                  <div className="text-base font-bold text-slate-900 font-mono-num">
                    61.265 <span className="text-xs font-normal text-slate-500">đ</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3.5 bg-slate-50/80 rounded-xl border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Pizza className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Giá trị TB / đồ ăn</div>
                  <div className="text-base font-bold text-slate-900 font-mono-num">
                    72.500 <span className="text-xs font-normal text-slate-500">đ</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3.5 bg-slate-50/80 rounded-xl border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Giá trị TB / đồ uống</div>
                  <div className="text-base font-bold text-slate-900 font-mono-num">
                    48.000 <span className="text-xs font-normal text-slate-500">đ</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Split: Donut Chart & Detailed Top Items Table */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Donut Chart */}
              <div className="border border-slate-200/80 rounded-xl p-4 flex flex-col items-center bg-slate-50/40">
                <h4 className="text-xs font-bold text-slate-700 self-start mb-2 uppercase tracking-wider">
                  Cơ cấu nhóm món
                </h4>
                <div className="h-44 w-44 relative my-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryPerformance}
                        cx="50%"
                        cy="50%"
                        innerRadius={48}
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
                  {/* Donut Center Label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xs text-slate-400 font-medium">5 Nhóm</span>
                    <span className="text-sm font-black text-slate-800">100%</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 text-xs text-slate-600 font-medium mt-1">
                  {categoryPerformance.map((item) => (
                    <div key={item.name} className="flex items-center space-x-1.5 bg-white px-2 py-1 rounded-md border border-slate-100 shadow-2xs">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></span>
                      <span className="text-[11px]">{item.name}</span>
                      <span className="text-[11px] font-bold text-slate-800 font-mono-num">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ranked Top Items Table */}
              <div className="border border-slate-200/80 rounded-xl overflow-hidden flex flex-col bg-white">
                <div className="p-3 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Top món bán chạy
                  </h4>
                  <select
                    value={selectedCategoryGroup}
                    onChange={(e) => setSelectedCategoryGroup(e.target.value)}
                    className="text-xs border border-slate-300 rounded-lg px-2.5 py-1 bg-white text-slate-700 font-semibold focus:outline-none"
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
                  <table className="min-w-full divide-y divide-slate-100 text-xs">
                    <thead className="bg-slate-50/50 text-slate-500 font-semibold">
                      <tr>
                        <th className="px-3 py-2 text-center w-10">#</th>
                        <th className="px-3 py-2 text-left">Tên món</th>
                        <th className="px-3 py-2 text-right">Đã bán</th>
                        <th className="px-3 py-2 text-right">Đơn giá</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {filteredTopItems.slice(0, 5).map((item, idx) => {
                        const rankBadgeColor =
                          idx === 0
                            ? 'bg-amber-100 text-amber-800 font-bold'
                            : idx === 1
                            ? 'bg-slate-200 text-slate-700 font-bold'
                            : idx === 2
                            ? 'bg-orange-100 text-orange-800 font-bold'
                            : 'text-slate-400';

                        return (
                          <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-3 py-2.5 text-center">
                              <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] ${rankBadgeColor}`}>
                                {idx + 1}
                              </span>
                            </td>
                            <td className="px-3 py-2.5">
                              <div className="font-semibold text-slate-900 truncate max-w-[160px]">
                                {item.name}
                              </div>
                              <div className="text-[10px] text-slate-400">{item.code}</div>
                            </td>
                            <td className="px-3 py-2.5 text-right font-bold text-slate-800 font-mono-num">
                              {item.soldCount} <span className="text-[10px] font-normal text-slate-400">{item.unit}</span>
                            </td>
                            <td className="px-3 py-2.5 text-right font-semibold text-slate-700 font-mono-num">
                              {formatVND(item.price)} đ
                            </td>
                          </tr>
                        );
                      })}
                      {filteredTopItems.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-3 py-6 text-center text-slate-400">
                            Chưa có dữ liệu cho nhóm này
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Service Links & Activity Stream */}
        <div className="space-y-6">
          {/* Quick Action Services */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-3 shadow-xs space-y-2">
            <div className="px-2 pt-1 pb-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
              Tiện ích mở rộng
            </div>

            {/* Grab / Delivery Service */}
            <div
              onClick={() => onOpenQuickLinkModal?.('delivery')}
              className="flex items-center justify-between p-3 hover:bg-blue-50/60 rounded-xl cursor-pointer transition-all group border border-slate-100 hover:border-blue-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1877f2] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Bike className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-[#1877f2] transition-colors">
                    Giao món siêu tốc
                  </div>
                  <div className="text-[11px] text-slate-500">Grab, Ahamove, XanhSM</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#1877f2] group-hover:translate-x-0.5 transition-all" />
            </div>

            {/* QR Payment Service */}
            <div
              onClick={() => onOpenQuickLinkModal?.('qr')}
              className="flex items-center justify-between p-3 hover:bg-amber-50/60 rounded-xl cursor-pointer transition-all group border border-slate-100 hover:border-amber-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                    Thanh toán QR
                  </div>
                  <div className="text-[11px] text-slate-500">Cài đặt QR ting ting miễn phí</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition-all" />
            </div>

            {/* KiotViet Capital Loan */}
            <div
              onClick={() => onOpenQuickLinkModal?.('loan')}
              className="flex items-center justify-between p-3 hover:bg-indigo-50/60 rounded-xl cursor-pointer transition-all group border border-slate-100 hover:border-indigo-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    Vay vốn KiotViet
                  </div>
                  <div className="text-[11px] text-slate-500">Hạn mức 1 tỷ duyệt trong 24h</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>

          {/* Activity Stream Feed ("Hoạt động gần đây") */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col h-[520px] overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/40">
              <div className="flex items-center space-x-2">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Hoạt động gần đây
                </h3>
                <span className="text-[10px] bg-blue-100 text-[#1877f2] px-2 py-0.5 rounded-full font-bold">
                  {activities.length}
                </span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {activities.map((act, index) => {
                const isSale = act.type === 'sale';
                const isImport = act.type === 'import';

                return (
                  <div key={act.id} className="flex items-start space-x-3 relative group">
                    {/* Icon bubble */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 z-10 shadow-2xs ${
                        isSale
                          ? 'bg-blue-50 text-[#1877f2]'
                          : isImport
                          ? 'bg-amber-50 text-amber-600'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isSale ? (
                        <ShoppingCart className="w-3.5 h-3.5" />
                      ) : (
                        <Receipt className="w-3.5 h-3.5" />
                      )}
                    </div>

                    {/* Timeline Line */}
                    {index < activities.length - 1 && (
                      <div className="absolute top-8 bottom-[-16px] left-4 w-px bg-slate-200 z-0"></div>
                    )}

                    {/* Activity Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-800 leading-snug">
                        <span className="font-bold text-[#1877f2]">{act.user}</span> vừa{' '}
                        <span className="font-semibold text-slate-900">{act.action}</span>{' '}
                        <span className="font-bold text-slate-900 font-mono-num">
                          {formatVND(act.amount)} đ
                        </span>
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                        <span>{act.location}</span>
                        <span>{act.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
