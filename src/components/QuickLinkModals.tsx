import React from 'react';
import { Bike, QrCode, Wallet, X, Check, ArrowRight } from 'lucide-react';

interface QuickLinkModalsProps {
  type: 'delivery' | 'qr' | 'loan' | null;
  onClose: () => void;
}

export const QuickLinkModals: React.FC<QuickLinkModalsProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 relative animate-in fade-in zoom-in-95 duration-150 border border-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'delivery' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1877f2] flex items-center justify-center">
                <Bike className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 font-['Hanken_Grotesk']">
                  Giao món siêu tốc
                </h3>
                <p className="text-xs text-slate-500">Tự động đẩy đơn hàng sang GrabFood, Ahamove, XanhSM</p>
              </div>
            </div>

            <div className="bg-blue-50/60 p-4 rounded-2xl border border-blue-100/80 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center space-x-2 font-bold text-[#1877f2]">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Trạng thái kết nối: Đang sẵn sàng hoạt động</span>
              </div>
              <p className="flex items-center justify-between text-slate-600">
                <span>• GrabFood Express:</span>
                <span className="font-bold text-emerald-600">Đã kích hoạt</span>
              </p>
              <p className="flex items-center justify-between text-slate-600">
                <span>• Ahamove Siêu Tốc:</span>
                <span className="font-bold text-emerald-600">Đã kích hoạt</span>
              </p>
              <p className="flex items-center justify-between text-slate-600">
                <span>• XanhSM Giao Hàng:</span>
                <span className="font-bold text-emerald-600">Đã kích hoạt</span>
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-[#1877f2] hover:bg-[#1565d8] text-white rounded-xl font-bold text-xs shadow-sm transition-all cursor-pointer"
            >
              Cấu hình tích hợp vận chuyển
            </button>
          </div>
        )}

        {type === 'qr' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <QrCode className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 font-['Hanken_Grotesk']">
                  Thanh toán QR Ting Ting
                </h3>
                <p className="text-xs text-slate-500">
                  Tự động phát âm thanh thông báo khi khách chuyển khoản thành công
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 text-center space-y-3">
              <div className="w-40 h-40 mx-auto bg-white p-3 rounded-2xl border border-slate-200 flex flex-col items-center justify-center shadow-xs">
                <QrCode className="w-24 h-24 text-slate-800" />
                <span className="text-[10px] font-bold text-slate-500 mt-1 font-mono">VIETQR DỘNG PRO</span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">
                  Ngân hàng VietinBank - STK: 1088 9988 99
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">Chủ TK: CỬA HÀNG ẨM THỰC TRUNG TÂM</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-xs shadow-sm transition-all cursor-pointer"
            >
              Cài đặt Loa thông báo Ting Ting
            </button>
          </div>
        )}

        {type === 'loan' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 font-['Hanken_Grotesk']">
                  KiotViet Capital - Vay vốn kinh doanh
                </h3>
                <p className="text-xs text-slate-500">
                  Hạn mức phê duyệt sẵn lên tới 1.000.000.000 VNĐ dựa trên doanh thu
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Hạn mức phê duyệt nhanh:</span>
                <span className="font-black text-[#1877f2] font-mono-num">1.000.000.000 đ</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Lãi suất ưu đãi từ:</span>
                <span className="font-bold text-emerald-600">0.8% / tháng</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Thời gian giải ngân:</span>
                <span className="font-bold text-slate-900">Trong 24 giờ làm việc</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-[#1877f2] hover:bg-[#1565d8] text-white rounded-xl font-bold text-xs shadow-sm transition-all cursor-pointer"
            >
              Gửi yêu cầu tư vấn gói vay
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
