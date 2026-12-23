(() => {
  // The default Russian copy for static elements lives in index.html.
  // Keep the translations together under each key when changing the copy.
  const messages = {
    "meta.title": {
      kk: "Fide Web — Қазақстанда сайт әзірлеу",
      en: "Fide Web — Website Development in Kazakhstan",
    },
    "meta.description": {
      kk: "Fide Web — Сергейдің веб-студиясы. Қазақстандағы бизнеске лендинг, корпоративтік сайт және интернет-дүкен әзірлеймін, Shopify жобаларын жасаймын.",
      en: "Fide Web is Sergey's web studio. Landing pages, company websites, online stores and Shopify development for businesses in Kazakhstan.",
    },
    "nav.skip": { kk: "Мазмұнға өту", en: "Skip to content" },
    "nav.home": { kk: "Fide Web — бет басына", en: "Fide Web — back to top" },
    "nav.primary": { kk: "Негізгі навигация", en: "Main navigation" },
    "nav.work": { kk: "Жобалар", en: "Projects" },
    "nav.services": { kk: "Қызметтер мен бағалар", en: "Services and pricing" },
    "nav.about": { kk: "Студия туралы", en: "About" },
    "nav.faq": { kk: "Жиі қойылатын сұрақтар", en: "FAQs" },
    "nav.contacts": { kk: "Байланыс", en: "Contact" },
    "nav.menu": { kk: "Мәзір", en: "Menu" },
    "nav.dialog": { kk: "Студия мәзірі", en: "Studio menu" },
    "language.label": { kk: "Сайт тілі", en: "Site language" },
    "action.brief": { kk: "Өтінім дайындау", en: "Draft an inquiry" },
    "action.price": { kk: "Қызметтер мен бағалар", en: "Services and pricing" },
    "hero.headingFirst": { kk: "Бизнеске арналған", en: "Web development" },
    "hero.headingSecond": { kk: "сайттар әзірлеу", en: "for businesses" },
    "hero.description": {
      kk: "Қазақстан бойынша компанияларға лендинг, корпоративтік сайт және интернет-дүкен әзірлейміз.",
      en: "Landing pages, company websites and online stores for businesses across Kazakhstan.",
    },
    "hero.budget": { kk: "Жоба құны 100 000 ₸-ден басталады", en: "Projects from 100,000 ₸" },

    "work.heading": { kk: "Таңдаулы жобалар", en: "Selected projects" },
    "work.projectsIntro": {
      kk: "Fide Web студиясын ашқанға дейін осы үш дүкенді Shopify платформасында әзірлеп, баптадым.",
      en: "I built and configured these three Shopify stores before starting Fide Web.",
    },
    "work.projectLink": { kk: "Сайтты ашу", en: "Visit website" },
    "work.arq8.alt": { kk: "ARQ8 дүкенінің басты беті", en: "ARQ8 store homepage" },
    "work.myvox.alt": { kk: "MYVOX-9 дүкенінің басты беті", en: "MYVOX-9 store homepage" },
    "work.secret.alt": { kk: "Secret Element дүкенінің басты беті", en: "Secret Element store homepage" },
    "work.concept": { kk: "Дүкеннің интерактивті үлгісін көру", en: "Explore an interactive store concept" },
    "work.intro": {
      kk: "KÖRIM — жорық киімдері дүкенінің үлгісі. Сатып алушы күртенің адамға қалай қонымды екенін көріп, матасы мен тігісін жақыннан қарай алады.",
      en: "KÖRIM is a concept store for hiking clothing. Shoppers can see how the jacket fits on a model and inspect the fabric and stitching before buying.",
    },
    "work.jump": { kk: "Тауарды көру", en: "View the product" },
    "work.collection": { kk: "Тау жорығына арналған киім", en: "Clothing for mountain hikes" },
    "work.coverHeading": { kk: "Биікке.", en: "Head higher." },
    "work.category": { kk: "Сырт киім", en: "Outerwear" },
    "work.product": { kk: "Traverse күртесі", en: "Traverse Jacket" },
    "work.description": {
      kk: "Күртені әр қырынан қарап, пішімімен, капюшонымен және бөлшектерімен танысыңыз.",
      en: "Switch views for a closer look at the cut, hood and details.",
    },
    "work.viewsLabel": { kk: "Тауар көрінісі", en: "Product view" },
    "work.front": { kk: "Алдынан", en: "Front" },
    "work.alpine": { kk: "Кигенде", en: "On a model" },
    "work.detail": { kk: "Жақыннан", en: "Detail" },
    "work.frontAlt": { kk: "Тау күртесінің алдынан көрінісі", en: "Front view of the mountain jacket" },
    "work.alpineAlt": { kk: "Тауда қызғылт сары күрте киіп тұрған адам", en: "Model wearing the orange jacket in the mountains" },
    "work.detailAlt": { kk: "Тау күртесінің сыдырмасы мен матасы", en: "Zipper and fabric of the mountain jacket" },

    "services.heading": { kk: "Қызметтер мен бағалар", en: "Services and pricing" },
    "services.intro": {
      kk: "Жобаның ең төменгі бюджеті — 100 000 ₸. Нақты құнын міндетті талқылаған соң есептеймін.",
      en: "The minimum project budget is 100,000 ₸. I'll prepare an estimate once we discuss your project.",
    },
    "services.landing.title": { kk: "Лендинг", en: "Landing page" },
    "services.landing.goal": { kk: "Бір қызметті жарнамалағым келеді", en: "I want to advertise a single service" },
    "services.landing.copy": {
      kk: "Ұсыныс, сұрақтарға жауап және өтінім нысаны бір бетте.",
      en: "One page with your offer, answers to common questions and an inquiry form.",
    },
    "services.landing.cost": {
      kk: "Баға бөлімдер санына, материалдардың дайындығына және өтінім нысанындағы өрістерге байланысты.",
      en: "Pricing depends on the number of sections, the content you have and the form fields you need.",
    },
    "services.corporate.title": { kk: "Компания сайты", en: "Company website" },
    "services.corporate.goal": { kk: "Компаниям мен қызметтерімді таныстырғым келеді", en: "I want to showcase my company and services" },
    "services.corporate.copy": {
      kk: "Әр қызметке жеке бет және жұмыс үлгілері. Мәтіндер мен фотосуреттерді өзіңіз өзгерте аласыз.",
      en: "Separate pages for your services and examples of your work. Update the text and photos yourself.",
    },
    "services.corporate.cost": {
      kk: "Смета беттер мен тілдер санына, басқару жүйесіне және қосылатын сервистерге байланысты.",
      en: "The estimate depends on the number of pages and languages, the content management system and any integrations.",
    },
    "services.shop.title": { kk: "Интернет-дүкен", en: "Online store" },
    "services.shop.goal": { kk: "Тапсырыстарды онлайн қабылдағым келеді", en: "I want to take orders online" },
    "services.shop.copy": {
      kk: "Тауар каталогы, себет және телефоннан тапсырыс беру.",
      en: "A product catalog, cart and mobile checkout.",
    },
    "services.shop.cost": {
      kk: "Каталог көлемін, тауарларды көшіруді, төлем мен жеткізу тәсілдерін және тауар қорын есепке алуды бағалаймын.",
      en: "I’ll assess the catalog size, product migration, payments, shipping and inventory tracking.",
    },
    "services.shopify.title": { kk: "Shopify әзірлеу", en: "Shopify development" },
    "services.shopify.goal": {
      kk: "Shopify дүкенін ашқым немесе жетілдіргім келеді",
      en: "I want to launch or improve a Shopify store",
    },
    "services.shopify.copy": {
      kk: "Жаңа дүкен әзірлеймін немесе жұмыс істеп тұрған дүкенді өзгертемін.",
      en: "I can build a new store or make changes to an existing one.",
    },
    "services.shopify.cost": {
      kk: "Баға дүкен тақырыбындағы өзгерістерге, каталог көлеміне және қажетті функцияларға байланысты.",
      en: "Pricing depends on theme changes, catalog size and the features you need.",
    },
    "services.unknown": { kk: "Қандай сайт қажет екенін әлі білмеймін", en: "I’m still deciding what kind of site I need" },

    "about.heading": { kk: "Мен Сергеймін, Fide Web негізін қалаушымын", en: "I’m Sergey, founder of Fide Web" },
    "about.copy": {
      kk: "Бес жылдан астам уақыт сайт әзірлеп келемін. Қазір АҚШ нарығына Shopify дүкендерін жасаймын.",
      en: "I've been building websites for more than five years. I currently develop Shopify stores for the US market.",
    },
    "about.role.title": { kk: "Жобаңызды кім жүргізеді", en: "Who leads your project" },
    "about.role.copy": {
      kk: "Міндетті менімен тікелей талқылайсыз, сметаны келісесіз және сайтты іске қоспас бұрын бірге тексереміз.",
      en: "You’ll work directly with me to define the project, agree on the estimate and test the site before launch.",
    },

    "reviews.heading": { kk: "Клиенттердің пікірлері", en: "Client reviews" },
    "reviews.intro": {
      kk: "Сергейдің Fide Web студиясын ашқанға дейінгі жұмысы туралы пікірлер. Аударма.",
      en: "Feedback on Sergey’s work before he started Fide Web. Translated from Russian.",
    },
    "reviews.crim.quote": {
      kk: "Бәрі уақытында, барлық түзетулерді енгізді. Бірге жұмыс істегеніме ризамын!",
      en: "Everything was on time, and all the requested revisions were made. I was happy with the collaboration!",
    },
    "reviews.crim.task": { kk: "Сайт макетін кодтау", en: "Website front-end development" },
    "reviews.parket.quote": {
      kk: "Рақмет. Сайт макеті тез әрі сапалы кодталды. Орындаушыны ұсынамын!",
      en: "Thank you. The front-end work was done quickly and to a high standard. I recommend this developer!",
    },
    "reviews.parket.task": { kk: "Сайт макетін кодтау және WordPress-ке біріктіру", en: "Front-end development and WordPress integration" },

    "included.heading": { kk: "Бағаға не кіреді", en: "What’s included" },
    "included.intro": {
      kk: "Бір қызметке арналған лендинг жұмыстарының мысалы.",
      en: "An example scope for a landing page that promotes one service.",
    },
    "included.plan.title": { kk: "Құрылым мен дизайн", en: "Structure and design" },
    "included.plan.copy": {
      kk: "Бөлімдерді, мәтінді және беттің компьютер мен телефонға арналған макетін келісесіз.",
      en: "You approve the sections, copy and layouts for desktop and mobile.",
    },
    "included.build.title": { kk: "Әзірлеу және тексеру", en: "Build and testing" },
    "included.build.copy": {
      kk: "Бет пен өтінім нысанын жасаймын. Өрістерді тексеріп, сынақ өтінімінің жеткеніне бірге көз жеткіземіз.",
      en: "I build the page and inquiry form. We check the fields and confirm that a test inquiry arrives.",
    },
    "included.launch.title": { kk: "Жариялау", en: "Publishing" },
    "included.launch.copy": {
      kk: "Іздеуге арналған тақырып пен сипаттаманы баптап, сайтты жариялаймын және басқару рұқсаттарын беремін.",
      en: "I set the page title and description for search, publish the site and hand over access.",
    },
    "included.costs.title": { kk: "Бөлек шығындар", en: "Separate costs" },
    "included.costs.copy": {
      kk: "Жобаға қажет доменді, ақылы сервистер мен жазылымдарды сметада бөлек көрсетемін.",
      en: "I list any domain, paid services and subscriptions the project needs separately in the estimate.",
    },
    "included.hosting.copy": {
      kk: "Хостингтің бірінші айын мен, екінші айдан бастап сіз төлейсіз. Тариф пен ұзарту күнін сайтты іске қосқанға дейін келісеміз.",
      en: "I pay for the first month of hosting. You take over from the second month. We agree on the hosting plan and renewal date before launch.",
    },

    "process.heading": { kk: "Жұмыс қалай жүреді", en: "How the project works" },
    "process.scope.title": { kk: "Смета мен мерзім", en: "Estimate and timeline" },
    "process.scope.copy": {
      kk: "Міндетті талқылаймыз. Сіз беттер тізімін, әр кезеңнің құнын және сайтты іске қосу жоспарын аласыз.",
      en: "We discuss what you need. You get a list of pages, a cost breakdown by stage and a launch plan.",
    },
    "process.structure.title": { kk: "Құрылым және макет", en: "Structure and design" },
    "process.structure.copy": {
      kk: "Алдымен мазмұнды келісесіз. Содан кейін болашақ сайттың компьютер мен телефонда қалай көрінетінін тексересіз.",
      en: "You approve the content, then review how the site will look on desktop and mobile.",
    },
    "process.test.title": { kk: "Тексеруге арналған сілтеме", en: "Preview for testing" },
    "process.test.copy": {
      kk: "Сайтты әзірлеймін. Сынақ нұсқасында өтінім жіберу немесе тапсырыс беру сияқты негізгі әрекеттерді тексересіз.",
      en: "I build the site. You try the main interactions on a preview, such as submitting an inquiry or placing an order.",
    },
    "process.launch.title": { kk: "Іске қосу және қолжетімділік", en: "Launch and handover" },
    "process.launch.copy": {
      kk: "Сайтты қабылдаған соң оны жариялаймын, басқаруға қажет рұқсаттарды беремін және мазмұнды қалай жаңартатыныңызды көрсетемін.",
      en: "Once you've approved the site, I publish it, hand over access and show you how to update the content.",
    },

    "faq.heading": { kk: "Жоба басталғанға дейінгі сұрақтар", en: "Questions before you start" },
    "faq.price.question": { kk: "Бағасы қалай есептеледі?", en: "How is the price calculated?" },
    "faq.price.answer": {
      kk: "Жоба құны 100 000 ₸-ден басталады. Сметада беттерді, жұмыстарды және сервистер шығынын көрсетемін. Қосымша міндеттерді алдымен талқылап, бөлек бағалаймыз.",
      en: "Projects start at 100,000 ₸. The estimate lists the pages, the work involved and service fees. We discuss and price extra work separately before it begins.",
    },
    "faq.time.question": { kk: "Сайтты әзірлеуге қанша уақыт кетеді?", en: "How long will development take?" },
    "faq.time.answer": {
      kk: "Міндет пен материалдарды талқылаған соң мерзімді айтамын. Макет, сынақ нұсқасы және іске қосу күндерін келісеміз.",
      en: "I can give you a timeline after we discuss the work and your materials. We'll agree on dates for the design, preview and launch.",
    },
    "faq.materials.question": { kk: "Мәтіндер мен фотосуреттерді кім дайындайды?", en: "Who prepares the copy and photos?" },
    "faq.materials.answer": {
      kk: "Компания мен тауар туралы деректерді және пайдалануға болатын материалдарды сіз бересіз. Мәтін дайындау немесе сурет таңдау қажет болса, оны сметаға қосамын.",
      en: "You provide facts about your company and product, along with any materials we can use. If you need help writing copy or choosing images, I'll include it in the estimate.",
    },
    "faq.revisions.question": { kk: "Қанша рет түзету енгізуге болады?", en: "How many rounds of revisions are included?" },
    "faq.revisions.answer": {
      kk: "Жұмыс басталғанға дейін құрылымды, мәтіндерді және дизайнды қанша рет пысықтайтынымызды келісеміз. Сайт бекітілген макетке сәйкес келмесе, оны қосымша ақысыз түзетемін.",
      en: "Before work starts, we agree on how many times we can revise the structure, copy and design. I’ll fix any differences from the approved design at no extra charge.",
    },
    "faq.hosting.question": { kk: "Хостинг пен доменді кім төлейді?", en: "Who pays for hosting and the domain?" },
    "faq.hosting.answer": {
      kk: "Хостингтің бірінші айын мен төлеймін, екінші айдан бастап төлемді сіз жасайсыз. Домен мен ақылы сервистер бөлек есептеледі. Тарифтер мен ұзарту күндерін сайт іске қосылғанға дейін келісеміз.",
      en: "I cover the first month of hosting. You take over from the second month. The domain and paid services are priced separately. We agree on rates and renewal dates before launch.",
    },
    "faq.support.question": { kk: "Сайт іске қосылған соң көмек ала аламын ба?", en: "Can I get help after launch?" },
    "faq.support.answer": {
      kk: "Қателерді түзету шарттарын келісімшартта көрсетеміз. Жаңартулар немесе жаңа функциялар қажет болса, қолдауды бөлек келісеміз.",
      en: "The contract will cover bug fixes. If you need updates or new features, we can agree on support separately.",
    },

    "start.heading": { kk: "Өтінім дайындау", en: "Draft an inquiry" },
    "start.intro": {
      kk: "Қызметті таңдап, сұрақтарға жауап беріңіз. Дайын брифті Сергейге жазатын хатыңызға көшіріңіз.",
      en: "Choose a service and answer the prompts. Copy the completed brief into an email to Sergey.",
    },
    "start.contacts": { kk: "Сергейдің электрондық поштасы", en: "Sergey’s email address" },

    "footer.heading": { kk: "Байланыс және деректемелер", en: "Contact and business details" },
    "footer.name": { kk: "Сергей, Fide Web негізін қалаушы", en: "Sergey, founder of Fide Web" },
    "footer.location": { kk: "Қазақстан", en: "Kazakhstan" },
    "footer.top": { kk: "Бет басына оралу", en: "Back to top" },
    "dialog.close": { kk: "Терезені жабу", en: "Close dialog" },

    "brief.type": { kk: "Жоба түрі", en: "Project type" },
    "brief.option.unknown": { kk: "Әлі таңдап жүрмін", en: "Still deciding" },
    "brief.draft": { kk: "Бриф нобайы", en: "Draft brief" },
    "brief.notice": {
      kk: "Нобай осы қойындыны жапқанға немесе бетті жаңартқанға дейін сақталады. Түйме мәтінді алмасу буферіне көшіреді.",
      en: "Your draft stays in this tab until you close or reload it. The button copies the text to your clipboard.",
    },
    "brief.copy": { kk: "Брифті көшіру", en: "Copy brief" },
    "brief.prompt.type": {
      ru: "Тип проекта: {type}",
      kk: "Жоба түрі: {type}",
      en: "Project type: {type}",
    },
    "brief.prompt.what": {
      ru: "Что продаём и кому?",
      kk: "Не сатасыз және кімге?",
      en: "What do you sell, and who buys it?",
    },
    "brief.prompt.goal": {
      ru: "Что должен сделать посетитель сайта?",
      kk: "Сайтқа кірген адам қандай әрекет жасауы керек?",
      en: "What should visitors do on the site?",
    },
    "brief.prompt.materials": {
      ru: "Какие тексты, фото и другие материалы уже есть?",
      kk: "Қандай мәтіндер, фотосуреттер және басқа материалдар дайын?",
      en: "Which texts, photos and other materials do you already have?",
    },
    "brief.prompt.timeline": {
      ru: "Когда планируется запуск?",
      kk: "Сайтты қашан іске қосуды жоспарлайсыз?",
      en: "When do you plan to launch the site?",
    },
    "brief.scope.landing.note": {
      ru: "Для оценки уточним структуру страницы, форму заявки и готовность материалов.",
      kk: "Бағасын есептеу үшін беттің құрылымын, өтінім нысанын және қандай материалдар дайын екенін анықтаймыз.",
      en: "To estimate the cost, we'll review the page structure, the inquiry form and the materials you have.",
    },
    "brief.scope.landing.question": {
      ru: "Какие блоки и какая форма понадобятся?",
      kk: "Бетте қандай бөлімдер мен өтінім нысаны қажет?",
      en: "What sections and inquiry form do you need?",
    },
    "brief.scope.corporate.note": {
      ru: "Для оценки уточним состав страниц, работу с содержимым и интеграции.",
      kk: "Бағасын есептеу үшін қандай беттер қажет екенін, контентті қалай басқаратыныңызды және қандай қызметтерді қосу керегін анықтаймыз.",
      en: "To estimate the cost, we'll review the pages, content management and integrations you need.",
    },
    "brief.scope.corporate.question": {
      ru: "Какие страницы, языки и интеграции понадобятся?",
      kk: "Қандай беттер, тілдер және интеграциялар қажет?",
      en: "What pages, languages and integrations do you need?",
    },
    "brief.scope.shop.note": {
      ru: "Для оценки уточним ассортимент, способы оплаты, доставку и учёт.",
      kk: "Бағасын есептеу үшін тауар түрлерін, төлем тәсілдерін, жеткізу мен тауар есебін анықтаймыз.",
      en: "To estimate the cost, we'll review your product range, payment methods, shipping and inventory needs.",
    },
    "brief.scope.shop.question": {
      ru: "Сколько товаров? Какие оплата, доставка и учёт понадобятся?",
      kk: "Қанша тауар бар? Төлем, жеткізу және тауар есебін қалай ұйымдастыру керек?",
      en: "How many products do you have? How should payments, shipping and inventory work?",
    },
    "brief.scope.shopify.note": {
      ru: "Уточним, нужен ли новый магазин, какие изменения темы, объём каталога и функции предстоит оценить.",
      kk: "Жаңа дүкен қажет пе, тақырыпқа қандай өзгерістер керек, каталог көлемі мен қажетті функциялар қандай екенін анықтаймыз.",
      en: "We’ll review whether you need a new store, what theme changes and features you need, and the size of your catalog.",
    },
    "brief.scope.shopify.question": {
      ru: "Нужен новый магазин или доработка? Какие изменения темы, каталога и функций нужны?",
      kk: "Жаңа дүкен керек пе, әлде бар дүкенді жетілдіру қажет пе? Тақырыпты, каталогты және функцияларды қалай өзгерту керек?",
      en: "Do you need a new store or updates to an existing one? What changes do you need to the theme, catalog or features?",
    },
    "brief.scope.unknown.note": {
      ru: "Опишите, что продаёте и какое действие посетитель должен совершить.",
      kk: "Не сататыныңызды және сайтқа кірген адам қандай әрекет жасауы керегін сипаттаңыз.",
      en: "Describe what you sell and what you want visitors to do on the site.",
    },
    "brief.scope.unknown.question": {
      ru: "Какие функции сайта уже известны?",
      kk: "Сайтта қандай функциялар қажет екенін білесіз бе?",
      en: "Which features do you already know the site will need?",
    },
    "brief.status.empty": {
      ru: "Добавьте текст в черновик брифа.",
      kk: "Брифтің нобайына мәтін қосыңыз.",
      en: "Add some text to your draft brief.",
    },
    "brief.status.copied": {
      ru: "Бриф скопирован.",
      kk: "Бриф көшірілді.",
      en: "Brief copied.",
    },
    "brief.status.manual": {
      ru: "Текст выделен. Скопируйте его через меню или сочетанием клавиш.",
      kk: "Мәтін белгіленді. Оны мәзір немесе пернелер тіркесімі арқылы көшіріңіз.",
      en: "The text is selected. Copy it using the menu or a keyboard shortcut.",
    },
  };

  const languageSelect = document.querySelector("#language");
  const supportedLanguages = ["ru", "kk", "en"];
  const storageKey = "fide-web-language";
  const translatedAttributes = ["aria-label", "placeholder", "title", "content", "alt"];
  const bindings = [];
  let language = "ru";

  function translate(key, replacements) {
    const message = messages[key]?.[language];
    if (message === undefined || replacements === undefined) {
      return message;
    }

    return message.replace(/\{([a-zA-Z]+)\}/g, (placeholder, name) =>
      Object.hasOwn(replacements, name) ? replacements[name] : placeholder
    );
  }

  function bindStrings() {
    for (const element of document.querySelectorAll("[data-i18n]")) {
      const originalText = element.textContent;
      const key = element.dataset.i18n;
      bindings.push(() => {
        element.textContent = translate(key) ?? originalText;
      });
    }

    for (const attribute of translatedAttributes) {
      const marker = `data-i18n-${attribute}`;
      for (const element of document.querySelectorAll(`[${marker}]`)) {
        const originalText = element.getAttribute(attribute);
        const key = element.getAttribute(marker);
        bindings.push(() => {
          element.setAttribute(attribute, translate(key) ?? originalText ?? "");
        });
      }
    }
  }

  function applyLanguage(selectedLanguage) {
    if (!supportedLanguages.includes(selectedLanguage)) {
      return;
    }

    language = selectedLanguage;
    document.documentElement.lang = language;
    for (const update of bindings) {
      update();
    }
  }

  function preferredLanguage() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  window.fideI18n = {
    t: translate,
    get language() {
      return language;
    },
  };

  bindStrings();
  applyLanguage(preferredLanguage());

  if (languageSelect) {
    languageSelect.value = language;
    languageSelect.addEventListener("change", () => {
      if (!supportedLanguages.includes(languageSelect.value)) {
        languageSelect.value = language;
        return;
      }

      applyLanguage(languageSelect.value);
      try {
        localStorage.setItem(storageKey, language);
      } catch {
        // Language switching still works when browser storage is blocked.
      }
      document.dispatchEvent(new CustomEvent("fide:languagechange", { detail: { language } }));
    });
  }
})();
