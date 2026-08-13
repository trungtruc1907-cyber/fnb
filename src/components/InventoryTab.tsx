import React, { useState } from 'react';
import { AlertTriangle, Download, Package, Plus, Search } from 'lucide-react';
import { MenuItem } from '../types';

interface InventoryTabProps {
  items: MenuItem[];
  onImportStock: (itemId: string, quantity: number, totalCost: number) => void;
}

export const InventoryTab: React.FC<InventoryTabProps> = ({ items, onImportStock }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItemForImport, setSelectedItemForImport] = useState<MenuItem | null>(null);
  const [importQty, setImportQty] = useState(50);
  const [importCost, setImportCost] = useState(1000000);
  const [importSuccess, setImportSuccess] = useState(false);

  const filteredItems = items.filter((i) =>
    i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemForImport) return;
    onImportStock(selectedItemForImport.id, importQty, importCost);
    setImportSuccess(true);
    setTimeout(() => {
      setImportSuccess(false);
      setSelectedItemForImport(null);
    }, 1500);
  };

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-['Hanken_Grotesk']">
            Quản lý Kho hàng & Nhập xuất
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Theo dõi tồn kho nguyên vật liệu, cảnh báo sắp hết và lập phiếu nhập hàng
          </p>
        </div>
      </div>

      {/* Low stock alert banner if any item stock < 50 */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center space-x-3 text-amber-800 text-xs">
        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
        <div className="flex-1">
          <span className="font-bold">Cảnh báo tồn kho:</span> Có một số nguyên liệu/món ăn có lượng tồn dưới ngưỡng an toàn.
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-2xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên hoặc mã nguyên liệu..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-xs focus:ring-1 focus:ring-kiot-navy focus:outline-none"
          />
        </div>
      </div>

      {/* Inventory Items Grid/Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-xs">
            <thead className="bg-gray-50 text-gray-500 font-semibold uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Mã</th>
                <th className="px-4 py-3 text-left">Tên nguyên liệu/món</th>
                <th className="px-4 py-3 text-left">Nhóm</th>
                <th className="px-4 py-3 text-right">Giá vốn</th>
                <th className="px-4 py-3 text-center">Tồn kho hiện tại</th>
                <th className="px-4 py-3 text-center">Trạng thái</th>
                <th className="px-4 py-3 text-right">Nhập hàng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-gray-500">{item.code}</td>
                  <td className="px-4 py-3 font-bold text-gray-900">{item.name}</td>
                  <td className="px-4 py-3 text-gray-600">{item.category}</td>
                  <td className="px-4 py-3 text-right font-mono-num text-gray-700">
                    {formatVND(item.costPrice)} đ
                  </td>
                  <td className="px-4 py-3 text-center font-bold font-mono-num text-gray-900">
                    {item.stock} {item.unit}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {item.stock < 50 ? (
                      <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-2xs font-semibold">
                        Sắp hết
                      </span>
                    ) : (
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-2xs font-semibold">
                        Dồi dào
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => {
                        setSelectedItemForImport(item);
                        setImportCost(item.costPrice * 50);
                      }}
                      className="bg-kiot-navy text-white px-3 py-1 rounded text-2xs font-semibold hover:bg-[#150842] transition-colors"
                    >
                      + Nhập kho
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Import Modal */}
      {selectedItemForImport && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-bold text-lg text-gray-900 font-['Hanken_Grotesk']">
              Lập phiếu nhập kho - {selectedItemForImport.name}
            </h3>

            {importSuccess ? (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-lg text-center font-bold text-sm">
                ✓ Đã nhập thành công và ghi vào Hoạt động gần đây!
              </div>
            ) : (
              <form onSubmit={handleImportSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    Số lượng nhập ({selectedItemForImport.unit})
                  </label>
                  <input
                    type="number"
                    value={importQty}
                    onChange={(e) => {
                      const qty = Number(e.target.value);
                      setImportQty(qty);
                      setImportCost(qty * selectedItemForImport.costPrice);
                    }}
                    className="w-full border border-gray-300 rounded px-3 py-2 font-mono-num"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    Tổng giá trị nhập (VNĐ)
                  </label>
                  <input
                    type="number"
                    value={importCost}
                    onChange={(e) => setImportCost(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded px-3 py-2 font-mono-num font-bold text-kiot-navy"
                  />
                </div>

                <div className="flex space-x-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedItemForImport(null)}
                    className="flex-1 py-2 border border-gray-300 rounded font-semibold text-gray-700"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-kiot-navy text-white rounded font-semibold"
                  >
                    Xác nhận nhập kho
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
