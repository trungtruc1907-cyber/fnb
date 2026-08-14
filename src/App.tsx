import React, { useState } from 'react';
import { Header } from './components/Header';
import { OverviewTab } from './components/OverviewTab';
import { MenuTab } from './components/MenuTab';
import { InventoryTab } from './components/InventoryTab';
import { RoomsTablesTab } from './components/RoomsTablesTab';
import { TransactionsTab } from './components/TransactionsTab';
import { PartnersTab } from './components/PartnersTab';
import { PosCashierModal } from './components/PosCashierModal';
import { QuickLinkModals } from './components/QuickLinkModals';
import { Bell, X, CheckCircle2, ShoppingCart, AlertTriangle, ArrowRight } from 'lucide-react';

import {
  CATEGORY_PERFORMANCE,
  HOURLY_DATA_7_DAYS,
  INITIAL_ACTIVITIES,
  INITIAL_BRANCHES,
  INITIAL_TABLES,
  INITIAL_TOP_SOUP_ITEMS,
  INITIAL_TRANSACTIONS,
} from './data/mockData';
import {
  ActivityItem,
  Branch,
  MetricCardData,
  MenuItem,
  TabType,
  TableRoom,
  TransactionRecord,
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [selectedBranch, setSelectedBranch] = useState<string>('all');
  const [timeRange, setTimeRange] = useState<string>('7days');

  // Core Data State
  const [branches] = useState<Branch[]>(INITIAL_BRANCHES);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_TOP_SOUP_ITEMS);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);
  const [tables, setTables] = useState<TableRoom[]>(INITIAL_TABLES);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [hourlyData] = useState(HOURLY_DATA_7_DAYS);
  const [categoryPerformance] = useState(CATEGORY_PERFORMANCE);

  // Dashboard Metrics State
  const [metrics, setMetrics] = useState<MetricCardData>({
    todayRevenue: 3984000,
    vatIncluded: true,
    revenueVsYesterdayPercent: 199,
    discountTotal: 11000,
    returnsTotal: 0,
    todayOrdersCount: 3,
    ordersVsYesterdayPercent: 0,
    averagePerOrder: 1328000,
    customersPerOrder: 3,
    occupancyPercent: 12,
    tablesInUse: 4,
    totalTables: 32,
    servingOrdersCount: 4,
    servingCustomersCount: 14,
  });

  // Modal and Drawer states
  const [isPosOpen, setIsPosOpen] = useState(false);
  const [quickLinkModal, setQuickLinkModal] = useState<'delivery' | 'qr' | 'loan' | null>(null);
  const [showNotificationsDrawer, setShowNotificationsDrawer] = useState(false);

  // Handle sale completion from POS cashier
  const handleCompleteSale = (
    tableId: string,
    cartItems: { item: MenuItem; quantity: number }[],
    discount: number,
    paymentMethod: string
  ) => {
    const subtotal = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
    const totalAmount = Math.max(0, subtotal - discount);

    // 1. Update Metrics
    setMetrics((prev) => {
      const newRev = prev.todayRevenue + totalAmount;
      const newOrdersCount = prev.todayOrdersCount + 1;
      const newAvg = Math.round(newRev / newOrdersCount);
      return {
        ...prev,
        todayRevenue: newRev,
        todayOrdersCount: newOrdersCount,
        averagePerOrder: newAvg,
        discountTotal: prev.discountTotal + discount,
      };
    });

    // 2. Add Activity Log
    const newActivity: ActivityItem = {
      id: `act-${Date.now()}`,
      user: 'Hoàng - Thu ngân',
      role: 'Nhân viên thu ngân',
      action: 'bán hàng',
      amount: totalAmount,
      location:
        branches.find((b) => b.id === selectedBranch)?.name || 'Chi nhánh trung tâm',
      timeAgo: 'Vừa xong',
      timestamp: new Date(),
      type: 'sale',
    };
    setActivities((prev) => [newActivity, ...prev]);

    // 3. Add Transaction Record
    const newTxCode = `HD${Math.floor(100000 + Math.random() * 899999)}`;
    const nowStr = new Date().toLocaleString('vi-VN');
    const newTx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      code: newTxCode,
      type: 'Hóa đơn',
      customerName: 'Khách lẻ',
      staffName: 'Hoàng - Thu ngân',
      branchName: 'Chi nhánh trung tâm',
      totalAmount: totalAmount,
      status: 'Hoàn thành',
      date: nowStr,
    };
    setTransactions((prev) => [newTx, ...prev]);

    // 4. Update Menu Items (sold count & stock)
    setMenuItems((prev) =>
      prev.map((m) => {
        const foundInCart = cartItems.find((c) => c.item.id === m.id);
        if (foundInCart) {
          return {
            ...m,
            soldCount: m.soldCount + foundInCart.quantity,
            stock: Math.max(0, m.stock - foundInCart.quantity),
          };
        }
        return m;
      })
    );

    // 5. Update table status if completed
    setTables((prev) =>
      prev.map((tb) =>
        tb.id === tableId ? { ...tb, status: 'empty', currentGuests: 0, totalAmount: 0 } : tb
      )
    );
  };

  // Handle stock import from Inventory tab
  const handleImportStock = (itemId: string, addedStock: number) => {
    const targetItem = menuItems.find((i) => i.id === itemId);
    const totalCost = (targetItem ? targetItem.costPrice : 20000) * addedStock;

    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, stock: item.stock + addedStock } : item
      )
    );

    // Add activity log for stock import
    const newActivity: ActivityItem = {
      id: `act-${Date.now()}`,
      user: 'Lê Đỗ Tuân',
      role: 'Quản lý cửa hàng',
      action: 'nhập hàng',
      amount: totalCost,
      location: 'Chi nhánh trung tâm',
      timeAgo: 'Vừa xong',
      timestamp: new Date(),
      type: 'import',
    };
    setActivities((prev) => [newActivity, ...prev]);
  };

  // Menu Handlers
  const handleAddMenuItem = (newItem: MenuItem) => {
    setMenuItems((prev) => [newItem, ...prev]);
  };

  const handleUpdateMenuItem = (updated: MenuItem) => {
    setMenuItems((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
  };

  const handleDeleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-['Inter'] text-[#0f172a] antialiased">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedBranch={selectedBranch}
        setSelectedBranch={setSelectedBranch}
        branches={branches}
        onOpenPosModal={() => setIsPosOpen(true)}
        onOpenNotifications={() => setShowNotificationsDrawer(true)}
      />

      {/* Main Tab Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-4 lg:px-6 py-6">
        {activeTab === 'overview' && (
          <OverviewTab
            metrics={metrics}
            hourlyData={hourlyData}
            categoryPerformance={categoryPerformance}
            topItems={menuItems}
            activities={activities}
            timeRange={timeRange}
            setTimeRange={setTimeRange}
            selectedBranch={selectedBranch}
            setSelectedBranch={setSelectedBranch}
            onOpenQuickLinkModal={(type) => setQuickLinkModal(type)}
            onOpenPosModal={() => setIsPosOpen(true)}
          />
        )}

        {activeTab === 'menu' && (
          <MenuTab
            items={menuItems}
            onAddItem={handleAddMenuItem}
            onUpdateItem={handleUpdateMenuItem}
            onDeleteItem={handleDeleteMenuItem}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryTab items={menuItems} onImportStock={handleImportStock} />
        )}

        {activeTab === 'tables' && (
          <RoomsTablesTab
            tables={tables}
            onOpenPosForTable={(tbId) => {
              setIsPosOpen(true);
            }}
          />
        )}

        {activeTab === 'transactions' && (
          <TransactionsTab transactions={transactions} />
        )}

        {activeTab === 'partners' && <PartnersTab />}
      </main>

      {/* POS Cashier Modal Screen */}
      <PosCashierModal
        isOpen={isPosOpen}
        onClose={() => setIsPosOpen(false)}
        tables={tables}
        menuItems={menuItems}
        onCompleteSale={handleCompleteSale}
      />

      {/* Quick Link Popup Modals */}
      <QuickLinkModals type={quickLinkModal} onClose={() => setQuickLinkModal(null)} />

      {/* Notifications Drawer */}
      {showNotificationsDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-2xs flex justify-end animate-in fade-in duration-150">
          <div className="w-full max-w-sm bg-white h-full shadow-2xl p-5 flex flex-col space-y-4 animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-[#1877f2]" />
                <h3 className="font-bold text-sm text-slate-900 font-['Hanken_Grotesk']">
                  Thông báo hệ thống
                </h3>
              </div>
              <button
                onClick={() => setShowNotificationsDrawer(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar text-xs">
              <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-2xl space-y-1">
                <div className="flex items-center justify-between font-bold text-[#1877f2]">
                  <span>Đơn hàng mới hoàn tất</span>
                  <span className="text-[10px] text-slate-400 font-normal">2 phút trước</span>
                </div>
                <p className="text-slate-600">
                  Bàn 2 vừa thanh toán hóa đơn 380.000 đ thành công qua QR Pay.
                </p>
              </div>

              <div className="p-3 bg-amber-50/70 border border-amber-100 rounded-2xl space-y-1">
                <div className="flex items-center justify-between font-bold text-amber-700">
                  <span>Cảnh báo tồn kho</span>
                  <span className="text-[10px] text-slate-400 font-normal">15 phút trước</span>
                </div>
                <p className="text-slate-600">
                  Món "Súp kem gà nữ hoàng" chỉ còn 14 bát trong kho. Vui lòng nhập thêm nguyên liệu.
                </p>
              </div>

              <div className="p-3 bg-emerald-50/70 border border-emerald-100 rounded-2xl space-y-1">
                <div className="flex items-center justify-between font-bold text-emerald-700">
                  <span>Báo cáo ca làm việc</span>
                  <span className="text-[10px] text-slate-400 font-normal">1 giờ trước</span>
                </div>
                <p className="text-slate-600">
                  Doanh thu ca sáng đạt 3.984.000 đ, tăng 199% so với cùng kỳ hôm qua.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowNotificationsDrawer(false)}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs transition-colors cursor-pointer"
            >
              Đóng thông báo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
