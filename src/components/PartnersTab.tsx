import React, { useState } from 'react';
import { Search, UserCheck, Plus, Users, Building2, Phone, Award } from 'lucide-react';

export const PartnersTab: React.FC = () => {
  const [partnerType, setPartnerType] = useState<'customer' | 'supplier'>('customer');
  const [searchQuery, setSearchQuery] = useState('');

  const customers = [
    { id: 'c1', code: 'KH0001', name: 'Anh Nam (VIP)', phone: '0988 123 456', totalSpent: 12500000, points: 1250 },
    { id: 'c2', code: 'KH0002', name: 'Chị Mai', phone: '0905 888 999', totalSpent: 4800000, points: 480 },
    { id: 'c3', code: 'KH0003', name: 'Khách vãng lai', phone: '0912 345 678', totalSpent: 89000000, points: 890 },
    { id: 'c4', code: 'KH0004', name: 'Anh Tuấn (Gold)', phone: '0977 222 333', totalSpent: 24500000, points: 2450 },
  ];

  const suppliers = [
    { id: 's1', code: 'NCC001', name: 'Nhà cung cấp Thực Phẩm Sạch VietGap', phone: '024 3888 9999', debt: 0, category: 'Thịt & Rau củ' },
    { id: 's2', code: 'NCC002', name: 'Công ty Đồ Uống Sài Gòn Beverage', phone: '028 7300 1122', debt: 1500000, category: 'Bia & Nước ngọt' },
    { id: 's3', code: 'NCC003', name: 'Hải Sản Tươi Sống Quảng Ninh', phone: '0933 666 888', debt: 3200000, category: 'Hải sản cao cấp' },
  ];

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-['Hanken_Grotesk']">
              Quản lý Đối tác & Khách hàng
            </h1>
            <span className="bg-blue-50 text-[#1877f2] text-xs px-2.5 py-0.5 rounded-full font-bold">
              CRM FnB
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Danh sách hội viên thân thiết, tích điểm thưởng và nhà cung cấp nguyên vật liệu
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex space-x-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold self-start sm:self-auto">
          <button
            onClick={() => setPartnerType('customer')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              partnerType === 'customer'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Khách hàng ({customers.length})
          </button>
          <button
            onClick={() => setPartnerType('supplier')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              partnerType === 'supplier'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Nhà cung cấp ({suppliers.length})
          </button>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Tìm theo tên, SĐT, mã đối tác..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#1877f2]/30 focus:bg-white focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {partnerType === 'customer' ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5 text-left">Mã KH</th>
                  <th className="px-4 py-3.5 text-left">Tên khách hàng</th>
                  <th className="px-4 py-3.5 text-left">Số điện thoại</th>
                  <th className="px-4 py-3.5 text-right">Tổng chi tiêu</th>
                  <th className="px-4 py-3.5 text-right">Điểm tích lũy</th>
                  <th className="px-4 py-3.5 text-center">Hạng thành viên</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {customers
                  .filter((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.code.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((cust) => (
                    <tr key={cust.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-[#1877f2]">{cust.code}</td>
                      <td className="px-4 py-3 font-bold text-slate-900">{cust.name}</td>
                      <td className="px-4 py-3 text-slate-600">{cust.phone}</td>
                      <td className="px-4 py-3 text-right font-black text-slate-900 font-mono-num">
                        {formatVND(cust.totalSpent)} đ
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-amber-600 font-mono-num">
                        {cust.points} điểm
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                          Thành viên VIP
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5 text-left">Mã NCC</th>
                  <th className="px-4 py-3.5 text-left">Tên nhà cung cấp</th>
                  <th className="px-4 py-3.5 text-left">Ngành hàng</th>
                  <th className="px-4 py-3.5 text-left">Số điện thoại</th>
                  <th className="px-4 py-3.5 text-right">Công nợ hiện tại</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {suppliers
                  .filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.code.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((sup) => (
                    <tr key={sup.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-[#1877f2]">{sup.code}</td>
                      <td className="px-4 py-3 font-bold text-slate-900">{sup.name}</td>
                      <td className="px-4 py-3 text-slate-600">{sup.category}</td>
                      <td className="px-4 py-3 text-slate-600">{sup.phone}</td>
                      <td className="px-4 py-3 text-right font-black text-slate-900 font-mono-num">
                        {formatVND(sup.debt)} đ
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
