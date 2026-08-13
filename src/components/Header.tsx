import React, { useState } from 'react';
import {
  Bell,
  ChevronDown,
  HelpCircle,
  Menu,
  Monitor,
  Settings,
  Store,
  User,
  X,
} from 'lucide-react';
import { Branch, TabType } from '../types';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  selectedBranch: string;
  setSelectedBranch: (branchId: string) => void;
  branches: Branch[];
  onOpenPosModal: () => void;
  onOpenNotifications?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  selectedBranch,
  setSelectedBranch,
  branches,
  onOpenPosModal,
  onOpenNotifications,
}) => {
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showBranchDropdown, setShowBranchDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentBranchName =
    branches.find((b) => b.id === selectedBranch)?.name || 'Chi nhánh trung tâm';

  const navItems: { id: TabType; label: string }[] = [
    { id: 'overview', label: 'Tổng quan' },
    { id: 'menu', label: 'Thực đơn' },
    { id: 'inventory', label: 'Kho hàng' },
    { id: 'tables', label: 'Phòng/Bàn' },
    { id: 'transactions', label: 'Giao dịch' },
    { id: 'partners', label: 'Đối tác' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Brand & Desktop Nav */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            {/* Logo */}
            <div
              className="flex items-center space-x-2 cursor-pointer select-none"
              onClick={() => setActiveTab('overview')}
            >
              <div className="w-8 h-8 rounded-lg bg-kiot-navy flex items-center justify-center font-bold text-white text-lg shadow-sm">
                K
              </div>
              <span className="font-bold text-xl text-kiot-navy tracking-tight font-['Hanken_Grotesk']">
                KiotViet
              </span>
            </div>

            {/* Desktop Navigation bar inside dark container pill like KiotViet UI */}
            <nav className="hidden md:flex items-center space-x-1 bg-kiot-navy rounded-lg p-1 text-sm font-medium">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`px-3 py-1.5 rounded-md transition-colors text-sm font-semibold ${
                      isActive
                        ? 'bg-[#ffbd54] text-[#734d00]'
                        : 'text-white/90 hover:bg-white/15'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* More menu */}
              <div className="relative">
                <button
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className="px-3 py-1.5 rounded-md text-white/90 hover:bg-white/15 flex items-center space-x-1 text-sm font-semibold"
                >
                  <span>Khác</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {showMoreMenu && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50 text-gray-700 text-sm">
                    <button
                      onClick={() => {
                        setActiveTab('overview');
                        setShowMoreMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Báo cáo doanh thu
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('inventory');
                        setShowMoreMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Kiểm kho & Nhập hàng
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('menu');
                        setShowMoreMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Thiết lập bảng giá
                    </button>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button
                      onClick={() => setShowMoreMenu(false)}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-500"
                    >
                      Cài đặt cửa hàng
                    </button>
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3 text-sm">
            {/* Branch Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setShowBranchDropdown(!showBranchDropdown)}
                className="flex items-center space-x-1.5 border border-gray-300 rounded-md px-3 py-1.5 hover:bg-gray-50 text-kiot-navy font-medium bg-white shadow-2xs"
              >
                <Store className="w-4 h-4 text-kiot-navy" />
                <span className="max-w-[130px] truncate">{currentBranchName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
              </button>

              {showBranchDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  <div className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Chọn chi nhánh
                  </div>
                  {branches.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => {
                        setSelectedBranch(b.id);
                        setShowBranchDropdown(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm ${
                        selectedBranch === b.id
                          ? 'bg-purple-50 text-kiot-navy font-semibold'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* POS Cashier Button (Thu ngân) */}
            <button
              onClick={onOpenPosModal}
              className="flex items-center space-x-1.5 border border-purple-200 bg-purple-50 hover:bg-purple-100 text-kiot-navy font-semibold rounded-md px-3 py-1.5 shadow-2xs transition-all active:scale-95"
              title="Mở màn hình Thu ngân POS"
            >
              <Monitor className="w-4 h-4 text-kiot-navy" />
              <span>Thu ngân</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500 hidden sm:inline-block" />
            </button>

            {/* Notification & Utilities */}
            <div className="flex items-center space-x-1 text-gray-600">
              <button
                onClick={onOpenNotifications}
                className="p-1.5 hover:bg-gray-100 rounded-full relative text-gray-600 transition-colors"
                title="Thông báo"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>

              <button
                className="p-1.5 hover:bg-gray-100 rounded-full text-gray-600 transition-colors hidden sm:block"
                title="Trợ giúp"
              >
                <HelpCircle className="w-4 h-4" />
              </button>

              <button
                className="p-1.5 hover:bg-gray-100 rounded-full text-gray-600 transition-colors hidden sm:block"
                title="Cài đặt"
              >
                <Settings className="w-4 h-4" />
              </button>

              <button
                className="p-1 hover:bg-gray-100 rounded-full text-gray-700 transition-colors"
                title="Hồ sơ người dùng"
              >
                <div className="w-7 h-7 rounded-full bg-kiot-navy text-white font-bold flex items-center justify-center text-xs">
                  A
                </div>
              </button>
            </div>

            {/* Mobile Hamburger Menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-gray-600 hover:bg-gray-100 rounded-md"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 pt-2 pb-4 space-y-2">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-xs font-semibold text-gray-400">Chi nhánh</span>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="text-xs border border-gray-300 rounded px-2 py-1 bg-gray-50"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-md text-sm font-medium text-left ${
                  activeTab === item.id
                    ? 'bg-kiot-navy text-white font-semibold'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
