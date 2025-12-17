document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    const langToggleBtn = document.getElementById('lang-toggle-btn');

    // ==========================================
    // 1. Language Toggle Logic (اردو / English)
    // ==========================================
    function updateContent(isEnglish) {
        const urduElements = document.querySelectorAll('.urdu-content');
        const englishElements = document.querySelectorAll('.english-content');

        urduElements.forEach(el => el.style.display = isEnglish ? 'none' : '');
        englishElements.forEach(el => el.style.display = isEnglish ? '' : 'none');

        // Direction & Search Inputs
        document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
        document.documentElement.lang = isEnglish ? 'en' : 'ur';
        
        if(langToggleBtn) {
            langToggleBtn.textContent = isEnglish ? 'اردو / Urdu' : 'English / اردو';
        }
    }
// پسندیدہ وقت کے ڈراپ ڈاؤن کے لیے
const timeSelect = document.getElementById('preferred-time');
if (timeSelect) {
    const timeOptions = timeSelect.querySelectorAll('option');
    timeOptions.forEach(option => {
        const urduText = option.querySelector('.urdu-content');
        const englishText = option.querySelector('.english-content');
        if (urduText && englishText) {
            option.textContent = isEnglish ? englishText.textContent : urduText.textContent;
        }
    });
}
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            body.classList.toggle('english-mode');
            const isEnglish = body.classList.contains('english-mode');
            localStorage.setItem('language', isEnglish ? 'english' : 'urdu');
            updateContent(isEnglish);
        });
    }
function updateContent(isEnglish) {
    const searchInput = document.getElementById('site-search');
    
    if (isEnglish) {
        searchInput.placeholder = "Search Teachers, Courses, or FAQs...";
        searchInput.dir = "ltr";
    } else {
        searchInput.placeholder = "اساتذہ، کورسز یا FAQs تلاش کریں...";
        searchInput.dir = "rtl";
    }
    
    // باقی تمام کوڈ جو پہلے سے ہے (urdu-content / english-content چھپانے والا)
}
    // Load Saved Language
    const savedLang = localStorage.getItem('language');
    updateContent(savedLang === 'english');

    // ==========================================
    // 2. Search Engine (Bilingual Support)
    // ==========================================
    const searchIndex = [
        { title_ur: 'ناظرہ قرآن', title_en: 'Nazra Quran', url: 'courses.html#nazra', keywords: ['quran', 'reading', 'ناظرہ'] },
        { title_ur: 'حفظ قرآن', title_en: 'Hifz Quran', url: 'courses.html#hifz', keywords: ['hifz', 'memorization', 'حفظ'] },
        { title_ur: 'فیس پلانز', title_en: 'Pricing Plans', url: 'pricing.html', keywords: ['fee', 'pricing', 'پیسے', 'فیس'] }
    ];

    function setupSearch(inputField, resultsDiv) {
        if (!inputField || !resultsDiv) return;

        inputField.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            resultsDiv.innerHTML = '';
            
            if (query.length < 2) {
                resultsDiv.style.display = 'none';
                return;
            }

            const isEn = body.classList.contains('english-mode');
            const filtered = searchIndex.filter(item => 
                item.title_en.toLowerCase().includes(query) || 
                item.title_ur.includes(query) ||
                item.keywords.some(k => k.includes(query))
            );

            if (filtered.length > 0) {
                resultsDiv.style.display = 'block';
                filtered.forEach(item => {
                    const link = document.createElement('a');
                    link.href = item.url;
                    link.textContent = isEn ? item.title_en : item.title_ur;
                    resultsDiv.appendChild(link);
                });
            } else {
                resultsDiv.style.display = 'none';
            }
        });
    }

    setupSearch(document.getElementById('site-search'), document.getElementById('search-results'));
    setupSearch(document.getElementById('site-search-en'), document.getElementById('search-results'));

    // ==========================================
    // 3. Time Zone Converter
    // ==========================================
    const convertBtn = document.getElementById('convert-btn');
    if (convertBtn) {
        convertBtn.addEventListener('click', () => {
            const timeVal = document.getElementById('academy-time').value;
            const zone = document.getElementById('local-timezone').value;
            const isEn = body.classList.contains('english-mode');
            const resultDisplay = isEn ? document.getElementById('conversion-result-en') : document.getElementById('conversion-result');

            if (!zone) return;

            const [h, m] = timeVal.split(':');
            const date = new Date();
            date.setHours(h, m);

            const options = { hour: '2-digit', minute: '2-digit', timeZone: zone, hour12: true };
            const converted = new Intl.DateTimeFormat('en-US', options).format(date);

            resultDisplay.innerHTML = isEn ? `Local Time: <b>${converted}</b>` : `آپ کا مقامی وقت: <b>${converted}</b>`;
        });
    }
});function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150; // یہ فاصلہ ہے کہ کتنے سکرول پر چیز ظاہر ہو

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
        // اگر آپ چاہتے ہیں کہ دوبارہ سکرول کرنے پر پھر سے اینیمیشن ہو تو نیچے والی لائن لکھیں
        // else { reveals[i].classList.remove("active"); }
    }
}

// جب بھی یوزر سکرول کرے تو یہ فنکشن چلے
window.addEventListener("scroll", reveal);

// پہلی بار پیج لوڈ ہوتے ہی چیک کرنے کے لیے
reveal();