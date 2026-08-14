import React, { useState } from 'react';
import {
  Bell,
  ChevronDown,
  HelpCircle,
  Menu,
  Receipt,
  Settings,
  Store,
  User,
  X,
  Sparkles,
  BarChart3,
  BookOpen,
  Package,
  Grid,
  History,
  Users2,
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

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Tổng quan', icon: <BarChart3 className="w-3.5 h-3.5" /> },
    { id: 'menu', label: 'Thực đơn', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'inventory', label: 'Kho hàng', icon: <Package className="w-3.5 h-3.5" /> },
    { id: 'tables', label: 'Phòng/Bàn', icon: <Grid className="w-3.5 h-3.5" /> },
    { id: 'transactions', label: 'Giao dịch', icon: <History className="w-3.5 h-3.5" /> },
    { id: 'partners', label: 'Đối tác', icon: <Users2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Brand & Desktop Navigation */}
          <div className="flex items-center space-x-3 lg:space-x-5">
            {/* Logo */}
            <div
              className="flex items-center space-x-2.5 cursor-pointer select-none group"
              onClick={() => setActiveTab('overview')}
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#1877f2] to-[#3b82f6] flex items-center justify-center font-bold text-white text-base shadow-sm group-hover:scale-105 transition-transform">
                K
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-[#1877f2] tracking-tight leading-none font-['Hanken_Grotesk']">
                  36
                </span>
                <span className="text-[10px] text-slate-400 font-medium leading-tight">
                  FnB Pro
                </span>
              </div>
            </div>

            {/* Desktop Navigation Pill */}
            <nav className="hidden lg:flex items-center bg-[#1877f2] rounded-full p-1 h-9 shadow-sm">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`h-full px-3 flex flex-col items-center justify-center rounded-full transition-all text-xs whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-white/25 text-white font-bold shadow-2xs relative'
                        : 'text-white/90 hover:text-white hover:bg-white/15 font-medium'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-4 h-[2px] bg-white rounded-full mt-0.5"></span>
                    )}
                  </button>
                );
              })}

              {/* More dropdown */}
              <div className="relative h-full">
                <button
                  onClick={() => setShowMoreMenu(!showMoreMenu)}
                  className="h-full px-3 rounded-full text-white/90 hover:text-white hover:bg-white/15 flex items-center space-x-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Khác</span>
                  <ChevronDown className="w-3 h-3 text-white" />
                </button>

                {showMoreMenu && (
                  <div className="absolute left-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-200/90 py-1.5 z-50 text-slate-700 text-xs animate-in fade-in zoom-in-95 duration-100">
                    <button
                      onClick={() => {
                        setActiveTab('overview');
                        setShowMoreMenu(false);
                      }}
                      className="flex items-center w-full px-3.5 py-2 hover:bg-slate-50 font-medium text-slate-700 transition-colors"
                    >
                      <span>Báo cáo doanh thu</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('inventory');
                        setShowMoreMenu(false);
                      }}
                      className="flex items-center w-full px-3.5 py-2 hover:bg-slate-50 font-medium text-slate-700 transition-colors"
                    >
                      <span>Kiểm kho & Nhập hàng</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('menu');
                        setShowMoreMenu(false);
                      }}
                      className="flex items-center w-full px-3.5 py-2 hover:bg-slate-50 font-medium text-slate-700 transition-colors"
                    >
                      <span>Thiết lập bảng giá</span>
                    </button>
                    <div className="border-t border-slate-100 my-1"></div>
                    <button
                      onClick={() => setShowMoreMenu(false)}
                      className="flex items-center w-full px-3.5 py-2 hover:bg-slate-50 text-slate-500 transition-colors"
                    >
                      <span>Cài đặt cửa hàng</span>
                    </button>
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-2 sm:space-x-2.5 text-xs">
            {/* Branch Selector Pill */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setShowBranchDropdown(!showBranchDropdown)}
                className="h-9 flex items-center space-x-2 border border-[#1877f2]/30 hover:border-[#1877f2]/60 rounded-full px-3.5 hover:bg-blue-50/50 text-[#1877f2] font-semibold bg-white shadow-2xs text-xs transition-all cursor-pointer"
              >
                <Store className="w-3.5 h-3.5 text-[#1877f2]" />
                <span className="max-w-[130px] truncate">{currentBranchName}</span>
                <ChevronDown className="w-3 h-3 text-[#1877f2]" />
              </button>

              {showBranchDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200/90 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3.5 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Chọn chi nhánh
                  </div>
                  {branches.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => {
                        setSelectedBranch(b.id);
                        setShowBranchDropdown(false);
                      }}
                      className={`block w-full text-left px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                        selectedBranch === b.id
                          ? 'bg-blue-50 text-[#1877f2] font-semibold'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* POS Cashier Button */}
            <button
              onClick={onOpenPosModal}
              className="h-9 flex items-center border border-[#1877f2]/35 hover:border-[#1877f2] rounded-full bg-white hover:bg-blue-50/40 text-[#1877f2] font-semibold shadow-2xs transition-all active:scale-95 text-xs overflow-hidden cursor-pointer"
              title="Mở màn hình Thu ngân POS"
            >
              <div className="flex items-center space-x-1.5 px-3 py-1">
                <Receipt className="w-3.5 h-3.5 text-[#1877f2]" />
                <span>Thu ngân</span>
              </div>
              <div className="border-l border-[#1877f2]/25 h-full px-2 flex items-center justify-center bg-blue-50/40">
                <ChevronDown className="w-3 h-3 text-[#1877f2]" />
              </div>
            </button>

            {/* Notification & Utilities */}
            <div className="flex items-center space-x-1.5 text-[#1877f2]">
              <button
                onClick={onOpenNotifications}
                className="w-8 h-8 border border-[#1877f2]/25 hover:border-[#1877f2]/50 hover:bg-blue-50/60 rounded-full relative flex items-center justify-center text-[#1877f2] transition-colors bg-white shadow-2xs cursor-pointer"
                title="Thông báo"
              >
                <Bell className="w-3.5 h-3.5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white animate-pulse"></span>
              </button>

              <button
                className="w-8 h-8 border border-[#1877f2]/25 hover:border-[#1877f2]/50 hover:bg-blue-50/60 rounded-full flex items-center justify-center text-[#1877f2] transition-colors hidden sm:flex bg-white shadow-2xs cursor-pointer"
                title="Trợ giúp"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>

              <button
                className="w-8 h-8 border border-[#1877f2]/25 hover:border-[#1877f2]/50 hover:bg-blue-50/60 rounded-full flex items-center justify-center text-[#1877f2] transition-colors hidden sm:flex bg-white shadow-2xs cursor-pointer"
                title="Cài đặt"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>

              <button
                className="w-8 h-8 border border-[#1877f2]/25 hover:border-[#1877f2]/50 hover:bg-blue-50/60 rounded-full flex items-center justify-center text-[#1877f2] transition-colors bg-white shadow-2xs cursor-pointer"
                title="Hồ sơ người dùng"
              >
                <User className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-3 shadow-lg animate-in slide-in-from-top-2 duration-150">
          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="text-xs font-semibold text-slate-500">Chi nhánh:</span>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="text-xs border border-slate-300 rounded-md px-2.5 py-1 bg-slate-50 text-slate-700 font-medium"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1877f2] text-white font-semibold'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenPosModal();
            }}
            className="w-full flex items-center justify-center space-x-2 bg-[#1877f2] text-white py-2.5 rounded-lg text-xs font-bold shadow-sm"
          >
            <Receipt className="w-4 h-4" />
            <span>Mở Thu Ngân POS</span>
          </button>
        </div>
      )}
    </header>
  );
};
