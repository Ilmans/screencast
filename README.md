# 🎥 Screencast Website

Aplikasi screencast untuk membagikan video, bisa diakses secara gratis atau premium.

Dibuat menggunakan **Laravel** (backend) dan **React.js** melalui **Inertia.js** (frontend SPA).

---

## ⚙️ Cara Install & Jalankan

### 1. Clone Repo
```bash
git clone https://github.com/yourusername/screencast-website.git
cd screencast-website
```

### 2. Install Dependency PHP
```bash
composer install
```

### 3. Copy & Konfigurasi File .env
```bash
cp .env.example .env
```

Lalu atur konfigurasi database di file `.env`:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=namadb
DB_USERNAME=userdb
DB_PASSWORD=passdb
```

### 4. Generate App Key & Jalankan Migrasi
```bash
php artisan key:generate
php artisan migrate
```

### 5. Seed Data & Admin
Atur `SEED_ADMIN_EMAIL` dan `SEED_ADMIN_PASSWORD` di `.env` untuk membuat akun admin. Password minimal 12 karakter. `php artisan db:seed` mengisi data kursus dasar, artikel, paket Premium, dan konfigurasi website.

Untuk mengimpor 10 video YouTube per topik, tambahkan `YOUTUBE_API_KEY` ke `.env`. Tanpa API key, seeder tetap mengisi data lokal dan melewati impor video eksternal.

```bash
php artisan db:seed
```

### 6. Install Dependency Frontend
```bash
npm install
npm run dev
```

### 7. Jalankan Server Laravel
```bash
php artisan serve
```

Buka di browser: `http://localhost:8000`

---

## 📝 Catatan

- Pastikan database sudah dibuat sebelum menjalankan migrasi.
- Proyek ini menggunakan Inertia.js agar Laravel & React terhubung tanpa API tambahan.
- Untuk produksi, jalankan:
```bash
npm run build
```

---

## 🧾 Tech Stack

- Laravel (backend)
- React.js (frontend)
- Inertia.js (penghubung Laravel dan React)
- Tailwind CSS (jika digunakan)
- MySQL (database)

---

## 📄 Lisensi

MIT License
