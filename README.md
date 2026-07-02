F1LAND -- F1 sezon takibi ve bilgilendirme

F1 ilgimden dolayı yapay zekayla bunu denemek istedim. Sorunlar ve geliştirmeye açık yanları var fakat veri çekme ve tasarım konusunda önceki projelerime nazaran seviye atladım diyebilirim.

---

Sezon ve Veri Takibi: Kullanıcılar üst barda yer alan sezon seçici alanından istedikleri yılı seçebilirler. Seçilen yıla ait tüm istatistikleri (puan durumları, takvimler, kazananlar) API üzerinden anlık olarak çekip arayüzde güncelliyorum.  

Canlı Geri Sayım : Gelecek yarışa ne kadar zaman kaldığını gün, saat, dakika ve saniye bazında hesaplayan, dijital saat arayüzüne sahip canlı bir geri sayım sayacı entegre ettim. Böylece sonraki yarışa ne kadar süre kaldığını kullanıcı görebilecek.  

Podyum ve Sürücü Sıralamaları: Sezonun ilk 3 pilotunu, tasarladığım bir podyum kartı görünümünde (2-1-3 düzeninde) sundum; 4. ve sonraki sürücüleri ise alt kısımda puanlarıyla birlikte liste şeklinde sergiledim.  

Yarış Takvimi ve Durumları: Sezonun tüm yarışlarını kronolojik sırada; pist bilgisi, tarihi ve kazanan pilotuyla birlikte listeledim. Yaklaşan ilk yarışın kullanıcı tarafından kolayca fark edilebilmesi için ona özel bir NEXT rozeti ve arka plan vurgulaması ekledim.  

Tarihçe ve Kurallar Modülü: Formula 1'in tarihini, puanlama sistemini ve teknik kuralları kullanıcıya görsel kartlar eşliğinde aktaran modüller uyguladım.