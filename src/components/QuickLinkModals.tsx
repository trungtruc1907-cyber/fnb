import React from 'react';
import { Bike, QrCode, Wallet, X, Check } from 'lucide-react';

interface QuickLinkModalsProps {
  type: 'delivery' | 'qr' | 'loan' | null;
  onClose: () => void;
}

export const QuickLinkModals: React.FC<QuickLinkModalsProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative animate-in fade-in zoom-in duration-150">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'delivery' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-purple-100 text-kiot-navy flex items-center justify-center">
                <Bike className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 font-['Hanken_Grotesk']">
                  Giao món siêu tốc (GrabFood, Ahamove, XanhSM)
                </h3>
                <p className="text-xs text-gray-500">Tự động đẩy đơn hàng sang các đối tác vận chuyển</p>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 space-y-2 text-xs text-gray-700">
              <div className="flex items-center space-x-2 font-semibold text-kiot-navy">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Trạng thái kết nối: Đang hoạt động</span>
              </div>
              <p>• GrabFood: Đã kết nối (Chi nhánh trung tâm)</p>
              <p>• Ahamove: Đã kết nối (Chi nhánh trung tâm)</p>
              <p>• XanhSM Bike: Sẵn sàng nhận đơn</p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 bg-kiot-navy text-white rounded-lg font-semibold text-xs"
            >
              Cấu hình tích hợp vận chuyển
            </button>
          </div>
        )}

        {type === 'qr' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
                <QrCode className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 font-['Hanken_Grotesk']">
                  Thanh toán QR Ting Ting Miễn Phí
                </h3>
                <p className="text-xs text-gray-500">
                  Tự động phát âm thanh thông báo khi khách chuyển khoản thành công
                </p>
              </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 text-center space-y-3">
              <div className="w-36 h-36 mx-auto bg-white p-2 rounded border border-gray-200 flex items-center justify-center font-mono text-2xs">
                [ MÃ VIETQR DỘNG - KIOTVIET ]
              </div>
              <p className="text-xs font-semibold text-amber-900">
                Ngân hàng VietinBank - STK: 1088998899
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 bg-[#ffbd54] text-[#734d00] rounded-lg font-bold text-xs"
            >
              Cài đặt loa thông báo Ting Ting
            </button>
          </div>
        )}

        {type === 'loan' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-purple-100 text-kiot-navy flex items-center justify-center">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 font-['Hanken_Grotesk']">
                  KiotViet Capital - Vay vốn kinh doanh
                </h3>
                <p className="text-xs text-gray-500">
                  Hạn mức phê duyệt sẵn lên tới 1.000.000.000 VNĐ dựa trên doanh thu
                </p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Hạn mức phê duyệt nhanh:</span>
                <span className="font-bold text-kiot-navy">1.000.000.000 đ</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Lãi suất ưu đãi từ:</span>
                <span className="font-bold text-emerald-600">0.8%/tháng</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Thời gian giải ngân:</span>
                <span className="font-bold text-gray-900">Trong 24 giờ</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 bg-kiot-navy text-white rounded-lg font-semibold text-xs"
            >
              Gửi yêu cầu tư vấn vay vốn
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
