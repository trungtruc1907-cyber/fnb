export type TabType = 'overview' | 'menu' | 'inventory' | 'tables' | 'transactions' | 'partners';

export interface Branch {
  id: string;
  name: string;
}

export interface MetricCardData {
  todayRevenue: number;
  vatIncluded: boolean;
  revenueVsYesterdayPercent: number;
  discountTotal: number;
  returnsTotal: number;
  todayOrdersCount: number;
  ordersVsYesterdayPercent: number;
  averagePerOrder: number;
  customersPerOrder: number;
  occupancyPercent: number;
  tablesInUse: number;
  totalTables: number;
  servingOrdersCount: number;
  servingCustomersCount: number;
}

export interface HourlyData {
  time: string;
  revenue: number; // in Millions VND
  customers: number;
}

export interface CategoryPerformance {
  name: string;
  value: number;
  color: string;
}

export interface MenuItem {
  id: string;
  code: string;
  name: string;
  category: string;
  type: 'food' | 'drink' | 'other';
  price: number;
  costPrice: number;
  stock: number;
  soldCount: number;
  unit: string;
  status: 'active' | 'out_of_stock';
  imageUrl?: string;
}

export interface ActivityItem {
  id: string;
  user: string;
  role: string;
  action: 'bán hàng' | 'nhập hàng' | 'trả hàng' | 'đặt bàn';
  amount: number;
  location: string;
  timeAgo: string;
  timestamp: Date;
  type: 'sale' | 'import' | 'return';
}

export interface TableRoom {
  id: string;
  name: string;
  area: string;
  status: 'empty' | 'in_use' | 'reserved';
  seats: number;
  currentOrder?: {
    orderId: string;
    items: { menuItemId: string; name: string; price: number; quantity: number }[];
    startTime: string;
    totalAmount: number;
    guestCount: number;
  };
}

export interface TransactionRecord {
  id: string;
  code: string;
  type: 'Hóa đơn' | 'Nhập hàng' | 'Trả hàng';
  customerName: string;
  staffName: string;
  branchName: string;
  totalAmount: number;
  status: 'Hoàn thành' | 'Đã hủy' | 'Đang xử lý';
  date: string;
}
