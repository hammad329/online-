document.addEventListener('DOMContentLoaded', function() {
    
    // =================================================================
    // 1. Mobile Menu Toggle
    // =================================================================
    function setupMobileMenu() {
        const menuIcon = document.querySelector('.menu-icon');
        const navLinks = document.querySelector('.nav-links');
        
        if (menuIcon && navLinks) {
            menuIcon.addEventListener('click', () => {
                navLinks.classList.toggle('active');
            });
        }
    }
    
    // =================================================================
    // 2. Language Toggle (اگر آپ نے LTR/RTL CSS شامل کیا ہے)
    // =================================================================
    function setupLanguageToggle() {
        const langToggle = document.getElementById('lang-toggle');
        
        if (langToggle) {
            langToggle.addEventListener('click', () => {
                const body = document.body;
                // Urdu Mode to English Mode
                if (body.classList.contains('urdu-mode')) {
                    body.classList.remove('urdu-mode');
                    body.classList.add('english-mode');
                    body.dir = 'ltr';
                    langToggle.textContent = 'اردو';
                } 
                // English Mode to Urdu Mode
                else {
                    body.classList.remove('english-mode');
                    body.classList.add('urdu-mode');
                    body.dir = 'rtl';
                    langToggle.textContent = 'English';
                }
            });
        }
    }
// =================================================================
    // 9. Site Search Engine Logic
    // =================================================================
    function setupSearchEngine() {
        const searchInput = document.getElementById('site-search');
        const resultsContainer = document.getElementById('search-results');
        
        if (!searchInput || !resultsContainer) return;

        // ایک ورچوئل انڈیکس: تمام صفحات سے اہم مواد
        const searchIndex = [
            // کورسز (courses.html)
            { title: 'ناظرہ قرآن (بنیادی)', category: 'کورسز', url: 'courses.html#nazra', keywords: ['ناظرہ', 'قرآن', 'پڑھنا', 'تلاوت'] },
            { title: 'حفظ و مراجعہ', category: 'کورسز', url: 'courses.html#hifz', keywords: ['حفظ', 'یاد کرنا', 'دہرائی'] },
            { title: 'تجوید کورس (اجازہ)', category: 'کورسز', url: 'courses.html#tajweed', keywords: ['تجوید', 'مخارج', 'اصول', 'اجازہ'] },
            { title: 'بنیادی اسلامی تعلیمات', category: 'کورسز', url: 'courses.html#fiqh', keywords: ['فقہ', 'دعا', 'نماز', 'مسائل'] },
            
            // اساتذہ (teachers.html)
            { title: 'اساتذہ کی پروفائلز', category: 'اساتذہ', url: 'teachers.html', keywords: ['استاد', 'قاری', 'معلمہ', 'ٹیچر'] },
            
            // فیس (pricing.html)
            { title: 'فیس اور پیکیجز', category: 'فیس', url: 'pricing.html', keywords: ['فیس', 'قیمت', 'ماہانہ', 'پیکج'] },
            { title: 'وقت زون کنورٹر', category: 'فیس', url: 'pricing.html#timezone-converter', keywords: ['ٹائم', 'وقت', 'زون', 'کنورٹر'] },
            
            // رابطہ اور سوالات (contact.html)
            { title: 'مفت ٹرائل بُک کریں', category: 'رابطہ', url: 'contact.html', keywords: ['ٹرائل', 'رابطہ', 'فارم', 'بکنگ'] },
            { title: 'سب سے زیادہ پوچھے گئے سوالات (FAQs)', category: 'سوالات', url: 'contact.html#faq', keywords: ['سوال', 'جواب', 'فیس', 'وقت', 'سوالات'] },
        ];

        // تلاش کا فنکشن
        function performSearch(query) {
            const lowQuery = query.toLowerCase();
            const results = searchIndex.filter(item => 
                item.title.toLowerCase().includes(lowQuery) || 
                item.keywords.some(k => k.toLowerCase().includes(lowQuery)) ||
                item.category.toLowerCase().includes(lowQuery)
            );
            return results;
        }

        // نتائج دکھانے کا فنکشن
        function displayResults(results) {
            resultsContainer.innerHTML = '';
            
            if (results.length === 0) {
                resultsContainer.style.display = 'none';
                return;
            }

            resultsContainer.style.display = 'block';

            // کیٹیگری کے لحاظ سے نتائج کو گروپ کریں
            const groupedResults = results.reduce((acc, item) => {
                const category = item.category;
                if (!acc[category]) {
                    acc[category] = [];
                }
                acc[category].push(item);
                return acc;
            }, {});

            // DOM میں نتائج شامل کریں
            for (const category in groupedResults) {
                resultsContainer.innerHTML += `<div class="search-category">${category}</div>`;
                groupedResults[category].forEach(item => {
                    resultsContainer.innerHTML += `<a href="${item.url}">${item.title}</a>`;
                });
            }
        }

        // ان پٹ پر ایونٹ لسنر
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            if (query.length > 1) {
                const results = performSearch(query);
                displayResults(results);
            } else {
                resultsContainer.style.display = 'none';
            }
        });
        
        // جب بھی یوزر کہیں اور کلک کرے تو نتائج کو چھپا دیں
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !resultsContainer.contains(e.target)) {
                resultsContainer.style.display = 'none';
            }
        });
    }

    // Call the function within DOMContentLoaded
    setupSearchEngine(); 
    // ... (باقی تمام فنکشن کالز یہاں ہونی چاہئیں) ...
    // =================================================================
    // 3. Contact Form Feedback (URL سے ?success=1 کو دیکھ کر میسج دکھائیں)
    // =================================================================
    function displayFormFeedback() {
        const urlParams = new URLSearchParams(window.location.search);
        const formMessage = document.getElementById('form-message');
        
        if (!formMessage) return;

        if (urlParams.get('success') === '1') {
            formMessage.style.display = 'block';
            formMessage.classList.add('message-success');
            formMessage.innerHTML = '🎉 **آپ کی درخواست کامیابی سے موصول ہو گئی ہے۔** ہم جلد ہی آپ سے واٹس ایپ پر رابطہ کریں گے۔';
        } else if (urlParams.get('error') === '1') {
            formMessage.style.display = 'block';
            formMessage.classList.add('message-error');
            formMessage.innerHTML = '⚠️ **درخواست بھیجنے میں خرابی!** براہ کرم براہ راست واٹس ایپ پر رابطہ کریں۔';
        }
    }

    // =================================================================
    // 4. FAQ Toggle Logic (Accordion effect)
    // =================================================================
    function setupFaqToggle() {
        const faqQuestions = document.querySelectorAll('.faq-question');

        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const wasActive = question.classList.contains('active');
                
                // پہلے کھلے ہوئے کو بند کریں
                faqQuestions.forEach(q => {
                    q.classList.remove('active');
                    q.nextElementSibling.style.maxHeight = null;
                });

                // اگر یہ پہلے سے کھلا نہیں تھا تو اسے کھولیں
                if (!wasActive) {
                    question.classList.add('active');
                    const answer = question.nextElementSibling;
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        });
    }

    // =================================================================
    // 5. Contact Form Client-Side Validation
    // =================================================================
    function setupFormValidation() {
        const contactForm = document.querySelector('.contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                
                // اہم inputs
                const nameInput = document.getElementById('name');
                const countryInput = document.getElementById('country');
                const whatsappInput = document.getElementById('whatsapp');
                const courseSelect = document.getElementById('course');
                const formMessage = document.getElementById('form-message');
                
                let isValid = true;
                let errorMessage = '';

                // فنکشن جو validation errors کو ہینڈل کرے
                function validateField(inputElement, errorMsg) {
                    if (inputElement.value.trim() === "" || (inputElement.id === 'whatsapp' && inputElement.value.trim().length < 8)) {
                        isValid = false;
                        errorMessage += errorMsg;
                        inputElement.style.border = '2px solid red';
                    } else {
                        inputElement.style.border = '1px solid #ddd';
                    }
                }
                
                // Validation Calls
                validateField(nameInput, "براہ کرم اپنا پورا نام درج کریں۔<br>");
                validateField(countryInput, "براہ کرم ملک کا نام درج کریں۔<br>");
                validateField(whatsappInput, "براہ کرم اپنا صحیح واٹس ایپ نمبر درج کریں۔<br>");

                if (courseSelect.value === "") {
                    isValid = false;
                    errorMessage += "براہ کرم ایک کورس منتخب کریں۔<br>";
                    courseSelect.style.border = '2px solid red';
                } else {
                    courseSelect.style.border = '1px solid #ddd';
                }

                // اگر غلطی ہے تو فارم کو روکیں اور ایرر دکھائیں
                if (!isValid) {
                    e.preventDefault(); 
                    
                    if (formMessage) {
                        formMessage.style.display = 'block';
                        formMessage.classList.remove('message-success');
                        formMessage.classList.add('message-error');
                        formMessage.innerHTML = "❌ **درخواست مکمل نہیں ہے:**<br>" + errorMessage;
                        formMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        }
    }
    
    // =================================================================
    // 6. Auto-fill Teacher Name from URL
    // =================================================================
    function prefillTeacherName() {
        const urlParams = new URLSearchParams(window.location.search);
        const teacherName = urlParams.get('teacher');
        const courseDescriptionInput = document.getElementById('course-description');

        if (teacherName && courseDescriptionInput) {
            let formattedName = '';
            switch(teacherName) {
                case 'Aslam': formattedName = 'قاری محمد اسلم'; break;
                case 'Aisha': formattedName = 'استانی عائشہ طارق'; break;
                case 'Ahmad': formattedName = 'حافظ احمد رضا'; break;
                default: formattedName = '';
            }
            
            if (formattedName) {
                courseDescriptionInput.value = `میں استاد ${formattedName} کے ساتھ ٹرائل سیشن بُک کرنا چاہتا/چاہتی ہوں۔`;
            }
        }
    }

    // =================================================================
    // 7. Timezone Converter Logic
    // =================================================================
    function setupTimezoneConverter() {
        const convertBtn = document.getElementById('convert-btn');
        const academyTimeInput = document.getElementById('academy-time');
        const localTimezoneSelect = document.getElementById('local-timezone');
        const conversionResult = document.getElementById('conversion-result');

        if (convertBtn) {
            convertBtn.addEventListener('click', () => {
                const academyTimeStr = academyTimeInput.value;
                const localTimezone = localTimezoneSelect.value;
                
                if (!academyTimeStr || !localTimezone) {
                    conversionResult.innerHTML = 'براہ کرم اکیڈمی کا وقت اور اپنا ٹائم زون منتخب کریں۔';
                    conversionResult.style.color = '#e53935'; 
                    return;
                }

                const academyTimezone = 'Asia/Karachi'; 
                const date = new Date();
                const [hours, minutes] = academyTimeStr.split(':').map(Number);
                date.setHours(hours - (date.getTimezoneOffset() / 60) + 5, minutes, 0, 0); // PKT offset approx fix

                try {
                    const convertedTime = date.toLocaleTimeString('ur-PK', {
                        hour: '2-digit',
                        minute: '2-digit',
                        timeZone: localTimezone,
                        hour12: true 
                    });

                    const timeZoneAbbr = new Intl.DateTimeFormat('en-US', {
                        timeZone: localTimezone,
                        timeZoneName: 'short'
                    }).format(date).match(/(\w+)$/)[0];

                    conversionResult.innerHTML = `
                        آپ کے مقامی وقت کے مطابق، یہ ${convertedTime} ${timeZoneAbbr} ہوگا۔
                    `;
                    conversionResult.style.color = '#004d40';
                    
                } catch (error) {
                    conversionResult.innerHTML = 'ٹائم زون تبدیل کرنے میں خرابی۔ براہ کرم اپنا انتخاب چیک کریں۔';
                    conversionResult.style.color = '#e53935';
                }
            });
        }
    }

    // =================================================================
    // 8. Cookie Consent Logic
    // =================================================================
    function setupCookieConsent() {
        const cookieBanner = document.getElementById('cookie-banner');
        const acceptCookiesBtn = document.getElementById('accept-cookies');
        const cookieName = 'nu_cookie_accepted'; 

        function getCookie(name) {
            const value = `; ${document.cookie}`;
            const parts = value.split(`; ${name}=`);
            if (parts.length === 2) return parts.pop().split(';').shift();
        }

        if (!getCookie(cookieName)) {
            if (cookieBanner) {
                cookieBanner.style.display = 'flex';
            }
        }

        if (acceptCookiesBtn) {
            acceptCookiesBtn.addEventListener('click', () => {
                const d = new Date();
                d.setTime(d.getTime() + (365*24*60*60*1000));
                const expires = "expires=" + d.toUTCString();
                document.cookie = `${cookieName}=true; ${expires}; path=/; SameSite=Lax`;
                
                if (cookieBanner) {
                    cookieBanner.style.display = 'none';
                }
            });
        }
    }


    // =================================================================
    // تمام فنکشنز کو یہاں کال کریں
    // =================================================================
    setupMobileMenu();
    setupLanguageToggle(); 
    setupFormValidation(); 
    setupCookieConsent();
    
    // Page Specific Calls
    if (document.getElementById('form-message')) { // contact.html
        displayFormFeedback();
        prefillTeacherName();
    }
    
    if (document.querySelector('.faq-section')) { // contact.html یا faq.html
        setupFaqToggle();
    }
    
    if (document.getElementById('timezone-converter')) { // pricing.html
        setupTimezoneConverter();
    }
});