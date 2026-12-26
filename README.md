# Todo App (MERN)

React (Vite) + Node.js/Express + MongoDB Atlas.

- GitHub: (điền link)
- Backend (Render): (điền link)
- Frontend (Vercel): (điền link)

## Cấu trúc

    backend/    API Express + Mongoose (models/, routes/, server.js)
    frontend/   Giao diện React (src/components/, src/api.js)

## API

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | /api/todos | Thêm công việc |
| GET | /api/todos?filter=all\|completed\|pending\|high\|overdue&priority=High&q=từ khóa | Danh sách, lọc và tìm kiếm |
| PUT | /api/todos/:id | Cập nhật tên, mô tả, hạn, ưu tiên |
| PATCH | /api/todos/:id/toggle | Đổi trạng thái hoàn thành |
| DELETE | /api/todos/:id | Xóa công việc |
| GET | /api/todos/stats | Thống kê |
| GET | /health | Kiểm tra Server |

Lỗi dữ liệu trả 400, không tìm thấy công việc trả 404. Công việc quá hạn là công việc chưa hoàn thành và có hạn trước thời điểm hiện tại.

## Biến môi trường

| Nơi | Biến | Ý nghĩa |
|---|---|---|
| backend/.env | MONGODB_URI | Chuỗi kết nối MongoDB Atlas |
| backend/.env | CLIENT_URL | Địa chỉ Frontend (CORS), không có dấu `/` cuối |
| backend/.env | PORT | Cổng chạy (Render tự cấp) |
| frontend/.env | VITE_API_URL | Địa chỉ Backend |

Chỉ commit các tệp `.env.example`, không commit `.env`.

## Chạy trên máy

    cd backend
    cp .env.example .env     # điền MONGODB_URI
    npm install
    npm run dev

    cd frontend
    cp .env.example .env
    npm install
    npm run dev              # mở http://localhost:5173
