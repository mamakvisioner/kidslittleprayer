# Little Prayer

- index.html : halaman utama
- css/style.css : tampilan
- js/prayers.js : semua teks doa (ubah doa di sini)
- js/app.js : kode aplikasi hasil kompilasi (jangan diedit)
- src/app.jsx : kode sumber React
- images/ : ilustrasi WebP

Setelah mengubah src/app.jsx, kompilasi ulang:
npx esbuild@0.24.0 --loader=jsx --minify-whitespace < src/app.jsx > js/app.js

## PWA
- Upload semua isi folder ke hosting HTTPS (Netlify, Vercel, GitHub Pages).
- Setiap mengubah file, ganti nama CACHE di sw.js agar HP mengambil versi baru.
