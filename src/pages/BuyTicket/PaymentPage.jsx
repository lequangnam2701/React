import React from "react";
import { useNavigate } from "react-router-dom";

function PaymentPage() {
  const navigate = useNavigate();

  const handleCancel = () => {
   
    navigate("/Cinemas");
  };

  return (
    <div className="bg-[#1C1C1C] p-4">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         
          <div className="md:col-span-2">
            <h2 className="text-lg font-semibold mb-4">
              Chọn phương thức thanh toán
            </h2>
            <div className="space-y-4">
              <div>
                <input
                  className="mr-2"
                  id="credit"
                  name="payment_method"
                  type="radio"
                />
                <label className="text-gray-700" htmlFor="credit">
                  Thẻ tín dụng / Ghi nợ
                </label>
              </div>
              <div>
                <input
                  className="mr-2"
                  id="atm"
                  name="payment_method"
                  type="radio"
                />
                <label className="text-gray-700" htmlFor="atm">
                  Thẻ ATM / Tài khoản ngân hàng
                </label>
                <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded ml-2">
                  ATM
                </span>
              </div>
              <div>
                <input
                  className="mr-2"
                  id="qr"
                  name="payment_method"
                  type="radio"
                />
                <label className="text-gray-700" htmlFor="qr">
                  Thanh toán mã QR với Ứng dụng di động
                </label>
                <i className="fas fa-qrcode text-blue-500 ml-2"></i>
              </div>
            </div>
            <div className="mt-4">
              <input
                className="w-full p-2 border border-gray-300 rounded"
                placeholder="Tìm kiếm ứng dụng"
                type="text"
              />
            </div>
            <div className="mt-4">
              <h3 className="text-gray-700 mb-2">Chọn ứng dụng ngân hàng</h3>
              <div className="grid grid-cols-4 gap-4">
                <img
                  alt="Vietcombank logo"
                  className="border p-2"
                  src="data:image/png;base64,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"
                />
                <img
                  alt="BIDV logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/MSB-bank-logo-01-e1585972872467-300x100.png"
                />
                <img
                  alt="Agribank logo"
                  className="border p-2"
                  src="data:image/png;base64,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"
                />
                <img
                  alt="VietinBank logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/Oceanbank-logo-01-300x183.png"
                />
                <img
                  alt="Techcombank logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/Techcombank-01-e1585972434854-300x77.png"
                />
                <img
                  alt="Sacombank logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/SHB-01-e1585972812292-300x121.png"
                />
                <img
                  alt="TPBank logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/logo-ngan-hang-ACB-PNG-e1585972709842-300x148.png"
                />
                <img
                  alt="MB logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/GPBANK-logo-01-300x183.png"
                />
                <img
                  alt="VIB logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/VIB-bank-logo-01-e1585973101116-300x147.png"
                />
                <img
                  alt="Eximbank logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/SeABank-logo-01-e1585973366910-300x103.png"
                />
                <img
                  alt="MSB logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/ABBank-logo-PNG-01-e1585973489165-300x73.png"
                />
                <img
                  alt="HDBank logo"
                  className="border p-2"
                  src="https://inhoangkien.vn/wp-content/uploads/2020/04/OCB-bank-logo-01-e1585973186306-300x133.png"
                />
                <img
                  alt="ABBank logo"
                  className="border p-2"
                  src="data:image/png;base64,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 AABJRU5ErkJggg=="
                />
                
              </div>
            </div>
          </div>

          
          <div className="md:col-span-1">
            <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-gray-700">Thông tin đơn hàng</h3>
                <span className="text-gray-500">
                  <i className="fas fa-clock"></i> 
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">Đơn vị chấp nhận thanh toán</span>
                  <span className="text-gray-700 font-semibold"></span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Mã đơn hàng</span>
                  <span className="text-gray-700 font-semibold"></span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Số tiền thanh toán</span>
                  <span className="text-blue-500 font-semibold"> VND</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      
        <div className="text-center mt-6 ">
          <button
            onClick={handleCancel}
            className="text-black "
          >
            Hủy giao dịch
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
