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

  // Core State
  const [branches] = useState<Branch[]>(INITIAL_BRANCHES);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_TOP_SOUP_ITEMS);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);
  const [tables, setTables] = useState<TableRoom[]>(INITIAL_TABLES);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [hourlyData] = useState(HOURLY_DATA_7_DAYS);
  const [categoryPerformance] = useState(CATEGORY_PERFORMANCE);

  // Dashboard Key Metrics State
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
    occupancyPercent: 0,
    tablesInUse: 0,
    totalTables: 32,
    servingOrdersCount: 0,
    servingCustomersCount: 0,
  });

  // Modal states
  const [isPosOpen, setIsPosOpen] = useState(false);
  const [quickLinkModal, setQuickLinkModal] = useState<'delivery' | 'qr' | 'loan' | null>(null);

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

    // 2. Add Activity
    const newActivity: ActivityItem = {
      id: `act-${Date.now()}`,
      user: 'Hoàng - Kinh Doanh',
      role: 'Nhân viên kinh doanh',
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
      staffName: 'Hoàng - Kinh Doanh',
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
  };

  // Handle stock import from Inventory tab
  const handleImportStock = (itemId: string, quantity: number, totalCost: number) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, stock: item.stock + quantity } : item
      )
    );

    const targetItem = menuItems.find((i) => i.id === itemId);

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
    <div className="min-h-screen bg-[#f9f9ff] flex flex-col font-['Inter'] text-[#111c2c]">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedBranch={selectedBranch}
        setSelectedBranch={setSelectedBranch}
        branches={branches}
        onOpenPosModal={() => setIsPosOpen(true)}
      />

      {/* Main Tab Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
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

      {/* POS Cashier Overlay Screen */}
      <PosCashierModal
        isOpen={isPosOpen}
        onClose={() => setIsPosOpen(false)}
        tables={tables}
        menuItems={menuItems}
        onCompleteSale={handleCompleteSale}
      />

      {/* Quick Link Popup Modals */}
      <QuickLinkModals type={quickLinkModal} onClose={() => setQuickLinkModal(null)} />
    </div>
  );
}
