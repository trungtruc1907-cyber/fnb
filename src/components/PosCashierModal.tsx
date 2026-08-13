import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle,
  Minus,
  Plus,
  Printer,
  QrCode,
  Search,
  ShoppingBag,
  Trash2,
  User,
  Utensils,
} from 'lucide-react';
import { MenuItem, TableRoom } from '../types';

interface PosCashierModalProps {
  isOpen: boolean;
  onClose: () => void;
  tables: TableRoom[];
  menuItems: MenuItem[];
  onCompleteSale: (tableId: string, cartItems: { item: MenuItem; quantity: number }[], discount: number, paymentMethod: string) => void;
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
  const [discount, setDiscount] = useState<number>(0);
  const [customerName, setCustomerName] = useState<string>('Khách lẻ');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'qr' | 'card'>('qr');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  if (!isOpen) return null;

  const currentTable = tables.find((t) => t.id === selectedTableId) || tables[0];

  const categories = ['ALL', 'SÚP', 'MÓN KHAI VỊ', 'TEA', 'CLASSIC COCKTAILS', 'BIA & THUỐC LÁ'];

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

  const subtotal = cart.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const total = Math.max(0, subtotal - discount);

  const handlePay = () => {
    if (cart.length === 0) return;
    onCompleteSale(selectedTableId, cart, discount, paymentMethod);
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      setCart([]);
      setDiscount(0);
    }, 2000);
  };

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-xs flex flex-col font-['Inter']">
      {/* Top POS Header */}
      <div className="bg-kiot-navy text-white px-4 py-2.5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center space-x-3">
          <button
            onClick={onClose}
            className="flex items-center space-x-1.5 text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Về Tổng Quan</span>
          </button>
          <div className="h-4 w-px bg-white/20"></div>
          <div className="font-bold text-base flex items-center space-x-2">
            <span className="bg-[#ffbd54] text-[#734d00] px-2 py-0.5 rounded text-xs">
              Màn hình Thu Ngân POS
            </span>
            <span>- {currentTable?.name} ({currentTable?.area})</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-white/10 px-3 py-1.5 rounded-md flex items-center space-x-2">
            <User className="w-3.5 h-3.5 text-amber-300" />
            <span>Thu ngân: Hoàng - Kinh Doanh</span>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/10 px-2 py-1 rounded"
          >
            ✕ Đóng
          </button>
        </div>
      </div>

      {/* Main POS Content Grid */}
      <div className="flex-1 flex overflow-hidden bg-slate-100">
        {/* Left Area: Tables selector + Menu grid (2/3 width) */}
        <div className="flex-1 flex flex-col p-4 overflow-hidden gap-4">
          {/* Tables quick bar */}
          <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-2xs">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Sơ đồ bàn (32 bàn)</span>
              <span className="text-gray-400">Chọn bàn để gọi món</span>
            </div>
            <div className="flex space-x-2 overflow-x-auto pb-1 custom-scrollbar">
              {tables.slice(0, 16).map((tb) => (
                <button
                  key={tb.id}
                  onClick={() => setSelectedTableId(tb.id)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-all border ${
                    selectedTableId === tb.id
                      ? 'bg-kiot-navy text-white border-kiot-navy shadow-xs'
                      : tb.status === 'in_use'
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {tb.name}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Catalog Search & Filter */}
          <div className="flex-1 bg-white rounded-lg border border-gray-200 shadow-2xs flex flex-col overflow-hidden">
            <div className="p-3 border-b border-gray-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo tên hoặc mã món..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-kiot-navy"
                />
              </div>

              {/* Categories */}
              <div className="flex space-x-1 overflow-x-auto max-w-full custom-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-kiot-navy text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat === 'ALL' ? 'Tất cả' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Items Grid */}
            <div className="flex-1 p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 custom-scrollbar">
              {filteredMenuItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleAddToCart(item)}
                  className="border border-gray-200 rounded-lg p-3 hover:border-kiot-navy hover:shadow-md cursor-pointer transition-all bg-white flex flex-col justify-between group"
                >
                  <div>
                    <div className="text-2xs font-semibold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded w-fit mb-1">
                      {item.category}
                    </div>
                    <h4 className="text-xs font-bold text-gray-800 line-clamp-2 group-hover:text-kiot-navy">
                      {item.name}
                    </h4>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-bold text-kiot-navy font-mono-num">
                      {formatVND(item.price)} đ
                    </span>
                    <span className="w-6 h-6 rounded-full bg-purple-50 group-hover:bg-kiot-navy group-hover:text-white text-kiot-navy flex items-center justify-center transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Area: Order Cart & Checkout (1/3 width) */}
        <div className="w-full lg:w-96 bg-white border-l border-gray-200 flex flex-col shadow-lg">
          {/* Cart Header */}
          <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-gray-900">Chi tiết đơn - {currentTable?.name}</h3>
              <p className="text-2xs text-gray-500">Khách: {customerName}</p>
            </div>
            {cart.length > 0 && (
              <button
                onClick={() => setCart([])}
                className="text-xs text-red-600 hover:text-red-700 flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa đơn</span>
              </button>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 custom-scrollbar">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 text-xs py-12">
                <ShoppingBag className="w-12 h-12 stroke-1 mb-2 text-gray-300" />
                <p>Chưa có món nào được chọn</p>
                <p className="text-2xs text-gray-400 mt-1">Chạm vào món ở bên trái để gọi món</p>
              </div>
            ) : (
              cart.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg border border-gray-200 text-xs"
                >
                  <div className="flex-1 pr-2">
                    <div className="font-semibold text-gray-800 line-clamp-1">{item.name}</div>
                    <div className="text-gray-500 font-mono-num">{formatVND(item.price)} đ</div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center space-x-1.5 bg-white border border-gray-300 rounded-md px-1.5 py-0.5">
                    <button
                      onClick={() => handleQuantityChange(item.id, -1)}
                      className="text-gray-500 hover:text-gray-800"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-bold px-1.5 font-mono-num">{quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.id, 1)}
                      className="text-gray-500 hover:text-gray-800"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="w-16 text-right font-bold text-kiot-navy font-mono-num ml-2">
                    {formatVND(item.price * quantity)} đ
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout Footer */}
          <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
            {/* Payment Method Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-gray-200 p-1 rounded-md text-xs font-medium">
              <button
                onClick={() => setPaymentMethod('qr')}
                className={`py-1 rounded text-center transition-colors ${
                  paymentMethod === 'qr'
                    ? 'bg-kiot-navy text-white font-semibold'
                    : 'text-gray-700 hover:bg-gray-300'
                }`}
              >
                Mã QR
              </button>
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`py-1 rounded text-center transition-colors ${
                  paymentMethod === 'cash'
                    ? 'bg-kiot-navy text-white font-semibold'
                    : 'text-gray-700 hover:bg-gray-300'
                }`}
              >
                Tiền mặt
              </button>
              <button
                onClick={() => setPaymentMethod('card')}
                className={`py-1 rounded text-center transition-colors ${
                  paymentMethod === 'card'
                    ? 'bg-kiot-navy text-white font-semibold'
                    : 'text-gray-700 hover:bg-gray-300'
                }`}
              >
                Thẻ
              </button>
            </div>

            {/* Subtotal & Discount */}
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Tạm tính ({cart.reduce((a, b) => a + b.quantity, 0)} món):</span>
                <span className="font-semibold text-gray-900 font-mono-num">
                  {formatVND(subtotal)} đ
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Giảm giá:</span>
                <input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                  className="w-24 text-right border border-gray-300 rounded px-1.5 py-0.5 text-xs font-mono-num"
                  placeholder="0"
                />
              </div>
              <div className="flex justify-between text-sm font-bold text-gray-900 pt-1 border-t border-gray-200">
                <span>Tổng thanh toán:</span>
                <span className="text-kiot-navy text-base font-mono-num">
                  {formatVND(total)} đ
                </span>
              </div>
            </div>

            {/* Complete Sale Button */}
            <button
              disabled={cart.length === 0}
              onClick={handlePay}
              className={`w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center space-x-2 shadow-md transition-all ${
                cart.length > 0
                  ? 'bg-[#ffbd54] text-[#734d00] hover:bg-[#fcbb51] active:scale-98'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Printer className="w-4 h-4" />
              <span>Thanh toán & In hóa đơn</span>
            </button>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-3 z-50 animate-bounce">
          <CheckCircle className="w-6 h-6 text-emerald-200" />
          <div>
            <p className="font-bold text-sm">Thanh toán thành công!</p>
            <p className="text-xs text-emerald-100">Đã cập nhật Bức tranh kinh doanh & Hoạt động</p>
          </div>
        </div>
      )}
    </div>
  );
};
