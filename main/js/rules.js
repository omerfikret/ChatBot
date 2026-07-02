/* ============================================
   KURALLAR SAYFASI (Tarihçe tarzı kartlar)
   ============================================ */

async function loadRules() {
    showLoading('Kurallar sayfası yükleniyor...');
    try {
        const html = renderRules();
        DOM.mainContent.innerHTML = `
            <div class="page-header">
                <h1><i class="fas fa-gavel"></i> Kurallar</h1>
            </div>
            <div class="content-card">
                ${html}
            </div>`;
        setStatus('Kurallar sayfası yüklendi', 'success');
    } catch (e) {
        showError(e.message);
    }
}

function renderRules() {
    const imgBase = './img/';

    const sections = [
        {
            id: '01',
            title: 'Yarış Hafta Sonu Formatı',
            text: `Bir Formula 1 yarış hafta sonu, Cuma günü gerçekleştirilen iki serbest antrenman seansı (FP1 ve FP2) ile başlar. Bu seanslar takımların araç ayarlarını yapması ve veri toplaması için düzenlenir. Cumartesi günü yapılan üçüncü antrenman seansının (FP3) ardından Sıralama Turları (Qualifying) gerçekleştirilir. Üç aşamadan (Q1, Q2, Q3) oluşan bu eliminasyon sisteminde pilotlar, Pazar günkü ana yarışın başlangıç dizilimini (grid) belirlemek için en hızlı tur zamanını kaydetmeye çalışırlar. Sprint formatının uygulandığı özel hafta sonlarında ise takvim değişiklik gösterir; Cuma günü tek bir antrenman seansının ardından ana yarışın sıralama turları yapılır. Cumartesi günü ise "Sprint Shootout" adı verilen kısa bir sıralama seansı ve ardından yaklaşık 100 kilometrelik bir Sprint yarışı düzenlenir.`,
            img: 'yarış.jpg',
            align: 'left'
        },
        {
            id: '02',
            title: 'Puan Sistemi',
            text: `Formula 1 şampiyonasında, Pazar günü düzenlenen ana yarışı ilk 10 sırada tamamlayan pilotlara ve takımlara puan verilir. Yarış birincisi 25 puan alırken, sonraki pozisyonlar sırasıyla 18, 15, 12, 10, 8, 6, 4, 2 ve 1 puan şeklinde dağıtılır. Yarışı ilk 10 pozisyon içerisinde bitiren ve yarışın en hızlı tur zamanını (Fastest Lap) kaydeden pilota ayrıca 1 bonus puan verilir. Cumartesi günleri koşulan Sprint yarışlarında ise sadece ilk 8 sırayı alan sürücüler puan kazanır; birinci 8 puan alırken, sekizinci pilot 1 puan elde edecek şekilde azalan bir puanlama sistemi uygulanır. Sezon sonunda en fazla puanı toplayan pilot Sürücüler Şampiyonu, takım ise Markalar Şampiyonu unvanını alır.`,
            // Resim yerine tablo içeriği
            table: `
                <div class="points-tables-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; width: 100%;">
                    <div>
                        <h4 style="color: var(--f1-red); margin-bottom: 0.5rem; font-size: 0.9rem;">Ana Yarış Puanları</h4>
                        ${tableWrap(`
                            <thead>
                                <tr><th>Pozisyon</th><th>Puan</th></tr>
                            </thead>
                            <tbody>
                                <tr><td>1. Müsabık</td><td>25 Puan</td></tr>
                                <tr><td>2. Müsabık</td><td>18 Puan</td></tr>
                                <tr><td>3. Müsabık</td><td>15 Puan</td></tr>
                                <tr><td>4. - 10. Müsabık</td><td>12, 10, 8, 6, 4, 2, 1 Puan</td></tr>
                                <tr><td style="color:var(--text-secondary);">En Hızlı Tur</td><td>+1 Puan (İlk 10'da ise)</td></tr>
                            </tbody>
                        `)}
                    </div>
                    <div>
                        <h4 style="color: var(--f1-red); margin-bottom: 0.5rem; font-size: 0.9rem;">Sprint Puanları</h4>
                        ${tableWrap(`
                            <thead>
                                <tr><th>Pozisyon</th><th>Puan</th></tr>
                            </thead>
                            <tbody>
                                <tr><td>1. Müsabık</td><td>8 Puan</td></tr>
                                <tr><td>2. Müsabık</td><td>7 Puan</td></tr>
                                <tr><td>3. Müsabık</td><td>6 Puan</td></tr>
                                <tr><td>4. - 8. Müsabık</td><td>5, 4, 3, 2, 1 Puan</td></tr>
                            </tbody>
                        `)}
                    </div>
                </div>
            `,
            align: 'right'
            // img alanı yok, çünkü tablo kullanıyoruz
        },
        {
            id: '03',
            title: 'Güvenlik Araçları (Safety Car & VSC)',
            text: `Pist üstünde meydana gelen kazalar, ağır hava şartları veya temizlenmesi gereken enkazlar nedeniyle güvenli yarış ortamı ortadan kalktığında yarış kontrolü Güvenlik Aracını (Safety Car) piste sürer. Güvenlik Aracı lider sürücünün önüne geçerek tüm araç konvoyunu arkasında toplar ve hızları minimum seviyeye indirir; bu süreçte pist genelinde geçiş yapmak kesinlikle yasaktır ve araçlar arasındaki zaman farkları kapanır. Tehlikenin daha kısa sürede giderilebileceği durumlarda ise Sanal Güvenlik Aracı (Virtual Safety Car - VSC) protokolü devreye sokulur. Bu sistemde piste fiziksel bir araç girmez; ancak tüm pilotlar direksiyon ekranlarında beliren hedef zamana (delta) uymak ve hızlarını anında %30 oranında azaltarak aralarındaki mevcut mesafeyi korumak zorundadır.`,
            img: 'safecar.webp',
            align: 'left'
        },
        {
            id: '04',
            title: 'Lastik Kuralları',
            text: `Formula 1'in resmi lastik tedarikçisi Pirelli, her yarış hafta sonu için kuru zemin koşullarına uygun, sertlik derecelerine göre C1'den C5'e kadar değişen hamurlardan seçilmiş üç farklı kuru zemin lastiğini takımlara tahsis eder; bunlar beyaz renkli Sert (Hard), sarı renkli Orta (Medium) ve kırmızı renkli Yumuşak (Soft) lastiklerdir. Her pilota hafta sonu boyunca kullanması için toplamda 13 set kuru zemin lastiği verilir. Kurallar gereği, yağış olmadığı sürece, her pilot Pazar günkü ana yarışta bu üç hamurdan en az iki farklı lastik tipini (örneğin Medium ve Hard) kullanmak ve en az bir kez pit stop yapmak zorundadır. Pist yüzeyinin ıslanması durumunda takımlar, hafif ıslak zeminler için yeşil yanaklı Geçiş (Intermediate) veya yoğun su birikintileri için mavi yanaklı Yoğun Yağmur (Full Wet) lastiklerine geçiş yaparlar; yağmurlu yarışlarda farklı iki kuru hamur kullanma zorunluluğu uygulanmaz.`,
            img: 'tyre.jpg',
            align: 'right'
        }
    ];

    let html = `<div class="info-grid">`;
    sections.forEach(s => {
        const cardClass = s.align === 'left' ? 'info-card-left' : 'info-card-right';
        html += `
            <div class="info-card ${cardClass}">
                <div class="info-text">
                    <span class="info-number">${s.id}</span>
                    <h3>${s.title}</h3>
                    <p>${s.text}</p>
                </div>
                <div class="info-image">
                    ${s.table ? s.table : `<img src="${imgBase}${s.img}" alt="${s.title}" onerror="this.parentElement.innerHTML='<div style=\\'padding:2rem;color:#666;font-size:0.9rem;text-align:center;\\'><i class=\\'fas fa-image\\' style=\\'font-size:2rem;display:block;margin-bottom:0.5rem;\\'></i> Görsel yok</div>'" />`}
                </div>
            </div>
        `;
    });
    html += `</div>`;
    return html;
}

window.loadRules = loadRules;