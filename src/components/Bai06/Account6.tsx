import { useNavigate } from "react-router-dom";
export default function Account6() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Trang Tài Khoản</h1>
      <p>Chào mừng bạn đã đăng nhập thành công!</p>
      <button onClick={handleLogout}>
        Đăng xuất
      </button>
    </div>
  );
}