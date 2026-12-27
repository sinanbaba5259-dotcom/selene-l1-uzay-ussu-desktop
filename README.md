# SELENE-L1 Uzay Üssü — AEGIS Kuantum Gezegen Savunma Kalkanı (Masaüstü Uygulaması)

Dünya ve Ay arasındaki **EML-1 Lagrange** noktasında konumlanan 3D WebGL sinema kalitesindeki uzay üssü, gezegen gözlemevi, gezegenlerarası uzay aracı filosu ve **AEGIS Kuantum Gezegen Savunma Kalkanı Simülatörü**.

## Özellikler
1. **İstasyon & Mimari (7 Modül):** Çift ters-dönüşlü yapay yerçekimi halkaları, biyosfer seraları, 18.4 m altın aynalı kuantum gözlemevi, sıfır-G hangarı, 480 MW He-3 Tokamak reaktörü ve **AEGIS Kalkan Projektör Kuleleri**.
2. **AEGIS Kalkan & Savunma Simülatörü:**
   - Dünya'yı 360° saran **Küresel Altıgen Gezegen Kalkanı** + SELENE-L1 üs kubbesi + kuantum faz röle ışını.
   - Gerçek zamanlı 3D çarpma şok dalgası shader'ı (HDR Anamorphic Bloom destekli).
   - 4 hazır uzaylı saldırı senaryosu: **Keşif İHA Sürüsü**, **Plazma Fırkateyni Kuşatması**, **Leviathan Ana Gemi Süper-Işını** ve **Tam Ölçekli İstila (Kıyamet Testi)**.
   - 480 MW He-3 füzyon güç dağıtımı (Dünya Kalkanı / Üs Kubbesi / CIWS Lazer Bataryası), **4 farklı kalkan harmonik modu**, **EMP Şok Dalgası** ve **Aşırı Yük Doldurma**.
3. **Gezegen Gözlemevi (9 Gök Cismi, 4 Spektral Filtre)** ve **Uzay Aracı Filosu** (`Ares-IX`, `Valkür-V`, `Kuğu-III`).

## Kendi Bilgisayarınızın Masaüstünde Çalıştırma

### Seçenek A — Tek Tıkla Doğrudan Açma (Kurulum Gerektirmez)
- **Windows:** `baslat.bat` dosyasına çift tıklayın (veya doğrudan `renderer/index.html` dosyasını Chrome/Edge ile açın).
- **Linux / macOS:** `./baslat.sh` komutunu çalıştırın.

### Seçenek B — Gerçek Masaüstü Uygulaması (Electron Penceresi)
Bilgisayarınızda Node.js 18+ kuruluysa klasör içinde tek seferlik:
```bash
npm install
npm run electron
```

### Seçenek C — Windows `.exe` / Linux `.AppImage` / macOS `.dmg` Kurulum Dosyası Üretme
Kurulum tamamlandığında masaüstünüze otomatik **SELENE-L1 Uzay Ussu** kısayolu eklenir:
```bash
npm run build:win    # Windows .exe (NSIS kurulum + Masaüstü kısayolu)
npm run build:linux  # Linux .AppImage & .deb
npm run build:mac    # macOS .dmg
```
