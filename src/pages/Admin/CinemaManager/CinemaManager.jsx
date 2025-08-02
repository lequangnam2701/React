import React, { useState, useEffect } from 'react';
import { Trash2, Plus, Film, Edit3, X, Check, AlertCircle, RefreshCw } from 'lucide-react';

const CinemaManager = () => {
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [cinemaToDelete, setCinemaToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    stateId: '',
    stateName: '',
    image: ''
  });

  const API_BASE = 'http://localhost:8001/api/cinemas';

  // Danh sách các state options
  const stateOptions = [
    { id: '', name: '' }, // Option trống
    { id: '1', name: 'California' },
    { id: '2', name: 'New York' },
    { id: '3', name: 'Texas' }
  ];

  // Hàm xử lý khi thay đổi State ID
  const handleStateIdChange = (e) => {
    const selectedStateId = e.target.value;
    const selectedState = stateOptions.find(state => state.id === selectedStateId);
    
    setFormData({
      ...formData, 
      stateId: selectedStateId,
      stateName: selectedState ? selectedState.name : ''
    });
  };

  // Handle file selection
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Kiểm tra loại file
      if (!file.type.startsWith('image/')) {
        setError('Vui lòng chọn file hình ảnh hợp lệ');
        return;
      }
      
      // Kiểm tra kích thước file (ví dụ: tối đa 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Kích thước file không được vượt quá 5MB');
        return;
      }
      
      setSelectedFile(file);
      
      // Tạo preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
        setFormData({...formData, image: e.target.result});
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove selected file
  const removeSelectedFile = () => {
    setSelectedFile(null);
    setImagePreview('');
    setFormData({...formData, image: ''});
  };

  // GET - Lấy danh sách cinema
  const fetchCinemas = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_BASE);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setCinemas(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Không thể tải danh sách rạp chiếu phim: ' + err.message);
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // POST - Thêm cinema mới
  const addCinema = async (cinemaData) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cinemaData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const newCinema = await response.json();
      setCinemas(prev => [...prev, newCinema]);
      resetForm();
      setShowAddForm(false);
    } catch (err) {
      setError('Không thể thêm rạp chiếu phim: ' + err.message);
      console.error('Add error:', err);
    } finally {
      setLoading(false);
    }
  };

  // DELETE - Xóa cinema
  const deleteCinema = async (id) => {
    setDeleteLoading(prev => ({ ...prev, [id]: true }));
    setError('');
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      setCinemas(prev => prev.filter(cinema => cinema.id !== id));
      setShowDeleteModal(false);
      setCinemaToDelete(null);
    } catch (err) {
      setError('Không thể xóa rạp chiếu phim: ' + err.message);
      console.error('Delete error:', err);
    } finally {
      setDeleteLoading(prev => ({ ...prev, [id]: false }));
    }
  };

  // PUT - Cập nhật cinema
  const updateCinema = async (id, cinemaData) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cinemaData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const updatedCinema = await response.json();
      setCinemas(prev => prev.map(cinema => 
        cinema.id === id ? updatedCinema : cinema
      ));
      setEditingId(null);
      resetForm();
    } catch (err) {
      setError('Không thể cập nhật rạp chiếu phim: ' + err.message);
      console.error('Update error:', err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      stateId: '',
      stateName: '',
      image: ''
    });
    setSelectedFile(null);
    setImagePreview('');
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      setError('Tên rạp chiếu phim không được để trống');
      return;
    }
    
    if (editingId) {
      updateCinema(editingId, formData);
    } else {
      addCinema(formData);
    }
  };

  const startEdit = (cinema) => {
    setFormData({
      name: cinema.name || '',
      stateId: cinema.stateId || '',
      stateName: cinema.stateName || '',
      image: cinema.image || ''
    });
    setEditingId(cinema.id);
    setShowAddForm(true);
    setSelectedFile(null);
    setImagePreview(cinema.image || '');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setShowAddForm(false);
    resetForm();
    setError('');
  };

  // Delete modal functions
  const handleDeleteClick = (cinema) => {
    setCinemaToDelete(cinema);
    setShowDeleteModal(true);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setCinemaToDelete(null);
  };

  const confirmDelete = () => {
    if (cinemaToDelete) {
      deleteCinema(cinemaToDelete.id);
    }
  };

  useEffect(() => {
    fetchCinemas();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Film className="w-10 h-10 text-purple-600" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Quản lý Rạp Chiếu Phim
              </h1>
            </div>
            <p className="text-gray-600">Quản lý danh sách các rạp chiếu phim</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              {showAddForm ? 'Hủy' : 'Thêm Rạp'}
            </button>
            
            <button
              onClick={fetchCinemas}
              disabled={loading}
              className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50"
            >
              {loading ? 'Đang tải...' : 'Làm mới'}
            </button>
          </div>

          {/* Add/Edit Form */}
          {showAddForm && (
            <div className="bg-gray-50 rounded-2xl p-6 mb-6 border border-gray-200 text-black">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                {editingId ? 'Chỉnh sửa rạp chiếu phim' : 'Thêm rạp chiếu phim mới'}
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tên rạp *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Nhập tên rạp chiếu phim"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State ID
                    </label>
                    <select
                      value={formData.stateId}
                      onChange={handleStateIdChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    >
                      <option value="">Chọn State ID</option>
                      <option value="1">1 - California</option>
                      <option value="2">2 - New York</option>
                      <option value="3">3 - Texas</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tên State
                    </label>
                    <input
                      type="text"
                      value={formData.stateName}
                      onChange={(e) => setFormData({...formData, stateName: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-gray-100"
                      placeholder="Tên State sẽ tự động hiển thị"
                      readOnly
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hình ảnh
                    </label>
                    <div className="space-y-3">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                      />
                      
                      {imagePreview && (
                        <div className="relative inline-block">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-32 h-32 object-cover rounded-lg border border-gray-200"
                          />
                          <button
                            type="button"
                            onClick={removeSelectedFile}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      
                      {selectedFile && (
                        <div className="text-sm text-gray-600">
                          <p><strong>File đã chọn:</strong> {selectedFile.name}</p>
                          <p><strong>Kích thước:</strong> {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-300 disabled:opacity-50"
                  >
                    <Check className="w-4 h-4" />
                    {editingId ? 'Cập nhật' : 'Thêm mới'}
                  </button>
                  
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="flex items-center gap-2 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-all duration-300"
                  >
                    <X className="w-4 h-4" />
                    Hủy
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Cinema List */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                Danh sách rạp chiếu phim ({cinemas.length})
              </h3>
            </div>
            
            {loading && !cinemas.length ? (
              <div className="p-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Đang tải danh sách rạp chiếu phim...</p>
              </div>
            ) : cinemas.length === 0 ? (
              <div className="p-8 text-center">
                <Film className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Chưa có rạp chiếu phim nào</p>
                <p className="text-gray-400">Hãy thêm rạp chiếu phim đầu tiên!</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {cinemas.map((cinema, index) => (
                  <div key={cinema.id || index} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          {cinema.image && (
                            <img
                              src={cinema.image}
                              alt={cinema.name}
                              className="w-16 h-16 rounded-lg object-cover border border-gray-200"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          )}
                          <div>
                            <h4 className="text-xl font-semibold text-gray-800 mb-1">
                              {cinema.name || 'Không có tên'}
                            </h4>
                            <div className="text-sm text-gray-600 space-y-1">
                              {cinema.stateName && (
                                <p><span className="font-medium">State:</span> {cinema.stateName}</p>
                              )}
                              {cinema.stateId && (
                                <p><span className="font-medium">State ID:</span> {cinema.stateId}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => startEdit(cinema)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Chỉnh sửa"
                        >
                          <Edit3 className="w-5 h-5" />
                        </button>
                        
                        <button
                          onClick={() => handleDeleteClick(cinema)}
                          disabled={deleteLoading[cinema.id]}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title="Xóa"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Delete Confirmation Modal */}
          {showDeleteModal && (
            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
              <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-6 max-w-md w-96 pointer-events-auto">
                <div className="flex items-center mb-4">
                  <AlertCircle className="h-6 w-6 text-red-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-900">Xác nhận xóa rạp chiếu phim</h3>
                </div>
                
                <p className="text-gray-600 mb-6">
                  Bạn có chắc chắn muốn xóa rạp chiếu phim <strong>{cinemaToDelete?.name}</strong>?
                  <br />
                  {cinemaToDelete?.stateName && (
                    <>
                      <span className="text-sm text-gray-500">State: {cinemaToDelete.stateName}</span>
                      <br />
                    </>
                  )}
                  {cinemaToDelete?.stateId && (
                    <>
                      <span className="text-sm text-gray-500">State ID: {cinemaToDelete.stateId}</span>
                      <br />
                    </>
                  )}
                  <span className="text-red-600 text-sm font-medium">Hành động này không thể hoàn tác!</span>
                </p>
                
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={cancelDelete}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={confirmDelete}
                    disabled={deleteLoading[cinemaToDelete?.id]}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors disabled:opacity-50 flex items-center space-x-2"
                  >
                    {deleteLoading[cinemaToDelete?.id] && (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    )}
                    <span>Xóa</span>
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CinemaManager;