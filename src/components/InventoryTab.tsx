import React, { useState } from 'react';
import { Package, Search, PlusCircle, AlertTriangle, CheckCircle2, ArrowUpDown, X } from 'lucide-react';
import { MenuItem } from '../types';

interface InventoryTabProps {
  items: MenuItem[];
  onImportStock: (id: string, addedStock: number) => void;
}

export const InventoryTab: React.FC<InventoryTabProps> = ({ items, onImportStock }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterState, setFilterState] = useState<'ALL' | 'LOW' | 'GOOD'>('ALL');
  const [selectedItemForImport, setSelectedItemForImport] = useState<MenuItem | null>(null);
  const [importQty, setImportQty] = useState<number>(50);

  const lowStockThreshold = 30;

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());

    if (filterState === 'LOW') {
      return matchesSearch && item.stock < lowStockThreshold;
    }
    if (filterState === 'GOOD') {
      return matchesSearch && item.stock >= lowStockThreshold;
    }
    return matchesSearch;
  });

  const totalStockValue = items.reduce((acc, curr) => acc + curr.costPrice * curr.stock, 0);
  const lowStockCount = items.filter((i) => i.stock < lowStockThreshold).length;

  const handleConfirmImport = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItemForImport && importQty > 0) {
      onImportStock(selectedItemForImport.id, importQty);
      setSelectedItemForImport(null);
      setImportQty(50);
    }
  };

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="space-y-6 pb-12">
      {/* Header & KPI Summary */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-['Hanken_Grotesk']">
              Quản lý Kho & Tồn hàng
            </h1>
            <span className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-0.5 rounded-full font-bold border border-emerald-100">
              Kiểm kê tự động
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Theo dõi lượng tồn kho, giá trị vốn hàng hóa và cảnh báo nhập hàng kịp thời
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl">
            <span className="text-slate-500">Giá trị kho: </span>
            <span className="font-bold text-slate-900 font-mono-num">{formatVND(totalStockValue)} đ</span>
          </div>

          <div className="bg-amber-50 border border-amber-200 px-3.5 py-2 rounded-xl text-amber-800 font-bold">
            <span>Sắp hết: </span>
            <span>{lowStockCount} món</span>
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên mặt hàng hoặc mã kho..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#1877f2]/30 focus:bg-white focus:outline-none transition-all"
          />
        </div>

        <div className="flex space-x-1.5 self-start sm:self-auto text-xs font-bold">
          <button
            onClick={() => setFilterState('ALL')}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              filterState === 'ALL'
                ? 'bg-[#1877f2] text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tất cả ({items.length})
          </button>
          <button
            onClick={() => setFilterState('LOW')}
            className={`px-3 py-1.5 rounded-xl transition-all flex items-center space-x-1 cursor-pointer ${
              filterState === 'LOW'
                ? 'bg-amber-500 text-white shadow-2xs'
                : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Cần nhập gấp ({lowStockCount})</span>
          </button>
          <button
            onClick={() => setFilterState('GOOD')}
            className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
              filterState === 'GOOD'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Đủ hàng ({items.length - lowStockCount})
          </button>
        </div>
      </div>

      {/* Stock Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3.5 text-left">Mã hàng</th>
                <th className="px-4 py-3.5 text-left">Tên mặt hàng</th>
                <th className="px-4 py-3.5 text-left">Đơn vị</th>
                <th className="px-4 py-3.5 text-right">Tồn kho hiện tại</th>
                <th className="px-4 py-3.5 text-right">Đơn giá vốn</th>
                <th className="px-4 py-3.5 text-right">Tổng giá trị vốn</th>
                <th className="px-4 py-3.5 text-center">Trạng thái</th>
                <th className="px-4 py-3.5 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredItems.map((item) => {
                const isLowStock = item.stock < lowStockThreshold;

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 font-mono font-bold text-slate-600">{item.code}</td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-900">{item.name}</div>
                      <span className="text-[10px] text-slate-400">{item.category}</span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-600">{item.unit}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={`font-black text-sm font-mono-num ${isLowStock ? 'text-amber-600' : 'text-slate-900'}`}>
                        {item.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-slate-600 font-mono-num">
                      {formatVND(item.costPrice)} đ
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-slate-900 font-mono-num">
                      {formatVND(item.costPrice * item.stock)} đ
                    </td>
                    <td className="px-4 py-3 text-center">
                      {isLowStock ? (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Sắp hết hàng</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Đủ hàng</span>
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => setSelectedItemForImport(item)}
                        className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-[#1877f2] font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        + Nhập hàng
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-slate-400">
                    Không tìm thấy dữ liệu tồn kho phù hợp
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Import Inventory Stock Modal */}
      {selectedItemForImport && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-['Hanken_Grotesk']">
                Nhập kho nhanh
              </h3>
              <button
                onClick={() => setSelectedItemForImport(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl text-xs space-y-1">
              <div className="font-bold text-slate-900 text-sm">{selectedItemForImport.name}</div>
              <div className="text-slate-500">Mã: {selectedItemForImport.code}</div>
              <div className="text-slate-500">
                Tồn hiện tại:{' '}
                <span className="font-bold text-slate-800">
                  {selectedItemForImport.stock} {selectedItemForImport.unit}
                </span>
              </div>
            </div>

            <form onSubmit={handleConfirmImport} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Số lượng nhập thêm ({selectedItemForImport.unit})
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={importQty}
                  onChange={(e) => setImportQty(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1877f2]/30 focus:outline-none font-mono-num font-bold text-base text-slate-900"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedItemForImport(null)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold text-slate-600 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#1877f2] hover:bg-[#1565d8] rounded-xl font-bold text-white shadow-sm transition-colors cursor-pointer"
                >
                  Xác nhận nhập
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
