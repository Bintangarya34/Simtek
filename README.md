# 🏢 Simtek - Sistem Inventaris Telematika dan Multimedia

<div align="center">
  <img src="public/b201.png" alt="LAB V B.201 Logo" width="120" height="120">
  
  **Sistem Inventaris Digital Modern untuk Lab Telematika & Multimedia**
  
  ![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
  ![Elysia](https://img.shields.io/badge/Elysia-667eea?style=for-the-badge&logo=elysia&logoColor=white)
</div>

## 📋 Deskripsi

**Simtek** adalah sistem inventaris digital yang dirancang khusus untuk mengelola aset telematika dan multimedia di lingkungan laboratorium. Aplikasi ini menyediakan platform yang user-friendly untuk tracking, monitoring, dan manajemen inventaris secara real-time.

### 🎯 Visi & Misi

**Visi:** Menjadi solusi terdepan dalam digitalisasi manajemen inventaris lab telematika & multimedia

**Misi:** 
- Menyediakan sistem tracking aset yang akurat dan real-time
- Memudahkan administrator dalam mengelola inventaris
- Memberikan transparansi informasi inventaris kepada seluruh pengguna
- Meningkatkan efisiensi operasional laboratorium

## ✨ Fitur Utama

### 🔐 Sistem Autentikasi
- **Multi-level Access Control** - Admin dan User roles
- **Secure Session Management** - Cookie-based authentication
- **User Registration & Login** - Self-service account management

### 📦 Manajemen Inventaris *(Coming Soon)*
- **Asset Tracking** - Monitor lokasi dan status barang
- **Real-time Updates** - Perubahan inventaris secara langsung
- **Categorization** - Pengelompokan berdasarkan jenis perangkat
- **Search & Filter** - Pencarian cepat dan filtering advanced

### 👥 Role-based Features
#### 🛡️ Administrator
- **Full CRUD Operations** - Create, Read, Update, Delete inventaris
- **User Management** - Kelola akun pengguna
- **Reports & Analytics** - Laporan komprehensif
- **Audit Trail** - Log semua aktivitas sistem

#### 👁️ Regular Users
- **View-only Access** - Akses read-only ke database inventaris
- **Search Functionality** - Pencarian barang dan spesifikasi
- **Real-time Status** - Melihat ketersediaan perangkat

### 📱 User Experience
- **Responsive Design** - Optimal di desktop, tablet, dan mobile
- **Modern UI/UX** - Interface yang clean dan intuitive
- **Real-time Notifications** - Update status secara langsung
- **Fast Performance** - Built with Bun untuk performa maksimal

## 🛠️ Tech Stack

### Backend
- **Runtime:** [Bun](https://bun.sh) - Ultra-fast JavaScript runtime
- **Framework:** [Elysia.js](https://elysiajs.com) - Ergonomic web framework
- **Language:** TypeScript - Type-safe development
- **Authentication:** Cookie-based sessions dengan encryption
- **API:** RESTful API dengan OpenAPI documentation

### Frontend
- **Vanilla HTML/CSS/JavaScript** - Lightweight dan performant
- **Modern CSS** - Flexbox, Grid, dan CSS3 animations
- **Responsive Design** - Mobile-first approach
- **Progressive Enhancement** - Accessible untuk semua device

### Development Tools
- **Package Manager:** Bun
- **Type Checking:** TypeScript
- **API Documentation:** OpenAPI/Swagger
- **Build System:** Bun native compiler

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh) >= 1.2.22
- Git

### Installation

```bash
# Clone repository
git clone https://github.com/Bintangarya34/Simtek.git
cd Simtek

# Install dependencies
bun install

# Run development server
bun run dev
```

### Production Build

```bash
# Build untuk production
bun build --compile --minify-whitespace --minify-syntax --target bun --outfile server ./src/index.ts

# Run production server
./server.exe
```

## 📚 API Documentation

Server menyediakan interactive API documentation via Swagger UI:
- **Local:** http://localhost:3000/swagger
- **Production:** [Your-Domain]/swagger

### Main Endpoints

#### Authentication
- `PUT /user/sign-up` - Registrasi user baru
- `POST /user/sign-in` - Login user
- `GET /user/sign-out` - Logout user
- `GET /user/profile` - Get user profile

#### Inventaris *(Current: Notes Placeholder)*
- `GET /note` - View semua items
- `PUT /note` - Add item baru (admin only)
- `GET /note/:id` - View item by ID
- `PATCH /note/:id` - Update item (admin only)
- `DELETE /note/:id` - Delete item (admin only)

## 🗺️ Roadmap

### Phase 1: Foundation ✅
- [x] Basic authentication system
- [x] RESTful API structure
- [x] Modern responsive UI
- [x] Notes system (placeholder)

### Phase 2: Core Inventory (Q4 2025)
- [ ] Database integration (SQLite/PostgreSQL)
- [ ] Complete inventory CRUD operations
- [ ] Asset categorization system
- [ ] Image upload for items
- [ ] Advanced search & filtering

### Phase 3: Advanced Features (Q1 2026)
- [ ] Barcode/QR code scanning
- [ ] Asset tracking & location management
- [ ] Maintenance scheduling
- [ ] Report generation (PDF/Excel)
- [ ] Email notifications

### Phase 4: Enterprise Features (Q2 2026)
- [ ] Multi-location support
- [ ] Asset depreciation calculation
- [ ] Integration dengan sistem lain
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)

## 🤝 Contributing

Kami welcome contributions dari developer manapun! 

### Development Setup
1. Fork repository ini
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push ke branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Code Style
- Follow TypeScript best practices
- Use meaningful variable names
- Add comments untuk complex logic
- Maintain consistent formatting

## 📄 License

Project ini menggunakan MIT License. Lihat file [LICENSE](LICENSE) untuk detail lengkap.

## 👨‍💻 Author

**Bintang Arya**
- GitHub: [@Bintangarya34](https://github.com/Bintangarya34)
- Project: [Simtek Repository](https://github.com/Bintangarya34/Simtek)

## 🏢 Organization

**LAB V B.201**  
Laboratorium Telematika dan Multimedia

---

<div align="center">
  <p><strong>Made with ❤️ for Lab Telematika & Multimedia</strong></p>
  <p><em>Digitizing inventory management, one asset at a time.</em></p>
</div>