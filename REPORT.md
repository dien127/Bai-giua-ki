# BÁO CÁO GIỮA KỲ CHUYÊN ĐỀ PHÁT TRIỂN PHẦN MỀM

## DỰ ÁN: ỨNG DỤNG TÌM KIẾM ẨM THỰC BIÊN HÒA (BH FOOD FINDER)

---

### **THÔNG TIN SINH VIÊN**
- **Trường:** Đại học Công nghệ Đồng Nai (DNTU)
- **Khoa:** Công nghệ Thông tin
- **Sinh viên thực hiện:** **Hoàng Hữu Điền**
- **Mã số sinh viên (MSSV):** **172100041**
- **Lớp:** 21DTH1
- **Giảng viên hướng dẫn:** [Tên giảng viên của bạn]
- **Ngày nộp:** 04/04/2026

---

## MỤC LỤC
1. [LỜI NÓI ĐẦU](#1-lời-nói-đầu)
2. [GIỚI THIỆU ĐỀ TÀI](#2-giới-thiệu-đề-tài)
3. [CÔNG NGHỆ VÀ CÔNG CỤ SỬ DỤNG](#3-công-nghệ-và-công-cụ-sử-dụng)
4. [PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG](#4-phân-tích-và-thiết-kế-hệ-thống)
5. [CHI TIẾT CHỨC NĂNG HỆ THỐNG](#5-chi-tiết-chức-năng-hệ-thống)
6. [QUY TRÌNH PHÁT TRIỂN VỚI AI (SPECIAL)](#6-quy-trình-phát-triển-với-ai-special)
7. [KẾT QUẢ ĐẠT ĐƯỢC VÀ HÌNH ẢNH](#7-kết-quả-đạt-được-và-hình-ảnh)
8. [KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN](#8-kết-luận-và-hướng-phát-triển)
9. [PHỤ LỤC: HƯỚNG DẪN CÀI ĐẶT](#9-phụ-lục-hướng-dẫn-cài-đặt)

---

## 1. LỜI NÓI ĐẦU
Trong bối cảnh công nghệ số hóa ngày càng phát triển, việc tìm kiếm thông tin về dịch vụ ăn uống trở thành nhu cầu thiết yếu hàng ngày. Dự án **BH Food Finder** được thực hiện nhằm mục đích giúp người dân và khách du lịch tại Biên Hòa dễ dàng tiếp cận các địa điểm ẩm thực chất lượng, đồng thời áp dụng các kiến thức đã học về **ReactJS** và **Vite** để xây dựng một ứng dụng web Single Page Application (SPA) hiện đại.

## 2. GIỚI THIỆU ĐỀ TÀI
### 2.1. Tên đề tài
**ỨNG DỤNG TÌM KIẾM ẨM THỰC BIÊN HÒA (BH FOOD FINDER)**

### 2.2. Lý do chọn đề tài
- Biên Hòa là một thành phố có nền ẩm thực đa dạng nhưng thiếu một nền tảng tập trung để người dùng dễ dàng lọc và tìm kiếm theo sở thích.
- Thể hiện năng lực lập trình Frontend với React, quản lý State và lưu trữ dữ liệu phía Client.
- Xây dựng một hệ thống quản trị (Admin) nhỏ gọn để quản lý nội dung linh hoạt.

### 2.3. Mục tiêu dự án
- Xây dựng giao diện Responsive (Mobile First).
- Tích hợp hệ thống lọc đa tiêu chí (Giá, Sao, Danh mục).
- Chế độ Dark/Light mode hiện đại.
- Hệ thống Admin Dashboard thực hiện đầy đủ các chức năng CRUD.

---

## 3. CÔNG NGHỆ VÀ CÔNG CỤ SỬ DỤNG
### 3.1. Frontend Stack
- **Library:** React.js (v19.2.4)
- **Bundler:** Vite (v8.0.1) - Giúp tăng tốc độ phát triển và tối ưu hóa build.
- **Icons:** Lucide-react - Thư viện icon phong cách tối giản, hiện đại.
- **Styling:** Vanilla CSS kết hợp CSS Variables để quản lý Theme.

### 3.2. Quản lý trạng thái & Lưu trữ
- **React Hooks:** `useState`, `useEffect`, `useMemo`, `useRef`.
- **LocalStorage:** Lưu trữ dữ liệu danh sách quán ăn, người dùng, yêu thích và đánh giá ngay tại trình duyệt, không cần backend phức tạp trong giai đoạn prototype.

### 3.3. Công cụ hỗ trợ
- **IDE:** VS Code.
- **AI Assistant:** **Antigravity (Gemini)** - Hỗ trợ viết code, tối ưu UI/UX và xử lý lỗi logic.
- **Version Control:** Git & GitHub.

---

## 4. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG
### 4.1. Sơ đồ kiến trúc (System Architecture)
Hệ thống được thiết kế theo mô hình Component-Based của React, dữ liệu được truyền xuống (Props) và sự kiện được truyền lên.

```mermaid
graph TD
    A[index.html] --> B[main.jsx]
    B --> C[App.jsx - Router / Auth / Theme]
    C --> D[UserView.jsx - Giao diện người dùng]
    C --> E[AdminDashboard.jsx - Giao diện quản trị]
    D --> F[Components: Card, Search, Filter, Modal]
    E --> G[Components: Table, Form, Modal]
    subgraph Data Layer
        H[data.js - Initial Data]
        I[LocalStorage - Persistent Storage]
    end
    D & E <--> I
    H -.-> I
```

### 4.2. Sơ đồ Use Case
Ứng dụng có hai đối tượng chính: **Khách hàng (User)** và **Quản trị viên (Admin)**.

```mermaid
useCaseDiagram
    actor "Khách hàng" as U
    actor "Quản trị viên" as A
    
    package "BH Food Finder" {
        usecase "Tìm kiếm & Lọc quán" as UC1
        usecase "Xem chi tiết & Đánh giá" as UC2
        usecase "Lưu yêu thích" as UC3
        usecase "Quản lý Quán ăn (CRUD)" as UC4
        usecase "Quản lý Danh mục" as UC5
        usecase "Quản lý Review" as UC6
    }
    
    U --> UC1
    U --> UC2
    U --> UC3
    A --> UC4
    A --> UC5
    A --> UC6
    A --|> U
```

### 4.3. Thiết kế Cơ sở dữ liệu (LocalStorage Schema)
Hệ thống quản lý 4 bảng dữ liệu chính trong LocalStorage:
1. `places`: Danh sách quán (ID, Tên, Ảnh, Giá, Sao, Địa chỉ, Danh mục, Trạng thái...)
2. `categories`: Danh mục ẩm thực.
3. `reviews`: Các bình luận và đánh giá từ người dùng.
4. `currentUser`: Thông tin người dùng đang đăng nhập (User/Admin).

---

## 5. CHI TIẾT CHỨC NĂNG HỆ THỐNG
### 5.1. Giao diện Người dùng (User Experience)
| Chức năng | Mô tả chi tiết |
|---|---|
| **Bộ lọc thông minh** | Lọc theo 8 danh mục ẩm thực, mức giá (Thoáng - Vừa - Cao), đánh giá (1-5 sao) và trạng thái mở cửa. |
| **Tìm kiếm thời gian thực** | Tìm kiếm theo tên hoặc mô tả quán ăn với gợi ý nhanh. |
| **Gợi ý ngẫu nhiên** | Tính năng "Hôm nay ăn gì?" giúp chọn ngẫu nhiên 1 quán ăn chất lượng cho người dùng. |
| **Bảng xếp hạng (Ranking)** | Hiển thị Top 3 quán ăn có điểm đánh giá cao nhất trong tháng. |

### 5.2. Hệ thống Quản trị (Admin Dashboard)
| Chức năng | Mô tả chi tiết |
|---|---|
| **CRUD Quán ăn** | Thêm quán mới với đầy đủ thông tin (ảnh, tọa độ Maps, tiện nghi), chỉnh sửa và xóa quán cũ. |
| **Quản lý Review** | Kiểm soát và xóa các bình luận không phù hợp. |
| **Export Data** | Xuất dữ liệu hệ thống ra file JSON để sao lưu hoặc chuyển đổi sang Database thật. |

---

## 6. QUY TRÌNH PHÁT TRIỂN VỚI AI (SPECIAL)
Đây là một phần quan trọng thể hiện sự ứng dụng công nghệ AI vào lập trình (theo xu hướng hiện nay):

- **Phối hợp Code:** Sử dụng **Antigravity (Gemini)** để khởi tạo các Component phức tạp như bảng Ranking và hệ thống Filter đa tiêu chí.
- **Tối ưu UI:** AI hỗ trợ viết các đoạn CSS hiện đại (Glassmorphism, mượt mà trong chuyển đổi Dark Mode).
- **Xử lý lỗi:** Sử dụng AI để debug nhanh các lỗi liên quan đến quản lý State và đồng bộ LocalStorage.
- **Kết quả:** Rút ngắn thời gian phát triển từ 2 tuần xuống còn 3 ngày làm việc mà vẫn đảm bảo chất lượng code chuẩn ES6+.

---

## 7. KẾT QUẢ ĐẠT ĐƯỢC VÀ HÌNH ẢNH
### 7.1. Kết quả kỹ thuật
- [x] Website đạt chuẩn Responsive (chạy tốt trên iPhone, iPad, PC).
- [x] Tốc độ tải trang < 500ms.
- [x] Dữ liệu thực tế: Hơn 70 địa điểm ẩm thực Biên Hòa.

### 7.2. Hình ảnh minh họa (Demo Screenshots)
*(Lưu ý: Khi nộp bài, bạn hãy đính kèm ảnh thực tế vào đây)*

- **Trang chủ (Light Theme):** Hiển thị danh sách quán và slider danh mục.
- **Trang chủ (Dark Theme):** Giao diện bảo vệ mắt, phong cách hiện đại.
- **Chi tiết quán ăn:** Hiển thị Modal với Google Maps tích hợp.
- **Hệ thống Admin:** Bảng quản lý dữ liệu trực quan.

---

## 8. KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN
### 8.1. Ưu điểm
- Giao diện đẹp, dễ sử dụng cho cả người không rành công nghệ.
- Tính năng gợi ý quán ăn độc đáo.
- Quản lý dữ liệu nhanh, không lỗi.

### 8.2. Hạn chế
- Dữ liệu hiện tại vẫn lưu LocalStorage (mất dữ liệu khi xóa cache trình duyệt).
- Chưa có bản đồ Google Maps tương tác trực tiếp (đa số là link ngoài).

### 8.3. Hướng phát triển
- Chuyển sang sử dụng **NodeJS (Express)** và **MongoDB** để lưu trữ lâu dài.
- Tích hợp API **Google Maps** để hiển thị vị trí các quán ăn trực quan trên bản đồ.
- Thêm chức năng đặt bàn và thanh toán trực tiếp.

---

## 9. PHỤ LỤC: HƯỚNG DẪN CÀI ĐẶT
Để khởi chạy dự án trên môi trường cục bộ, vui lòng thực hiện:

1.  **Cài đặt NodeJS:** Đảm bảo máy tính đã cài NodeJS v18+.
2.  **Tải mã nguồn:** Giải nén file nộp bài hoặc `git clone`.
3.  **Cài đặt thư viện:**
    ```bash
    npm install
    ```
4.  **Chạy dự án:**
    ```bash
    npm run dev
    ```
5.  **Truy cập:** Mở trình duyệt tại địa chỉ `http://localhost:5173`.

---
**Tài liệu tham khảo:** 
- Tài liệu ReactJS: react.dev
- Thư viện Lucide Icons: lucide.dev
- Tài liệu DNTU: dntu.edu.vn

---
*Hoàng Hữu Điền © 2026 - Đồ án giữa kỳ Chuyên đề Phát triển Phần mềm*
Facebook, Twitter, Copy link, Google Maps

### 6.3. Dữ liệu

- 70+ quán ăn thực tế tại Biên Hòa, Đồng Nai
- 8 danh mục ẩm thực: Ăn vặt, Quán cơm, Lẩu, Nướng/BBQ, Hải sản, Cafe/Trà sữa, Ăn sáng, Đặc sản Biên Hòa
- Mỗi quán có: tên, danh mục, đánh giá, số lượt review, mức giá, địa chỉ, mô tả, ảnh, tiện nghi, trạng thái

### 6.4. Hiệu năng

- Thời gian tải trang: < 1 giây (Vite HMR)
- Bundle size nhỏ gọn nhờ Vite tree-shaking
- Lazy loading ảnh với `loading="lazy"`

---

## 7. LINK VIDEO DEMO

🎬 **Video Demo YouTube:** https://youtu.be/8hZ-8Ovt_ZI

Video demo bao gồm các phần:
1. Giao diện trang chủ + Dark Mode
2. Tìm kiếm và lọc quán ăn
3. Xem chi tiết quán ăn
4. Đăng nhập User + Admin
5. Admin Dashboard: CRUD quán ăn, danh mục, đánh giá
6. Trang cá nhân: Yêu thích, lịch sử xem

---

## 8. HƯỚNG PHÁT TRIỂN

- Tích hợp Backend (Node.js + MongoDB/PostgreSQL) thay thế LocalStorage
- Thêm chức năng bình luận real-time
- Tích hợp Google Maps API hiển thị bản đồ
- Thêm chức năng đặt bàn / gọi đồ ăn online
- Triển khai lên hosting (Vercel, Netlify, Firebase)
- Tối ưu SEO và Progressive Web App (PWA)

---

## 9. KẾT LUẬN

Ứng dụng **BH Food Finder** đã hoàn thành với đầy đủ các chức năng cơ bản của một ứng dụng web tìm kiếm ẩm thực. Dự án áp dụng React.js kết hợp Vite để xây dựng SPA hiệu quả, giao diện trực quan, dễ sử dụng. Hệ thống phân quyền Admin/User, CRUD dữ liệu, và các tính năng tương tác (yêu thích, chia sẻ, gợi ý ngẫu nhiên) giúp tạo trải nghiệm người dùng hoàn chỉnh.

---

*BH Food Finder © 2026 - Bài tập giữa kỳ - Trường Đại học Công nghệ Đồng Nai*
