import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:8001/api/theatres';

export default function TheatreManager() {
  const [theatres, setTheatres] = useState([]);
  const [form, setForm] = useState({ cinemaId: '', number: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTheatres();
  }, []);

  const fetchTheatres = async () => {
    try {
      const res = await axios.get(API_BASE);
      setTheatres(res.data);
    } catch (err) {
      console.error('Lỗi tải danh sách phòng chiếu:', err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.number || !form.cinemaId) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }

    try {
      if (editingId === null) {
        // Create
        await axios.post(API_BASE, form);
      } else {
        // Update
        await axios.put(`${API_BASE}/${editingId}`, form);
      }
      setForm({ cinemaId: '', number: '' });
      setEditingId(null);
      fetchTheatres();
    } catch (err) {
      console.error('Lỗi khi lưu:', err);
    }
  };

  const handleEdit = (theatre) => {
    setForm({
      cinemaId: theatre.cinemaId,
      number: theatre.number,
    });
    setEditingId(theatre.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa phòng chiếu này?')) return;

    try {
      await axios.delete(`${API_BASE}/${id}`);
      fetchTheatres();
    } catch (err) {
      console.error('Lỗi khi xóa:', err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Quản lý phòng chiếu</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2">
          <label>Mã rạp (cinemaId):</label>
          <input
            name="cinemaId"
            value={form.cinemaId}
            onChange={handleChange}
            className="form-control"
            type="number"
          />
        </div>
        <div className="mb-2">
          <label>Số phòng chiếu (number):</label>
          <input
            name="number"
            value={form.number}
            onChange={handleChange}
            className="form-control"
            type="text"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          {editingId === null ? 'Thêm mới' : 'Cập nhật'}
        </button>
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Số phòng</th>
            <th>Tên rạp</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {theatres.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.number}</td>
              <td>{t.cinemaName}</td>
              <td>
                <button onClick={() => handleEdit(t)} className="btn btn-warning btn-sm me-2">
                  Sửa
                </button>
                <button onClick={() => handleDelete(t.id)} className="btn btn-danger btn-sm">
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
