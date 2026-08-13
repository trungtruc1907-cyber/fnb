import React, { useState } from 'react';
import { Search, UserCheck, Plus } from 'lucide-react';

export const PartnersTab: React.FC = () => {
  const [partnerType, setPartnerType] = useState<'customer' | 'supplier'>('customer');
  const [searchQuery, setSearchQuery] = useState('');

  const customers = [
    { id: 'c1', code: 'KH0001', name: 'Anh Nam (VIP)', phone: '0988 123 456', totalSpent: 12500000, points: 1250 },
    { id: 'c2', code: 'KH0002', name: 'Chị Mai', phone: '0905 888 999', totalSpent: 4800000, points: 480 },
    { id: 'c3', code: 'KH0003', name: 'Khách lẻ', phone: 'N/A', totalSpent: 89000000, points: 0 },
  ];

  const suppliers = [
    { id: 's1', code: 'NCC001', name: 'Nhà cung cấp Thực Phẩm Sạch VietGap', phone: '024 3888 9999', debt: 0 },
    { id: 's2', code: 'NCC002', name: 'Công ty Đồ Uống Sài Gòn', phone: '028 7300 1122', debt: 1500000 },
  ];

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-['Hanken_Grotesk']">
            Quản lý Đối tác
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Danh sách khách hàng thân thiết và nhà cung cấp nguyên vật liệu
          </p>
        </div>

        <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setPartnerType('customer')}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold ${
              partnerType === 'customer' ? 'bg-kiot-navy text-white' : 'text-gray-700'
            }`}
          >
            Khách hàng
          </button>
          <button
            onClick={() => setPartnerType('supplier')}
            className={`px-4 py-1.5 rounded-md text-xs font-semibold ${
              partnerType === 'supplier' ? 'bg-kiot-navy text-white' : 'text-gray-700'
            }`}
          >
            Nhà cung cấp
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="relative w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm theo tên, SĐT, mã..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 border border-gray-300 rounded text-xs"
            />
          </div>
        </div>

        <table className="min-w-full divide-y divide-gray-200 text-xs">
          <thead className="bg-gray-50 text-gray-500 font-semibold uppercase">
            <tr>
              <th className="px-4 py-3 text-left">Mã đối tác</th>
              <th className="px-4 py-3 text-left">Họ và tên / Tên đơn vị</th>
              <th className="px-4 py-3 text-left">Số điện thoại</th>
              {partnerType === 'customer' ? (
                <>
                  <th className="px-4 py-3 text-right">Tổng chi tiêu</th>
                  <th className="px-4 py-3 text-center">Điểm tích lũy</th>
                </>
              ) : (
                <th className="px-4 py-3 text-right">Nợ cần trả NCC</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {partnerType === 'customer'
              ? customers.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono font-bold text-kiot-navy">{c.code}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{c.name}</td>
                    <td className="px-4 py-3 text-gray-600">{c.phone}</td>
                    <td className="px-4 py-3 text-right font-mono-num font-bold text-gray-900">
                      {formatVND(c.totalSpent)} đ
                    </td>
                    <td className="px-4 py-3 text-center font-bold text-amber-600">{c.points} pts</td>
                  </tr>
                ))
              : suppliers.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono font-bold text-kiot-navy">{s.code}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{s.name}</td>
                    <td className="px-4 py-3 text-gray-600">{s.phone}</td>
                    <td className="px-4 py-3 text-right font-mono-num font-bold text-red-600">
                      {formatVND(s.debt)} đ
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
