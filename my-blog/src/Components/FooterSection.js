import "./FooterSection.css";
import sachNauAnImg from "../assest/sach_nau_an.jpg";
import monAuImg from "../assest/mon_au.jpg";
import bunDauImg from "../assest/bun-dau-mam-tom.jpg";

export default function FooterSection() {
  return (
    <div className="footer-wrapper container pb-5">

      {/* Nút lên đầu / All Posts */}
      <div className="text-center my-4">
        <button className="btn btn-dark px-4 py-2">Tất cả bài viết</button>
      </div>

      {/* Giới thiệu + Sách nấu ăn */}
      <div className="row mb-5">
        <div className="col-md-4">

          <h4>Được tạo bởi tình yêu ẩm thực</h4>
          <img src={monAuImg} className="w-100" alt="Sách nấu ăn" />
        </div>

        <div className="col-md-4">
          <h4>Sự tuyệt diệu của ẩm thực truyền thống</h4>
          <img src={sachNauAnImg} className="w-100" alt="Sách nấu ăn" />
        </div>

        <div className="col-md-4">
          <h4>Bún đậu mắm tôm chuẩn Phố Cổ</h4>
          <img src={bunDauImg} className="w-100" alt="Sách nấu ăn" />
        </div>
      </div>

      {/* Đăng ký nhận email */}
      <h4>ĐĂNG KÝ NHẬN EMAIL</h4>
      <form className="mt-3 w-50">
        <input 
          className="form-control mb-3" 
          placeholder="Nhập email của bạn *" 
        />
        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" />
          <label className="form-check-label">
            Đồng ý nhận bản tin từ chúng tôi
          </label>
        </div>
        <button className="btn btn-dark w-100">Đăng ký ngay</button>
      </form>

    </div>
  );
}
