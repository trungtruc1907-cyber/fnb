import React, { useState } from 'react';
import { Search, Receipt, Filter, Download, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { TransactionRecord } from '../types';

interface TransactionsTabProps {
  transactions: TransactionRecord[];
}

export const TransactionsTab: React.FC<TransactionsTabProps> = ({ transactions }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  const filtered = transactions.filter((t) => {
    const matchesType = filterType === 'ALL' || t.type === filterType;
    const matchesQuery =
      t.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.staffName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesQuery;
  });

  const totalAmountSum = filtered.reduce((acc, curr) => acc + curr.totalAmount, 0);

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-['Hanken_Grotesk']">
              Lịch sử Giao dịch & Hóa đơn
            </h1>
            <span className="bg-blue-50 text-[#1877f2] text-xs px-2.5 py-0.5 rounded-full font-bold">
              {transactions.length} giao dịch
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Quản lý danh sách hóa đơn bán hàng, phiếu nhập hàng và chứng từ thanh toán
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl text-xs">
          <span className="text-slate-500">Tổng giá trị hiển thị: </span>
          <span className="font-black text-slate-900 font-mono-num">{formatVND(totalAmountSum)} đ</span>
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
            placeholder="Tìm theo mã hóa đơn, tên khách, thu ngân..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#1877f2]/30 focus:bg-white focus:outline-none transition-all"
          />
        </div>

        <div className="flex space-x-1.5 self-start sm:self-auto text-xs font-bold">
          {['ALL', 'Hóa đơn', 'Nhập hàng', 'Trả hàng'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                filterType === type
                  ? 'bg-[#1877f2] text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {type === 'ALL' ? 'Tất cả loại' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3.5 text-left">Mã chứng từ</th>
                <th className="px-4 py-3.5 text-left">Thời gian</th>
                <th className="px-4 py-3.5 text-left">Loại giao dịch</th>
                <th className="px-4 py-3.5 text-left">Khách hàng / Đối tác</th>
                <th className="px-4 py-3.5 text-left">Thu ngân / Nhân viên</th>
                <th className="px-4 py-3.5 text-right">Tổng tiền</th>
                <th className="px-4 py-3.5 text-center">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-[#1877f2]">{tx.code}</td>
                  <td className="px-4 py-3 text-slate-500">{tx.createdAt}</td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">{tx.customerName}</td>
                  <td className="px-4 py-3 text-slate-600">{tx.staffName}</td>
                  <td className="px-4 py-3 text-right font-black text-slate-900 font-mono-num">
                    {formatVND(tx.totalAmount)} đ
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{tx.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-400">
                    Không tìm thấy giao dịch nào phù hợp
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
