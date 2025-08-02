import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { bookingService } from '../services/api.jsx';

function getRandomId() {
    return Math.floor(10000 + Math.random() * 90000);
}

const PaymentResult = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [countdown, setCountdown] = useState(40);
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [randomId] = useState(getRandomId());
    const [now] = useState(new Date());

    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const status = searchParams.get('status');
        const bookingId = searchParams.get('bookingId');

        if (status === 'success' && bookingId) {
            bookingService.getBookingById(bookingId)
                .then(res => {
                    setBooking(res.data);
                    setLoading(false);
                })
                .catch(() => {
                    setLoading(false);
                });
            // Start countdown timer
            const timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        navigate('/');
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        } else {
            navigate('/');
        }
    }, [location, navigate]);

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        }}>
            <div style={{
                background: '#fff',
                borderRadius: '24px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                padding: '40px 32px',
                maxWidth: '480px',
                width: '100%',
                textAlign: 'center',
                border: '2px solid #28a745',
                position: 'relative',
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: 24,
                }}>
                    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="36" cy="36" r="36" fill="#28a745" />
                        <path d="M21 38L32 49L51 27" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <h1 style={{ color: '#222', fontWeight: 700, fontSize: 28, marginBottom: 12 }}>Thanh Toán Thành Công!</h1>
                <p style={{ color: '#555', marginBottom: 16 }}>Cảm ơn bạn đã thanh toán thành công. Giao dịch của bạn đã được xử lý thành công.</p>
                <div style={{
                    background: '#fff3cd',
                    color: '#856404',
                    borderRadius: 8,
                    padding: '10px 16px',
                    marginBottom: 20,
                    fontSize: 15,
                    display: 'inline-block',
                }}>
                    <span role="img" aria-label="mail">📧</span> Vui lòng kiểm tra email để xem thông tin vé của bạn!
                </div>
                <div style={{
                    background: '#f8f9fa',
                    borderRadius: 12,
                    padding: '18px 16px',
                    marginBottom: 24,
                    textAlign: 'left',
                    fontSize: 16,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}>
                    <div style={{ fontWeight: 600, marginBottom: 10, color: '#222' }}>
                        <span role="img" aria-label="ticket">🎫</span> Thông Tin Giao Dịch
                    </div>
                    {loading ? (
                        <div style={{ color: '#888' }}>Đang tải thông tin giao dịch...</div>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <tbody>
                                <tr>
                                    <td style={{ padding: '6px 0', color: '#555' }}>Mã giao dịch:</td>
                                    <td style={{ padding: '6px 0', color: '#222', fontWeight: 500 }}>#{booking && booking.id ? booking.id : randomId}</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '6px 0', color: '#555' }}>Trạng thái:</td>
                                    <td style={{ padding: '6px 0', color: '#28a745', fontWeight: 600 }}>
                                        <span style={{ fontSize: 18, verticalAlign: 'middle' }}>✔</span> Thành công
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '6px 0', color: '#555' }}>Thời gian:</td>
                                    <td style={{ padding: '6px 0', color: '#222' }}>{booking && booking.createdAt ? new Date(booking.createdAt).toLocaleString() : now.toLocaleString()}</td>
                                </tr>
                            </tbody>
                        </table>
                    )}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            background: 'linear-gradient(90deg, #7f7fd5 0%, #86a8e7 50%, #91eac9 100%)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 24,
                            padding: '12px 32px',
                            fontWeight: 600,
                            fontSize: 18,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                            cursor: 'pointer',
                            marginTop: 8,
                            marginBottom: 8,
                            transition: 'background 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                        }}
                    >
                        <span role="img" aria-label="home">🏠</span> Quay Về Trang Chủ
                    </button>
                </div>
                <div style={{ color: '#888', fontSize: 14, marginTop: 8 }}>
                    Tự động chuyển về trang chủ sau {countdown} giây...
                </div>
            </div>
        </div>
    );
};

export default PaymentResult; 