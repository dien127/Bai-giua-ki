import React, { useState, useEffect } from 'react';
import { Utensils, Heart, LogIn, User, Settings, LogOut, X, ShieldAlert, Moon, Sun } from 'lucide-react';
import { initialCategories, initialPlaces, initialReviews } from './data';
import UserView from './UserView';
import AdminDashboard from './AdminDashboard';
import './App.css';
import './admin.css';

// Custom Hook to sync state with localStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };
  return [storedValue, setValue];
}

function App() {
  // Sync Data with LocalStorage
  const [places, setPlaces] = useLocalStorage('bhfood_places', initialPlaces);
  const [categories, setCategories] = useLocalStorage('bhfood_categories', initialCategories);
  const [reviews, setReviews] = useLocalStorage('bhfood_reviews', initialReviews);
  const [favorites, setFavorites] = useLocalStorage('bhfood_favorites', []);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('bhfood_darkmode', false);
  const [currentUser, setCurrentUser] = useLocalStorage('bhfood_user', null);

  // Fake Database for Authentication
  const [usersDb, setUsersDb] = useLocalStorage('bhfood_usersdb', [
    { email: 'admin', password: 'admin123', name: 'Admin', role: 'admin' }
  ]);

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [authMode, setAuthMode] = useState('login_user');
  const [currentView, setCurrentView] = useState('user');
  const [toast, setToast] = useState(null);

  // Avoid dropdown hover flicker
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");

  useEffect(() => {
    if (isDarkMode) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }, [isDarkMode]);

  useEffect(() => {
    if (currentUser?.role === 'admin') setCurrentView('admin');
    else setCurrentView('user');
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  useEffect(() => {
    if (showLoginModal && authMode === 'login_user') {
      const lastAccount = JSON.parse(window.localStorage.getItem('bhfood_lastaccount') || 'null');
      if (lastAccount) {
        setEmail(lastAccount.email);
      }
    }
  }, [showLoginModal, authMode]);

  const showToast = (message) => setToast(message);
  const handleForgotPassword = () => showToast("⚠️ Tính năng khôi phục mật khẩu đang được nâng cấp.");

  // Validation helpers
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10,}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
      showToast("Đã bỏ lưu địa điểm.");
    } else {
      setFavorites([...favorites, id]);
      showToast("Đã thêm vào danh sách yêu thích!");
    }
  };

  const clearForm = () => { setEmail(""); setPhone(""); setPassword(""); setConfirmPassword(""); setFullName(""); };

  const handleAuthSubmit = (e) => {
    e.preventDefault();

    if (authMode === 'register') {
      if (!fullName || !phone || !email || !password || !confirmPassword) {
        showToast("⚠️ Vui lòng điền đầy đủ thông tin!"); return;
      }
      if (!validateEmail(email)) {
        showToast("❌ Email không hợp lệ!"); return;
      }
      if (!validatePhone(phone)) {
        showToast("❌ Số điện thoại phải có ít nhất 10 chữ số!"); return;
      }
      if (!validatePassword(password)) {
        showToast("❌ Mật khẩu phải có ít nhất 6 ký tự!"); return;
      }
      if (password !== confirmPassword) {
        showToast("⚠️ Mật khẩu xác nhận không khớp!"); return;
      }
      if (usersDb.find(u => u.email === email)) {
        showToast("⚠️ Email này đã được đăng ký!"); return;
      }

      const newUser = { email, password, name: fullName, phone, role: 'user' };
      const updatedDb = [...usersDb, newUser];
      setUsersDb(updatedDb);
      window.localStorage.setItem('bhfood_usersdb', JSON.stringify(updatedDb));
      setCurrentUser({ name: fullName, email, phone, role: 'user' });
      window.localStorage.setItem('bhfood_lastaccount', JSON.stringify({ email, name: fullName, phone }));
      setCurrentView('user');
      showToast(`🎉 Đăng ký thành công! Xin chào ${fullName}`);
      setShowLoginModal(false);
      clearForm();

    } else if (authMode === 'login_admin' || authMode === 'login_user') {
      if (!email || !password) {
        showToast("⚠️ Vui lòng nhập tài khoản và mật khẩu!"); return;
      }
      if (authMode === 'login_user' && !validateEmail(email)) {
        showToast("❌ Email không hợp lệ!"); return;
      }

      const foundUser = usersDb.find(u => u.email === email && u.password === password);

      if (foundUser) {
        if (authMode === 'login_admin' && foundUser.role !== 'admin') {
          showToast("❌ Tài khoản của bạn không có quyền Quản trị!");
          return;
        }
        setCurrentUser({ name: foundUser.name, email: foundUser.email, phone: foundUser.phone, role: foundUser.role });
        setCurrentView(foundUser.role === 'admin' ? 'admin' : 'user');
        showToast(`👋 Đăng nhập thành công!`);
        setShowLoginModal(false);
        clearForm();
      } else {
        showToast("❌ Thông tin đăng nhập không chính xác!");
      }
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('user');
    setShowUserDropdown(false);
    showToast("Đã đăng xuất");
  };

  // Admin CRUD Functions
  const handleAddPlace = (newPlace) => setPlaces([newPlace, ...places]);
  const handleUpdatePlace = (updatedPlace) => setPlaces(places.map(p => p.id === updatedPlace.id ? updatedPlace : p));
  const handleDeletePlace = (id) => setPlaces(places.filter(p => p.id !== id));

  // Category & Review
  const handleAddCategory = (cat) => setCategories([...categories, { id: Date.now(), ...cat }]);
  const handleDeleteCategory = (id) => setCategories(categories.filter(c => c.id !== id));

  const handleAddReview = (review) => setReviews([{ id: Date.now(), ...review }, ...reviews]);
  const handleDeleteReview = (id) => setReviews(reviews.filter(r => r.id !== id));

  return (
    <div className={`app-container ${showLoginModal ? "modal-open" : ""}`}>
      {toast && (
        <div className="toast-notification">
          <span>{toast}</span>
        </div>
      )}

      {/* Navbar Shared */}
      <nav className="navbar" style={{ backgroundColor: (currentUser?.role === 'admin' && currentView === 'admin') ? "#1a1b1e" : "var(--surface)", color: (currentUser?.role === 'admin' && currentView === 'admin') ? "white" : "var(--text-main)" }}>
        <div className="container nav-content">
          <div className="logo cursor-pointer" onClick={() => setCurrentView('user')} style={{ color: (currentUser?.role === 'admin' && currentView === 'admin') ? "white" : "var(--primary)" }}>
            <Utensils size={28} />
            BH Food {currentUser?.role === 'admin' && <span style={{ fontSize: "12px", background: "var(--primary)", padding: "2px 6px", borderRadius: "10px", marginLeft: "10px", color: "white" }}>ADMIN</span>}
          </div>

          <div className="flex items-center gap-4">
            <button className="btn-icon" onClick={() => setIsDarkMode(!isDarkMode)} title="Đổi giao diện">
              {isDarkMode ? <Sun size={20} color="#fcc419" /> : <Moon size={20} color="#495057" />}
            </button>

            {currentView !== 'admin' && (
              <button
                className={`btn ${currentView === 'favorites' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => {
                  if (currentView === 'favorites') {
                    setCurrentView('user');
                  } else {
                    setCurrentView('favorites');
                  }
                }}
              >
                <Heart size={18} className={favorites.length > 0 && currentView !== 'favorites' ? "text-primary fill-primary" : ""} />
                <span className="hide-mobile">Đã lưu</span>
                {favorites.length > 0 && <span className="badge-count" style={currentView === 'favorites' ? { background: 'white', color: 'var(--primary)' } : {}}>{favorites.length}</span>}
              </button>
            )}

            {currentUser ? (
              <div className="user-dropdown-container">
                <button className="btn btn-primary" style={currentUser.role === 'admin' ? { background: 'white', color: 'black' } : {}}>
                  <User size={18} /> <span className="hide-mobile">{currentUser.name}</span>
                </button>
                <div className="dropdown-menu">
                  <div className="dropdown-content">
                    <div className="p-3 border-b text-sm font-semibold" style={{ color: 'var(--text-main)' }}>Xin chào, {currentUser.name}!</div>
                    {currentUser.role === 'admin' && (
                      <button className="dropdown-item w-full text-left p-3 hover:bg-gray-100 flex items-center gap-2" style={{ color: 'var(--text-main)' }} onClick={() => { setCurrentView(currentView === 'admin' ? 'user' : 'admin'); }}>
                        <Settings size={16} /> {currentView === 'admin' ? "Quay về trang Chủ" : "Vào trang Quản trị"}
                      </button>
                    )}
                    <button className="dropdown-item text-danger w-full text-left p-3 hover:bg-red-50 flex items-center gap-2" onClick={handleLogout} style={{ color: '#fa5252' }}>
                      <LogOut size={16} /> Đăng xuất
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button className="btn btn-primary" onClick={() => { setShowLoginModal(true); setAuthMode('login_user'); clearForm(); }}>
                <LogIn size={18} /> <span className="hide-mobile">Đăng nhập</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* View Router */}
      {(currentView === 'admin' && currentUser?.role === 'admin') ? (
        <AdminDashboard
          places={places}
          categories={categories}
          reviews={reviews}
          onAddPlace={handleAddPlace}
          onUpdatePlace={handleUpdatePlace}
          onDeletePlace={handleDeletePlace}
          onAddCategory={handleAddCategory}
          onDeleteCategory={handleDeleteCategory}
          onAddReview={handleAddReview}
          onDeleteReview={handleDeleteReview}
          showToast={showToast}
        />
      ) : (
        <UserView
          places={places}
          categories={categories}
          reviews={reviews}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          showToast={showToast}
          showOnlyFavorites={currentView === 'favorites'}
          currentUser={currentUser}
        />
      )}

      {/* Login & Register Modal */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal-content login-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowLoginModal(false)}>
              <X size={24} />
            </button>

            <div className="login-header">
              <div className="login-icon">
                <Utensils size={32} />
              </div>
              <h2>
                {authMode === 'register' ? "Đăng ký thành viên" : authMode === 'login_user' ? "Đăng nhập" : "Khu vực Quản trị"}
              </h2>
              <p className="text-muted">
                {authMode === 'register' && "Tạo tài khoản để lưu lại quán ăn yêu thích"}
                {authMode === 'login_user' && "Khám phá những địa điểm ẩm thực tuyệt vời"}
                {authMode === 'login_admin' && "Chỉ dành cho những người quản lý hệ thống"}
              </p>
            </div>

            <div className="flex gap-2 mb-6 auth-tabs">
              {(authMode === 'login_user' || authMode === 'login_admin') && (
                <>
                  <button
                    type="button"
                    className={`flex-1 py-2 rounded-md font-semibold transition-all ${authMode === 'login_user' ? 'bg-red-100 text-primary border-primary border' : 'bg-gray-100 text-gray-600 border border-transparent'}`}
                    style={{ fontSize: '14px', padding: '10px' }}
                    onClick={() => { setAuthMode('login_user'); clearForm(); }}
                  >
                    👤 Khách Hàng
                  </button>
                  <button
                    type="button"
                    className={`flex-1 py-2 rounded-md font-semibold transition-all ${authMode === 'login_admin' ? 'bg-gray-800 text-white border-gray-800 border' : 'bg-gray-100 text-gray-600 border border-transparent'}`}
                    style={{ fontSize: '14px', padding: '10px' }}
                    onClick={() => { setAuthMode('login_admin'); clearForm(); }}
                  >
                    🔐 Quản Trị
                  </button>
                </>
              )}
            </div>

            <form className="login-form" onSubmit={handleAuthSubmit}>
              {authMode === 'register' && (
                <>
                  <div className="form-group mb-2">
                    <label>Họ và tên</label>
                    <input type="text" placeholder="Nguyễn Văn A" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                  </div>
                  <div className="form-group mb-2">
                    <label>Số điện thoại</label>
                    <input type="tel" placeholder="09xxxxxx" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </>
              )}

              <div className="form-group mb-2">
                <label>
                  {authMode === 'login_admin' ? "Tài khoản Quản trị" :
                    (authMode === 'register' ? "Email đăng nhập" : "Email hoặc số điện thoại")}
                </label>
                <input
                  type="text"
                  placeholder={authMode === 'login_admin' ? "Nhập mã định danh Admin" : "Nhập email của bạn"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group mb-2">
                <label>Mật khẩu</label>
                <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>

              {authMode === 'register' && (
                <div className="form-group mb-2">
                  <label>Nhập lại mật khẩu</label>
                  <input type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                </div>
              )}

              {authMode !== 'register' && (
                <div className="flex justify-between items-center mb-6">
                  <label className="flex items-center gap-2 cursor-pointer" style={{ fontSize: '14px', color: 'var(--text-main)' }}>
                    <input type="checkbox" /> Ghi nhớ thiết bị
                  </label>
                  <button type="button" className="forgot-password bg-transparent border-none" onClick={handleForgotPassword}>Quên mật khẩu?</button>
                </div>
              )}

              {authMode === 'register' && <div style={{ marginBottom: '20px' }}></div>}

              <div className="flex flex-col gap-3 mb-4 mt-2">
                <button
                  type="submit"
                  className={`btn w-full shadow-md`}
                  style={{
                    padding: '12px',
                    backgroundColor: authMode === 'login_admin' ? '#1a1b1e' : 'var(--primary)',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '16px'
                  }}
                >
                  {authMode === 'register' ? "Đăng ký tài khoản" : "Đăng nhập ngay"}
                </button>
              </div>

              {authMode === 'login_admin' && (
                <div className="mt-2 mb-4 p-3 rounded text-sm text-center" style={{ backgroundColor: 'var(--border)', color: 'var(--text-main)' }}>
                  <p><i>Mẹo:</i> Quản trị tài khoản <strong style={{ color: 'var(--primary)' }}>admin</strong> - Mật khẩu: <strong style={{ color: 'var(--primary)' }}>admin123</strong></p>
                </div>
              )}

              {authMode === 'login_user' && email && (
                <div className="mt-2 mb-4 p-3 rounded text-sm text-center" style={{ backgroundColor: 'var(--border)', color: 'var(--text-main)' }}>
                  <p>💾 Email đã lưu: <strong style={{ color: 'var(--primary)' }}>{email}</strong></p>
                </div>
              )}

              <div className="register-prompt" style={{ borderTop: "1px solid var(--border)", paddingTop: "15px" }}>
                {authMode === 'register' ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
                <button type="button" className="text-primary font-bold bg-transparent border-none cursor-pointer" onClick={() => {
                  setAuthMode(authMode === 'register' ? 'login_user' : 'register');
                  clearForm();
                }}>
                  {authMode === 'register' ? "Đăng nhập ngay" : "Đăng ký ngay"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
