import React, { useState } from 'react';
import { TableRoom } from '../types';
import { Monitor, Users, Plus, LayoutGrid, CheckCircle2, Clock } from 'lucide-react';

interface RoomsTablesTabProps {
  tables: TableRoom[];
  onOpenPosForTable: (tableId: string) => void;
}

export const RoomsTablesTab: React.FC<RoomsTablesTabProps> = ({
  tables,
  onOpenPosForTable,
}) => {
  const [selectedArea, setSelectedArea] = useState<string>('ALL');

  const areas = ['ALL', 'Tầng 1', 'Tầng 2', 'VIP', 'Sân vườn'];

  const filteredTables = tables.filter((t) =>
    selectedArea === 'ALL' ? true : t.area === selectedArea
  );

  const inUseCount = tables.filter((t) => t.status === 'in_use').length;
  const emptyCount = tables.filter((t) => t.status === 'empty').length;

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header & Status */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-['Hanken_Grotesk']">
              Sơ đồ Phòng & Bàn
            </h1>
            <span className="bg-blue-50 text-[#1877f2] text-xs px-2.5 py-0.5 rounded-full font-bold">
              {tables.length} bàn
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Theo dõi trạng thái phục vụ thời gian thực, bàn trống và truy cập nhanh vào giao diện POS gọi món
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs font-bold">
          <div className="bg-amber-50 text-amber-800 px-3.5 py-2 rounded-xl border border-amber-200 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span>Đang dùng: {inUseCount} bàn</span>
          </div>
          <div className="bg-emerald-50 text-emerald-800 px-3.5 py-2 rounded-xl border border-emerald-200 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Bàn trống: {emptyCount} bàn</span>
          </div>
        </div>
      </div>

      {/* Area Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-1 custom-scrollbar">
        {areas.map((area) => (
          <button
            key={area}
            onClick={() => setSelectedArea(area)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedArea === area
                ? 'bg-[#1877f2] text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {area === 'ALL' ? 'Tất cả khu vực' : area}
          </button>
        ))}
      </div>

      {/* 32 Tables Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
        {filteredTables.map((tb) => {
          const isInUse = tb.status === 'in_use';

          return (
            <div
              key={tb.id}
              onClick={() => onOpenPosForTable(tb.id)}
              className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between h-32 relative overflow-hidden group hover:shadow-md active:scale-98 ${
                isInUse
                  ? 'bg-amber-50/70 border-amber-300 hover:border-amber-400'
                  : 'bg-white border-slate-200/80 hover:border-[#1877f2]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 font-['Hanken_Grotesk']">
                  {tb.name}
                </span>
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    isInUse ? 'bg-amber-500 animate-pulse ring-2 ring-amber-200' : 'bg-emerald-400'
                  }`}
                ></span>
              </div>

              <div className="text-[11px] text-slate-500 flex items-center space-x-1">
                <Users className="w-3 h-3 text-slate-400" />
                <span>
                  {isInUse ? `${tb.currentGuests || 2}/${tb.seats} khách` : `${tb.seats} chỗ ngồi`}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">{tb.area}</span>
                {isInUse ? (
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-md font-mono-num">
                    {formatVND(tb.totalAmount || 350000)} đ
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                    Trống
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
