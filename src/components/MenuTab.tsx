import React, { useState } from 'react';
import { Plus, Search, Trash2, Edit, Check, Utensils, Filter, X } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuTabProps {
  items: MenuItem[];
  onAddItem: (newItem: MenuItem) => void;
  onUpdateItem: (updated: MenuItem) => void;
  onDeleteItem: (id: string) => void;
}

export const MenuTab: React.FC<MenuTabProps> = ({
  items,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New item form state
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newCategory, setNewCategory] = useState('SÚP');
  const [newPrice, setNewPrice] = useState(50000);
  const [newCostPrice, setNewCostPrice] = useState(20000);
  const [newStock, setNewStock] = useState(100);
  const [newUnit, setNewUnit] = useState('Bát');

  const categories = ['ALL', 'SÚP', 'MÓN KHAI VỊ', 'TEA', 'CLASSIC COCKTAILS', 'BIA & THUỐC LÁ'];

  const filteredItems = items.filter((item) => {
    const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const created: MenuItem = {
      id: `item-${Date.now()}`,
      code: newCode.trim() || `SP${Math.floor(Math.random() * 899 + 100)}`,
      name: newName.trim(),
      category: newCategory,
      type:
        newCategory === 'TEA' || newCategory === 'CLASSIC COCKTAILS' || newCategory === 'BIA & THUỐC LÁ'
          ? 'drink'
          : 'food',
      price: Number(newPrice),
      costPrice: Number(newCostPrice),
      stock: Number(newStock),
      soldCount: 0,
      unit: newUnit,
      status: 'active',
    };

    onAddItem(created);
    setShowAddModal(false);
    setNewName('');
    setNewCode('');
  };

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-['Hanken_Grotesk']">
              Thực đơn & Bảng giá
            </h1>
            <span className="bg-blue-50 text-[#1877f2] text-xs px-2.5 py-0.5 rounded-full font-bold">
              {items.length} món
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Quản lý danh sách món ăn, đồ uống, thiết lập giá bán và theo dõi sản lượng bán
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-[#1877f2] hover:bg-[#1565d8] text-white px-4 py-2 rounded-xl font-bold text-xs shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm món mới</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên món hoặc mã..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#1877f2]/30 focus:bg-white focus:outline-none transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1877f2] text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {cat === 'ALL' ? 'Tất cả' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3.5 text-left">Mã món</th>
                <th className="px-4 py-3.5 text-left">Tên món</th>
                <th className="px-4 py-3.5 text-left">Nhóm</th>
                <th className="px-4 py-3.5 text-right">Giá bán</th>
                <th className="px-4 py-3.5 text-right">Giá vốn</th>
                <th className="px-4 py-3.5 text-center">Tồn kho</th>
                <th className="px-4 py-3.5 text-right">Đã bán</th>
                <th className="px-4 py-3.5 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-slate-600">{item.code}</td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-900">{item.name}</div>
                    <span className="text-[10px] text-slate-400">Đơn vị: {item.unit}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-[#1877f2] border border-blue-100">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-black text-slate-900 font-mono-num">
                    {formatVND(item.price)} đ
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-slate-500 font-mono-num">
                    {formatVND(item.costPrice)} đ
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        item.stock < 20
                          ? 'bg-rose-50 text-rose-600 border border-rose-100'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      }`}
                    >
                      {item.stock} {item.unit}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-[#1877f2] font-mono-num">
                    {item.soldCount}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Xóa món"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-slate-400">
                    Không tìm thấy món ăn nào phù hợp với bộ lọc
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-['Hanken_Grotesk']">
                Thêm món mới vào thực đơn
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Tên món (*)</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Súp bào ngư hải sản"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1877f2]/30 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mã món (Tùy chọn)</label>
                  <input
                    type="text"
                    placeholder="SUP004"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1877f2]/30 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nhóm món</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1877f2]/30 focus:outline-none bg-white font-medium"
                  >
                    <option value="SÚP">SÚP</option>
                    <option value="MÓN KHAI VỊ">MÓN KHAI VỊ</option>
                    <option value="TEA">TEA</option>
                    <option value="CLASSIC COCKTAILS">CLASSIC COCKTAILS</option>
                    <option value="BIA & THUỐC LÁ">BIA & THUỐC LÁ</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Giá bán (đ)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1877f2]/30 focus:outline-none font-mono-num font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Giá vốn (đ)</label>
                  <input
                    type="number"
                    value={newCostPrice}
                    onChange={(e) => setNewCostPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1877f2]/30 focus:outline-none font-mono-num"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Số lượng tồn ban đầu</label>
                  <input
                    type="number"
                    value={newStock}
                    onChange={(e) => setNewStock(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1877f2]/30 focus:outline-none font-mono-num"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Đơn vị tính</label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1877f2]/30 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold text-slate-600 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#1877f2] hover:bg-[#1565d8] rounded-xl font-bold text-white shadow-sm transition-colors"
                >
                  Thêm món
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
