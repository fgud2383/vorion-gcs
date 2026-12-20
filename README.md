# Vorion GCS — Mobil İHA Uçuş Havası & Hava Sahası Paneli

**Vorion GCS**, İHA / drone pilotları için geliştirilmiş, telefona kurulabilir (**PWA**) ve sıfır kurulum gerektiren **48 saatlik uçuş uygunluk** uygulamasıdır.

## Özellikler
- **Direkt Uçuş Kararı (Go / No-Go):** Seçtiğin konuma ve kendi uçuş limitlerine göre anlık **`Uçuşa uygun`** veya **`Uçuşa uygun değil`** değerlendirmesi.
- **Çoklu İrtifa Rüzgâr Bantları:** `10 m`, `80 m` ve `120 m` rüzgâr hızı & yönü + ani rüzgâr hamleleri (`Gust`).
- **Canlı Uzay Havası (Kp İndeksi):** NOAA SWPC üzerinden 48 saatlik jeomanyetik fırtına (Kp) tahmini.
- **GNSS Görünür Uydu Modeli:** GPS, GLONASS, Galileo ve BeiDou için konuma ve saate göre ≥10° elevasyondaki görünür uydu hesabı.
- **Kişisel Uçuş Limitleri:** Hazır İHA profilleri (*Mini / Hobi*, *Standart Multirotor*, *Sabit Kanat / Pro*) veya özel limit girişi (tarayıcıda saklanır).
- **48 Saatlik Tahmin Tablosu:** Uygun / Uygun değil filtresi ve satıra dokununca saatlik detay penceresi.
- **Mobil & PWA Desteği:** Telefonun GPS konumunu tek dokunuşla alır; iOS Safari (*Ana Ekrana Ekle*) ve Android Chrome (*Uygulamayı Yükle*) üzerinden yerel uygulama gibi çalışır.
- **SHGM İHA Hızlı Bağlantısı:** Uçuş öncesi resmi hava sahası ve NOTAM kontrolü için hızlı erişim.

## Veri Kaynakları
- **Meteoroloji:** [Open-Meteo API](https://open-meteo.com/) (ücretsiz, API anahtarı gerektirmez)
- **Kp İndeksi:** [NOAA SWPC](https://www.swpc.noaa.gov/)
- **GNSS Uydu Görünürlüğü:** Walker takımyıldızı yörünge modeli (GPS, GLONASS, Galileo, BeiDou)

## Telefonda Kullanım
GitHub Pages üzerinden yayına alındığında tarayıcıdan bağlantıyı açıp:
- **Android (Chrome):** Sağ üst menü → **Uygulamayı yükle** / **Ana ekrana ekle**
- **iOS (Safari):** Paylaş butonu → **Ana Ekrana Ekle**

> ⚠️ **Uyarı:** Bu uygulama bilgi ve ön değerlendirme amaçlıdır, resmi havacılık verisi yerine geçmez. Uçmadan önce SHGM İHA sistemini ve NOTAM'ları kontrol edin. Son karar her zaman pilota aittir.
