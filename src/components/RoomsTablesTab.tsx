import React from 'react';
import { TableRoom } from '../types';
import { Monitor, Users } from 'lucide-react';

interface RoomsTablesTabProps {
  tables: TableRoom[];
  onOpenPosForTable: (tableId: string) => void;
}

export const RoomsTablesTab: React.FC<RoomsTablesTabProps> = ({
  tables,
  onOpenPosForTable,
}) => {
  const inUseCount = tables.filter((t) => t.status === 'in_use').length;
  const emptyCount = tables.filter((t) => t.status === 'empty').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-['Hanken_Grotesk']">
            Quản lý Sơ đồ Phòng / Bàn ({tables.length} bàn)
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Theo dõi tình trạng bàn đang phục vụ, bàn trống và truy cập nhanh POS gọi món
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs font-semibold">
          <span className="bg-amber-100 text-amber-800 px-3 py-1.5 rounded-md border border-amber-200">
            Đang dùng: {inUseCount} bàn
          </span>
          <span className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-md border border-emerald-200">
            Bàn trống: {emptyCount} bàn
          </span>
        </div>
      </div>

      {/* 32 Tables Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        {tables.map((tb) => (
          <div
            key={tb.id}
            onClick={() => onOpenPosForTable(tb.id)}
            className={`p-3 rounded-lg border cursor-pointer transition-all flex flex-col justify-between h-28 group relative overflow-hidden ${
              tb.status === 'in_use'
                ? 'bg-amber-50 border-amber-300 hover:border-amber-500 shadow-2xs'
                : 'bg-white border-gray-200 hover:border-kiot-navy hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-gray-900 font-['Hanken_Grotesk']">
                {tb.name}
              </span>
              <span
                className={`w-2 h-2 rounded-full ${
                  tb.status === 'in_use' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-400'
                }`}
              ></span>
            </div>

            <div className="text-2xs text-gray-500 flex items-center space-x-1">
              <Users className="w-3 h-3 text-gray-400" />
              <span>{tb.seats} chỗ</span>
            </div>

            <div className="text-2xs font-semibold mt-2 flex items-center justify-between">
              {tb.status === 'in_use' ? (
                <span className="text-amber-800 font-mono-num">
                  {tb.currentOrder?.totalAmount ? `${tb.currentOrder.totalAmount / 1000}k` : 'Đang chọn'}
                </span>
              ) : (
                <span className="text-emerald-700">Trống</span>
              )}

              <span className="text-kiot-navy opacity-0 group-hover:opacity-100 flex items-center space-x-0.5 transition-opacity">
                <Monitor className="w-3 h-3" />
                <span>Gọi món</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
