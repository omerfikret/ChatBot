/* ============================================
   ANA SAYFA: Yarış Takvimi + Puan Durumu (Alt Alta)
   ============================================ */

// --- Takım Renkleri (güncel) ---
const teamColors = {
    'Ferrari': '#F11F11',
    'Red Bull Racing': '#001A30',
    'Red Bull': '#001A30',
    'Mercedes-AMG': '#27F4D2',
    'Mercedes': '#27F4D2',
    'McLaren': '#FF8700',
    'Aston Martin': '#229971',
    'Alpine': '#FF85B8',
    'VCARB': '#6692FF',
    'Racing Bulls': '#6692FF',
    'Sauber': '#52E252',
    'Stake': '#52E252',
    'Haas': '#E6002B',
    'Williams': '#00A3E0',
    'default': '#444444'
};

function getTeamColor(teamName) {
    if (!teamName) return teamColors.default;
    const name = teamName.trim();
    for (const [key, color] of Object.entries(teamColors)) {
        if (name.includes(key) || key.includes(name)) {
            return color;
        }
    }
    return teamColors.default;
}

// --- PİST GÖRSELİ EŞLEŞTİRMESİ (circuitId → dosya adı) ---
const imageMap = {
    'silverstone': 'silverstone.avif',
    'monza': 'monza.avif',
    'spa': 'spa.avif',
    'monaco': 'monaco.avif',
    'hungaroring': 'budapest.avif',
    'catalunya': 'barcelona.avif',
    'red_bull_ring': 'redbull.avif',
    'interlagos': 'interlagos.avif',
    'yas_marina': 'abu dhabi.avif',
    'suzuka': 'suzuka.avif',
    'albert_park': 'australia.avif',
    'bahrain': 'bahrain.avif',
    'baku': 'baku.avif',
    'imola': 'imola.avif',
    'miami': 'miami.avif',
    'portimao': 'portimao.avif',
    'zandvoort': 'zandvoort.avif',
    'marina_bay': 'singapore.avif',
    'cota': 'usa.avif',
    'rodriguez': 'mexico.avif',
    'las_vegas': 'las vegas.avif',
    'jeddah': 'jeddah.avif',
    'losail': 'qatar.avif',
    'canadian' : 'canada.avif',
    'chinese' : 'chinese.avif',
};

function getCircuitImage(circuitId, raceName) {
    if (imageMap[circuitId]) return imageMap[circuitId];
    const name = raceName.toLowerCase();
    if (name.includes('british') || name.includes('silverstone')) return 'silverstone.avif';
    if (name.includes('italian') || name.includes('monza')) return 'monza.avif';
    if (name.includes('belgian') || name.includes('spa')) return 'spa.avif';
    if (name.includes('monaco')) return 'monaco.avif';
    if (name.includes('hungarian') || name.includes('hungaroring')) return 'budapest.avif';
    if (name.includes('barcelona') || name.includes('catalunya')) return 'barcelona.avif';
    if (name.includes('austrian') || name.includes('red bull')) return 'redbull.avif';
    if (name.includes('brazilian') || name.includes('interlagos')) return 'brazil.avif';
    if (name.includes('abu dhabi') || name.includes('yas marina')) return 'abu dhabi.avif';
    if (name.includes('japanese') || name.includes('suzuka')) return 'suzuka.avif';
    if (name.includes('australian') || name.includes('albert park')) return 'australia.avif';
    if (name.includes('bahrain')) return 'bahrain.avif';
    if (name.includes('azerbaijan') || name.includes('baku')) return 'baku.avif';
    if (name.includes('emilia') || name.includes('imola')) return 'imola.avif';
    if (name.includes('miami')) return 'miami.avif';
    if (name.includes('portugal') || name.includes('portimao')) return 'portimao.avif';
    if (name.includes('dutch') || name.includes('zandvoort')) return 'zandvoort.avif';
    if (name.includes('singapore') || name.includes('marina bay')) return 'singapore.avif';
    if (name.includes('united') || name.includes('states') || name.includes('americas')) return 'usa.avif';
    if (name.includes('mexico') || name.includes('rodriguez')) return 'mexico.avif';
    if (name.includes('vegas') || name.includes('las vegas')) return 'las vegas.avif';
    if (name.includes('saudi') || name.includes('jeddah')) return 'jeddah.avif';
    if (name.includes('qatar') || name.includes('losail')) return 'qatar.avif';
    if (name.includes('canadian') || name.includes('montreal')) return 'canada.avif';
    if (name.includes('chinese') || name.includes('china')) return 'chinese.avif';
    return 'default.avif';
}

// --- Ana Sayfa ---
async function loadPage1() {
    showLoading(`${selectedYear} sezonu yükleniyor...`);
    try {
        const calendarHTML = await renderRaceCalendar();
        const standingsHTML = await renderStandings();

        DOM.mainContent.innerHTML = `
            <div class="page-header">
                <h1><i class="fas fa-flag-checkered"></i> ${selectedYear} Sezonu</h1>
            </div>
            <div style="background:transparent;backdrop-filter:none;border:none;padding:0;">
                ${calendarHTML}
                ${standingsHTML}
            </div>`;

        setTimeout(startCountdowns, 100);
        setStatus(`${selectedYear} verileri yüklendi`, 'success');
    } catch (e) {
        showError(e.message);
    }
}

// --- SÜRÜCÜ & TAKIM SIRALAMASI (ilk 10 + "Tüm Sıralama") ---
async function renderStandings() {
    try {
        const [drivers, constructors] = await Promise.all([
            fetchStandings(selectedYear, 'driver'),
            fetchStandings(selectedYear, 'constructor')
        ]);

        let html = '';

        // ---- SÜRÜCÜ ----
        if (drivers && drivers.length > 0) {
            html += `<div class="standings-box">`;
            html += `<h2 class="standings-title">SÜRÜCÜ SIRALAMASI</h2>`;

            const top3 = drivers.slice(0, 3);
            const first10 = drivers.slice(0, 10);
            const rest = drivers.slice(10);

            // Podyum
            if (top3.length === 3) {
                html += `<div class="podium-grid">`;
                const podiumOrder = [top3[1], top3[0], top3[2]];
                podiumOrder.forEach((driver) => {
                    const teamName = driver.Constructors?.[0]?.name || '';
                    const color = getTeamColor(teamName);
                    const fullName = `${driver.Driver?.givenName || ''} ${driver.Driver?.familyName || ''}`.trim() || 'Bilinmiyor';
                    const points = driver.points || 0;
                    const countryCode = driver.Driver?.nationality ? driver.Driver.nationality.substring(0, 3).toUpperCase() : '???';

                    html += `
                        <div class="driver-card-podium" style="border-top-color: ${color};">
                            <div class="driver-card-podium-inner">
                                <div class="driver-card-name">${fullName.toUpperCase()}</div>
                                <div class="driver-card-team">${teamName}</div>
                                <div class="driver-card-points">${points}</div>
                                <div class="driver-card-points-label">PUAN</div>
                                <div class="driver-card-country">${countryCode}</div>
                                <div class="driver-card-bottom-line" style="background: ${color};"></div>
                            </div>
                        </div>
                    `;
                });
                html += `</div>`;
            }

            // Liste (4. - 10.)
            if (first10.length > 0) {
                html += `<div class="driver-list" id="driverList">`;
                first10.slice(3).forEach(driver => {
                    const teamName = driver.Constructors?.[0]?.name || '';
                    const color = getTeamColor(teamName);
                    const fullName = `${driver.Driver?.givenName || ''} ${driver.Driver?.familyName || ''}`.trim() || 'Bilinmiyor';
                    const points = driver.points || 0;
                    const pos = driver.position || '-';

                    html += `
                        <div class="driver-card-list" style="border-left-color: ${color};">
                            <span class="driver-list-pos">${String(pos).padStart(2, '0')}</span>
                            <span class="driver-list-name">${fullName}</span>
                            <span class="driver-list-team" style="color: ${color};">${teamName}</span>
                            <span class="driver-list-points">${points}</span>
                            <span class="driver-list-label">puan</span>
                        </div>
                    `;
                });
                html += `</div>`;
            }

            // 11+ gizli
            if (rest.length > 0) {
                html += `<div id="driverRest" style="display:none;" class="driver-list">`;
                rest.forEach(driver => {
                    const teamName = driver.Constructors?.[0]?.name || '';
                    const color = getTeamColor(teamName);
                    const fullName = `${driver.Driver?.givenName || ''} ${driver.Driver?.familyName || ''}`.trim() || 'Bilinmiyor';
                    const points = driver.points || 0;
                    const pos = driver.position || '-';

                    html += `
                        <div class="driver-card-list" style="border-left-color: ${color};">
                            <span class="driver-list-pos">${String(pos).padStart(2, '0')}</span>
                            <span class="driver-list-name">${fullName}</span>
                            <span class="driver-list-team" style="color: ${color};">${teamName}</span>
                            <span class="driver-list-points">${points}</span>
                            <span class="driver-list-label">puan</span>
                        </div>
                    `;
                });
                html += `</div>`;
                html += `<div style="text-align:center;margin-top:1rem;">
                    <button class="sync-btn" onclick="toggleDriverRest()" style="background:transparent;border:1px solid var(--border-red);color:var(--text-secondary);padding:0.4rem 1.8rem;border-radius:30px;cursor:pointer;font-size:0.9rem;">
                        <i class="fas fa-chevron-down"></i> Tüm Sıralama
                    </button>
                </div>`;
            }

            html += `</div>`;
        }

        // ---- TAKIM ----
        if (constructors && constructors.length > 0) {
            html += `<div class="standings-box">`;
            html += `<h2 class="standings-title">TAKIM SIRALAMASI</h2>`;

            const top3 = constructors.slice(0, 3);
            const first10 = constructors.slice(0, 10);
            const rest = constructors.slice(10);

            if (top3.length === 3) {
                html += `<div class="podium-grid">`;
                const podiumOrder = [top3[1], top3[0], top3[2]];
                podiumOrder.forEach((team) => {
                    const teamName = team.Constructor?.name || '';
                    const color = getTeamColor(teamName);
                    const points = team.points || 0;
                    const countryCode = team.Constructor?.nationality ? team.Constructor.nationality.substring(0, 3).toUpperCase() : '???';

                    html += `
                        <div class="driver-card-podium" style="border-top-color: ${color};">
                            <div class="driver-card-podium-inner">
                                <div class="driver-card-name">${teamName.toUpperCase()}</div>
                                <div class="driver-card-team" style="font-size:0.7rem; color:#888;">TAKIM</div>
                                <div class="driver-card-points">${points}</div>
                                <div class="driver-card-points-label">PUAN</div>
                                <div class="driver-card-country">${countryCode}</div>
                                <div class="driver-card-bottom-line" style="background: ${color};"></div>
                            </div>
                        </div>
                    `;
                });
                html += `</div>`;
            }

            if (first10.length > 0) {
                html += `<div class="driver-list" id="constructorList">`;
                first10.slice(3).forEach(team => {
                    const teamName = team.Constructor?.name || '';
                    const color = getTeamColor(teamName);
                    const points = team.points || 0;
                    const pos = team.position || '-';

                    html += `
                        <div class="driver-card-list" style="border-left-color: ${color};">
                            <span class="driver-list-pos">${String(pos).padStart(2, '0')}</span>
                            <span class="driver-list-name">${teamName}</span>
                            <span class="driver-list-team" style="color: ${color};">Takım</span>
                            <span class="driver-list-points">${points}</span>
                            <span class="driver-list-label">puan</span>
                        </div>
                    `;
                });
                html += `</div>`;
            }

            if (rest.length > 0) {
                html += `<div id="constructorRest" style="display:none;" class="driver-list">`;
                rest.forEach(team => {
                    const teamName = team.Constructor?.name || '';
                    const color = getTeamColor(teamName);
                    const points = team.points || 0;
                    const pos = team.position || '-';

                    html += `
                        <div class="driver-card-list" style="border-left-color: ${color};">
                            <span class="driver-list-pos">${String(pos).padStart(2, '0')}</span>
                            <span class="driver-list-name">${teamName}</span>
                            <span class="driver-list-team" style="color: ${color};">Takım</span>
                            <span class="driver-list-points">${points}</span>
                            <span class="driver-list-label">puan</span>
                        </div>
                    `;
                });
                html += `</div>`;
                html += `<div style="text-align:center;margin-top:1rem;">
                    <button class="sync-btn" onclick="toggleConstructorRest()" style="background:transparent;border:1px solid var(--border-red);color:var(--text-secondary);padding:0.4rem 1.8rem;border-radius:30px;cursor:pointer;font-size:0.9rem;">
                        <i class="fas fa-chevron-down"></i> Tüm Sıralama
                    </button>
                </div>`;
            }

            html += `</div>`;
        }

        if (!html) html = '<p style="color:#888;">Henüz sıralama verisi yok.</p>';
        return html;
    } catch (error) {
        console.error('renderStandings Error:', error);
        return `<p style="color:#ff6b6b;">Hata: ${error.message}</p>`;
    }
}

// --- Toggle functions for standings ---
window.toggleDriverRest = function() {
    const rest = document.getElementById('driverRest');
    if (rest) {
        const isHidden = rest.style.display === 'none';
        rest.style.display = isHidden ? 'block' : 'none';
        const btn = document.querySelector('button[onclick="toggleDriverRest()"]');
        if (btn) {
            btn.innerHTML = isHidden ? '<i class="fas fa-chevron-up"></i> Daha Az Göster' : '<i class="fas fa-chevron-down"></i> Tüm Sıralama';
        }
    }
};

window.toggleConstructorRest = function() {
    const rest = document.getElementById('constructorRest');
    if (rest) {
        const isHidden = rest.style.display === 'none';
        rest.style.display = isHidden ? 'block' : 'none';
        const btn = document.querySelector('button[onclick="toggleConstructorRest()"]');
        if (btn) {
            btn.innerHTML = isHidden ? '<i class="fas fa-chevron-up"></i> Daha Az Göster' : '<i class="fas fa-chevron-down"></i> Tüm Sıralama';
        }
    }
};

// --- YARIŞ TAKVİMİ (Next Race etrafında 4+4 göster) ---
async function renderRaceCalendar() {
    try {
        const races = await fetchRaces(selectedYear);
        if (!races || races.length === 0) {
            return '<p style="color:#888;">Bu sezon için yarış takvimi bulunamadı.</p>';
        }

        // Kazananları al
        let resultsData = [];
        try {
            resultsData = await fetchResults(selectedYear);
        } catch (e) {
            console.warn('Sonuçlar yüklenemedi:', e);
        }

        const winnersMap = {};
        if (resultsData && resultsData.length) {
            resultsData.forEach(race => {
                const round = String(race.round);
                const results = race.Results || [];
                const winner = results.find(r => String(r.position) === "1");
                if (winner) {
                    const familyName = winner.Driver?.familyName || '';
                    if (familyName) winnersMap[round] = familyName.toUpperCase();
                }
            });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Next Race'i bul
        let nextRace = null;
        let nextRaceRound = null;
        let nextIndex = -1;
        for (let i = 0; i < races.length; i++) {
            const r = races[i];
            if (r.date) {
                const raceDate = new Date(r.date);
                raceDate.setHours(0, 0, 0, 0);
                if (raceDate >= today) {
                    nextRace = r;
                    nextRaceRound = String(r.round);
                    nextIndex = i;
                    break;
                }
            }
        }

        // Eğer nextRace yoksa (sezon bitmiş), tüm yarışları göster
        let visibleStart = 0;
        let visibleEnd = races.length - 1;
        if (nextIndex !== -1) {
            visibleStart = Math.max(0, nextIndex - 4);
            visibleEnd = Math.min(races.length - 1, nextIndex + 4);
        }

        // --- NEXT RACE KARTI (varsa) ---
        let nextRaceHTML = '';
        if (nextRace) {
            const raceName = nextRace.raceName || 'Grand Prix';
            const country = nextRace.Circuit?.Location?.country || '';
            const circuitName = nextRace.Circuit?.circuitName || '';
            const circuitId = nextRace.Circuit?.circuitId || '';
            const date = nextRace.date ? new Date(nextRace.date) : null;

            const imageFile = getCircuitImage(circuitId, raceName);
            const imagePath = `img/circuits/${imageFile}`;

            const countdownHTML = date ? `<div class="next-race-countdown" data-race-date="${date.toISOString()}">
                <span class="countdown-days">--</span>g
                <span class="countdown-hours">--</span>sa
                <span class="countdown-minutes">--</span>dk
                <span class="countdown-seconds">--</span>sn
            </div>` : '';

            nextRaceHTML = `
                <div class="next-race-card">
                    <div class="next-race-image">
                        <img src="${imagePath}" alt="${raceName}" onerror="this.parentElement.innerHTML='<div style=\\'padding:2rem;color:#666;font-size:0.9rem;\\'><i class=\\'fas fa-image\\'></i> Görsel yok</div>'" />
                    </div>
                    <div class="next-race-info">
                        <div class="next-race-badge">SONRAKİ YARIŞ</div>
                        <div class="next-race-name">${raceName.toUpperCase()}</div>
                        <div class="next-race-circuit">${circuitName} • ${country}</div>
                        <div class="next-race-date">
                            <i class="fas fa-calendar-alt"></i> ${date ? date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'TBA'}
                        </div>
                        ${countdownHTML}
                    </div>
                </div>
            `;
        }

        // --- TAKVİM TABLOSU (sadece visibleStart-visibleEnd arası görünür) ---
        let calendarHTML = `
            <div class="standings-box">
                <h2 class="standings-title">YARIŞ TAKVİMİ</h2>
                <div class="race-table" id="raceTable">
        `;

        races.forEach((r, index) => {
            const round = String(r.round || index + 1);
            const roundFormatted = `R${String(round).padStart(2, '0')}`;
            const date = r.date ? new Date(r.date) : null;
            const dateStr = date ? date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) : 'TBA';
            const winner = winnersMap[round] || '';

            const isFuture = date ? date >= today : false;
            const isNext = (round === nextRaceRound);

            let statusContent = '';
            if (winner && !isFuture) {
                statusContent = `<i class="fas fa-trophy"></i> ${winner}`;
            } else if (isFuture && isNext) {
                statusContent = `<span class="next-badge">SONRAKİ</span>`;
            } else if (isFuture && !isNext) {
                statusContent = `<span class="upcoming-text">Yakında</span>`;
            }

            let countryCode = '???';
            if (r.Circuit?.Location?.country) {
                const raw = r.Circuit.Location.country;
                const map = {
                    'United Kingdom': 'GBR',
                    'United States': 'USA',
                    'United Arab Emirates': 'UAE',
                };
                countryCode = map[raw] || raw.substring(0, 3).toUpperCase();
            }

            // Görünürlük: index visibleStart-visibleEnd arasındaysa göster, yoksa gizle
            const visible = (index >= visibleStart && index <= visibleEnd);
            const hiddenStyle = visible ? '' : 'style="display:none;"';

            calendarHTML += `
                <div class="race-row ${isNext ? 'race-row-next' : ''}" data-round="${round}" data-index="${index}" ${hiddenStyle}>
                    <div class="race-col round">${roundFormatted}</div>
                    <div class="race-col code">
                        <span class="country-code">${countryCode}</span>
                    </div>
                    <div class="race-col name">
                        <div class="race-name">${r.raceName.toUpperCase()}</div>
                        <div class="race-location">${r.circuitName}</div>
                    </div>
                    <div class="race-col date">
                        <i class="fas fa-calendar-alt"></i> ${dateStr}
                    </div>
                    <div class="race-col status">
                        ${statusContent}
                    </div>
                </div>
            `;
        });

        calendarHTML += `
                </div>
        `;

        // Eğer tüm yarışlar görünür durumda değilse (yani visible aralığı tümünü kapsamıyorsa) "Tümünü Göster" butonu ekle
        if (!(visibleStart === 0 && visibleEnd === races.length - 1)) {
            calendarHTML += `
                <div style="text-align:center;margin-top:1rem;">
                    <button class="sync-btn" onclick="toggleRaceRest()" style="background:transparent;border:1px solid var(--border-red);color:var(--text-secondary);padding:0.4rem 1.8rem;border-radius:30px;cursor:pointer;font-size:0.9rem;">
                        <i class="fas fa-chevron-down"></i> Tümünü Göster
                    </button>
                </div>
            `;
        }

        calendarHTML += `
            </div>
            <div id="raceDetailContainer"></div>
        `;

        const finalHTML = nextRaceHTML + calendarHTML;

        // Tıklama olayları
        setTimeout(() => {
            document.querySelectorAll('.race-row').forEach(el => {
                el.addEventListener('click', function() {
                    const round = this.dataset.round;
                    if (round) loadRaceDetailPage(selectedYear, round);
                });
            });
        }, 50);

        // visibleStart ve visibleEnd'i toggle fonksiyonu için globalde sakla
        window._raceVisibleStart = visibleStart;
        window._raceVisibleEnd = visibleEnd;

        return finalHTML;
    } catch (error) {
        console.error('renderRaceCalendar Error:', error);
        return `<p style="color:#ff6b6b;">Takvim yüklenirken hata: ${error.message}</p>`;
    }
}

// --- Toggle for race calendar ---
window.toggleRaceRest = function() {
    const allRows = document.querySelectorAll('#raceTable .race-row');
    const visibleStart = window._raceVisibleStart;
    const visibleEnd = window._raceVisibleEnd;

    // Eğer şu anda gizli olanlar varsa (yani aralık dışındakiler gizliyse) hepsini göster, yoksa aralığa dön
    let hasHidden = false;
    allRows.forEach((row, index) => {
        if (index < visibleStart || index > visibleEnd) {
            if (row.style.display === 'none') hasHidden = true;
        }
    });

    if (hasHidden) {
        // Tümünü göster
        allRows.forEach(row => {
            row.style.display = 'flex';
        });
        const btn = document.querySelector('button[onclick="toggleRaceRest()"]');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-chevron-up"></i> Daha Az Göster';
        }
    } else {
        // Aralığa dön
        allRows.forEach((row, index) => {
            if (index < visibleStart || index > visibleEnd) {
                row.style.display = 'none';
            } else {
                row.style.display = 'flex';
            }
        });
        const btn = document.querySelector('button[onclick="toggleRaceRest()"]');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-chevron-down"></i> Tümünü Göster';
        }
    }
};

// --- GERİ SAYIM ---
function startCountdowns() {
    document.querySelectorAll('.next-race-countdown').forEach(el => {
        const targetDate = new Date(el.dataset.raceDate);
        if (isNaN(targetDate)) return;

        function update() {
            const now = new Date();
            const diff = targetDate - now;

            if (diff <= 0) {
                el.innerHTML = '<span class="countdown-finished">🏁 YARIŞ GÜNÜ!</span>';
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            const pad = n => String(n).padStart(2, '0');

            el.innerHTML = `
                <span class="countdown-days">${pad(days)}</span>g
                <span class="countdown-hours">${pad(hours)}</span>sa
                <span class="countdown-minutes">${pad(minutes)}</span>dk
                <span class="countdown-seconds">${pad(seconds)}</span>sn
            `;
        }

        update();
        setInterval(update, 1000);
    });
}

// Global'e ekle
window.loadPage1 = loadPage1;
window.startCountdowns = startCountdowns;
window.getCircuitImage = getCircuitImage;