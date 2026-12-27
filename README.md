# SELENE-L1 Uzay Üssü v3.0 — Ultimate Edition (Masaüstü Uygulaması)

Dünya ve Ay arasındaki **EML-1 Lagrange** noktasında konumlanan, gerçek astronomik gezegen ölçeğine sahip 3D WebGL sinema kalitesindeki uzay üssü, **AEGIS 5 Katmanlı Gezegen Savunma Kalkanı**, **1. Şahıs Kokpit & Köprü**, **ARTEMİS-AY Madencilik Üssü**, **Gezegen İniş & Koloni Kurma** ve **ATENA Türkçe Sesli Komuta Subayı**.

## Özellikler (v3.0 Ultimate Edition)
1. **Gerçek Ölçekli Dünya, Ay & 9 Gezegen Gözlemevi:** EML-1'de dev Dünya (`1:3.67` gerçek Ay oranı), kompakt Kuantum Gözlemevi, 1:1 Dünya ölçek referansı ve 9 gezegen yan yana gerçek ölçek dizilimi.
2. **İstasyon İçi 1. Şahıs (FPS / Kokpit) Gezinti Modu:**
   - **Kaptan Köşkü (360° Kupola):** Zırhlı cam köprüden dışarıdaki dev Dünya'yı ve savaşı içeriden izleme.
   - **Alpha Biyosfer Serası (0.85G):** Yeşil hidroponik tünelde `WASD` ile yürüme.
   - **Ares-IX Kokpit (Manuel Uçuş):** `WASD + Q/E + Fare` ile 6 serbestlik dereceli serbest uçuş ve `BOŞLUK` tuşuyla uzaylı gemilerine çift füzyon lazeri ateşleme!
3. **ARTEMİS-AY Yüzey Üssü & He-3 Maden Lojistiği:** Shackleton Krateri'nde 4 jeodezik kubbeli 3D Ay madencilik üssü, Helyum-3 rafinerisi ve SELENE-L1 reaktörünü/kalkanını canlı dolduran otonom kargo mekikleri.
4. **Süper Silahlar, 12x Uydu Ağı & Üs Onarım Robotları:**
   - **HELIOS Güneş Aynası Lazeri:** Güneş ışığını odaklayarak Ana Gemi ve Fırkateyn kalkanlarını eritme.
   - **12x AEGIS Savunma Uydu Çemberi:** Dev Dünya etrafında dönen 12 lazer/kalkan uydusu (`+5.5%/sn` kalkan takviyesi).
   - **5 Katmanlı Otonom Savunma + 5 Saldırı Senaryosu:** AEGIS Kalkanı, 4x CIWS, 6x KALKAN-İHA filosu, GÖK-MIZRAK Raygun ve L1 Çekim Saptırıcısı.
   - **Üs Onarım Robotları & Modül Hasar Sistemi:** Güneş panelleri, dış zırh, kalkan jeneratörü ve kuantum sensör hasar takibi + canlı kaynak kıvılcımlarıyla onarım.
5. **Gezegen Yüzeyine İniş, Rover & Koloni Kurma:** Mars (Valles Marineris), Ay, Titan ve diğer tüm gök cisimlerine atmosfer giriş **Isı Kalkanı plazma efektleriyle** iniş, 6 tekerlekli **Keşif Aracı (Rover)** sürüşü (`WASD` / Otonom) ve kalıcı 3D **Koloni Kubbeleri** kurma.
6. **Güneş Fırtınası (CME) & Uzay Hava Durumu Simülatörü:** Koronal kütle atımı (CME) radyasyon dalgaları, Dünya kutuplarında parlayan 3D **Kutup Auroraları** ve 6x **Asteroit Kuşağı Yağmuru**.
7. **ATENA AI Türkçe Sesli Komuta Subayı:** Web Speech API (`tr-TR`) + canlı köprü altyazı bandı ile gerçek zamanlı Türkçe sesli taktik anonslar.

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
