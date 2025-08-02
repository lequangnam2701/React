import { useEffect, useRef } from 'react';
import Layout_Staff from '../components/layout'
import { Printer } from 'lucide-react';
import QR from '../../../assets/qr/QR.png'

const Print_ticket = () => {
    const qrRef = useRef(null);

    const handlePrint = () => {
        window.print();
    };

    const now = new Date();

const formatTwoDigits = (num) => num.toString().padStart(2, '0');

const day = formatTwoDigits(now.getDate());
const month = formatTwoDigits(now.getMonth() + 1); // tháng bắt đầu từ 0
const year = now.getFullYear();
const hour = formatTwoDigits(now.getHours());
const minute = formatTwoDigits(now.getMinutes());

const Ticket_info = {
    movie: "NHIỆM VỤ: BẤT KHẢ THI",
    cinema: "HOYTS Cinema Giải Phóng",
    date: `${day}/${month}/${year}`,              // VD: 03/07/2025
    time: "16:00",                    // VD: 09:30
    seat: "A7, A8",
    room: "P1",
    price: "100.000",
    bookedAt: `${year}-${month}-${day} ${hour}:${minute}` // VD: 2025-07-03 09:30:45
};


    useEffect(() => {

         const qrText = `Vé xem phim
                        Mã vé: ${Ticket_info.bookingId}
                        Phim: ${Ticket_info.movie}
                        Rạp: ${Ticket_info.cinema}
                        Ngày: ${Ticket_info.date} ${Ticket_info.time}
                        Ghế: ${Ticket_info.seat} - ${Ticket_info.room}
                        Khách hàng: ${Ticket_info.customer}
                        Loại vé: ${Ticket_info.ticketType}
                        Giá: ${Ticket_info.price} VNĐ
                        Đặt lúc: ${Ticket_info.bookedAt}`;

        // Generate QR code using external library
        if (window.QRCode && qrRef.current) {
        window.QRCode.toCanvas(qrRef.current, qrText, {
            width: 120,
            height: 120,
            margin: 1,
            color: {
            dark: '#000000',
            light: '#FFFFFF'
            }
        }, function (error) {
            if (error) console.error(error);
        });
        }
    }, []);

  return (
    <Layout_Staff>
        <div className="min-h-screen bg-gray-100 p-8 flex flex-col justify-center items-center">
            {/* Preview Notice */}
            <div className="w-full mb-4 no-print">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                    <div className="flex items-center gap-2 text-blue-700">
                        <div className="w-5 h-5 rounded-full border-2 border-blue-500 flex items-center justify-center">
                        <span className="text-xs font-bold">i</span>
                        </div>
                        <span className="text-sm font-medium">Xem trước vé trước khi in</span>
                    </div>
                </div>
            </div>

            {/* Form Print Ticket */}
            <div id="print-section" className="bg-white rounded-2xl max-w-sm w-full shadow-lg overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 relative">
                <div className="p-4 flex justify-between items-center text-white">
                    <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">VÉ XEM PHIM</span>
                    </div>
                </div>
                {/* Perforation effect */}
                <div className="h-5 bg-white relative overflow-hidden">
                    <div 
                    className="absolute top-1/2 left-0 right-0 h-4 bg-gradient-to-r from-blue-600 to-purple-600 transform -translate-y-1/2"
                    style={{
                        mask: 'radial-gradient(circle at 8px, transparent 8px, black 8px) repeat-x',
                        maskSize: '16px 100%'
                    }}
                    />
                </div>
                </div>

                {/* Movie Title */}
                <div className="p-4 text-center text-xl text-gray-700 font-bold">
                    {Ticket_info.movie}
                </div>

                {/* Main Info Grid */}
                <div className="px-5">
                <div className="flex gap-4 mb-3">
                    <div className="flex-2">
                    <div className="text-xs text-gray-700 font-semibold mb-0.5">RẠP</div>
                    <div className="text-base text-gray-500 font-bold">{Ticket_info.cinema}</div>
                    </div>
                    <div className="flex-1">
                    <div className="text-xs text-gray-700 font-semibold mb-0.5">PHÒNG</div>
                    <div className="text-base text-gray-500 font-bold">{Ticket_info.room}</div>
                    </div>
                </div>

                <div className="flex gap-4 mb-3">
                    <div className="flex-1">
                    <div className="text-xs text-gray-700 font-semibold mb-0.5">NGÀY</div>
                    <div className="text-base text-gray-500 font-bold">{Ticket_info.date}</div>
                    </div>
                    <div className="flex-1">
                    <div className="text-xs text-gray-700 font-semibold mb-0.5">GIỜ</div>
                    <div className="text-base text-gray-500 font-bold">{Ticket_info.time}</div>
                    </div>
                </div>

                <div className="flex gap-4 mb-3">
                    <div className="flex-1">
                    <div className="text-xs text-gray-700 font-semibold mb-0.5">GHẾ</div>
                    <div className="text-base text-gray-500 font-bold">{Ticket_info.seat}</div>
                    </div>
                    <div className="flex-1">
                    <div className="text-xs text-gray-700 font-semibold mb-0.5">GIÁ</div>
                    <div className="text-base text-gray-500 font-bold">{Ticket_info.price} VNĐ</div>
                    </div>
                </div>
                </div>

                {/* Divider */}
                <div 
                className="mx-5 my-4 h-px"
                style={{
                    background: 'repeating-linear-gradient(to right, #ddd 0px, #ddd 4px, transparent 4px, transparent 7px)'
                }}
                />

                {/* Customer Info */}
                <div className="px-5">
                <div className="flex gap-4 mb-3">
                    <div className="flex-1">
                    </div>
                    <div className="flex-1">
                    </div>
                </div>

                <div className="flex gap-4 mb-3">
                    <div className="flex-1">
                    <div className="text-xs text-gray-700 font-semibold mb-0.5">ĐẶT LÚC</div>
                    <div className="text-base text-gray-500 font-bold">{Ticket_info.bookedAt}</div>
                    </div>
                </div>
                </div>

                {/* Contact Info */}
                <div className="mx-5 my-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex justify-evenly items-center">
                    <div className="flex items-center gap-1 text-xs text-gray-700 font-semibold">
                    <span className="text-base">📞</span>
                    <span>1900 6017</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-700 font-semibold">
                    <span className="text-base">🌐</span>
                    <span>cgv.vn</span>
                    </div>
                </div>
                </div>

                {/* QR Code Section */}
                <div className="mx-5 my-3 p-4 bg-gray-50 rounded-lg border border-gray-200 text-center">
                <div className="text-xs text-gray-600 font-semibold mb-2">MÃ QR VÉ XEM PHIM</div>
                <div className="flex justify-center mb-2">
                    <img src={QR} alt="QR" width={150} />
                </div>
                <div className="text-xs text-gray-500 italic">Quét mã QR để xác thực vé</div>
                </div>

                {/* Warning */}
                <div className="mx-5 p-2 bg-red-50 rounded border text-center text-xs text-red-700 font-medium">
                ⚠️ Vui lòng đến sớm 15 phút trước giờ chiếu
                </div>

                {/* Thank You */}
                <div className="mx-5 my-3 p-3 bg-gray-50 rounded-lg border border-gray-200 text-center">
                <div className="text-red-700 text-xl mb-1">❤️</div>
                <div className="text-sm text-gray-700 font-semibold mb-1">Cảm ơn bạn đã chọn chúng tôi!</div>
                <div className="text-xs text-gray-500">Chúc bạn xem phim vui vẻ!</div>
                </div>

                <div className="h-3" />
            </div>
            {/* Print Button */}
            <div className="w-full max-w-sm mb-4 mt-4 no-print">
                <button 
                    onClick={handlePrint}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                    <Printer />
                    <span>IN VÉ NGAY</span>
                </button>
            </div>

            {/* Load QR Code library */}
            <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode/1.5.3/qrcode.min.js"></script>
            </div>
    </Layout_Staff>
  )
}

export default Print_ticket