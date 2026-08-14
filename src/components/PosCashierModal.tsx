import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  Printer,
  QrCode,
  Search,
  ShoppingBag,
  Trash2,
  User,
  Utensils,
  CreditCard,
  Banknote,
  X,
  Sparkles,
  Percent,
  Check,
} from 'lucide-react';
import { MenuItem, TableRoom } from '../types';

interface PosCashierModalProps {
  isOpen: boolean;
  onClose: () => void;
  tables: TableRoom[];
  menuItems: MenuItem[];
  onCompleteSale: (
    tableId: string,
    cartItems: { item: MenuItem; quantity: number }[],
    discount: number,
    paymentMethod: string
  ) => void;
}

export const PosCashierModal: React.FC<PosCashierModalProps> = ({
  isOpen,
  onClose,
  tables,
  menuItems,
  onCompleteSale,
}) => {
  const [selectedTableId, setSelectedTableId] = useState<string>('tb-1');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [customDiscount, setCustomDiscount] = useState<number>(0);
  const [customerName, setCustomerName] = useState<string>('Khách lẻ');
  const [paymentMethod, setPaymentMethod] = useState<'qr' | 'cash' | 'card'>('qr');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [guestCount, setGuestCount] = useState(2);

  if (!isOpen) return null;

  const currentTable = tables.find((t) => t.id === selectedTableId) || tables[0];

  const categories = [
    { id: 'ALL', label: 'Tất cả' },
    { id: 'SÚP', label: 'Súp' },
    { id: 'MÓN KHAI VỊ', label: 'Khai vị' },
    { id: 'TEA', label: 'Trà & Nước' },
    { id: 'CLASSIC COCKTAILS', label: 'Cocktails' },
    { id: 'BIA & THUỐC LÁ', label: 'Bia & Rượu' },
  ];

  const filteredMenuItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prev, { item, quantity: 1 }];
      }
    });
  };

  const handleQuantityChange = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.item.id === itemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as { item: MenuItem; quantity: number }[]
    );
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const subtotal = cart.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const calculatedDiscount =
    discountPercent > 0 ? Math.round((subtotal * discountPercent) / 100) : customDiscount;
  const total = Math.max(0, subtotal - calculatedDiscount);

  const handlePay = () => {
    if (cart.length === 0) return;
    onCompleteSale(selectedTableId, cart, calculatedDiscount, paymentMethod);
    setShowSuccessModal(true);
  };

  const handleCloseAfterSuccess = () => {
    setShowSuccessModal(false);
    setCart([]);
    setDiscountPercent(0);
    setCustomDiscount(0);
    onClose();
  };

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex flex-col font-['Inter'] animate-in fade-in duration-150">
      {/* Top POS Header */}
      <div className="bg-[#1877f2] text-white px-4 py-2.5 flex items-center justify-between border-b border-white/10 shadow-sm">
        <div className="flex items-center space-x-3">
          <button
            onClick={onClose}
            className="flex items-center space-x-1.5 text-xs bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Thoát</span>
          </button>
          <div className="h-4 w-px bg-white/20"></div>
          <div className="font-bold text-sm sm:text-base flex items-center space-x-2">
            <span className="bg-white text-[#1877f2] px-2 py-0.5 rounded-md text-xs font-black">
              POS Thu Ngân
            </span>
            <span>- Đang phục vụ: {currentTable?.name}</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-white/15 px-3 py-1.5 rounded-lg flex items-center space-x-2 font-medium">
            <User className="w-3.5 h-3.5 text-amber-300" />
            <span>Thu ngân: Hoàng (Kinh Doanh)</span>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main POS Content Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-slate-100">
        {/* Left Area: Tables selector + Menu catalog (2/3 width) */}
        <div className="flex-1 flex flex-col p-3 sm:p-4 overflow-hidden gap-3">
          {/* Tables Bar Selector */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              <span>Sơ đồ bàn (32 bàn)</span>
              <span className="text-slate-400 font-normal">Chọn bàn cần ghi món</span>
            </div>
            <div className="flex space-x-2 overflow-x-auto pb-1 custom-scrollbar">
              {tables.map((tb) => {
                const isSelected = tb.id === selectedTableId;
                const isInUse = tb.status === 'in_use';

                return (
                  <button
                    key={tb.id}
                    onClick={() => setSelectedTableId(tb.id)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1877f2] text-white shadow-sm ring-2 ring-[#1877f2]/30'
                        : isInUse
                        ? 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
                        : 'bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-slate-100'
                    }`}
                  >
                    <span>{tb.name}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isInUse ? 'bg-amber-500 animate-pulse' : 'bg-emerald-400'
                      }`}
                    ></span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Category Pills */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm món ăn, đồ uống hoặc quét mã..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#1877f2]/30 focus:bg-white focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Categories Pills */}
            <div className="flex space-x-1.5 overflow-x-auto pb-0.5 custom-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#1877f2] text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filteredMenuItems.map((item) => {
                const inCart = cart.find((c) => c.item.id === item.id);

                return (
                  <div
                    key={item.id}
                    onClick={() => handleAddToCart(item)}
                    className={`bg-white rounded-2xl p-3 border transition-all cursor-pointer flex flex-col justify-between h-32 relative overflow-hidden group hover:shadow-md ${
                      inCart
                        ? 'border-[#1877f2] ring-1 ring-[#1877f2]/30 bg-blue-50/20'
                        : 'border-slate-200/80 hover:border-[#1877f2]/40'
                    }`}
                  >
                    {inCart && (
                      <span className="absolute top-2 right-2 bg-[#1877f2] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                        {inCart.quantity}
                      </span>
                    )}

                    <div>
                      <span className="text-[10px] font-bold text-[#1877f2] uppercase tracking-wider">
                        {item.category}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#1877f2] transition-colors line-clamp-2 mt-0.5">
                        {item.name}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-xs font-black text-slate-900 font-mono-num">
                        {formatVND(item.price)} đ
                      </span>
                      <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                        Còn {item.stock}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Area: Cart, Discount, Checkout Panel (1/3 width) */}
        <div className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l border-slate-200/80 flex flex-col h-full shadow-lg">
          {/* Order Header */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-sm text-slate-900 font-['Hanken_Grotesk']">
                  Hóa đơn {currentTable.name}
                </h3>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                  Tại bàn
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Khu vực: <span className="font-semibold">{currentTable.area}</span>
              </p>
            </div>

            {/* Guest count modifier */}
            <div className="flex items-center space-x-1.5 bg-white border border-slate-200 px-2 py-1 rounded-xl text-xs font-medium shadow-2xs">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>{guestCount} khách</span>
              <div className="flex flex-col ml-1">
                <button
                  onClick={() => setGuestCount((p) => p + 1)}
                  className="text-[10px] text-slate-400 hover:text-slate-800 leading-none"
                >
                  ▲
                </button>
                <button
                  onClick={() => setGuestCount((p) => Math.max(1, p - 1))}
                  className="text-[10px] text-slate-400 hover:text-slate-800 leading-none"
                >
                  ▼
                </button>
              </div>
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5 custom-scrollbar">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 py-10 space-y-2">
                <ShoppingBag className="w-10 h-10 stroke-1 text-slate-300" />
                <p className="text-xs">Chưa có món nào được chọn</p>
                <p className="text-[11px] text-slate-400">Nhấn vào món bên trái để thêm vào hóa đơn</p>
              </div>
            ) : (
              cart.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-2.5 bg-slate-50/80 rounded-xl border border-slate-100 text-xs hover:bg-slate-100/60 transition-colors"
                >
                  <div className="flex-1 min-w-0 pr-2">
                    <div className="font-bold text-slate-900 truncate">{item.name}</div>
                    <div className="text-[11px] text-slate-500 font-mono-num">
                      {formatVND(item.price)} đ / {item.unit}
                    </div>
                  </div>

                  {/* Quantity Modifier */}
                  <div className="flex items-center space-x-1.5 bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
                    <button
                      onClick={() => handleQuantityChange(item.id, -1)}
                      className="w-5 h-5 flex items-center justify-center rounded text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center font-bold font-mono-num text-slate-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(item.id, 1)}
                      className="w-5 h-5 flex items-center justify-center rounded text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="text-right ml-3 min-w-[70px]">
                    <div className="font-bold text-slate-900 font-mono-num">
                      {formatVND(item.price * quantity)} đ
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemoveFromCart(item.id)}
                    className="ml-2 text-slate-400 hover:text-rose-500 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Checkout Calculations */}
          <div className="p-4 border-t border-slate-200/80 bg-white space-y-3">
            {/* Quick Discount Presets */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Giảm giá (% hoặc VNĐ):</span>
                <span className="font-bold text-slate-700 font-mono-num">
                  -{formatVND(calculatedDiscount)} đ
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-xs font-semibold">
                {[0, 5, 10, 15].map((pct) => (
                  <button
                    key={pct}
                    onClick={() => {
                      setDiscountPercent(pct);
                      setCustomDiscount(0);
                    }}
                    className={`py-1 rounded-lg border transition-all cursor-pointer ${
                      discountPercent === pct && customDiscount === 0
                        ? 'bg-blue-50 border-[#1877f2] text-[#1877f2]'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {pct === 0 ? '0%' : `${pct}%`}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-1.5">
              <span className="text-xs text-slate-500 font-medium">Hình thức thanh toán:</span>
              <div className="grid grid-cols-3 gap-1.5 text-xs font-semibold">
                <button
                  onClick={() => setPaymentMethod('qr')}
                  className={`py-2 px-1 rounded-xl border flex flex-col items-center space-y-1 transition-all cursor-pointer ${
                    paymentMethod === 'qr'
                      ? 'bg-blue-50 border-[#1877f2] text-[#1877f2] shadow-2xs font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span className="text-[11px]">QR Pay</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`py-2 px-1 rounded-xl border flex flex-col items-center space-y-1 transition-all cursor-pointer ${
                    paymentMethod === 'cash'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-2xs font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  <span className="text-[11px]">Tiền mặt</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 px-1 rounded-xl border flex flex-col items-center space-y-1 transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-purple-50 border-purple-500 text-purple-700 shadow-2xs font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span className="text-[11px]">Quẹt thẻ</span>
                </button>
              </div>
            </div>

            {/* Total Display */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="font-bold text-sm text-slate-700">Khách phải trả:</span>
              <span className="font-black text-xl text-[#1877f2] font-['Hanken_Grotesk'] font-mono-num">
                {formatVND(total)} <span className="text-sm font-bold">đ</span>
              </span>
            </div>

            {/* Primary Action Button */}
            <button
              disabled={cart.length === 0}
              onClick={handlePay}
              className={`w-full py-3 rounded-xl font-bold text-sm shadow-md flex items-center justify-center space-x-2 transition-all cursor-pointer active:scale-98 ${
                cart.length > 0
                  ? 'bg-gradient-to-r from-[#1877f2] to-[#1565d8] text-white hover:shadow-lg'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Printer className="w-4 h-4" />
              <span>Thanh toán & In hóa đơn ({cart.length} món)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Payment Success Confirmation Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-60 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 text-center space-y-4 animate-in zoom-in-95 duration-150">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900 font-['Hanken_Grotesk']">
                Thanh toán thành công!
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Hóa đơn cho {currentTable.name} đã được ghi nhận và cập nhật vào báo cáo doanh thu.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl text-xs space-y-1 font-mono-num text-left">
              <div className="flex justify-between text-slate-500">
                <span>Tổng tiền:</span>
                <span className="font-bold text-slate-900">{formatVND(total)} đ</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Phương thức:</span>
                <span className="font-bold text-slate-900 uppercase">{paymentMethod}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Thu ngân:</span>
                <span className="font-bold text-slate-900">Hoàng (Kinh Doanh)</span>
              </div>
            </div>

            <button
              onClick={handleCloseAfterSuccess}
              className="w-full bg-[#1877f2] text-white py-2.5 rounded-xl font-bold text-xs shadow-md hover:bg-[#1565d8] transition-colors cursor-pointer"
            >
              Hoàn tất & Tiếp tục
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
