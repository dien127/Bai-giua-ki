import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Star, Heart, Flame, Info, ChevronRight, Clock, X, Navigation, Phone, Share2, IceCreamBowl, Soup, Utensils, Coffee, Fish, Shuffle, Users, User as SingleUser, CalendarHeart, Award, BookOpen, Clock4, Music, BookMarked, UserCircle, Sunrise, CakeSlice } from 'lucide-react';

const IconComponent = ({ name, size = 24 }) => {
  const icons = {
    IceCreamBowl: <IceCreamBowl size={size} />,
    Soup: <Soup size={size} />,
    Utensils: <Utensils size={size} />,
    Coffee: <Coffee size={size} />,
    Fish: <Fish size={size} />,
    Flame: <Flame size={size} />,
    Sunrise: <Sunrise size={size} />,
    CakeSlice: <CakeSlice size={size} />
  };
  return icons[name] || <Utensils size={size} />;
};

function UserView({ places, categories, reviews, favorites, toggleFavorite, showToast, showOnlyFavorites, currentUser }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePrice, setActivePrice] = useState("all");
  const [activeRating, setActiveRating] = useState("all");
  const [activeStatus, setActiveStatus] = useState("all");
  const [sortOption, setSortOption] = useState("default");
  const [selectedPlace, setSelectedPlace] = useState(null);
  
  const placesListRef = useRef(null);

  const getCategoryCount = (categoryName) => {
    if (categoryName === "all") return places.length;
    return places.filter(p => p.category === categoryName).length;
  };

  const handleCategoryClick = (categoryName) => {
    setActiveCategory(categoryName);
    if (placesListRef.current) {
      const yOffset = -80; // for sticky header offset
      const element = placesListRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({top: y, behavior: 'smooth'});
    }
  };

  // Profile Tabs
  const [profileTab, setProfileTab] = useState('favorites'); // favorites, history, info

  const [recentSearches, setRecentSearches] = useState(() => JSON.parse(window.localStorage.getItem('bhfood_recent_searches') || '[]'));
  const [recentlyViewed, setRecentlyViewed] = useState(() => JSON.parse(window.localStorage.getItem('bhfood_recently_viewed') || '[]'));
  const [showSearchHistory, setShowSearchHistory] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const priceOptions = [{ value: "all", label: "Tất cả mức giá" }, { value: "1", label: "Dưới 50k" }, { value: "2", label: "50k - 100k" }, { value: "3", label: "Trên 100k" }];

  const handleRandomize = () => {
    if (places.length === 0) return;
    const randomIndex = Math.floor(Math.random() * places.length);
    handlePlaceClick(places[randomIndex]);
    showToast("✨ Đã tìm thấy một quán ngẫu nhiên cho bạn!");
  };

  const handleSearchExecute = () => {
    if (searchQuery.trim() && !recentSearches.includes(searchQuery.trim())) {
      const updatedSearches = [searchQuery.trim(), ...recentSearches].slice(0, 5);
      setRecentSearches(updatedSearches);
      window.localStorage.setItem('bhfood_recent_searches', JSON.stringify(updatedSearches));
    }
    setShowSearchHistory(false);
  };

  const handleSearchKeyPress = (e) => { if (e.key === 'Enter') handleSearchExecute(); };

  const handlePlaceClick = (place) => {
    setSelectedPlace(place);
    if (!recentlyViewed.includes(place.id)) {
      const updatedViewed = [place.id, ...recentlyViewed].slice(0, 10);
      setRecentlyViewed(updatedViewed);
      window.localStorage.setItem('bhfood_recently_viewed', JSON.stringify(updatedViewed));
    }
  };

  let filteredPlaces = places;

  if (showOnlyFavorites) {
    if (profileTab === 'favorites') {
      filteredPlaces = places.filter(place => favorites.includes(place.id));
    } else if (profileTab === 'history') {
      filteredPlaces = places.filter(place => recentlyViewed.includes(place.id));
    } else {
      filteredPlaces = []; // Fallback for 'info'
    }
  } else {
    filteredPlaces = places.filter(place => {
      const matchesCategory = activeCategory === "all" || place.category === activeCategory;
      const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) || place.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = activePrice === "all" || place.priceLevel?.toString() === activePrice;
      const matchesRating = activeRating === "all" || place.rating >= parseFloat(activeRating);
      const matchesStatus = activeStatus === "all" || (activeStatus === "open" ? place.isOpen : !place.isOpen);
      return matchesCategory && matchesSearch && matchesPrice && matchesRating && matchesStatus;
    });
  }

  // Sorting logic
  if (sortOption === "rating_high") {
    filteredPlaces.sort((a, b) => b.rating - a.rating);
  } else if (sortOption === "rating_low") {
    filteredPlaces.sort((a, b) => a.rating - b.rating);
  } else if (sortOption === "reviews") {
    filteredPlaces.sort((a, b) => b.reviews - a.reviews);
  } else if (sortOption === "name_asc") {
    filteredPlaces.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOption === "name_desc") {
    filteredPlaces.sort((a, b) => b.name.localeCompare(a.name));
  }

  const totalPages = Math.ceil(filteredPlaces.length / itemsPerPage);

  useEffect(() => { setCurrentPage(1); }, [activeCategory, searchQuery, activePrice, activeRating, activeStatus, sortOption, showOnlyFavorites, profileTab]);

  const currentPlaces = filteredPlaces.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const openGoogleMaps = (e, address, placeName = '') => {
    e.stopPropagation();
    const searchQuery = placeName ? `${placeName} ${address}` : address;
    window.open(`https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}`, '_blank');
  };

  const handleShare = () => {
    showToast("Đã sao chép liên kết!");
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
  };

  return (
    <>
      {/* Home Hero */}
      {!showOnlyFavorites && (
        <section className="hero">
          <div className="container" style={{ padding: '20px 0' }}>
            <h1 className="stagger-1">Khám phá ẩm thực <span>Biên Hòa</span></h1>
            <p className="mb-4 stagger-2">Tìm kiếm và đánh giá những quán ăn ngon, đặc sản địa phương được yêu thích nhất.</p>

            <button className="btn btn-primary stagger-3" style={{ marginBottom: '24px', borderRadius: '50px', padding: '12px 24px', fontSize: '16px', boxShadow: '0 8px 15px rgba(255,107,107,0.4)' }} onClick={handleRandomize}>
              <Shuffle size={20} /> Không biết ăn gì? Gợi ý cho tôi!
            </button>

            <div className="hero-search-box stagger-4" style={{ position: 'relative' }}>
              <div className="search-bar flex-1" style={{ position: 'relative' }}>
                <Search size={20} className="text-muted" />
                <input
                  type="text"
                  placeholder="Tiệm ăn, cafe, địa điểm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSearchHistory(true)}
                  onBlur={() => setTimeout(() => setShowSearchHistory(false), 200)}
                  onKeyDown={handleSearchKeyPress}
                />
                {searchQuery && (
                  <button className="clear-search" onClick={() => { setSearchQuery(""); handleSearchExecute() }}>
                    <X size={16} />
                  </button>
                )}
                {showSearchHistory && recentSearches.length > 0 && (
                  <div className="search-history-dropdown shadow-lg rounded-md border" style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--surface)', zIndex: 50, marginTop: '5px', maxHeight: '200px', overflowY: 'auto', textAlign: 'left' }}>
                    <div className="p-2 px-3 text-xs font-semibold border-b text-muted bg-gray-50">Lịch sử tìm kiếm gần đây</div>
                    {recentSearches.map((term, i) => (
                      <div key={i} className="p-3 border-b hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                        onClick={() => { setSearchQuery(term); handleSearchExecute(); }}>
                        <Clock size={14} className="text-muted" /> <span style={{ color: 'var(--text-main)' }}>{term}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <select className="price-filter" value={activePrice} onChange={(e) => setActivePrice(e.target.value)}>
                {priceOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
              <select className="price-filter" value={activeRating} onChange={(e) => setActiveRating(e.target.value)} style={{ minWidth: '130px' }}>
                <option value="all">Tất cả sao</option>
                <option value="4.5">⭐ 4.5+</option>
                <option value="4">⭐ 4.0+</option>
                <option value="3.5">⭐ 3.5+</option>
              </select>
              <select className="price-filter" value={activeStatus} onChange={(e) => setActiveStatus(e.target.value)} style={{ minWidth: '110px' }}>
                <option value="all">Tất cả</option>
                <option value="open">🟢 Đang mở</option>
                <option value="closed">🔴 Đã đóng</option>
              </select>
              <select className="price-filter" value={sortOption} onChange={(e) => setSortOption(e.target.value)} style={{ minWidth: '130px' }}>
                <option value="default">Mặc định</option>
                <option value="rating_high">⭐ Sao cao nhất</option>
                <option value="rating_low">⭐ Sao thấp nhất</option>
                <option value="reviews">💬 Đánh giá nhiều</option>
                <option value="name_asc">A → Z</option>
                <option value="name_desc">Z → A</option>
              </select>
            </div>
          </div>
        </section>
      )}

      {/* Profile Hero */}
      {showOnlyFavorites && (
        <section className="profile-hero p-8 relative overflow-hidden" style={{ marginTop: '20px', borderRadius: 'var(--radius-lg)', background: 'linear-gradient(135deg, var(--surface) 0%, #fff0f6 100%)', boxShadow: 'var(--shadow-md)', marginBottom: '30px', margin: '20px auto', maxWidth: '1200px' }}>
          <div className="container relative z-10 flex gap-6 items-center">
            <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), #e8590c)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '38px', fontWeight: 'bold', flexShrink: 0, boxShadow: 'var(--shadow-md)' }}>
              {currentUser?.name?.charAt(0)?.toUpperCase() || <UserCircle size={48} />}
            </div>
            <div>
              <h1 style={{ color: 'var(--text-main)', marginBottom: '0' }}>{currentUser?.name || 'Người dùng'}</h1>
              <p style={{ color: 'var(--text-muted)' }}>{currentUser?.phone || '09xx.xxx.xxx'} | {currentUser?.email || 'Chưa cập nhật email'}</p>
            </div>
          </div>
          {/* Profile Navigation Tabs */}
          <div className="container mt-8 flex gap-4" style={{ borderBottom: '2px solid var(--border)' }}>
            <button className={`pb-2 px-2 font-bold ${profileTab === 'favorites' ? 'text-primary border-b-2 border-primary' : 'text-muted'}`} onClick={() => setProfileTab('favorites')} style={{ background: 'none' }}>Quán Yêu Thích ({favorites.length})</button>
            <button className={`pb-2 px-2 font-bold ${profileTab === 'history' ? 'text-primary border-b-2 border-primary' : 'text-muted'}`} onClick={() => setProfileTab('history')} style={{ background: 'none' }}>Đã Xem/Gần đây ({recentlyViewed.length})</button>
            <button className={`pb-2 px-2 font-bold ${profileTab === 'info' ? 'text-primary border-b-2 border-primary' : 'text-muted'}`} onClick={() => setProfileTab('info')} style={{ background: 'none' }}>Thông tin cá nhân</button>
          </div>
        </section>
      )}

      {(!showOnlyFavorites || (showOnlyFavorites && profileTab !== 'info')) && (
        <main className="container">

          {!showOnlyFavorites && (
            <section className="categories-section stagger-1">
              <div className="section-title-wrap mb-6 flex flex-col items-center">
                <h2 className="section-title justify-center mb-1"><Flame size={24} className="text-primary" /> Danh mục ẩm thực</h2>
                <p className="text-muted text-sm mt-0 text-center">Lựa chọn hương vị bạn muốn khám phá hôm nay</p>
              </div>
              <div className="category-grid">
                <div className={`category-card anim-category ${activeCategory === "all" ? "active" : ""}`} onClick={() => handleCategoryClick("all")}>
                  <div className="category-icon"><Search size={24} /></div>
                  <div className="category-info flex-col items-center">
                    <span className="category-name">Tất cả</span>
                    <span className="category-count">{getCategoryCount("all")} quán</span>
                  </div>
                </div>
                {categories.map((cat, idx) => (
                  <div key={cat.id} className={`category-card anim-category ${activeCategory === cat.name ? "active" : ""}`} onClick={() => handleCategoryClick(cat.name)} style={{ animationDelay: `${(idx + 1) * 0.05}s` }}>
                    <div className="category-icon"><IconComponent name={cat.icon} /></div>
                    <div className="category-info flex-col items-center">
                      <span className="category-name">{cat.name}</span>
                      <span className="category-count">{getCategoryCount(cat.name)} quán</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className={showOnlyFavorites ? "" : "mt-8"} ref={placesListRef}>
            <div className="flex items-center justify-between section-header mb-4">
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                {showOnlyFavorites ? (profileTab === 'favorites' ? <><Heart size={24} fill="var(--primary)" className="text-primary" /> Danh sách yêu thích</> : <><BookMarked size={24} className="text-primary" /> Lịch sử đã xem</>) :
                  <><Star size={24} className="text-primary" /> Top Quán ăn nổi bật</>} ({filteredPlaces.length})
              </h2>
            </div>

            {filteredPlaces.length > 0 ? (
              <>
                <div className="places-grid mb-4">
                  {currentPlaces.map((place, idx) => (
                    <div key={place.id} className="place-card cursor-pointer anim-place" onClick={() => handlePlaceClick(place)} style={{ animationDelay: `${idx * 0.1}s` }}>
                      <div className="place-image-wrapper">
                        <img src={place.imageUrl} alt={place.name} className="place-image" loading="lazy" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546549095-5b32e5aa69e5?w=800&q=80"; }} />
                        <div className="place-badge">
                          <span className={`badge ${place.isOpen ? "badge-open" : "badge-closed"}`}>{place.isOpen ? "Đang mở cửa" : "Đóng cửa"}</span>
                        </div>
                        <button className={`favorite-btn ${favorites.includes(place.id) ? "active" : ""}`} onClick={(e) => toggleFavorite(e, place.id)}>
                          <Heart size={20} fill={favorites.includes(place.id) ? "currentColor" : "none"} />
                        </button>
                      </div>
                      <div className="place-content">
                        <div className="place-category">{place.category}</div>
                        <div className="place-header">
                          <h3 className="place-name">{place.name}</h3>
                          <div className="place-rating"><Star size={14} fill="currentColor" /><span>{place.rating}</span><span className="reviews">({place.reviews})</span></div>
                        </div>
                        <div className="place-details">
                          <div className="detail-item"><MapPin size={16} className="text-muted" /><span className="line-clamp-1">{place.address}</span></div>
                        </div>
                        <div className="place-footer">
                          <div className="price-range">Mức giá: {place.priceRange}</div>
                          <button className="flex items-center gap-2 text-primary interactive-text font-semibold">Chi tiết <ChevronRight size={16} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="pagination mt-2">
                    <button className="page-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>&lt;</button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button key={page} className={`page-btn ${currentPage === page ? 'active' : ''}`} onClick={() => setCurrentPage(page)}>{page}</button>
                    ))}
                    <button className="page-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}>&gt;</button>
                  </div>
                )}

                {!showOnlyFavorites && searchQuery === '' && (
                  <div className="ranking-board mt-12 mb-8 relative p-1 rounded-2xl transition-all" style={{ background: 'linear-gradient(135deg, #ffc078, #f03e3e, #d6336c)', boxShadow: '0 10px 30px -5px rgba(240, 62, 62, 0.3)' }}>
                    <div className="relative h-full w-full rounded-2xl overflow-hidden p-6" style={{ background: 'var(--surface)', zIndex: 1 }}>

                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-8 justify-center text-center">
                          <div className="font-black text-center w-full" style={{ background: 'linear-gradient(135deg, #f59f00, #f03e3e)', WebkitBackgroundClip: 'text', color: 'transparent', fontSize: '28px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            🔥 TOP QUÁN NGON THÁNG NÀY 🔥
                          </div>
                        </div>

                        <div className="flex flex-col gap-5">
                          {[...places].sort((a, b) => b.rating - a.rating).slice(0, 3).map((p, idx) => (
                            <div key={p.id} className="flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all duration-300 hover:scale-[1.02]"
                              style={{
                                background: idx === 0 ? 'linear-gradient(145deg, rgba(255,212,59,0.1) 0%, rgba(250,176,5,0.02) 100%)' : 'var(--bg-color)',
                                border: idx === 0 ? '2px solid #fab005' : '1px solid var(--border)',
                                boxShadow: idx === 0 ? '0 10px 25px -5px rgba(250, 176, 5, 0.3)' : '0 4px 15px rgba(0,0,0,0.03)',
                                position: 'relative', overflow: 'hidden'
                              }}
                              onClick={() => handlePlaceClick(p)}>

                              {idx === 0 && <div className="absolute left-0 top-0 bottom-0 w-2" style={{ background: 'linear-gradient(to bottom, #ffd43b, #f59f00)' }}></div>}

                              <div className="flex items-center gap-4 pl-2 z-10 w-full" style={{ paddingLeft: idx === 0 ? '12px' : '4px' }}>
                                <div className="flex flex-col items-center justify-center font-black relative"
                                  style={{
                                    width: idx === 0 ? '55px' : '45px', height: idx === 0 ? '55px' : '45px', borderRadius: '16px', minWidth: idx === 0 ? '55px' : '45px',
                                    background: idx === 0 ? 'linear-gradient(135deg, #ffe066, #fab005)' : idx === 1 ? 'linear-gradient(135deg, #e9ecef, #adb5bd)' : 'linear-gradient(135deg, #ffc078, #e8590c)',
                                    color: idx === 0 ? '#fff' : idx === 1 ? '#495057' : '#fff', fontSize: idx === 0 ? '24px' : '18px',
                                    boxShadow: idx === 0 ? '0 5px 15px rgba(250, 176, 5, 0.5)' : 'none', display: 'flex', border: '3px solid var(--surface)',
                                    animation: idx === 0 ? 'pulseGlow 2s infinite, floatMedal 3s ease-in-out infinite' : 'none'
                                  }}>
                                  {idx === 0 ? '👑' : `#${idx + 1}`}
                                </div>
                                <img src={p.imageUrl} alt={p.name} style={{ width: idx === 0 ? '80px' : '64px', height: idx === 0 ? '80px' : '64px', objectFit: 'cover', borderRadius: '50%', border: '4px solid var(--surface)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <div className="flex-1 min-w-0 pr-2">
                                  <h4 className="font-bold m-0 mb-1 truncate" style={{ color: 'var(--text-main)', fontSize: idx === 0 ? '22px' : '18px' }} title={p.name}>{p.name}</h4>
                                  <p className="text-sm text-muted m-0 flex items-center gap-1 truncate"><MapPin size={12} className="flex-shrink-0" /> <span className="truncate">{p.category} &bull; {p.reviews} đánh giá</span></p>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-1 z-10 flex-shrink-0">
                                <div className="flex items-center gap-1 font-black" style={{ fontSize: idx === 0 ? '24px' : '20px', color: idx === 0 ? '#f03e3e' : '#fab005', background: idx === 0 ? 'rgba(240, 62, 62, 0.1)' : 'rgba(250, 176, 5, 0.1)', padding: '6px 16px', borderRadius: '30px', whiteSpace: 'nowrap', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
                                  <Star size={idx === 0 ? 22 : 18} fill="currentColor" /> {p.rating}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state mb-10">
                {showOnlyFavorites ? (
                  <>
                    {profileTab === 'favorites' ? <Heart size={64} className="text-muted opacity-50 mb-4" /> : <BookMarked size={64} className="text-muted opacity-50 mb-4" />}
                    <h3>Không có dữ liệu</h3>
                    <p className="text-muted">Danh sách này đang trống, hãy khám phá thêm nhé.</p>
                  </>
                ) : (
                  <>
                    <Search size={64} className="text-muted opacity-50 mb-4" />
                    <h3>Không tìm thấy kết quả</h3>
                    <p className="text-muted">Không có quán nào khớp với tiêu chí của bạn.</p>
                    <button className="btn btn-primary mt-4" onClick={() => { setSearchQuery(""); setActiveCategory("all"); setActivePrice("all"); }}>
                      Xóa tất cả bộ lọc
                    </button>
                  </>
                )}
              </div>
            )}
          </section>
        </main>
      )}

      {/* Info Profile Tab */}
      {showOnlyFavorites && profileTab === 'info' && (
        <main className="container">
          <div className="p-6 rounded-lg bg-surface border shadow-sm mb-12">
            <h2 className="mb-4">Thông tin Quản lý Tài khoản</h2>
            <div className="form-group mb-4">
              <label>Họ và Tên</label>
              <input type="text" className="w-full p-2 border rounded" readOnly value={currentUser?.name || ''} />
            </div>
            <div className="form-group mb-4">
              <label>Số điện thoại / Điện thoại liên hệ</label>
              <input type="text" className="w-full p-2 border rounded" readOnly value={currentUser?.phone || '09xx'} />
            </div>
            <div className="form-group mb-4">
              <label>Quyền hạn</label>
              <input type="text" className="w-full p-2 border rounded font-bold" style={{ color: 'var(--primary)' }} readOnly value={currentUser?.role === 'admin' ? 'Quản Trị Viên (Toàn Quyền)' : 'Khách Hàng (VIP)'} />
            </div>
          </div>
        </main>
      )}

      {/* Place Detail Modal */}
      {selectedPlace && (
        <div className="modal-overlay" onClick={() => setSelectedPlace(null)}>
          <div className="modal-content place-detail" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPlace(null)}><X size={24} /></button>
            <div className="modal-image" style={{ backgroundImage: `url(${selectedPlace.imageUrl})` , backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div className="modal-badges">
                <span className={`badge ${selectedPlace.isOpen ? "badge-open" : "badge-closed"}`}>{selectedPlace.isOpen ? "Đang mở cửa" : "Đóng cửa"}</span>
                <span className="badge badge-category" style={{ background: 'rgba(0,0,0,0.7)', color: 'white' }}>{selectedPlace.category}</span>
              </div>
            </div>
            <div className="modal-body">
              <div className="breadcrumb">
                <span className="cursor-pointer text-primary" onClick={() => setSelectedPlace(null)}>Trang chủ</span>
                <span className="breadcrumb-separator">/</span>
                <span className="cursor-pointer text-primary" onClick={() => { setSelectedPlace(null); setActiveCategory(selectedPlace.category); }}>{selectedPlace.category}</span>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">{selectedPlace.name}</span>
              </div>
              <div className="flex justify-between items-start mb-4 gap-4">
                <div>
                  <h2 className="modal-title font-bold leading-tight" style={{ color: 'var(--text-main)', fontSize: '28px' }}>{selectedPlace.name}</h2>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="place-rating modal-rating" style={{ color: 'black' }}><Star size={16} fill="currentColor" /><span>{selectedPlace.rating}</span><span className="reviews">({selectedPlace.reviews} đánh giá)</span></div>
                    <div className="price-tag text-sm font-semibold text-main" style={{ color: "var(--text-main)" }}>{selectedPlace.priceRange}</div>
                  </div>
                </div>
                <button className={`action-btn-circle ${favorites.includes(selectedPlace.id) ? "text-primary border-primary bg-red-50" : "bg-gray-100 border"}`} onClick={(e) => toggleFavorite(e, selectedPlace.id)} style={{ width: '45px', height: '45px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Heart size={24} fill={favorites.includes(selectedPlace.id) ? "currentColor" : "none"} />
                </button>
              </div>

              <div className="info-list text-sm">
                <div className="info-item"><MapPin size={20} className="text-primary mt-1" /><div><strong style={{ color: 'var(--text-main)' }}>Địa chỉ</strong><p className="text-muted leading-relaxed">{selectedPlace.address}</p></div></div>
                <div className="info-item"><Clock size={20} className="text-primary mt-1" /><div><strong style={{ color: 'var(--text-main)' }}>Giờ hoạt động</strong><p className="text-muted leading-relaxed">{selectedPlace.isOpen ? "09:00 sáng - 22:00 tối" : "Hiện tại đã đóng cửa"}</p></div></div>
                <div className="info-item"><Info size={20} className="text-primary mt-1" /><div><strong style={{ color: 'var(--text-main)' }}>Giới thiệu đặc trưng</strong><p className="text-muted leading-relaxed text-full">{selectedPlace.description}</p></div></div>
              </div>

              <div className="features-section mt-4 mb-4" style={{ color: 'var(--text-main)' }}>
                <strong className="text-sm">Tiện nghi:</strong>
                <div className="features-list mt-2">
                  {selectedPlace.features?.map((feature, idx) => <span key={idx} className="feature-tag text-xs font-semibold">{feature}</span>)}
                </div>
              </div>

              <div className="share-buttons">
                <button className="share-btn" onClick={() => { window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`, '_blank'); showToast("Đã chia sẻ lên Facebook"); }}>
                  <Share2 size={16} /> Chia sẻ
                </button>
                <button className="share-btn" onClick={() => { window.open(`https://twitter.com/intent/tweet?url=${window.location.href}&text=${selectedPlace.name}`, '_blank'); showToast("Đã chia sẻ trên Twitter"); }}>
                  <Share2 size={16} /> Tweet
                </button>
                <button className="share-btn" onClick={() => { if (navigator.clipboard) navigator.clipboard.writeText(`${selectedPlace.name} - ${selectedPlace.address}`); showToast("✓ Đã sao chép địa chỉ!"); }}>
                  <Navigation size={16} /> Copy
                </button>
              </div>

              <div className="reviews-section mt-6">
                <h3 className="section-subtitle" style={{ color: 'var(--text-main)' }}>Đánh giá từ khách hàng</h3>
                <div className="reviews-list mt-4">
                  {reviews.filter(r => r.placeId === selectedPlace.id).length > 0 ? (
                    reviews.filter(r => r.placeId === selectedPlace.id).map(review => (
                      <div key={review.id} className="review-card" style={{ background: 'var(--bg-color)', color: 'var(--text-main)' }}>
                        <div className="flex justify-between items-center mb-1"><strong className="user-name">{review.userName}</strong><span className="review-date text-muted text-xs">{review.date}</span></div>
                        <div className="place-rating inline-flex mb-2" style={{ background: 'none', padding: 0 }}>
                          {Array.from({ length: 5 }).map((_, i) => <Star size={12} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-warning" : "text-muted"} key={i} />)}
                        </div>
                        <p className="review-comment text-sm italic">"{review.comment}"</p>
                      </div>
                    ))
                  ) : (<p className="text-muted text-sm italic">Quán chưa có đánh giá nào, hãy là người đầu tiên thưởng thức!</p>)}
                </div>
              </div>

              <div className="modal-actions mt-8 pb-4" style={{ display: 'flex', gap: '10px' }}>
                <button className="btn btn-outline flex-1 py-3 justify-center" onClick={handleShare} style={{ background: 'white', color: '#495057' }}><Share2 size={18} /> Chia sẻ app</button>
                <button className="btn btn-outline flex-1 py-3 justify-center" onClick={(e) => openGoogleMaps(e, selectedPlace.address, selectedPlace.name)} style={{ background: '#f1f8ff', color: '#1971c2', borderColor: '#1971c2' }}><Navigation size={18} /> Chỉ đường Map</button>
                <button className="btn btn-primary flex-1 py-3 justify-center shadow-md bg-opacity-90 hover:bg-opacity-100"><Phone size={18} /> Gọi: 0913.44x.xxx</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default UserView;
