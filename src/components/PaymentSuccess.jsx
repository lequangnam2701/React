import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const PaymentSuccess = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const bookingId = searchParams.get('bookingId');

    useEffect(() => {
        // Tự động chuyển hướng về trang chủ ngay lập tức
        navigate('/');

        // Thêm hiệu ứng particle khi trang load
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createSparkle();
            }, i * 100);
        }

        // Không cần clearTimeout cho redirectTimeout vì đã chuyển hướng ngay lập tức
        return () => { }; // Trả về một hàm rỗng
    }, [navigate]);

    const createSparkle = () => {
        const sparkle = document.createElement('div');
        sparkle.className = 'absolute w-1 h-1 bg-yellow-400 rounded-full pointer-events-none animate-sparkle';
        sparkle.style.left = Math.random() * window.innerWidth + 'px';
        sparkle.style.top = Math.random() * window.innerHeight + 'px';

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    };

    const currentTime = new Date().toLocaleString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-5">
            {/* Confetti Animation */}
            {[...Array(9)].map((_, index) => (
                <div
                    key={index}
                    className={`absolute w-2.5 h-2.5 animate-fall`}
                    style={{
                        left: `${(index + 1) * 10}%`,
                        animationDelay: `${index * 0.5}s`,
                        background: [
                            '#e74c3c',
                            '#3498db',
                            '#2ecc71',
                            '#f39c12',
                            '#9b59b6',
                            '#e67e22',
                            '#1abc9c',
                            '#34495e',
                            '#e91e63'
                        ][index]
                    }}
                />
            ))}

            <div className="bg-white rounded-2xl shadow-2xl p-10 md:p-16 max-w-lg w-full relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-green-600"></div>

                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-green-600 mx-auto mb-8 flex items-center justify-center animate-scale-in">
                    <span className="text-white text-5xl font-bold">✓</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-5 animate-slide-up">
                    Thanh Toán Thành Công!
                </h1>

                <p className="text-gray-600 text-lg leading-relaxed mb-4 animate-slide-up delay-200">
                    Cảm ơn bạn đã thanh toán thành công. Giao dịch của bạn đã được xử lý thành công.
                </p>

                <div className="bg-amber-100 border-l-4 border-amber-400 text-red-600 p-4 rounded-lg mb-10 animate-slide-up delay-300">
                    <p className="font-semibold">📧 Vui lòng kiểm tra email để xem thông tin vé của bạn!</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 mb-8 animate-slide-up delay-400">
                    <h3 className="text-gray-800 text-lg font-semibold mb-4">🎫 Thông Tin Giao Dịch</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                            <span className="text-gray-600 font-medium">Mã giao dịch:</span>
                            <span className="text-gray-800 font-semibold">{bookingId || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                            <span className="text-gray-600 font-medium">Mã đặt chỗ:</span>
                            <span className="text-gray-800 font-semibold">{bookingId || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                            <span className="text-gray-600 font-medium">Trạng thái:</span>
                            <span className="text-green-600 font-semibold">✅ Thành công</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 font-medium">Thời gian:</span>
                            <span className="text-gray-800 font-semibold">{currentTime}</span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => navigate('/')}
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-4 px-8 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 animate-slide-up delay-500 relative overflow-hidden group"
                >
                    <span className="relative z-10">🏠 Quay Về Trang Chủ</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </button>
            </div>
        </div>
    );
};

export default PaymentSuccess; 