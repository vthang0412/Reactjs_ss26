import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login6() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "",
  });

  const user = {
    email: "admin@gmail.com",
    password: "123",
    role: "Admin",
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      form.email === user.email &&
      form.password === user.password &&
      form.role === user.role
    ) {
      localStorage.setItem("isAuth", "true");
      navigate("/account");
    } else {
      alert("Thông tin đăng nhập không đúng!");
    }
  };

  return (
    <div>
      <h1>Đăng nhập</h1>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          name="email"
          placeholder="Nhập email"
          value={form.email}
          onChange={handleChange}
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Nhập mật khẩu"
          value={form.password}
          onChange={handleChange}
        />
        <br />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="">-- Chọn quyền --</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
        </select>
        <br />
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
}
