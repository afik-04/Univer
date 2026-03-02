document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    // Search index — all searchable content on the site
    const searchIndex = [
        { title: "Дар бораи мо / О нас / About Us", section: "#about", keywords: "университет донишгоҳ хоруғ назаршоев бадахшон история миссия about university history mission" },
        { title: "Факултети Математика / Математика / Mathematics", section: "#faculties", keywords: "математика math факультет faculty" },
        { title: "Факултети Таърих ва ҳуқуқ / История и право / History and Law", section: "#faculties", keywords: "таърих история history ҳуқуқ право law факультет faculty" },
        { title: "Факултети Биология / Biology", section: "#faculties", keywords: "биология biology табиат природа памир pamir факультет faculty" },
        { title: "Факултети Забонҳои хориҷӣ / Иностранные языки / Foreign Languages", section: "#faculties", keywords: "забон язы language хориҷӣ иностранны foreign факультет faculty" },
        { title: "Хабарҳо / Новости / News", section: "#news", keywords: "хабар новости news рӯйдод событ event" },
        { title: "Донишҷӯён / Студентам / Students", section: "#students", keywords: "донишҷӯ студент student" },
        { title: "Тақвим / Календарь / Calendar", section: "#students", keywords: "тақвим календарь calendar" },
        { title: "Китобхона / Библиотека / Library", section: "#students", keywords: "китобхона библиотека library китоб книга book" },
        { title: "Стипендия / Scholarships", section: "#students", keywords: "стипендия scholarship грант grant" },
        { title: "Ҷадвали дарсӣ / Расписание / Schedule", section: "#students", keywords: "ҷадвал расписание schedule дарс занят lesson" },
        { title: "Галерея / Gallery", section: "#gallery", keywords: "акс фото gallery photo галерея" },
        { title: "Тамос / Контакты / Contacts", section: "#contacts", keywords: "тамос контакт contact телефон phone email хорог адрес address" },
        { title: "Довталабон / Абитуриентам / Applicants", section: "#applicants", keywords: "довталаб абитуриент applicant поступ apply қабул приём admission" },
        { title: "Курсҳои валюта / Курсы валют / Currency", section: "#stats", keywords: "валюта currency доллар рубль евро dollar euro ruble" },
        { title: "Обу ҳаво / Погода / Weather", section: "#hero", keywords: "обу ҳаво погода weather хоруғ khorog" },
    ];

    // Open search
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchInput.focus();
        });
    }

    // Close search
    if (searchClose) {
        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        });
    }

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchOverlay.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        }
    });

    // Search on input
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase().trim();
            searchResults.innerHTML = '';

            if (query.length < 2) return;

            const results = searchIndex.filter(item => {
                return item.title.toLowerCase().includes(query) ||
                    item.keywords.toLowerCase().includes(query);
            });

            if (results.length === 0) {
                searchResults.innerHTML = '<p class="no-results">Натиҷа ёфт нашуд / Ничего не найдено / No results found</p>';
                return;
            }

            results.forEach(item => {
                const div = document.createElement('a');
                div.href = item.section;
                div.className = 'search-result-item';
                div.innerHTML = `<i data-lucide="arrow-right"></i> ${item.title}`;
                div.addEventListener('click', () => {
                    searchOverlay.classList.remove('active');
                    searchInput.value = '';
                    searchResults.innerHTML = '';
                });
                searchResults.appendChild(div);
            });

            // Re-render Lucide icons for arrows
            lucide.createIcons();
        });
    }
});
