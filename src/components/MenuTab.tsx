import React, { useState } from 'react';
import { Plus, Search, Trash2, Edit, Check } from 'lucide-react';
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

  // New item form
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newCategory, setNewCategory] = useState('SÚP');
  const [newPrice, setNewPrice] = useState(50000);
  const [newCostPrice, setNewCostPrice] = useState(20000);
  const [newStock, setNewStock] = useState(100);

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
    if (!newName) return;
    const created: MenuItem = {
      id: `item-${Date.now()}`,
      code: newCode || `SP${Math.floor(Math.random() * 899 + 100)}`,
      name: newName,
      category: newCategory,
      type: newCategory === 'TEA' || newCategory === 'CLASSIC COCKTAILS' || newCategory === 'BIA & THUỐC LÁ' ? 'drink' : 'food',
      price: newPrice,
      costPrice: newCostPrice,
      stock: newStock,
      soldCount: 0,
      unit: 'Món',
      status: 'active',
    };
    onAddItem(created);
    setShowAddModal(false);
    setNewName('');
    setNewCode('');
  };

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-['Hanken_Grotesk']">
            Quản lý Thực đơn & Bảng giá
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Danh sách tất cả các món ăn, đồ uống và thiết lập giá bán
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-kiot-navy hover:bg-[#150842] text-white px-4 py-2 rounded-lg font-semibold text-sm shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm món mới</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-2xs flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên món hoặc mã..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-xs focus:ring-1 focus:ring-kiot-navy focus:outline-none"
          />
        </div>

        <div className="flex space-x-1 overflow-x-auto w-full sm:w-auto custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-kiot-navy text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat === 'ALL' ? 'Tất cả nhóm' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-xs">
            <thead className="bg-gray-50 text-gray-500 font-semibold uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Mã món</th>
                <th className="px-4 py-3 text-left">Tên món ăn / đồ uống</th>
                <th className="px-4 py-3 text-left">Nhóm</th>
                <th className="px-4 py-3 text-right">Giá vốn</th>
                <th className="px-4 py-3 text-right">Giá bán</th>
                <th className="px-4 py-3 text-center">Tồn kho</th>
                <th className="px-4 py-3 text-center">Đã bán</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-gray-500 font-semibold">{item.code}</td>
                  <td className="px-4 py-3 font-bold text-gray-900">{item.name}</td>
                  <td className="px-4 py-3">
                    <span className="bg-purple-50 text-kiot-navy px-2 py-0.5 rounded font-semibold text-2xs">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono-num text-gray-500">
                    {formatVND(item.costPrice)} đ
                  </td>
                  <td className="px-4 py-3 text-right font-mono-num font-bold text-kiot-navy">
                    {formatVND(item.price)} đ
                  </td>
                  <td className="px-4 py-3 text-center font-mono-num text-gray-700">
                    {item.stock} {item.unit}
                  </td>
                  <td className="px-4 py-3 text-center font-mono-num font-bold text-emerald-600">
                    {item.soldCount}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="text-red-500 hover:text-red-700 p-1 rounded"
                      title="Xóa món"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-bold text-lg text-gray-900 font-['Hanken_Grotesk']">
              Thêm món mới vào thực đơn
            </h3>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Tên món *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ví dụ: Súp bào ngư vi cá"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Mã món</label>
                  <input
                    type="text"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    placeholder="Mã tự động"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Nhóm món</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-xs bg-white"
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
                  <label className="block text-gray-700 font-semibold mb-1">Giá bán (VNĐ)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-mono-num"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Giá vốn (VNĐ)</label>
                  <input
                    type="number"
                    value={newCostPrice}
                    onChange={(e) => setNewCostPrice(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-mono-num"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Số lượng tồn ban đầu</label>
                <input
                  type="number"
                  value={newStock}
                  onChange={(e) => setNewStock(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-xs font-mono-num"
                />
              </div>

              <div className="flex space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 border border-gray-300 rounded font-semibold text-gray-700"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-kiot-navy text-white rounded font-semibold"
                >
                  Lưu món mới
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
