import React, { useState } from 'react';
import { Plus, Edit, Trash2, CheckCircle, Database, IceCreamBowl, Soup, Utensils, Coffee, Fish, Flame, MessageSquare } from 'lucide-react';

const IconComponent = ({ name, size = 18 }) => {
  const icons = {
    IceCreamBowl: <IceCreamBowl size={size} />,
    Soup: <Soup size={size} />,
    Utensils: <Utensils size={size} />,
    Coffee: <Coffee size={size} />,
    Fish: <Fish size={size} />,
    Flame: <Flame size={size} />
  };
  return icons[name] || <Utensils size={size} />;
};

function AdminDashboard({ places, categories, reviews, onAddPlace, onDeletePlace, onUpdatePlace, onAddCategory, onDeleteCategory, onAddReview, onDeleteReview, showToast }) {
  const [activeTab, setActiveTab] = useState("places");
  const [isEditing, setIsEditing] = useState(false);
  const [currentEdit, setCurrentEdit] = useState(null);

  const [showCatForm, setShowCatForm] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatIcon, setNewCatIcon] = useState("Utensils");

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ userName: "", rating: 5, placeId: "", comment: "" });

  const [formData, setFormData] = useState({
    name: "", category: "Ăn vặt", rating: 4.5, reviews: 0,
    priceRange: "50k - 100k", priceLevel: 2, address: "",
    description: "", imageUrl: "https://images.unsplash.com/photo-1546549095-5b32e5aa69e5?w=800&q=80",
    features: "Chỗ để xe máy, Có Wifi", isOpen: true
  });

  const handleEdit = (place) => {
    setIsEditing(true);
    setCurrentEdit(place.id);
    setFormData({
      ...place,
      features: place.features.join(", ")
    });
  };

  const handleDelete = (id) => {
    onDeletePlace(id);
    showToast("Đã xóa quán ăn thành công!");
  };

  const handleSave = (e) => {
    e.preventDefault();
    const newPlace = {
      ...formData,
      features: formData.features.split(",").map(f => f.trim())
    };

    if (isEditing) {
      onUpdatePlace({ ...newPlace, id: currentEdit });
      showToast("Cập nhật thành công!");
    } else {
      onAddPlace({ ...newPlace, id: Date.now() });
      showToast("Thêm quán mới thành công!");
    }

    setIsEditing(false);
    setCurrentEdit(null);
    setFormData({
      name: "", category: "Ăn vặt", rating: 4.5, reviews: 0,
      priceRange: "50k - 100k", priceLevel: 2, address: "",
      description: "", imageUrl: "https://images.unsplash.com/photo-1546549095-5b32e5aa69e5?w=800&q=80",
      features: "Chỗ để xe máy, Có Wifi", isOpen: true
    });
  };

  const submitCategory = (e) => {
    e.preventDefault();
    if (!newCatName) return showToast("Nhập tên danh mục!");
    onAddCategory({ name: newCatName, icon: newCatIcon });
    setNewCatName("");
    setShowCatForm(false);
    showToast("Thêm danh mục thành công!");
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!newReview.userName || !newReview.placeId || !newReview.comment) return showToast("Vui lòng điền đủ thông tin!");
    onAddReview({ ...newReview, date: new Date().toLocaleDateString('vi-VN') });
    setNewReview({ userName: "", rating: 5, placeId: "", comment: "" });
    setShowReviewForm(false);
    showToast("Thêm đánh giá thành công!");
  };

  const handleExportData = () => {
    const dataToExport = {
      places,
      categories,
      reviews
    };
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bien-hoa-food-data.json';
    link.click();
    showToast("Đã export dữ liệu!");
  };

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="flex items-center gap-2">
          <Database className="text-primary" /> Bảng điều khiển Quản trị
        </h1>
        <div className="flex gap-2">
          <button className={`btn ${activeTab === 'places' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('places')}>Quản lý Quán ăn</button>
          <button className={`btn ${activeTab === 'categories' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('categories')}>Danh mục</button>
          <button className={`btn ${activeTab === 'reviews' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('reviews')}>Đánh giá</button>
          <button className="btn btn-outline" onClick={handleExportData} title="Export dữ liệu">📥 Export Data</button>
        </div>
      </div>

      {activeTab === 'places' && (
        <div className="admin-grid" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px" }}>
          <div className="admin-form-container card-panel text-sm">
            <h3>{isEditing ? "Chỉnh sửa quán ăn" : "Thêm quán mới"}</h3>
            <form onSubmit={handleSave} className="mt-4 flex flex-col gap-3">
              <div className="form-group mb-1">
                <label>Tên quán</label>
                <input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="form-group mb-1">
                <label>Danh mục</label>
                <select className="w-full p-2 border rounded" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                  {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="form-group mb-1 flex gap-2">
                <div className="flex-1">
                  <label>Mức giá (vd: 50k-100k)</label>
                  <input required value={formData.priceRange} onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })} />
                </div>
                <div className="flex-1">
                  <label>Price Level (1-3)</label>
                  <input type="number" min="1" max="3" required value={formData.priceLevel} onChange={(e) => setFormData({ ...formData, priceLevel: parseInt(e.target.value) })} />
                </div>
              </div>
              <div className="form-group mb-1">
                <label>Địa chỉ</label>
                <input required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
              </div>
              <div className="form-group mb-1">
                <label>Mô tả</label>
                <textarea className="w-full p-2 border rounded" rows="3" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}></textarea>
              </div>
              <div className="form-group mb-1">
                <label>Link Ảnh URL</label>
                <input required value={formData.imageUrl} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} />
              </div>
              <div className="form-group mb-1">
                <label>Tiện nghi (Ngăn cách bởi dấu phẩy)</label>
                <input value={formData.features} onChange={(e) => setFormData({ ...formData, features: e.target.value })} />
              </div>
              <div className="flex justify-between items-center mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={formData.isOpen} onChange={(e) => setFormData({ ...formData, isOpen: e.target.checked })} />
                  Đang mở cửa
                </label>
                <button type="submit" className="btn btn-primary">
                  {isEditing ? <CheckCircle size={18} /> : <Plus size={18} />}
                  {isEditing ? "Cập nhật" : "Thêm mới"}
                </button>
              </div>
            </form>
          </div>

          <div className="admin-list card-panel">
            <h3>Danh sách quán ({places.length})</h3>
            <div className="table-responsive mt-4">
              <table className="admin-table w-full text-left" style={{ borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid var(--border)" }}>
                    <th className="py-2">ID</th>
                    <th className="py-2">Ảnh</th>
                    <th className="py-2">Tên quán</th>
                    <th className="py-2">Danh mục</th>
                    <th className="py-2">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {places.map(p => (
                    <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td className="py-2">{p.id}</td>
                      <td className="py-2"><img src={p.imageUrl} alt="" style={{ width: "40px", height: "40px", borderRadius: "4px", objectFit: "cover" }} onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546549095-5b32e5aa69e5?w=800&q=80"; }} /></td>
                      <td className="py-2 font-semibold">{p.name}</td>
                      <td className="py-2">{p.category}</td>
                      <td className="py-2">
                        <div className="flex gap-2">
                          <button className="btn-icon text-primary" onClick={() => handleEdit(p)}><Edit size={18} /></button>
                          <button type="button" className="btn-icon text-danger" onClick={() => handleDelete(p.id)} title="Xóa quán ăn"><Trash2 size={18} color="#fa5252" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="admin-grid" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px", marginTop: "16px" }}>
          {showCatForm && (
            <div className="card-panel">
              <h3>Thêm danh mục</h3>
              <form onSubmit={submitCategory} className="flex flex-col gap-3 mt-4">
                <div className="form-group">
                  <label>Tên danh mục</label>
                  <input required value={newCatName} onChange={e => setNewCatName(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Biểu tượng (Icon)</label>
                  <select className="w-full p-2 border rounded" value={newCatIcon} onChange={e => setNewCatIcon(e.target.value)}>
                    {['IceCreamBowl', 'Soup', 'Utensils', 'Coffee', 'Fish', 'Flame'].map(x => <option key={x} value={x}>{x}</option>)}
                  </select>
                </div>
                <button className="btn btn-primary mt-2">Lưu Danh Mục</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowCatForm(false)}>Hủy</button>
              </form>
            </div>
          )}
          <div className="card-panel" style={{ gridColumn: showCatForm ? 'auto' : '1 / -1' }}>
            <div className="flex justify-between items-center">
              <h3>Quản lý Danh mục ({categories.length})</h3>
              <button className="btn btn-primary" onClick={() => setShowCatForm(!showCatForm)}><Plus size={18} /> {showCatForm ? 'Đóng form' : 'Thêm danh mục'}</button>
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {categories.map(c => (
                <li key={c.id} className="flex justify-between items-center p-3 border rounded bg-surface">
                  <span className="font-semibold flex items-center gap-2"><div className="text-primary"><IconComponent name={c.icon} /></div> {c.name}</span>
                  <button type="button" className="btn-icon text-danger" onClick={() => { onDeleteCategory(c.id); showToast("Đã xóa danh mục!"); }} title="Xóa danh mục"><Trash2 size={16} color="#fa5252" /></button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="admin-grid" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px", marginTop: "16px" }}>
          {showReviewForm && (
            <div className="card-panel text-sm">
              <h3>Thêm Đánh giá Reviewer</h3>
              <form onSubmit={submitReview} className="flex flex-col gap-3 mt-4">
                <div className="form-group"><label>Tên Người Dùng</label><input required value={newReview.userName} onChange={e => setNewReview({ ...newReview, userName: e.target.value })} /></div>
                <div className="form-group">
                  <label>Quán (Ghi số ID, vd: 1)</label>
                  <select className="w-full p-2 border rounded" value={newReview.placeId} onChange={e => setNewReview({ ...newReview, placeId: parseInt(e.target.value) || 1 })}>
                    <option value="">-- Chọn Quán --</option>
                    {places.map(p => <option key={p.id} value={p.id}>{p.id} - {p.name}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Đánh giá Hạng Sao (1-5)</label><input type="number" min="1" max="5" required value={newReview.rating} onChange={e => setNewReview({ ...newReview, rating: parseInt(e.target.value) })} /></div>
                <div className="form-group"><label>Bình luận</label><textarea required className="w-full p-2 border rounded" rows="3" value={newReview.comment} onChange={e => setNewReview({ ...newReview, comment: e.target.value })}></textarea></div>
                <button className="btn btn-primary mt-2">Đăng Bài Đánh Giá</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowReviewForm(false)}>Hủy</button>
              </form>
            </div>
          )}
          <div className="card-panel w-full" style={{ gridColumn: showReviewForm ? 'auto' : '1 / -1' }}>
            <div className="flex justify-between items-center">
              <h3>Quản lý bình luận ({reviews.length})</h3>
              <button className="btn btn-primary" onClick={() => setShowReviewForm(!showReviewForm)}><MessageSquare size={18} /> {showReviewForm ? "Đóng form" : "Thêm đánh giá"}</button>
            </div>
            <table className="admin-table w-full text-left mt-4" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--border)" }}>
                  <th className="py-2">User</th>
                  <th className="py-2">Điểm</th>
                  <th className="py-2">Quán (Tên)</th>
                  <th className="py-2">Nội dung</th>
                  <th className="py-2">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map(r => (
                  <tr key={r.id} style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--surface)" }} className="text-sm">
                    <td className="py-2 font-semibold">{r.userName}</td>
                    <td className="py-2 text-warning font-bold">{r.rating} ⭐</td>
                    <td className="py-2"><span className="badge badge-open text-xs max-w-[120px] truncate">{places.find(p => p.id === r.placeId)?.name || `ID: ${r.placeId}`}</span></td>
                    <td className="py-2 italic">"{r.comment}"</td>
                    <td className="py-2"><button type="button" className="btn-icon text-danger" onClick={() => { onDeleteReview(r.id); showToast("Đã xóa bình luận!"); }} title="Xóa bình luận"><Trash2 size={16} color="#fa5252" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
