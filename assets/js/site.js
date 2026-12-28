(()=>{
"use strict";
const d=document.documentElement;
const langBtn=document.querySelector("[data-lang-toggle]");
const themeBtn=document.querySelector("[data-theme-toggle]");
const menuBtn=document.querySelector("[data-menu-toggle]");
const nav=document.querySelector(".navlinks");
const originalTextNodes=new WeakMap();
const translations={
"Home":"خانه","About":"درباره من","Projects":"پروژه‌ها","Research":"پژوهش","Academy":"آکادمی","Knowledge":"دانش‌نامه","Journey":"مسیر من","Expertise":"حوزه‌های تخصصی","Resources":"منابع","Contact":"ارتباط","HOME":"خانه","ABOUT":"درباره من","PROJECTS":"پروژه‌ها","RESEARCH":"پژوهش","JOURNEY":"مسیر من","EXPERTISE":"حوزه‌های تخصصی","ACADEMY":"آکادمی","KNOWLEDGE":"دانش‌نامه","RESOURCES":"منابع","CONTACT":"ارتباط","NOT FOUND":"یافت نشد",
"PERSONAL BRAND · ACADEMY":"برند شخصی · آکادمی","READ THE FULL STORY ↗":"روایت کامل من ↗","EXPLORE ↗":"مشاهده ↗","EXPLORE":"مشاهده","DETAILS ↗":"جزئیات ↗","REPOSITORY ↗":"مخزن گیت‌هاب ↗","GITHUB ↗":"گیت‌هاب ↗","LINKEDIN ↗":"لینکدین ↗","CONTACT":"ارتباط","ALL PROJECTS":"همه پروژه‌ها","All projects":"همه پروژه‌ها","Open GitHub repository ↗":"مشاهده مخزن در گیت‌هاب ↗","Get in touch ↗":"ارتباط با من ↗","Back to home ↗":"بازگشت به صفحه اصلی ↗","LEARNING RESOURCES ↗":"منابع یادگیری ↗","SOURCE OF TRUTH":"مرجع اصلی اطلاعات","Repository documentation":"مستندات مخزن","PROJECT PROFILE":"معرفی پروژه","LEARNING PATH":"مسیر یادگیری",
"SOFTWARE ENGINEERING":"مهندسی نرم‌افزار","ARTIFICIAL INTELLIGENCE":"هوش مصنوعی","COGNITIVE SCIENCE":"علوم شناختی","SOFTWARE ENGINEERING · AI · COGNITIVE SCIENCE":"مهندسی نرم‌افزار · هوش مصنوعی · علوم شناختی",
"THE PERSON BEHIND THE WORK":"فردی که پشت این فعالیت‌هاست","THE PERSON BEHIND SOROUSHTECHCRAFT":"فردی که SoroushTechCraft را شکل می‌دهد","AREAS OF FOCUS":"حوزه‌های تمرکز","SELECTED BUILDS":"پروژه‌های منتخب","RESEARCH DIRECTION":"مسیر پژوهشی","LEARN AND PRACTICE":"یادگیری و تمرین","CONNECT & COLLABORATE":"ارتباط و همکاری","ENGINEERING PORTFOLIO":"نمونه‌کارهای مهندسی","PRACTICE & DEVELOPMENT":"فعالیت و توسعه","QUESTIONS IN PROGRESS":"پرسش‌های در حال پیگیری","LEARN · PRACTICE · UNDERSTAND":"یاد بگیر · تمرین کن · درک کن","NOTES · EXPLANATIONS · REFERENCES":"یادداشت‌ها · توضیحات · منابع","TRUSTWORTHY STARTING POINTS":"نقطه‌های شروع قابل اعتماد","CURRENT INTERSECTION":"نقطه تلاقی فعلی",
"Software development and AI.":"توسعه نرم‌افزار و هوش مصنوعی.","Software, AI and cognitive science.":"نرم‌افزار، هوش مصنوعی و علوم شناختی.","Projects I am working on.":"پروژه‌هایی که روی آن‌ها کار می‌کنم.","Topics I am exploring.":"موضوعاتی که دنبال می‌کنم.","The Academy.":"آکادمی.","Have a project in mind? Get in touch.":"برای همکاری یا طرح یک پروژه پیام بدهید.",
"Software Engineering":"مهندسی نرم‌افزار","Artificial Intelligence":"هوش مصنوعی","Cognitive Science":"علوم شناختی","Mathematics":"ریاضیات","Python Academy":"آکادمی پایتون","AI Academy":"آکادمی هوش مصنوعی","Mathematics Academy":"آکادمی ریاضیات","Artificial Intelligence Academy":"آکادمی هوش مصنوعی","Python & Software Development":"پایتون و توسعه نرم‌افزار","Mathematical Foundations":"مبانی ریاضی","Web Technologies":"فناوری‌های وب","Programming Notes":"یادداشت‌های برنامه‌نویسی","AI Study Notes":"یادداشت‌های مطالعات هوش مصنوعی","Cognitive Science Notes":"یادداشت‌های علوم شناختی","Learning & cognition":"یادگیری و شناخت","Memory & representation":"حافظه و بازنمایی","Reasoning & decision-making":"استدلال و تصمیم‌گیری","Human–AI interaction":"تعامل انسان و هوش مصنوعی",
"Why this space exists":"چرا این فضا شکل گرفته است","From code to intelligent systems.":"از کدنویسی تا سیستم‌های هوشمند.","From engineering to":"از مهندسی تا","understanding.":"فهم عمیق‌تر.","building and questioning.":"ساختن و پرسیدن.","A journey shaped by":"مسیری شکل‌گرفته از","I build software and tools.":"نرم‌افزار و ابزار می‌سازم.","I keep learning and testing new ideas.":"یاد می‌گیرم و ایده‌های تازه را آزمایش می‌کنم.","Skills are stronger when":"مهارت‌ها زمانی ارزشمندترند که","shown in context.":"در بستر عمل دیده شوند.","Built, tested,":"ساخته‌شده، آزموده‌شده و","built and shared.":"ساخته‌ام و به‌اشتراک گذاشته‌ام.","Good work starts with":"کار خوب با","about technology.":"درباره فناوری گفت‌وگو کنیم.","Build foundations.":"مبانی را بساز.","Then build something real.":"سپس چیزی واقعی خلق کن.","A place to make":"فضایی برای","learning traceable.":"مستندسازی مسیر یادگیری.","Learn from":"از","official documentation and research.":"مستندات رسمی و پژوهش‌ها.",
"A practical engineering mindset, supported by curiosity about intelligent systems and cognition.":"نگاهی عمل‌گرایانه به مهندسی، همراه با کنجکاوی درباره سیستم‌های هوشمند و فرایندهای شناختی.",
"SoroushTechCraft is my independent space for building useful software, documenting what I learn, and turning technical curiosity into practical projects.":"SoroushTechCraft فضای مستقل من برای ساخت نرم‌افزارهای کاربردی، مستندسازی آموخته‌ها و تبدیل کنجکاوی فنی به پروژه‌های عملی است.",
"The work spans software engineering and Python, with a growing learning direction in artificial intelligence and cognitive science. Completed work is distinguished from active development and research interests.":"فعالیت‌هایم مهندسی نرم‌افزار و پایتون را در بر می‌گیرد و مسیر یادگیری‌ام به‌تدریج هوش مصنوعی و علوم شناختی را نیز دنبال می‌کند. کارهای تکمیل‌شده از توسعه فعال و علایق پژوهشی تفکیک می‌شوند.",
"Clear results and honest limits.":"نتایج روشن و بیان صادقانه محدودیت‌ها.","I share the code, how I tested it and what still needs work.":"کد، روش آزمون و بخش‌هایی را که هنوز به کار نیاز دارند به اشتراک می‌گذارم.",
"Different disciplines, one recurring question: how can we understand complex systems and make them more useful?":"رشته‌های گوناگون، با یک پرسش مشترک: چگونه می‌توان سیستم‌های پیچیده را بهتر شناخت و کاربردی‌تر کرد؟",
"Software design, Python development, architecture and developer tools.":"طراحی نرم‌افزار، توسعه با پایتون، معماری و ابزارهای توسعه‌دهندگان.",
"Machine learning foundations and intelligent applications.":"مبانی یادگیری ماشین و کاربردهای هوشمند.",
"Cognition, perception, memory and human–machine interaction.":"شناخت، ادراک، حافظه و تعامل انسان و ماشین.",
"Linear algebra, calculus, probability and statistics.":"جبر خطی، حساب دیفرانسیل و انتگرال، احتمال و آمار.",
"Public repositories with current status and limitations stated clearly.":"مخازن عمومی همراه با بیان شفاف وضعیت فعلی و محدودیت‌ها.",
"Local-first password vault CLI using Argon2id and AES-256-GCM.":"خزانه گذرواژه خط فرمان با رویکرد محلی، مبتنی بر Argon2id و AES-256-GCM.",
"Telegram group bot with moderation, SQLite, audit events and basic flood detection.":"ربات مدیریت گروه تلگرام با ابزارهای نظارت، SQLite، ثبت رویدادها و تشخیص پایه‌ای ارسال انبوه پیام.",
"Advanced Python exercises with problem statements, reference implementations and tests.":"تمرین‌های پیشرفته پایتون همراه با صورت مسئله، پیاده‌سازی مرجع و آزمون‌ها.",
"Telegram downloader foundation with URL validation and size-limited extraction.":"زیرساخت اولیه دانلودر تلگرام با اعتبارسنجی نشانی‌ها و محدودیت حجم دریافت.",
"An evolving learning direction — not a claim of completed publications or validated findings.":"مسیر یادگیری در حال تکامل است؛ این بخش ادعای انتشار مقاله یا دستیابی به یافته‌های تأییدشده ندارد.",
"Learning, memory, representation, reasoning, and the relationship between computational systems and human cognition.":"یادگیری، حافظه، بازنمایی، استدلال و ارتباط میان سیستم‌های محاسباتی و شناخت انسان.",
"Structured learning paths in Python, AI and mathematics. Materials are published progressively.":"مسیرهای یادگیری ساختاریافته در پایتون، هوش مصنوعی و ریاضیات؛ مطالب به‌تدریج منتشر می‌شوند.",
"Programming foundations and advanced engineering challenges.":"مبانی برنامه‌نویسی و چالش‌های پیشرفته مهندسی نرم‌افزار.",
"Mathematics, machine learning and reproducible experiments.":"ریاضیات، یادگیری ماشین و آزمایش‌های بازتولیدپذیر.",
"Linear algebra, calculus, probability and statistics.":"جبر خطی، حسابان، احتمال و آمار.",
"Connect with Soroush Soleimani through GitHub and LinkedIn for engineering, open-source and research conversations.":"از طریق گیت‌هاب و لینکدین برای گفت‌وگوهای مهندسی، متن‌باز و پژوهشی با سروش سلیمانی در ارتباط باشید.",
"Software engineering · AI · Technology.":"مهندسی نرم‌افزار · هوش مصنوعی · فناوری.",
"THE PERSON BEHIND SOROUSHTECHCRAFT":"فردی که SoroushTechCraft را شکل می‌دهد",
"LEARNING IN PUBLIC":"یادگیری در فضای عمومی","CURRENT INTERSECTION":"نقطه تلاقی فعلی","AI × Cognitive Science":"هوش مصنوعی × علوم شناختی",
"An early Telegram downloader foundation for publicly accessible media, with documented limitations.":"زیرساخت اولیه یک دانلودر تلگرام برای رسانه‌های عمومی، همراه با محدودیت‌های مستندشده.",
"An advanced Python exercise collection with reference implementations and tests.":"مجموعه تمرین‌های پیشرفته پایتون با پیاده‌سازی‌های مرجع و آزمون‌ها.",
"A Python Telegram group-management bot with a documented MVP scope.":"ربات مدیریت گروه تلگرام با دامنه مشخص و مستندشده برای نسخه اولیه (MVP).",
"A local-first CLI password vault using authenticated encryption, currently in active development.":"خزانه گذرواژه محلی و خط فرمان با رمزنگاری احرازشده که در حال توسعه فعال است.",
"Overview":"نمای کلی","Important limitations":"محدودیت‌های مهم","Learning method":"روش یادگیری","Implemented commands":"فرمان‌های پیاده‌سازی‌شده","Roadmap, not current features":"قابلیت‌های آینده، نه امکانات فعلی","Implemented capabilities":"قابلیت‌های پیاده‌سازی‌شده","Security boundaries":"مرزها و محدودیت‌های امنیتی","Research interests":"علایق پژوهشی","Curriculum outline":"طرح کلی سرفصل‌ها","CONTENT STATUS":"وضعیت محتوا","Progressively published":"انتشار تدریجی","How each learning path is organized.":"ساختار هر مسیر یادگیری چگونه است؟","Concepts":"مفاهیم","Worked examples":"مثال‌های حل‌شده","Practice":"تمرین","References":"منابع و مراجع",
"Python application development, CLI tools, project structure, testing and documentation.":"توسعه برنامه‌های پایتون، ابزارهای خط فرمان، ساختار پروژه، آزمون‌نویسی و مستندسازی.",
"Maintainability, modular design, version control, debugging and implementation trade-offs.":"نگهداشت‌پذیری، طراحی ماژولار، کنترل نسخه، اشکال‌زدایی و ملاحظات انتخاب روش پیاده‌سازی.",
"Current learning direction: machine learning concepts, model evaluation and applied intelligent systems.":"مسیر فعلی یادگیری: مفاهیم یادگیری ماشین، ارزیابی مدل و سیستم‌های هوشمند کاربردی.",
"Current study interests: learning, memory, perception, reasoning and human–machine interaction.":"علایق مطالعاتی فعلی: یادگیری، حافظه، ادراک، استدلال و تعامل انسان و ماشین.",
"Linear algebra, calculus, probability and statistics as foundations for AI and data work.":"جبر خطی، حسابان، احتمال و آمار به‌عنوان مبانی هوش مصنوعی و تحلیل داده.",
"Static web development, GitHub Pages, HTML, CSS, JavaScript and technical publishing.":"توسعه وب ایستا، گیت‌هاب پیجز، HTML، CSS، جاوااسکریپت و انتشار محتوای فنی.",
"Areas described as current interests or learning directions are not professional certifications, academic degrees or independent research results.":"حوزه‌هایی که به‌عنوان علاقه یا مسیر یادگیری معرفی شده‌اند، به معنای گواهی‌نامه حرفه‌ای، مدرک دانشگاهی یا نتیجه پژوهشی مستقل نیستند.",
"A thematic map of the direction I am developing, not a dated employment or education résumé. Specific milestones will be added only when verified.":"نقشه‌ای موضوعی از مسیری که در حال توسعه آن هستم؛ نه رزومه زمان‌بندی‌شده تحصیلی یا شغلی. نقاط عطف مشخص فقط پس از راستی‌آزمایی اضافه خواهند شد.",
"The connecting theme is understanding how systems work: first by building software, then by exploring the computational ideas behind intelligence, and finally by asking how those ideas relate to human cognition.":"موضوع پیونددهنده این مسیر، فهم سازوکار سیستم‌هاست: ابتدا با ساخت نرم‌افزار، سپس با بررسی ایده‌های محاسباتی پشت هوشمندی و در ادامه با پرسش درباره ارتباط این ایده‌ها با شناخت انسان.",
"Python, problem solving, application development and maintainable project structure.":"پایتون، حل مسئله، توسعه برنامه و ساختار قابل نگهداشت پروژه.",
"Building repositories, documenting decisions, writing tests and learning from implementation constraints.":"ساخت مخازن نرم‌افزاری، مستندسازی تصمیم‌ها، نوشتن آزمون و یادگیری از محدودیت‌های پیاده‌سازی.",
"Developing mathematical and computational foundations for machine learning and intelligent applications.":"تقویت مبانی ریاضی و محاسباتی برای یادگیری ماشین و برنامه‌های هوشمند.",
"Exploring learning, memory, perception and reasoning, and how computational models can help investigate them.":"بررسی یادگیری، حافظه، ادراک و استدلال و اینکه مدل‌های محاسباتی چگونه می‌توانند به مطالعه آن‌ها کمک کنند.",
"This page describes areas of work and study rather than assigning unsupported proficiency scores. Project links provide context for practical experience.":"این صفحه حوزه‌های فعالیت و مطالعه را معرفی می‌کند و از ارائه امتیازهای مهارتیِ بدون پشتوانه خودداری می‌کند. پیوند پروژه‌ها زمینه تجربه عملی را نشان می‌دهد.",
"Downloader is a Python Telegram bot foundation for fetching publicly accessible media from supported platforms. The documented early MVP includes /start and /help, URL host validation, yt-dlp extraction in a worker thread, a download size limit and temporary-file cleanup.":"Downloader زیرساخت یک ربات تلگرام مبتنی بر پایتون برای دریافت رسانه‌های عمومی از بسترهای پشتیبانی‌شده است. نسخه اولیه مستندشده شامل فرمان‌های /start و /help، اعتبارسنجی میزبان نشانی، استخراج با yt-dlp در رشته اجرایی جداگانه، محدودیت حجم دانلود و پاک‌سازی فایل‌های موقت است.",
"Extractor availability varies by platform and changes over time. The README calls for real-world integration testing before any platform is described as fully supported. Private, login-gated, DRM-protected or access-restricted content is out of scope.":"دسترس‌پذیری استخراج‌کننده‌ها بسته به بستر متفاوت است و در گذر زمان تغییر می‌کند. طبق README، پیش از معرفی هر بستر به‌عنوان کاملاً پشتیبانی‌شده، آزمون یکپارچه‌سازی در شرایط واقعی لازم است. محتوای خصوصی، نیازمند ورود، محافظت‌شده با DRM یا دارای محدودیت دسترسی خارج از دامنه پروژه است.",
"Use the project only for content you own or are authorized to download, and respect copyright, privacy and platform terms.":"از این پروژه فقط برای محتوایی استفاده کنید که مالک آن هستید یا مجوز دریافتش را دارید؛ حقوق نشر، حریم خصوصی و شرایط استفاده بسترها را رعایت کنید.",
"Implementation details, installation steps, tests, security notes and current limitations are maintained in the project repository.":"جزئیات پیاده‌سازی، مراحل نصب، آزمون‌ها، نکات امنیتی و محدودیت‌های فعلی در مخزن پروژه نگهداری می‌شوند.",
"The repository describes a planned curriculum of 300 advanced-to-research-oriented Python challenges. At the time its README was checked, 23 challenges were published; a challenge is counted only when its statement, implementation and tests are present.":"در مخزن، برنامه‌ای برای تدوین ۳۰۰ چالش پایتون از سطح پیشرفته تا پژوهش‌محور تعریف شده است. هنگام بررسی README، تعداد ۲۳ چالش منتشر شده بود؛ هر چالش فقط زمانی منتشرشده محسوب می‌شود که صورت مسئله، پیاده‌سازی و آزمون‌های آن موجود باشند.",
"Understand the contract and assumptions.":"قرارداد مسئله و فرض‌های آن را درک کنید.","Identify edge cases and invariants.":"حالت‌های مرزی و ناورداها را شناسایی کنید.","Compare alternative designs.":"طراحی‌های جایگزین را مقایسه کنید.","Implement, test and inspect complexity.":"پیاده‌سازی کنید، آزمون بگیرید و پیچیدگی را بررسی کنید.","Document limitations and trade-offs.":"محدودیت‌ها و بده‌بستان‌های طراحی را مستند کنید.",
"The repository catalog is the authoritative source for the current challenge count and materials.":"فهرست مخزن، مرجع معتبر تعداد فعلی چالش‌ها و محتوای منتشرشده است.",
"Sentinel is a Python bot for managing Telegram groups. The current MVP includes Telegram polling, permission-checked moderation commands, SQLite, warnings, audit events, a basic flood detector, Docker and CI.":"Sentinel رباتی مبتنی بر پایتون برای مدیریت گروه‌های تلگرام است. نسخه اولیه فعلی شامل دریافت به‌روزرسانی‌ها از طریق polling، فرمان‌های مدیریتی با کنترل سطح دسترسی، SQLite، اخطارها، رویدادهای ثبت ممیزی، تشخیص پایه‌ای ارسال انبوه پیام، Docker و CI است.",
"AI assistance, CAPTCHA, dashboard, plugins and advanced automation are roadmap items. They are not represented here as implemented functionality.":"دستیار هوش مصنوعی، CAPTCHA، داشبورد، افزونه‌ها و خودکارسازی پیشرفته در نقشه راه قرار دارند و در اینجا به‌عنوان قابلیت پیاده‌سازی‌شده معرفی نمی‌شوند.",
"Vault is a local-first password vault built around authenticated encryption and a transparent security model. The documented release is version 0.2.0 and remains in active development.":"Vault خزانه‌ای محلی برای گذرواژه‌هاست که بر رمزنگاری احرازشده و مدل امنیتی شفاف تکیه دارد. نسخه مستندشده آن ۰٫۲٫۰ است و توسعه آن همچنان ادامه دارد.",
"AES-256-GCM authenticated encryption.":"رمزنگاری احرازشده AES-256-GCM.","Argon2id key derivation with a per-vault random salt.":"استخراج کلید با Argon2id و نمک تصادفی اختصاصی هر خزانه.","Encrypted local vault files and backup/restore.":"فایل‌های رمزنگاری‌شده محلی خزانه و پشتیبان‌گیری/بازیابی.","Entry creation, listing, search and deletion.":"ایجاد، نمایش، جست‌وجو و حذف ورودی‌ها.","Password/passphrase generation and RFC 6238 TOTP.":"تولید گذرواژه/عبارت عبور و TOTP مطابق RFC 6238.","CLI interface and automated tests.":"رابط خط فرمان و آزمون‌های خودکار.",
"The repository states that the project has not undergone an independent security audit. It does not protect against endpoint compromise, malware, keyloggers, memory inspection or physical access to an unlocked device. It should not be the sole store for irreplaceable credentials.":"طبق اعلام مخزن، این پروژه هنوز ممیزی امنیتی مستقل را پشت سر نگذاشته است. در برابر نفوذ به دستگاه، بدافزار، ثبت‌کننده کلیدها، بررسی حافظه یا دسترسی فیزیکی به دستگاهِ بازشده محافظت کامل ایجاد نمی‌کند. نباید تنها محل نگهداری اطلاعات ورود غیرقابل‌جایگزین باشد.",
"This page records current study interests and questions. It does not claim completed experiments, peer-reviewed publications or academic appointments.":"این صفحه علایق مطالعاتی و پرسش‌های فعلی را ثبت می‌کند و ادعایی درباره آزمایش‌های تکمیل‌شده، مقالات داوری‌شده یا سمت دانشگاهی ندارد.",
"Exploring how computational models of intelligence relate to human learning, memory, perception and reasoning.":"بررسی ارتباط مدل‌های محاسباتی هوشمندی با یادگیری، حافظه، ادراک و استدلال انسان.",
"The current direction is foundational: strengthen mathematics and programming, study peer-reviewed literature, reproduce small experiments, and document methods and limitations.":"مسیر فعلی بر تقویت مبانی متمرکز است: ریاضیات و برنامه‌نویسی را عمیق‌تر بیاموزم، ادبیات علمی داوری‌شده را مطالعه کنم، آزمایش‌های کوچک را بازتولید کنم و روش‌ها و محدودیت‌ها را مستند سازم.",
"How do people and computational systems acquire, retain and use information?":"انسان‌ها و سیستم‌های محاسباتی چگونه اطلاعات را کسب، نگهداری و استفاده می‌کنند؟",
"How are information, concepts and internal representations structured?":"اطلاعات، مفاهیم و بازنمایی‌های درونی چگونه سازمان‌دهی می‌شوند؟",
"What can computational models explain about reasoning and decisions?":"مدل‌های محاسباتی چه جنبه‌هایی از استدلال و تصمیم‌گیری را توضیح می‌دهند؟",
"How should intelligent systems communicate with and support people?":"سیستم‌های هوشمند چگونه باید با انسان ارتباط برقرار کنند و از او پشتیبانی کنند؟",
"No publications or completed research projects are listed here yet. This section will be updated when verifiable work is ready to share.":"در حال حاضر مقاله یا پروژه پژوهشی تکمیل‌شده‌ای در این بخش فهرست نشده است. پس از آماده‌شدن کار قابل راستی‌آزمایی، این بخش به‌روزرسانی خواهد شد.",
"The Academy organizes learning into connected paths. Materials are being developed progressively; each path states what is available and what remains a roadmap.":"آکادمی فرایند یادگیری را در مسیرهای مرتبط سازمان‌دهی می‌کند. محتوا به‌تدریج آماده می‌شود و در هر مسیر، مطالب در دسترس از موارد موجود در نقشه راه تفکیک شده‌اند.",
"Linear algebra, calculus, probability, statistics and discrete mathematics.":"جبر خطی، حسابان، احتمال، آمار و ریاضیات گسسته.",
"Definitions, intuition and formal explanations.":"تعریف‌ها، شهود و توضیح‌های دقیق و رسمی.","Step-by-step examples and implementation.":"مثال‌های گام‌به‌گام و پیاده‌سازی.","Exercises, edge cases and self-checks.":"تمرین‌ها، حالت‌های مرزی و خودارزیابی.","Books, papers and official documentation.":"کتاب‌ها، مقاله‌ها و مستندات رسمی.",
"This is an evolving educational platform, not a claim that every course, lesson, quiz or student account is already available.":"این یک بستر آموزشی در حال توسعه است؛ نه ادعایی مبنی بر آماده‌بودن همه دوره‌ها، درس‌ها، آزمون‌ها یا حساب‌های کاربری دانشجویان.",
"A structured path from Python fundamentals to software engineering practice and advanced challenges.":"مسیری ساختاریافته از مبانی پایتون تا تمرین مهندسی نرم‌افزار و چالش‌های پیشرفته.",
"01 · Setup & first program":"۰۱ · راه‌اندازی و نخستین برنامه","02 · Variables, types & expressions":"۰۲ · متغیرها، نوع‌ها و عبارت‌ها","03 · Control flow & functions":"۰۳ · جریان کنترل و تابع‌ها","04 · Collections & data structures":"۰۴ · مجموعه‌ها و ساختمان‌های داده","05 · Files, exceptions & modules":"۰۵ · فایل‌ها، استثناها و ماژول‌ها","06 · Object-oriented programming":"۰۶ · برنامه‌نویسی شیءگرا","07 · Testing, debugging & tooling":"۰۷ · آزمون‌نویسی، اشکال‌زدایی و ابزارها","08 · Algorithms & complexity":"۰۸ · الگوریتم‌ها و پیچیدگی","09 · Concurrency & asynchronous programming":"۰۹ · هم‌روندی و برنامه‌نویسی ناهمگام","10 · Architecture & practical projects":"۱۰ · معماری و پروژه‌های عملی",
"A foundation-first route into machine learning, intelligent systems and reproducible experimentation.":"مسیری مبتنی بر مبانی برای ورود به یادگیری ماشین، سیستم‌های هوشمند و آزمایش‌های بازتولیدپذیر.",
"01 · What is artificial intelligence?":"۰۱ · هوش مصنوعی چیست؟","02 · Python for data and experiments":"۰۲ · پایتون برای داده و آزمایش","03 · Linear algebra for machine learning":"۰۳ · جبر خطی برای یادگیری ماشین","04 · Probability and statistics":"۰۴ · احتمال و آمار","05 · Data preparation and evaluation":"۰۵ · آماده‌سازی و ارزیابی داده","06 · Supervised learning":"۰۶ · یادگیری نظارت‌شده","07 · Unsupervised learning":"۰۷ · یادگیری بدون نظارت","08 · Neural networks and deep learning":"۰۸ · شبکه‌های عصبی و یادگیری عمیق","09 · Reproducible experiments":"۰۹ · آزمایش‌های بازتولیدپذیر","10 · Reading and reproducing papers":"۱۰ · مطالعه و بازتولید مقاله‌ها",
"Mathematical foundations that support software, data analysis and artificial intelligence.":"مبانی ریاضی پشتیبان مهندسی نرم‌افزار، تحلیل داده و هوش مصنوعی.",
"01 · Logic, sets and notation":"۰۱ · منطق، مجموعه‌ها و نمادگذاری","02 · Linear algebra and matrices":"۰۲ · جبر خطی و ماتریس‌ها","03 · Vectors, transformations and eigenvalues":"۰۳ · بردارها، تبدیل‌ها و مقادیر ویژه","04 · Differential and integral calculus":"۰۴ · حساب دیفرانسیل و انتگرال","05 · Probability theory":"۰۵ · نظریه احتمال","06 · Descriptive and inferential statistics":"۰۶ · آمار توصیفی و استنباطی","07 · Discrete mathematics":"۰۷ · ریاضیات گسسته","08 · Optimization foundations":"۰۸ · مبانی بهینه‌سازی",
"This outline is a curriculum plan. Lesson pages and interactive exercises will be published as each module is prepared and checked.":"این فهرست، طرح کلی برنامه درسی است. صفحه درس‌ها و تمرین‌های تعاملی پس از آماده‌سازی و بازبینی هر بخش منتشر خواهند شد.",
"This is a study roadmap, not a published certification course. Detailed lessons, code notebooks and experiments will be added after review.":"این صفحه نقشه راه مطالعاتی است، نه یک دوره دارای گواهی منتشرشده. درس‌های تفصیلی، دفترچه‌های کدنویسی و آزمایش‌ها پس از بازبینی اضافه خواهند شد.",
"This mathematics sequence is a curriculum outline. Individual lessons and worked solutions will be released progressively.":"این توالی ریاضی طرح کلی برنامه درسی است. درس‌های مستقل و پاسخ‌های تشریحی به‌تدریج منتشر خواهند شد.",
"Technical explanations, study notes, implementation walkthroughs and reading notes will be collected here. Only published material is linked as an article.":"توضیحات فنی، یادداشت‌های مطالعاتی، راهنمای پیاده‌سازی و یادداشت‌های مطالعه منابع در این بخش گردآوری می‌شوند. فقط مطالب منتشرشده به‌صورت مقاله پیوند داده خواهند شد.",
"The Knowledge Hub structure is ready. Individual articles will be added after technical accuracy, references and examples are reviewed.":"ساختار دانش‌نامه آماده است. مقاله‌ها پس از بررسی دقت فنی، منابع و مثال‌ها به‌تدریج اضافه می‌شوند.",
"A starting collection of official documentation and established research discovery tools. Check dates and version compatibility.":"مجموعه‌ای برای شروع، شامل مستندات رسمی و ابزارهای معتبر جست‌وجوی منابع پژوهشی. تاریخ انتشار و سازگاری نسخه‌ها را بررسی کنید.",
"Software & Python":"نرم‌افزار و پایتون","AI & Scientific Computing":"هوش مصنوعی و محاسبات علمی","Research discovery":"جست‌وجوی منابع پژوهشی","Official Python language and standard-library documentation.":"مستندات رسمی زبان پایتون و کتابخانه استاندارد آن.","Repositories, Git workflows, Pages and Actions documentation.":"مستندات مخازن، گردش‌کارهای Git، سرویس Pages و Actions.","Reference for HTML, CSS and JavaScript.":"مرجع HTML، CSS و JavaScript.","Official documentation for numerical computing with Python.":"مستندات رسمی محاسبات عددی با پایتون.","User guide and API reference for machine learning.":"راهنمای کاربر و مرجع API یادگیری ماشین.","Official tutorials and API documentation.":"آموزش‌ها و مستندات رسمی API.","Search bibliographic metadata and DOI records.":"جست‌وجوی فراداده کتاب‌شناختی و شناسه‌های DOI.","Directory of Open Access Journals.":"فهرست مجلات دسترسی آزاد.","Preprints in mathematics and computer science; preprints are not necessarily peer reviewed.":"پیش‌چاپ‌های ریاضیات و علوم رایانه؛ پیش‌چاپ‌ها لزوماً داوری همتا نشده‌اند.",
"For software engineering, open-source collaboration, AI learning, cognitive science or thoughtful technical discussions.":"برای همکاری در مهندسی نرم‌افزار و پروژه‌های متن‌باز، یادگیری هوش مصنوعی، علوم شناختی یا گفت‌وگوهای فنی عمیق.",
"Explore public repositories, source code, issues and project documentation.":"مخازن عمومی، کد منبع، مسائل ثبت‌شده و مستندات پروژه‌ها را ببینید.","Professional profile and networking.":"نمایه حرفه‌ای و ارتباطات کاری.",
"The page may have moved or the address may be incorrect.":"ممکن است صفحه جابه‌جا شده باشد یا نشانی واردشده نادرست باشد.",
"ACTIVE DEVELOPMENT · v0.2.0":"در حال توسعه فعال · نسخه ۰٫۲٫۰","ACTIVE DEVELOPMENT":"در حال توسعه فعال","EARLY MVP":"نسخه اولیه","EARLY MVP / FOUNDATION":"نسخه اولیه / زیرساخت","MVP":"نسخه اولیه (MVP)","23 PUBLISHED · 300 PLANNED":"۲۳ چالش منتشرشده · ۳۰۰ چالش برنامه‌ریزی‌شده","MVP · AI/CAPTCHA NOT IMPLEMENTED":"نسخه اولیه · هوش مصنوعی و CAPTCHA هنوز پیاده‌سازی نشده‌اند",
"FOUNDATIONS":"مبانی","CORE":"هسته اصلی","ENGINEERING":"مهندسی","ADVANCED":"پیشرفته","MATHEMATICS":"ریاضیات","MACHINE LEARNING":"یادگیری ماشین","RESEARCH":"پژوهش","AI APPLICATIONS":"کاربردهای هوش مصنوعی",

"Why this space exists":"چرا این فضا شکل گرفته است","SoroushTechCraft is an independent technology brand and a public record of building, learning and sharing. It brings together software projects, technical documentation, educational material and an evolving research direction.":"SoroushTechCraft برند مستقل فناوری و بستری عمومی برای ثبت فرایند ساختن، یادگیری و به‌اشتراک‌گذاری است. این مجموعه پروژه‌های نرم‌افزاری، مستندات فنی، محتوای آموزشی و مسیر پژوهشی در حال تکامل را کنار هم قرار می‌دهد.",
"I value clear reasoning, careful implementation and honest reporting. A prototype is described as a prototype; an active project is not presented as a finished product; an interest is not presented as a publication.":"برای استدلال روشن، پیاده‌سازی دقیق و گزارش صادقانه ارزش قائلم. نمونه اولیه را نمونه اولیه معرفی می‌کنم؛ پروژه در حال توسعه را محصول نهایی نمی‌نامم و علاقه مطالعاتی را به‌جای مقاله منتشرشده جا نمی‌زنم.",
"WORKING PRINCIPLE":"اصل کاری","PRINCIPLES":"اصول","How I approach the work.":"رویکرد من به انجام کار","A few principles guide the way projects and learning materials are presented.":"چند اصل، شیوه معرفی پروژه‌ها و محتوای آموزشی را هدایت می‌کنند.",
"Make ideas tangible":"ایده‌ها را به واقعیت تبدیل کن","Turn concepts into tools, prototypes and working systems.":"مفاهیم را به ابزار، نمونه اولیه و سیستم‌های قابل اجرا تبدیل کن.",
"Ask better questions":"پرسش‌های دقیق‌تری مطرح کن","Look beneath interfaces into the principles that shape systems.":"فراتر از رابط‌ها برو و اصول شکل‌دهنده سیستم‌ها را بررسی کن.",
"Share the process":"فرایند را به اشتراک بگذار","Document decisions, trade-offs and lessons learned.":"تصمیم‌ها، ملاحظات طراحی و آموخته‌ها را مستند کن.",
"Respect limitations":"به محدودیت‌ها احترام بگذار","Prefer reproducible evidence to inflated claims.":"شواهد بازتولیدپذیر را به ادعاهای اغراق‌آمیز ترجیح بده.",
"Professional and academic record":"سوابق حرفه‌ای و دانشگاهی","Detailed education credentials, employment history, certifications and publication records will be added only when exact names, dates and supporting evidence are confirmed.":"جزئیات تحصیلات، سوابق شغلی، گواهی‌نامه‌ها و مقاله‌ها فقط پس از تأیید نام دقیق، تاریخ‌ها و مدارک پشتیبان اضافه خواهند شد.",
"EXPLORE THE LEARNING JOURNEY ↗":"مشاهده مسیر یادگیری ↗",
"From code to intelligent systems.":"از کدنویسی تا سیستم‌های هوشمند.","The connecting theme is understanding how systems work: first by building software, then by exploring the computational ideas behind intelligence, and finally by asking how those ideas relate to human cognition.":"محور پیونددهنده این مسیر، شناخت سازوکار سیستم‌هاست: ابتدا با ساخت نرم‌افزار، سپس با بررسی ایده‌های محاسباتی پشت هوشمندی و در نهایت با پرسش درباره ارتباط آن ایده‌ها با شناخت انسان.",
"Software foundations":"مبانی نرم‌افزار","Engineering practice":"تجربه مهندسی","Developing mathematical and computational foundations for machine learning and intelligent applications.":"تقویت مبانی ریاضی و محاسباتی برای یادگیری ماشین و برنامه‌های هوشمند.",
"Skills are stronger when":"مهارت‌ها زمانی ارزشمندترند که","This page describes areas of work and study rather than assigning unsupported proficiency scores. Project links provide context for practical experience.":"این صفحه حوزه‌های فعالیت و مطالعه را معرفی می‌کند و از ارائه امتیاز مهارتیِ بدون پشتوانه خودداری می‌کند. پیوند پروژه‌ها زمینه تجربه عملی را نشان می‌دهد.",
"Python application development, CLI tools, project structure, testing and documentation.":"توسعه برنامه‌های پایتون، ابزارهای خط فرمان، ساختار پروژه، آزمون‌نویسی و مستندسازی.",
"Maintainability, modular design, version control, debugging and implementation trade-offs.":"نگهداشت‌پذیری، طراحی ماژولار، کنترل نسخه، اشکال‌زدایی و ملاحظات انتخاب روش پیاده‌سازی.",
"Current learning direction: machine learning concepts, model evaluation and applied intelligent systems.":"مسیر یادگیری فعلی: مفاهیم یادگیری ماشین، ارزیابی مدل و سیستم‌های هوشمند کاربردی.",
"Current study interests: learning, memory, perception, reasoning and human–machine interaction.":"علایق مطالعاتی فعلی: یادگیری، حافظه، ادراک، استدلال و تعامل انسان و ماشین.",
"Linear algebra, calculus, probability and statistics as foundations for AI and data work.":"جبر خطی، حسابان، احتمال و آمار به‌عنوان مبانی هوش مصنوعی و تحلیل داده.",
"Static web development, GitHub Pages, HTML, CSS, JavaScript and technical publishing.":"توسعه وب ایستا، GitHub Pages، HTML، CSS، JavaScript و انتشار محتوای فنی.",
"Areas described as current interests or learning directions are not professional certifications, academic degrees or independent research results.":"حوزه‌های معرفی‌شده به‌عنوان علایق فعلی یا مسیر یادگیری، گواهی‌نامه حرفه‌ای، مدرک دانشگاهی یا نتیجه پژوهشی مستقل محسوب نمی‌شوند.",
"This page records current study interests and questions. It does not claim completed experiments, peer-reviewed publications or academic appointments.":"این صفحه علایق مطالعاتی و پرسش‌های فعلی را ثبت می‌کند و ادعایی درباره آزمایش‌های تکمیل‌شده، مقاله‌های داوری‌شده یا سمت دانشگاهی ندارد.",
"Exploring how computational models of intelligence relate to human learning, memory, perception and reasoning.":"بررسی ارتباط مدل‌های محاسباتی هوشمندی با یادگیری، حافظه، ادراک و استدلال انسان.",
"The current direction is foundational: strengthen mathematics and programming, study peer-reviewed literature, reproduce small experiments, and document methods and limitations.":"مسیر فعلی بر تقویت مبانی متمرکز است: ریاضیات و برنامه‌نویسی را عمیق‌تر بیاموزم، منابع علمی داوری‌شده را مطالعه کنم، آزمایش‌های کوچک را بازتولید کنم و روش‌ها و محدودیت‌ها را مستند سازم.",
"How do people and computational systems acquire, retain and use information?":"انسان‌ها و سیستم‌های محاسباتی چگونه اطلاعات را کسب، نگهداری و استفاده می‌کنند؟",
"How are information, concepts and internal representations structured?":"اطلاعات، مفاهیم و بازنمایی‌های درونی چگونه سازمان‌دهی می‌شوند؟",
"What can computational models explain about reasoning and decisions?":"مدل‌های محاسباتی چه جنبه‌هایی از استدلال و تصمیم‌گیری را توضیح می‌دهند؟",
"How should intelligent systems communicate with and support people?":"سیستم‌های هوشمند چگونه باید با انسان ارتباط برقرار کنند و از او پشتیبانی کنند؟",
"No publications or completed research projects are listed here yet. This section will be updated when verifiable work is ready to share.":"در حال حاضر مقاله یا پروژه پژوهشی تکمیل‌شده‌ای در این بخش فهرست نشده است. پس از آماده‌شدن کار قابل راستی‌آزمایی، این بخش به‌روزرسانی خواهد شد.",
"LEARNING IN PUBLIC":"یادگیری در فضای عمومی","PRACTICE & DEVELOPMENT":"فعالیت و توسعه","QUESTIONS IN PROGRESS":"پرسش‌های در حال پیگیری","THE PERSON BEHIND SOROUSHTECHCRAFT":"فردی که SoroushTechCraft را شکل می‌دهد",
"Local-first password vault CLI with Argon2id, AES-256-GCM, encrypted backup/restore, TOTP and tests.":"خزانه گذرواژه محلی و خط فرمان با Argon2id، رمزنگاری AES-256-GCM، پشتیبان‌گیری و بازیابی رمزنگاری‌شده، TOTP و آزمون‌های خودکار.",
"Telegram moderation bot with polling, permission-checked commands, SQLite, warnings, audit events and basic flood detection.":"ربات مدیریت و نظارت گروه تلگرام با polling، فرمان‌های دارای کنترل دسترسی، SQLite، اخطار، ثبت رویدادهای ممیزی و تشخیص پایه‌ای ارسال انبوه پیام.",
"Advanced Python exercises with problem statements, reference implementations and tests.":"تمرین‌های پیشرفته پایتون همراه با صورت مسئله، پیاده‌سازی مرجع و آزمون.",
"Telegram bot foundation with URL validation, size-limited extraction, tests and temporary-file cleanup.":"زیرساخت ربات تلگرام با اعتبارسنجی نشانی، استخراج محدودشده از نظر حجم، آزمون و پاک‌سازی فایل‌های موقت.",
"01 / BUILD":"۰۱ / ساختن","02 / REASON":"۰۲ / استدلال","03 / LEARN":"۰۳ / یادگیری","04 / SHARE":"۰۴ / اشتراک‌گذاری",
"Python Documentation":"مستندات پایتون","GitHub Docs":"مستندات گیت‌هاب","MDN Web Docs":"مستندات MDN","NumPy":"NumPy","scikit-learn":"scikit-learn","PyTorch":"PyTorch","Crossref":"Crossref","DOAJ":"DOAJ","arXiv":"arXiv",
"Software engineering · AI · Technology.":"مهندسی نرم‌افزار · هوش مصنوعی · فناوری",
"Explore public repositories, source code, issues and project documentation.":"مخازن عمومی، کد منبع، مسائل ثبت‌شده و مستندات پروژه‌ها را ببینید.",
"Professional profile and networking.":"نمایه حرفه‌ای و ارتباطات کاری.","Page not found.":"صفحه موردنظر پیدا نشد.","Software engineering · AI · Technology.":"مهندسی نرم‌افزار · هوش مصنوعی · فناوری"
};
const titleFa={
"Soroush Soleimani | Software Engineer, AI & Technology":"سروش سلیمانی | مهندسی نرم‌افزار، هوش مصنوعی و فناوری",
"Soroush Soleimani | SoroushTechCraft":"سروش سلیمانی | SoroushTechCraft",
"About Soroush | SoroushTechCraft":"درباره سروش | SoroushTechCraft",
"My Journey | SoroushTechCraft":"مسیر من | SoroushTechCraft",
"Areas of Expertise | SoroushTechCraft":"حوزه‌های تخصصی | SoroushTechCraft",
"Projects | SoroushTechCraft":"پروژه‌ها | SoroushTechCraft",
"SoroushTechCraft Downloader | SoroushTechCraft":"دانلودر SoroushTechCraft | SoroushTechCraft",
"Python Expert Challenges | SoroushTechCraft":"چالش‌های پیشرفته پایتون | SoroushTechCraft",
"SoroushTechCraft Sentinel | SoroushTechCraft":"SoroushTechCraft Sentinel | SoroushTechCraft",
"SoroushTechCraft Vault | SoroushTechCraft":"SoroushTechCraft Vault | SoroushTechCraft",
"Research & Learning Interests | SoroushTechCraft":"پژوهش و علایق مطالعاتی | SoroushTechCraft",
"SoroushTechCraft Academy | SoroushTechCraft":"آکادمی SoroushTechCraft | SoroushTechCraft",
"Python Academy | SoroushTechCraft":"آکادمی پایتون | SoroushTechCraft",
"Artificial Intelligence Academy | SoroushTechCraft":"آکادمی هوش مصنوعی | SoroushTechCraft",
"Mathematics Academy | SoroushTechCraft":"آکادمی ریاضیات | SoroushTechCraft",
"Knowledge Hub | SoroushTechCraft":"دانش‌نامه | SoroushTechCraft",
"Learning Resources | SoroushTechCraft":"منابع یادگیری | SoroushTechCraft",
"Contact | SoroushTechCraft":"ارتباط | SoroushTechCraft",
"Page not found | SoroushTechCraft":"صفحه پیدا نشد | SoroushTechCraft",
"About Soroush Soleimani | SoroushTechCraft":"درباره سروش سلیمانی | SoroushTechCraft",
"Professional Experience & Teaching | SoroushTechCraft":"سوابق حرفه‌ای و آموزشی | SoroushTechCraft",
"Skills & Areas of Expertise | SoroushTechCraft":"مهارت‌ها و حوزه‌های تخصصی | SoroushTechCraft",
"SoroushTechCraft Academy | Technology Education":"آکادمی SoroushTechCraft | آموزش فناوری",
"Research & Study Interests | SoroushTechCraft":"مطالعات و پژوهش | SoroushTechCraft"
};
const descriptions={
"Soroush Soleimani — software engineer and IT professional working across full-stack development, AI, infrastructure, design and technical education.":"سروش سلیمانی؛ مهندس نرم‌افزار و فعال حوزه فناوری اطلاعات با زمینه فعالیت در توسعه Full-Stack، هوش مصنوعی، زیرساخت، طراحی و آموزش تخصصی فناوری.",
"A professional introduction to Soroush Soleimani, founder of SoroushTechCraft.":"معرفی حرفه‌ای سروش سلیمانی، بنیان‌گذار SoroushTechCraft.",
"A transparent thematic overview of the learning and building direction behind SoroushTechCraft.":"نمایی شفاف و موضوعی از مسیر یادگیری و توسعه در SoroushTechCraft.",
"An evidence-conscious overview of Soroush Soleimani's technical practice and developing areas of study.":"مروری مبتنی بر شواهد بر فعالیت‌های فنی و حوزه‌های مطالعاتی در حال توسعه سروش سلیمانی.",
"Selected open-source software projects by SoroushTechCraft, with current status and verified repository details.":"منتخبی از پروژه‌های نرم‌افزاری متن‌باز SoroushTechCraft همراه با وضعیت فعلی و جزئیات بررسی‌شده مخازن.",
"An early Telegram downloader foundation for publicly accessible media, with documented limitations.":"زیرساخت اولیه دانلودر تلگرام برای رسانه‌های عمومی، همراه با محدودیت‌های مستندشده.",
"An advanced Python exercise collection with reference implementations and tests.":"مجموعه تمرین‌های پیشرفته پایتون همراه با پیاده‌سازی مرجع و آزمون‌ها.",
"A Python Telegram group-management bot with a documented MVP scope.":"ربات مدیریت گروه تلگرام با دامنه نسخه اولیه مستندشده.",
"A local-first CLI password vault using authenticated encryption, currently in active development.":"خزانه گذرواژه محلی و خط فرمان با رمزنگاری احرازشده، در حال توسعه فعال.",
"Research interests in artificial intelligence and cognitive science, distinguished from completed publications.":"علایق پژوهشی در هوش مصنوعی و علوم شناختی، متمایز از مقاله‌های منتشرشده.",
"Structured learning paths in Python, artificial intelligence and mathematics, with clear publication status.":"مسیرهای یادگیری ساختاریافته در پایتون، هوش مصنوعی و ریاضیات با وضعیت انتشار شفاف.",
"A structured path from Python fundamentals to software engineering practice and advanced challenges.":"مسیر ساختاریافته از مبانی پایتون تا مهندسی نرم‌افزار و چالش‌های پیشرفته.",
"A foundation-first route into machine learning, intelligent systems and reproducible experimentation.":"مسیر مبنامحور برای ورود به یادگیری ماشین، سیستم‌های هوشمند و آزمایش‌های بازتولیدپذیر.",
"Mathematical foundations that support software, data analysis and artificial intelligence.":"مبانی ریاضی پشتیبان مهندسی نرم‌افزار، تحلیل داده و هوش مصنوعی.",
"A growing knowledge hub for technical notes, learning explanations and research reading notes.":"دانش‌نامه‌ای در حال توسعه برای یادداشت‌های فنی، توضیحات آموزشی و یادداشت‌های مطالعات پژوهشی.",
"A curated starting point for official technical documentation and scientific learning resources.":"مجموعه‌ای گزینش‌شده از مستندات رسمی فنی و منابع یادگیری علمی.",
"Connect with Soroush Soleimani through GitHub and LinkedIn for engineering, open-source and research conversations.":"از طریق گیت‌هاب و لینکدین برای گفت‌وگوهای مهندسی، متن‌باز و پژوهشی با سروش سلیمانی در ارتباط باشید.",
"The requested SoroushTechCraft page could not be found.":"صفحه درخواستی SoroushTechCraft پیدا نشد.",
"Soroush Soleimani — software engineering, IT, artificial intelligence, design and technical education.":"سروش سلیمانی؛ مهندسی نرم‌افزار، فناوری اطلاعات، هوش مصنوعی، طراحی و آموزش.",
"Professional experience in IT, software development, management, networking, design and teaching.":"سوابق فعالیت در فناوری اطلاعات، توسعه نرم‌افزار، مدیریت، شبکه، طراحی و تدریس سروش سلیمانی.",
"Technical, management, software, design and language skills of Soroush Soleimani.":"مهارت‌های فنی، مدیریتی، نرم‌افزاری، طراحی و زبان‌های خارجی سروش سلیمانی.",
"SoroushTechCraft Academy — programming, web development, databases, networking, servers, virtualization and digital tools.":"آکادمی SoroushTechCraft؛ آموزش برنامه‌نویسی، توسعه وب، پایگاه داده، شبکه، سرور، مجازی‌سازی و ابزارهای دیجیتال.",
"Soroush Soleimani's study interests in artificial intelligence, machine learning and cognitive science.":"حوزه‌های مطالعاتی سروش سلیمانی در هوش مصنوعی، یادگیری ماشین و علوم شناختی.",
"Technical notes on programming, web development, databases, networking and artificial intelligence.":"یادداشت‌ها و مطالب فنی در برنامه‌نویسی، وب، پایگاه داده، شبکه و هوش مصنوعی."
};
function translateTextNodes(v){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let n;
 while((n=walker.nextNode())){
  const p=n.parentElement;
  if(!p||p.closest("[data-en][data-fa]")||["SCRIPT","STYLE","CODE","PRE"].includes(p.tagName))continue;
  if(!originalTextNodes.has(n))originalTextNodes.set(n,n.nodeValue);
  const original=originalTextNodes.get(n),trim=original.trim();
  if(!trim)continue;
  const translated=translations[trim];
  n.nodeValue=v==="fa"&&translated?original.replace(trim,translated):original;
 }
 document.querySelectorAll("[aria-label]").forEach(el=>{
  const value=el.getAttribute("aria-label");
  const map={"SoroushTechCraft home":"صفحه اصلی SoroushTechCraft","Primary navigation":"ناوبری اصلی","Toggle theme":"تغییر پوسته","Open menu":"باز کردن منو"};
  if(v==="fa"&&map[value])el.setAttribute("aria-label",map[value]);
  if(v==="en")for(const [en,fa] of Object.entries(map))if(value===fa)el.setAttribute("aria-label",en);
 });
 const title=document.querySelector("title");
 if(title){
  const original=title.dataset.enTitle||title.textContent;
  title.dataset.enTitle=original;
  title.textContent=v==="fa"?(title.dataset.faTitle||titleFa[original]||original):(v==="ru"?(title.dataset.ruTitle||original):original);
 }
 const meta=document.querySelector('meta[name="description"]');
 if(meta){
  const original=meta.dataset.enDescription||meta.content;meta.dataset.enDescription=original;
  meta.content=v==="fa"?(meta.dataset.faDescription||descriptions[original]||original):(v==="ru"?(meta.dataset.ruDescription||original):original);
 }
 const og=document.querySelector('meta[property="og:description"]');
 if(og){
  const original=og.dataset.enDescription||og.content;og.dataset.enDescription=original;
  og.content=v==="fa"?(og.dataset.faDescription||descriptions[original]||original):(v==="ru"?(og.dataset.ruDescription||original):original);
 }
}
function lang(v){
 if(!["en","fa","ru"].includes(v))v="fa";
 d.lang=v;d.dir=v==="fa"?"rtl":"ltr";
 document.querySelectorAll("[data-en][data-fa]").forEach(e=>e.innerHTML=v==="fa"?e.dataset.fa:(v==="ru"?(e.dataset.ru||e.dataset.en):e.dataset.en));
 translateTextNodes(v==="fa"?"fa":"en");
 if(langBtn)langBtn.textContent=v==="fa"?"EN / فارسی":v==="ru"?"RU / Русский":"فارسی / EN";
 try{localStorage.setItem("stc-lang",v)}catch(e){}
}
const params=new URLSearchParams(location.search);
const gateway=document.getElementById("stc-gateway");
const requested=params.get("lang");
let l="fa";try{l=localStorage.getItem("stc-lang")||"fa"}catch(e){}
if(["fa","en","ru"].includes(requested))l=requested;
if(gateway){
 let saved="";try{saved=localStorage.getItem("stc-lang")||""}catch(e){}
 if(["fa","en","ru"].includes(requested)||saved){gateway.remove();}
 else{gateway.hidden=false;document.body.classList.add("gateway-active");}
}
lang(l);
if(gateway&&!gateway.hidden){
 document.querySelectorAll("[data-choice]").forEach(a=>a.addEventListener("click",e=>{
  e.preventDefault();const choice=a.dataset.choice;
  try{localStorage.setItem("stc-lang",choice)}catch(err){}
  location.href="/?lang="+choice;
 }));
}
langBtn?.addEventListener("click",()=>lang(d.lang==="fa"?"en":d.lang==="en"?"ru":"fa"));

let t="dark";try{t=localStorage.getItem("stc-theme")||"dark"}catch(e){}d.dataset.theme=t;
themeBtn?.addEventListener("click",()=>{d.dataset.theme=d.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("stc-theme",d.dataset.theme)}catch(e){}});
menuBtn?.addEventListener("click",()=>nav?.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.querySelectorAll("[data-current-year]").forEach(e=>e.textContent=new Date().getFullYear());

/* Homepage motion: reveal on scroll and subtle pointer lighting */
if(document.body.classList.contains("home-page")){
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const globe=document.querySelector("[data-earth-globe] .globe-sphere");
 if(globe&&!reduce&&window.matchMedia("(pointer:fine)").matches){
  let raf=0,lastX=null,lastY=null,lastDX=0,lastDY=0;
  let tiltX=0,tiltY=0,targetX=0,targetY=0,rotationX=0,rotationY=0;
  let spinX=0,spinY=0,lastTime=0,inside=false;
  const surface=globe.parentElement;
  const render=now=>{
   const dt=Math.min((now-lastTime)/1000||0,0.032);lastTime=now;
   const ease=1-Math.exp(-dt*9);
   tiltX+=(targetX-tiltX)*ease;
   tiltY+=(targetY-tiltY)*ease;
   if(!inside){
    rotationX+=spinX*dt;
    rotationY+=spinY*dt;
    const friction=Math.exp(-dt*1.35);
    spinX*=friction;
    spinY*=friction;
   }
   globe.style.transform=`rotateX(${rotationX+tiltX}deg) rotateY(${rotationY+tiltY}deg)`;
   if(inside||Math.abs(spinX)+Math.abs(spinY)>.6){raf=requestAnimationFrame(render);}
   else{
    raf=0;rotationX=rotationY=0;tiltX=tiltY=0;
    globe.style.transform="rotateX(0deg) rotateY(0deg)";
   }
  };
  const start=()=>{if(!raf){lastTime=performance.now();raf=requestAnimationFrame(render);}};
  surface.addEventListener("pointerenter",()=>{
   inside=true;lastX=lastY=null;targetX=targetY=0;start();
  });
  surface.addEventListener("pointermove",e=>{
   const r=surface.getBoundingClientRect();
   const nx=(e.clientX-r.left)/r.width-.5;
   const ny=(e.clientY-r.top)/r.height-.5;
   if(lastX!==null&&lastY!==null){
    lastDX=e.clientX-lastX;lastDY=e.clientY-lastY;
   }
   lastX=e.clientX;lastY=e.clientY;
   targetY=Math.max(-24,Math.min(24,nx*42));
   targetX=Math.max(-20,Math.min(20,-ny*36));
   start();
  });
  surface.addEventListener("pointerleave",()=>{
   inside=false;targetX=targetY=0;
   /* Accumulate a real reverse rotation, opposite to the pointer's last movement. */
   spinY=Math.max(-720,Math.min(720,-lastDX*18));
   spinX=Math.max(-480,Math.min(480,-lastDY*14));
   lastX=lastY=null;lastDX=lastDY=0;start();
  });
 }

 const glow=document.querySelector(".pointer-glow");
 if(!reduce&&glow&&window.matchMedia("(pointer:fine)").matches){
  window.addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";glow.style.opacity=".9"},{passive:true});
  document.addEventListener("pointerleave",()=>glow.style.opacity="0");
 }
 if("IntersectionObserver" in window){
  const targets=document.querySelectorAll(".section .wrap > *, .expertise-card, .project-card, .experience-item, .teaching-card");
  document.documentElement.classList.add("reveal-ready");
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("reveal","is-visible");io.unobserve(entry.target);}
  }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  targets.forEach(el=>io.observe(el));
 }
}

/* Animated technology network on the language gateway */
const gatewayCanvas=document.getElementById("gateway-canvas");
if(gatewayCanvas){
 const ctx=gatewayCanvas.getContext("2d");let w=0,h=0,points=[],frame=0;
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const resize=()=>{const r=gatewayCanvas.getBoundingClientRect();w=gatewayCanvas.width=Math.floor(r.width*devicePixelRatio);h=gatewayCanvas.height=Math.floor(r.height*devicePixelRatio);ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);w=r.width;h=r.height;points=Array.from({length:Math.min(90,Math.floor(w*h/15000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24,r:Math.random()*1.7+.5}));};
 const draw=()=>{ctx.clearRect(0,0,w,h);for(let i=0;i<points.length;i++){const p=points[i];if(!reduced){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(111,255,173,.58)";ctx.fill();for(let k=i+1;k<points.length;k++){const q=points[k],dx=p.x-q.x,dy=p.y-q.y,dist=Math.hypot(dx,dy);if(dist<125){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="rgba(69,220,137,"+(1-dist/125)*.16+")";ctx.lineWidth=.7;ctx.stroke();}}}if(!reduced)requestAnimationFrame(draw);};
 resize();draw();window.addEventListener("resize",resize,{passive:true});
}

})();
