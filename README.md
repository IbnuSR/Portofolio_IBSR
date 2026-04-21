# Portofolio - Ibnu Sabilul Rosad

Website portofolio personal dengan tema hijau-hitam, animasi 3D, dan desain modern.

##  Cara Setup

### 1. Upload ke AwardSpace
- Upload semua file ke folder `public_html`
- Pastikan folder `data/` memiliki permission **755** atau **777**

### 2. Konfigurasi
Edit file `backend/config.php`:
- Ganti data pribadi (nama, email, phone)
- Update skill dan proyek
- Ganti link sosial media

### 3. Form Kontak
**Option A - PHP Mail (Default):**
- Pastikan hosting support PHP mail()
- Email akan terkirim ke email yang ada di config.php

**Option B - Formspree (Recommended):**
1. Daftar di https://formspree.io
2. Buat form baru
3. Copy Form ID
4. Update di `backend/config.php` bagian `formspree.endpoint`
5. Ganti action form di `backend/component/contact.php`

### 4. Gambar
Ganti gambar di folder `frontend/images/`:
- `profile.jpg` - Foto profil
- `project1.jpg` - Screenshot proyek 1
- `project2.jpg` - Screenshot proyek 2
- `project3.jpg` - Screenshot proyek 3

## 📁 Struktur Folder
