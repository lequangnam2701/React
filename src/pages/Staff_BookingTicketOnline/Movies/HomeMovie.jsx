import { useState } from "react";
import { Link } from "react-router-dom";

export default function HomeMovie() {
 const movies = [
   {
    id: "mov_doraemon_237x8a9b7c6d5e4f",
    tmdbId: "616037", 
    title: "Doraemon: Nobita Và Cuộc Phiêu...",
    Director: "Yukiyo Teramoto",
    Actor: "Wasabi Mizuta, Megumi Ôhara, Yumi Kakazu, Subaru Kimura, Tomokazu Seki,...",
    genre: "Hoạt hình, Phiêu lưu",
    content: "Thông qua món bảo bối mới của Doraemon...",
    duration: "105 phút",
    image: new URL('../../assets/images/Doremon.png', import.meta.url).href,
    status: "Now Showing"
  },
    {
      id: "mov_yadang_456y8c9d0e1f2g3h", 
        tmdbId: "278", 
      title: " The Shawshank Redemption ",
      Director: "Hwang Byeng-Gug",
      Actor : "Kang Ha Neul, Yoo Hae Jin, Park Hae Joon",
      genre: "Hành động",
      duration: "122 phút",
      content: "Trong giới tội phạm ma túy, những người cung cấp thông tin 'Ya-Dang' bán thông tin của tội phạm. Tội phạm sử dụng thông tin này để giảm án, trong khi cơ quan thực thi pháp luật sử dụng thông tin này để bắt giữ. Ya-Dang, cảnh sát và công tố viên tạo thành một tam giác quan trọng.",
      image: new URL('../../assets/images/3MatLatKeo.jpg', import.meta.url).href,
      status: "Now Showing",
      trailerKey: "mov_yadang_456y8c9d0e1f2g3h" 
    },
    {
      id: "mov_demthanh_789z0a1b2c3d4e5", 
      tmdbId: "",
      title: "Đêm Thánh: Đội Săn Quỷ",
      Director: "Lim Dae-hee",
      Actor : "Don Lee; Seo Hyun; David Lee",
      genre: "Hành động, Kinh dị",
      content: "Tổ đội săn lùng và tiêu diệt các thế lực tôn thờ quỷ dữ với những sức mạnh siêu nhiên khác nhau gồm  Ma Dong-seok, Seohuyn (SNSD) và David Lee hứa hẹn mở ra cuộc chiến săn quỷ khốc liệt nhất dịp lễ 30/4 này!",
      duration: "91 phút",
      image: new URL('../../assets/images/DoiSanQuy.jpg', import.meta.url).href,
      status: "Now Showing",
      trailerKey: "mov_demthanh_789z0a1b2c3d4e5" 
    },
    {
      id: "mov_thamtukien_012a3b4c5d6e7f8", 
        tmdbId: "1448353",
      title: "Thám Tử Kiên: Kỳ Án Không Đầu",
      Director: "Victor Vũ",
      Actor : "Quốc Huy, Đinh Ngọc Diệp, Quốc Anh, Minh Anh, Anh Phạm,...",
      genre: "Kinh dị, Trinh thám",
      content: "Thám Tử Kiên là một nhân vật được yêu thích trong tác phẩm điện của ăn khách của NGƯỜI VỢ CUỐI CÙNG của Victor Vũ, Thám Tử Kiên: Kỳ Không Đầu sẽ là một phim Victor Vũ trở về với thể loại sở trường Kinh Dị - Trinh Thám sau những tác phẩm tình cảm lãng mạn trước đó.",
      duration: "131 phút",
      image: new URL('../../assets/images/ThamTuKien.jpg', import.meta.url).href,
      status: "Now Showing",
      trailerKey: "mov_thamtukien_012a3b4c5d6e7f8" 
    },
    {
      id: "mov_doraemon2_345b6c7d8e9f0g1", 
      title: "Doraemon: Nobita Và Cuộc Phiêu...",
      Director: "Yukiyo Teramoto",
      Actor : "Wasabi Mizuta, Megumi Ôhara, Yumi Kakazu, Subaru Kimura, Tomokazu Seki,...",
      genre: "Hoạt hình, Phiêu lưu",
      content: "Thông qua món bảo bối mới của Doraemon, cả nhóm bạn bước thế giới trong một bức tranh nổi tiếng và bắt gặp cô bạn bí ẩn tên Claire. Với lời mời của Claire, cả nhóm cùng đến thăm vương quốc Artoria, nơi ẩn giấu một viên ngọc quý mang tên Artoria Blue đang ngủ yên. Trên hành trình tìm kiếm viên ngọc, nhóm bạn Doraemon phát hiện một truyền thuyết về sự hủy diệt của thế giới, mà truyền thuyết đó dường như đang sống dậy! Liệu cả nhóm có thể phá hủy lời nguyền này và bảo vệ cả thế giới?",
      duration: "105 phút",
      image: new URL('../../assets/images/Doremon.png', import.meta.url).href,
      status: "Now Showing",
      trailerKey: "mov_doraemon2_345b6c7d8e9f0g1" 
    },
    {
      id: "mov_yadang2_678c9d0e1f2g3h4", 
      title: "Yadang: Ba Mặt Lật Kèo",
      Director: "Hwang Byeng-Gug",
      Actor : "Kang Ha Neul, Yoo Hae Jin, Park Hae Joon",
      genre: "Hành động",
      duration: "122 phút",
      content: "Trong giới tội phạm ma túy, những người cung cấp thông tin 'Ya-Dang' bán thông tin của tội phạm. Tội phạm sử dụng thông tin này để giảm án, trong khi cơ quan thực thi pháp luật sử dụng thông tin này để bắt giữ. Ya-Dang, cảnh sát và công tố viên tạo thành một tam giác quan trọng.",
      image: new URL('../../assets/images/3MatLatKeo.jpg', import.meta.url).href,
      status: "Now Showing",
      trailerKey: "mov_yadang2_678c9d0e1f2g3h4" 
    },

    {
      id: "mov_demthanh2_901d2e3f4g5h6i7",
      title: "Đêm Thánh: Đội Săn Quỷ",
      Director: "Lim Dae-hee",
      Actor : "Don Lee; Seo Hyun; David Lee",
      genre: "Hành động, Kinh dị",
      content: "Tổ đội săn lùng và tiêu diệt các thế lực tôn thờ quỷ dữ với những sức mạnh siêu nhiên khác nhau gồm  Ma Dong-seok, Seohuyn (SNSD) và David Lee hứa hẹn mở ra cuộc chiến săn quỷ khốc liệt nhất dịp lễ 30/4 này!",
      duration: "91 phút",
      image: new URL('../../assets/images/DoiSanQuy.jpg', import.meta.url).href,
      status: "Now Showing",
      trailerKey: "mov_demthanh2_901d2e3f4g5h6i7"
    },
    {
      id: "mov_thamtukien2_234e5f6g7h8i9j0",
      title: "Thám Tử Kiên: Kỳ Án Không Đầu",
      Director: "Victor Vũ",
      Actor : "Quốc Huy, Đinh Ngọc Diệp, Quốc Anh, Minh Anh, Anh Phạm,...",
      genre: "Kinh dị, Trinh thám",
      content: "Thám Tử Kiên là một nhân vật được yêu thích trong tác phẩm điện của ăn khách của NGƯỜI VỢ CUỐI CÙNG của Victor Vũ, Thám Tử Kiên: Kỳ Không Đầu sẽ là một phim Victor Vũ trở về với thể loại sở trường Kinh Dị - Trinh Thám sau những tác phẩm tình cảm lãng mạn trước đó.",
      duration: "131 phút",
      image: new URL('../../assets/images/ThamTuKien.jpg', import.meta.url).href,
      status: "Now Showing",
      trailerKey: "mov_thamtukien2_234e5f6g7h8i9j0"
    },
    {
      id: "mov_nhiemvubatkathi_567f8g9h0i1j2k3",
      title: "Nhiệm Vụ Bất Khả Thi ",
      Director: "Christopher McQuarrie",
      Actor : "Tom Cruise, Hayley Atwell, Vanessa Kirby",
      genre: "Hành Động",
      content: "Cuộc sống của chúng ta là tổng hợp những lựa chọn của chúng ta. Tom Cruise vào vai Ethan Hunt trong Nhiệm vụ bất khả thi - Sự phán xét cuối cùng.",
      duration: "171 phút",
      image: new URL('../../assets/images/NhiemVuBatKhaThi.jpg', import.meta.url).href,
      status: "Coming Soon",
      trailerKey: "mov_nhiemvubatkathi_567f8g9h0i1j2k3"
    },
    {
      id: "mov_trangquynhnhi_890g1h2i3j4k5l6",
      title: "Trạng Quỳnh Nhí",
      Director: "Victor Vũ",
      Actor : "Quốc Huy, Đinh Ngọc Diệp, Quốc Anh, Minh Anh, Anh Phạm,...",
      genre: "Hoạt hình, Phiêu lưu",
      content: "Trạng Quỳnh nhí sẽ bước lên màn ảnh rộng vào ngày 30/5 này trong một câu chuyện hoàn toàn mới. Cùng đón chờ những thông tin thú vị về dự án đậm chất dân gian này nha.",
      duration: "100 phút",
      image: new URL('../../assets/images/TrangQuynhNhi.png', import.meta.url).href,
      status: "Coming Soon",
      trailerKey: "mov_trangquynhnhi_890g1h2i3j4k5l6"
    },
    {
      id: "mov_nammuoi_123h4i5j6k7l8m9",
      title: "Năm Mười",
      Director: "Tấn Hoàng Thông",
      Actor : "Huỳnh Tú Uyên, Hồ Quang Mẫn, Trần Vân Anh",
      genre: "Kinh dị",
      content: "Lấy cảm hứng từ trò chơi quen thuộc Năm Mười, câu chuyện xoay quanh một nhóm bạn cùng nhau đi nghỉ dưỡng tại Đà Lạt. Chuyến đi tưởng như chữa lành bỗng nhiên trở thành tai hoạ khi họ cùng chơi trò Năm Mười và một bí mật kinh hoàng năm xưa được hé lộ.",
      duration: "120 phút",
      image: new URL('../../assets/images/NamMuoi.png', import.meta.url).href,
      status: "Coming Soon",
      trailerKey: "mov_nammuoi_123h4i5j6k7l8m9"
    },
    {
      id: "mov_duoidayho_456i7j8k9l0m1n2",
      title: "Dưới Đáy Hồ",
      Director: "Victor Vũ",
      Actor : "Thanh Duy, Trần Hữu Tấn, Karen Nguyễn, Kay Trần, Nguyên Thảo",
      genre: "Kinh dị",
      content: "Dưới Đáy Hồ là hành trình kinh dị siêu nhiên, ly kỳ và đầy ám ảnh lấy cảm hứng từ một trong những truyền thuyết đô thị bí ẩn nhất của giới trẻ – Hồ Đá.",
      duration: "120 phút",
      image: new URL('../../assets/images/DuoiDayHo.png', import.meta.url).href,
      status: "Coming Soon",
      trailerKey: "mov_duoidayho_456i7j8k9l0m1n2"
    },
    {
      id: "mov_utlan_789j0k1l2m3n4o5",
      title: "Út Lan: Oán Linh Giữ Của",
      Director: "Trần Trọng Dần",
      Actor : "Quốc Trường, Mạc Văn Khoa,...",
      genre: "Kinh dị",
      content: "Sau sự ra đi của cha, Lan (Phương Thanh) về một vùng quê và ở đợ cho nhà ông Danh (Mạc Văn Khoa) - một người đàn ông góa vợ, không con cái. Ngay sau khi bước chân vào căn nhà, Lan phải đối mặt với hàng loạt hiện tượng kỳ dị và những cái chết bí ẩn liên tục xảy ra. Cùng với Sơn (Quốc Trường) - một nhà văn chuyên viết truyện kinh dị, Lan bắt đầu lật mở những bí mật kinh hoàng, khám phá lịch sử đen tối của căn nhà.",
      duration: "120 phút",
      image: new URL('../../assets/images/UtLan.jpg', import.meta.url).href,
      status: "Coming Soon",
      trailerKey: "mov_utlan_789j0k1l2m3n4o5"
    },
    {
      id: "mov_doraemon3_012k3l4m5n6o7p8",
         tmdbId: "616037", 
      title: "Doraemon: Nobita Và Cuộc Phiêu...",
      Director: "Yukiyo Teramoto",
      Actor : "Wasabi Mizuta, Megumi Ôhara, Yumi Kakazu, Subaru Kimura, Tomokazu Seki,...",
      genre: "Hoạt hình, Phiêu lưu",
      content: "Thông qua món bảo bối mới của Doraemon, cả nhóm bạn bước thế giới trong một bức tranh nổi tiếng và bắt gặp cô bạn bí ẩn tên Claire. Với lời mời của Claire, cả nhóm cùng đến thăm vương quốc Artoria, nơi ẩn giấu một viên ngọc quý mang tên Artoria Blue đang ngủ yên. Trên hành trình tìm kiếm viên ngọc, nhóm bạn Doraemon phát hiện một truyền thuyết về sự hủy diệt của thế giới, mà truyền thuyết đó dường như đang sống dậy! Liệu cả nhóm có thể phá hủy lời nguyền này và bảo vệ cả thế giới?",
      duration: "105 phút",
      image: new URL('../../assets/images/Doremon.png', import.meta.url).href,
      status: "Special Showing",
      trailerKey: "mov_doraemon3_012k3l4m5n6o7p8"
    },
    {
      id: "mov_yadang3_345l6m7n8o9p0q1",
      title: "Yadang: Ba Mặt Lật Kèo",
      Director: "Hwang Byeng-Gug",
      Actor : "Kang Ha Neul, Yoo Hae Jin, Park Hae Joon",
      genre: "Hành động",
      content: "Trong giới tội phạm ma túy, những người cung cấp thông tin 'Ya-Dang' bán thông tin của tội phạm. Tội phạm sử dụng thông tin này để giảm án, trong khi cơ quan thực thi pháp luật sử dụng thông tin này để bắt giữ. Ya-Dang, cảnh sát và công tố viên tạo thành một tam giác quan trọng.",
      duration: "122 phút",
      image: new URL('../../assets/images/3MatLatKeo.jpg', import.meta.url).href,
      status: "Special Showing",
      trailerKey: "mov_yadang3_345l6m7n8o9p0q1"
    },
    {
      id: "mov_thamtukien3_678m9n0o1p2q3r4",
      title: "Thám Tử Kiên: Kỳ Án Không Đầu",
      Director: "Victor Vũ",
      Actor : "Quốc Huy, Đinh Ngọc Diệp, Quốc Anh, Minh Anh, Anh Phạm,...",
      genre: "Kinh dị, Trinh thám",
      content: "Thám Tử Kiên là một nhân vật được yêu thích trong tác phẩm điện của ăn khách của NGƯỜI VỢ CUỐI CÙNG của Victor Vũ, Thám Tử Kiên: Kỳ Không Đầu sẽ là một phim Victor Vũ trở về với thể loại sở trường Kinh Dị - Trinh Thám sau những tác phẩm tình cảm lãng mạn trước đó.",
      duration: "131 phút",
      image: new URL('../../assets/images/ThamTuKien.jpg', import.meta.url).href,
      status: "Special Showing",
      trailerKey: "mov_thamtukien3_678m9n0o1p2q3r4"
    }
];
  const [statusMovie, setStatusMovie] = useState("Now Showing");

  const filterStatusMovie = movies.filter(movie => movie.status === statusMovie);

  return (
    <div className="container mx-auto px-4 py-8">
        <div className="m-auto">
          <div className="mb-12 flex space-x-4 justify-center">
            <button className={`border-b-4 border-transparent  px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                                ${statusMovie === "Now Showing" ? "text-white border-b-red-700"  : "text-gray-400"} `}
              onClick={() => setStatusMovie("Now Showing")}
            >
              Now Showing
            </button>

            <button className={`border-b-4 border-transparent  px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                                ${statusMovie === "Special Showing" ? "text-white border-b-red-700" : "text-gray-400"} `}
              onClick={() => setStatusMovie("Special Showing")}
            >
              Special Showing
            </button>

            <button className={`border-b-4 border-transparent  px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                                ${statusMovie === "Coming Soon" ? "text-white border-b-red-700" : "text-gray-400"} `}
              onClick={() => setStatusMovie("Coming Soon")}
            >
              Coming Soon
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 ">
            {filterStatusMovie.map((movie, index) => (
              <div key={index} className="flex flex-col bg-[#1C1C1C] rounded-xl shadow-md overflow-hidden h-[700px]">
                <img src={movie.image} alt={movie.title} className="w-full h-[500px] object-cover" />
                
                <div className="p-4">
                  {statusMovie !== "Coming Soon"
                    ? <Link to={`/buyTicketMovie/${movie.id}`} state={{ movie }}>
                        <h2 className="text-lg font-semibold text-red-400 mb-1">{movie.title}</h2>
                      </Link>
                    : <h2 className="text-lg font-semibold text-red-400 mb-1">{movie.title}</h2>
                  }
                  <p className="text-sm text-white"><strong>Genre:</strong> {movie.genre}</p>
                  <p className="text-sm text-white"><strong>Duration:</strong> {movie.duration}</p>
                </div> 
                
                {statusMovie !== "Coming Soon"
                    ? <div className="flex justify-center mt-auto pb-5">
                        <Link to={`/buyTicketMovie/${movie.id}`} state={{ movie }}>
                          <button className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-400">
                            Buy Ticket
                          </button>
                        </Link>
                      </div>
                    : <div className="flex justify-center mt-auto pb-5"></div>
                }
                
              </div>
            ))}
          </div>
        </div>
    </div>   
  );
}

