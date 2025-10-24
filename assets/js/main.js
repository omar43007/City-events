// =======================
// 1. Data events
// =======================
const events = [
  {
    id: 0,
    title: {
      ar: "معرض الفن المعاصر",
      en: "Contemporary Art Exhibition",
    },
    category: {
      ar: "ثقافي",
      en: "Cultural",
    },
    date: "2025-09-27",
    time: {
      ar: "5:00 مساءً - 10:00 مساءً",
      en: "5:00 PM - 10:00 PM",
    },
    location: {
      ar: "المتحف الوطني",
      en: "National Museum",
    },
    address: {
      ar: "المتحف الوطني، الساحة الاموين دمشق",
      en: "National Museum, Al Umawiyin Square, Damascus",
    },
    image:
      "https://images.pexels.com/photos/12943937/pexels-photo-12943937.jpeg",
    description: {
      ar: "معرض يضم أعمالاً فنية معاصرة لفنانين محليين ودوليين.",
      en: "An exhibition featuring contemporary artworks by local and international artists.",
    },
    cost: {
      ar: "مجاني",
      en: "Free",
    },
    audience: {
      ar: "جميع الفئات",
      en: "All audiences",
    },
    contact: "00966123456789",
    gallery: [
      "https://images.pexels.com/photos/2559741/pexels-photo-2559741.jpeg",
      "https://images.pexels.com/photos/2289137/pexels-photo-2289137.jpeg",
      "https://images.pexels.com/photos/2149422/pexels-photo-2149422.jpeg",
    ],
    eventSchedule: [
      {
        ar: "5:00 مساءً - افتتاح المعرض والترحيب بالضيوف",
        en: "5:00 PM - Exhibition opening and guest welcome",
      },
      {
        ar: "6:00 مساءً - جولة تعريفية بأهم الأعمال الفنية",
        en: "6:00 PM - Guided tour of the most important artworks",
      },
      {
        ar: "7:30 مساءً - محاضرة عن الفن المعاصر",
        en: "7:30 PM - Lecture on contemporary art",
      },
      {
        ar: "9:00 مساءً - حفل توقيع للفنانين المشاركين",
        en: "9:00 PM - Signing ceremony for participating artists",
      },
    ],
  },
  {
    id: 1,
    title: {
      ar: "ندوة التكنولوجيا والتعليم",
      en: "Technology and Education Symposium",
    },
    category: {
      ar: "تعليمي",
      en: "Educational",
    },
    date: "2025-09-28",
    time: {
      ar: "4:00 مساءً - 7:00 مساءً",
      en: "4:00 PM - 7:00 PM",
    },
    location: {
      ar: "قاعة المؤتمرات",
      en: "Conference Hall",
    },
    address: {
      ar: "قاعة المؤتمرات، شارع الحمرا، دمشق",
      en: "Conference Hall, Al Hamra Street, Damascus",
    },
    image: "https://images.pexels.com/photos/6476783/pexels-photo-6476783.jpeg",
    description: {
      ar: "ندوة تناقش تأثير التكنولوجيا على التعليم.",
      en: "A symposium discussing the impact of technology on education.",
    },
    cost: {
      ar: "مجاني",
      en: "Free",
    },
    audience: {
      ar: "المعلمون، الطلاب",
      en: "Teachers, students",
    },
    contact: "00966543218765",
    gallery: [
      "https://images.pexels.com/photos/7414273/pexels-photo-7414273.jpeg",
      "https://images.pexels.com/photos/5676744/pexels-photo-5676744.jpeg",
      "https://images.pexels.com/photos/159213/hall-congress-architecture-building-159213.jpeg",
    ],
    eventSchedule: [
      {
        ar: "4:00 مساءً - كلمة الافتتاح والتعريف بالمحاضرين",
        en: "4:00 PM - Opening speech and introduction of speakers",
      },
      {
        ar: "4:30 مساءً - محاضرة: التكنولوجيا في الفصول الدراسية",
        en: "4:30 PM - Lecture: Technology in classrooms",
      },
      {
        ar: "5:30 مساءً - استراحة وشبكة تواصل",
        en: "5:30 PM - Break and networking",
      },
      {
        ar: "5:45 مساءً - ورشة عمل: أدوات التعليم الرقمي",
        en: "5:45 PM - Workshop: Digital education tools",
      },
      {
        ar: "6:45 مساءً - جلسة أسئلة وأجوبة",
        en: "6:45 PM - Q&A session",
      },
    ],
  },
  {
    id: 2,
    title: {
      ar: "حفل غنائي لفرقة محلية",
      en: "Local Band Concert",
    },
    category: {
      ar: "موسيقي",
      en: "Musical",
    },
    date: "2025-09-29",
    time: {
      ar: "8:00 مساءً - 11:00 مساءً",
      en: "8:00 PM - 11:00 PM",
    },
    location: {
      ar: "المسرح المفتوح",
      en: "Open Theater",
    },
    address: {
      ar: "المسرح المفتوح، حديقة الجاحظ، دمشق",
      en: "Open Theater, Al Jahiz Park, Damascus",
    },
    image: "https://images.pexels.com/photos/9419405/pexels-photo-9419405.jpeg",
    description: {
      ar: "استمتع بأمسية موسيقية رائعة مع أشهر الفرق الموسيقية المحلية.",
      en: "Enjoy a wonderful musical evening with the most famous local bands.",
    },
    cost: {
      ar: "50000 ليرة",
      en: "50,000 Lira",
    },
    audience: {
      ar: "جميع الفئات",
      en: "All audiences",
    },
    contact: "00966123456700",
    gallery: [
      "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
      "https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg",
      "https://images.pexels.com/photos/1692695/pexels-photo-1692695.jpeg",
    ],
    eventSchedule: [
      {
        ar: "8:00 مساءً - افتتاح الحفل وكلمة ترحيبية",
        en: "8:00 PM - Concert opening and welcome speech",
      },
      {
        ar: "8:15 مساءً - فقرة الموسيقى التقليدية",
        en: "8:15 PM - Traditional music segment",
      },
      {
        ar: "9:00 مساءً - استراحة قصيرة",
        en: "9:00 PM - Short break",
      },
      {
        ar: "9:15 مساءً - فقرة الأغاني الحديثة",
        en: "9:15 PM - Modern songs segment",
      },
      {
        ar: "10:30 مساءً - فقرة تفاعلية مع الجمهور",
        en: "10:30 PM - Interactive segment with the audience",
      },
      {
        ar: "10:50 مساءً - ختام الحفل وتكريم الفنانين",
        en: "10:50 PM - Concert conclusion and artist recognition",
      },
    ],
  },
  {
    id: 3,
    title: {
      ar: "ماراثون الرياضة للتوعية الصحية",
      en: "Sports Marathon for Health Awareness",
    },
    category: {
      ar: "رياضي",
      en: "Sports",
    },
    date: "2025-09-22",
    time: {
      ar: "6:00 صباحاً - 12:00 ظهراً",
      en: "6:00 AM - 12:00 PM",
    },
    location: {
      ar: "منتزه المدينة",
      en: "City Park",
    },
    address: {
      ar: "منتزه المدينة، طريق المطار، دمشق",
      en: "City Park, Airport Road, Damascus",
    },
    image: "assets/img/pexels-runffwpu-2168292.jpg",
    description: {
      ar: "ماراثون رياضي لتعزيز الوعي الصحي بمشاركة نخبة من الرياضيين.",
      en: "A sports marathon to promote health awareness with the participation of elite athletes.",
    },
    cost: {
      ar: "مجاني",
      en: "Free",
    },
    audience: {
      ar: "الرياضيون والهواة",
      en: "Athletes and amateurs",
    },
    contact: "00966111111111",
    gallery: [
      "https://images.pexels.com/photos/2461982/pexels-photo-2461982.jpeg",
      "https://images.pexels.com/photos/2461983/pexels-photo-2461983.jpeg",
      "https://images.pexels.com/photos/2461984/pexels-photo-2461984.jpeg",
    ],
    eventSchedule: [
      {
        ar: "6:00 صباحاً - تسجيل المشاركين واستلام الأرقام",
        en: "6:00 AM - Participant registration and number collection",
      },
      {
        ar: "6:30 صباحاً - إحماء جماعي بقيادة مدربين محترفين",
        en: "6:30 AM - Group warm-up led by professional coaches",
      },
      {
        ar: "7:00 صباحاً - انطلاق الماراثون (مسافة 10 كم)",
        en: "7:00 AM - Marathon start (10 km distance)",
      },
      {
        ar: "8:30 صباحاً - وصول أول المتسابقين وتوزيع المرطبات",
        en: "8:30 AM - Arrival of first runners and distribution of refreshments",
      },
      {
        ar: "10:00 صباحاً - حفل توزيع الجوائز على الفائزين",
        en: "10:00 AM - Award ceremony for the winners",
      },
      {
        ar: "11:00 صباحاً - محاضرة عن أهمية الرياضة للصحة",
        en: "11:00 AM - Lecture on the importance of sports for health",
      },
    ],
  },
  {
    id: 4,
    title: {
      ar: "مهرجان الثقافة السنوي",
      en: "Annual Culture Festival",
    },
    category: {
      ar: "ثقافي",
      en: "Cultural",
    },
    date: "2025-09-15",
    time: {
      ar: "3:00 مساءً - 9:00 مساءً",
      en: "3:00 PM - 9:00 PM",
    },
    location: {
      ar: "الساحة المركزية",
      en: "Central Square",
    },
    address: {
      ar: "الساحة العباسين، وسط المدينة",
      en: "Al Abbaseen Square, City Center",
    },
    image:
      "https://images.pexels.com/photos/10108130/pexels-photo-10108130.jpeg",
    description: {
      ar: "مهرجان ثقافي سنوي يضم عروضاً فنية وتراثية من مختلف الثقافات.",
      en: "An annual cultural festival featuring artistic and heritage shows from various cultures.",
    },
    cost: {
      ar: "20000 ليرة",
      en: "20,000 Lira",
    },
    audience: {
      ar: "جميع الفئات",
      en: "All audiences",
    },
    contact: "00966222222222",
    gallery: [
      "https://images.pexels.com/photos/30457805/pexels-photo-30457805.jpeg",
      "https://images.pexels.com/photos/2239422/pexels-photo-2239422.jpeg",
      "https://images.pexels.com/photos/31547262/pexels-photo-31547262.jpeg",
    ],
    eventSchedule: [
      {
        ar: "3:00 مساءً - افتتاح المهرجان وعروض التراث الشعبي",
        en: "3:00 PM - Festival opening and folk heritage shows",
      },
      {
        ar: "4:30 مساءً - ورشة عمل للحرف اليدوية التقليدية",
        en: "4:30 PM - Traditional handicrafts workshop",
      },
      {
        ar: "5:30 مساءً - عرض فني لفرقة الرقص الفلكلوري",
        en: "5:30 PM - Artistic show by the folk dance troupe",
      },
      {
        ar: "6:30 مساءً - استراحة وتذوق المأكولات الشعبية",
        en: "6:30 PM - Break and tasting of popular foods",
      },
      {
        ar: "7:15 مساءً - مسابقة ثقافية وجوائز قيمة",
        en: "7:15 PM - Cultural competition and valuable prizes",
      },
      {
        ar: "8:30 مساءً - حفل ختامي مع عروض الألعاب النارية",
        en: "8:30 PM - Closing ceremony with fireworks display",
      },
    ],
  },
  {
    id: 5,
    title: {
      ar: "ورشة عمل التصوير الفوتوغرافي",
      en: "Photography Workshop",
    },
    category: {
      ar: "تعليمي",
      en: "Educational",
    },
    date: "2025-09-30",
    time: {
      ar: "10:00 صباحاً - 4:00 مساءً",
      en: "10:00 AM - 4:00 PM",
    },
    location: {
      ar: "قاعة المؤتمرات",
      en: "Conference Hall",
    },
    address: {
      ar: "قاعة المؤتمرات، شارع الحمرا، دمشق",
      en: "Conference Hall, Al Hamra Street, Damascus",
    },
    image: "https://images.pexels.com/photos/3856037/pexels-photo-3856037.jpeg",
    description: {
      ar: "ورشة عمل متخصصة في أساسيات التصوير الفوتوغرافي وتقنياته.",
      en: "A specialized workshop in the basics of photography and its techniques.",
    },
    cost: {
      ar: "مجاني",
      en: "Free",
    },
    audience: {
      ar: "محبو التصوير",
      en: "Photography enthusiasts",
    },
    contact: "00966333333333",
    gallery: [
      "https://images.pexels.com/photos/4270230/pexels-photo-4270230.jpeg",
      "https://images.pexels.com/photos/7206194/pexels-photo-7206194.jpeg",
      "https://images.pexels.com/photos/15380337/pexels-photo-15380337.jpeg",
    ],
    eventSchedule: [
      {
        ar: "10:00 صباحاً - مقدمة عن فن التصوير الفوتوغرافي",
        en: "10:00 AM - Introduction to the art of photography",
      },
      {
        ar: "11:00 صباحاً - أساسيات الإضاءة والتكوين",
        en: "11:00 AM - Basics of lighting and composition",
      },
      {
        ar: "12:00 ظهراً - استراحة غداء",
        en: "12:00 PM - Lunch break",
      },
      {
        ar: "1:00 مساءً - جلسة عملية: التصوير في الأماكن المغلقة",
        en: "1:00 PM - Practical session: Indoor photography",
      },
      {
        ar: "2:30 مساءً - جلسة عملية: التصوير في الأماكن المفتوحة",
        en: "2:30 PM - Practical session: Outdoor photography",
      },
      {
        ar: "3:30 مساءً - مراجعة الصور ونصائح نهائية",
        en: "3:30 PM - Photo review and final tips",
      },
    ],
  },
];

// Function to get current language
function getCurrentLanguage() {
  const lang = document.documentElement.lang;
  return lang || "ar";
}

// Function to get text based on current language
function getText(textObj) {
  if (!textObj) {
    console.warn("Text object is undefined or null");
    return "";
  }

  // If text is a string (not an object)
  if (typeof textObj === "string") {
    return textObj;
  }

  // If object contains language properties
  const lang = getCurrentLanguage();
  const text = textObj[lang] || textObj.ar || textObj.en || "";

  return text;
}

// =======================
// 2. Display Events Function
// =======================
function displayEvents(eventsToShow) {
  const container = document.getElementById("eventsContainer");
  if (!container) return;

  container.innerHTML = "";

  if (eventsToShow.length === 0) {
    const noEventsText = {
      ar: `
        <div class="col-12 text-center py-5">
          <i class="fas fa-calendar-times fa-3x mb-3 text-muted"></i>
          <h4 class="text-muted">لا توجد فعاليات تطابق معايير البحث</h4>
          <p class="text-muted">حاول تعديل معايير البحث أو الاطلاع على جميع الفعاليات</p>
        </div>`,
      en: `
        <div class="col-12 text-center py-5">
          <i class="fas fa-calendar-times fa-3x mb-3 text-muted"></i>
          <h4 class="text-muted">No events match your search criteria</h4>
          <p class="text-muted">Try adjusting your search criteria or browse all events</p>
        </div>`,
    };
    container.innerHTML =
      getCurrentLanguage() === "ar" ? noEventsText.ar : noEventsText.en;
    return;
  }

  eventsToShow.forEach((event) => {
    const eventDate = new Date(event.date);
    const locale = getCurrentLanguage() === "ar" ? "ar-EG" : "en-US";
    const formattedDate = eventDate.toLocaleDateString(locale, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Category color classes
    const categoryClasses = {
      ثقافي: "bg-primary",
      Cultural: "bg-primary",
      تعليمي: "bg-info",
      Educational: "bg-info",
      موسيقي: "bg-danger",
      Musical: "bg-danger",
      رياضي: "bg-success",
      Sports: "bg-success",
    };

    const eventCategory = getText(event.category);

    const categoryClass = categoryClasses[eventCategory] || "bg-secondary";

    const buttonText =
      getCurrentLanguage() === "ar" ? "تفاصيل الفعالية" : "Event Details";

    container.innerHTML += `
      <div class="col-lg-4 col-md-6 mb-4">
        <div class="card event-card h-100">
          <img src="${event.image}" class="card-img-top" alt="${getText(
      event.title
    )}" style="height: 200px; object-fit: cover;">
          <div class="card-body d-flex flex-column">
            <span class="badge ${categoryClass} mb-2">${eventCategory}</span>
            <h5 class="card-title">${getText(event.title)}</h5>
            <p class="card-text flex-grow-1">${getText(event.description)}</p>
            <div class="d-flex justify-content-between align-items-center mb-2">
              <small class="text-muted">
                <i class="fas fa-calendar-alt me-1"></i> ${formattedDate}
              </small>
              <small class="text-muted">
                <i class="fas fa-map-marker-alt me-1"></i> ${getText(
                  event.location
                )}
              </small>
            </div>
            <a href="event.html?id=${
              event.id
            }" class="btn btn-outline-primary mt-auto">${buttonText}</a>
          </div>
        </div>
      </div>`;
  });
}

// =======================
// 3. Display Featured Cards
// =======================
function displayFeaturedCards() {
  const container = document.getElementById("featuredCardsContainer");
  if (!container) return;

  container.innerHTML = "";
  const featuredEvents = events.slice(0, 3);

  featuredEvents.forEach((event) => {
    const eventCategory = getText(event.category);
    const categoryClasses = {
      ثقافي: "bg-primary",
      Cultural: "bg-primary",
      تعليمي: "bg-info",
      Educational: "bg-info",
      موسيقي: "bg-danger",
      Musical: "bg-danger",
    };
    const categoryClass = categoryClasses[eventCategory] || "bg-secondary";

    const eventDate = new Date(event.date);
    const locale = getCurrentLanguage() === "ar" ? "ar-EG" : "en-US";
    const formattedDate = eventDate.toLocaleDateString(locale, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const buttonText =
      getCurrentLanguage() === "ar" ? "تفاصيل الفعالية" : "Event Details";

    container.innerHTML += `
      <div class="col-lg-4 col-md-6 mb-4">
        <div class="card event-card h-100">
          <img src="${event.image}" class="card-img-top" alt="${getText(
      event.title
    )}" style="height: 250px; object-fit: cover;">
          <div class="card-body d-flex flex-column">
            <span class="badge ${categoryClass} mb-2">${eventCategory}</span>
            <h5 class="card-title">${getText(event.title)}</h5>
            <p class="card-text flex-grow-1">${getText(event.description)}</p>
            <div class="d-flex justify-content-between align-items-center mb-2">
              <small class="text-muted">
                <i class="fas fa-calendar-alt me-1"></i> ${formattedDate}
              </small>
              <small class="text-muted">
                <i class="fas fa-map-marker-alt me-1"></i> ${getText(
                  event.location
                )}
              </small>
            </div>
            <a href="event.html?id=${
              event.id
            }" class="btn btn-outline-primary mt-auto">${buttonText}</a>
          </div>
        </div>
      </div>`;
  });
}

// =======================
// 4. Display Featured Events Carousel
// =======================
function displayFeaturedEventsCarousel() {
  const carouselContainer = document.getElementById("featuredEvents");
  if (!carouselContainer) return;

  // Filter events for this week
  const featuredEventsThisWeek = events.filter((event) => {
    const eventDate = new Date(event.date);
    return eventDate;
  });

  // Hide carousel if no events this week
  if (featuredEventsThisWeek.length === 0) {
    carouselContainer.closest("section").style.display = "none";
    return;
  }

  // Update indicators based on number of events (max 3)
  const indicatorsContainer = carouselContainer.querySelector(
    ".carousel-indicators"
  );
  const carouselInner = carouselContainer.querySelector(".carousel-inner");

  // Clear existing content
  indicatorsContainer.innerHTML = "";
  carouselInner.innerHTML = "";

  // Create indicators and carousel items
  featuredEventsThisWeek.slice(0, 3).forEach((event, index) => {
    // Create indicators
    const indicator = document.createElement("button");
    indicator.type = "button";
    indicator.setAttribute("data-bs-target", "#featuredEvents");
    indicator.setAttribute("data-bs-slide-to", index.toString());
    if (index === 0) indicator.classList.add("active");
    indicator.setAttribute("aria-label", `Slide ${index + 1}`);
    indicatorsContainer.appendChild(indicator);

    // Create carousel items
    const carouselItem = document.createElement("div");
    carouselItem.className = `carousel-item ${index === 0 ? "active" : ""}`;
    carouselItem.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${event.image}')`;
    carouselItem.style.backgroundSize = "cover";
    carouselItem.style.backgroundPosition = "center";
    carouselItem.style.height = "500px";

    const eventDate = new Date(event.date);
    const locale = getCurrentLanguage() === "ar" ? "ar-EG" : "en-US";
    const formattedDate = eventDate.toLocaleDateString(locale, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const buttonText =
      getCurrentLanguage() === "ar" ? "تفاصيل أكثر" : "More Details";

    carouselItem.innerHTML = `
      <div class="carousel-caption d-flex flex-column justify-content-center h-100">
        <h2 class="display-5 fw-bold mb-3">${getText(event.title)}</h2>
        <p class="lead mb-4">${getText(event.description)}</p>
        <div class="event-info mb-4">
          <p class="mb-1"><i class="fas fa-calendar-alt me-2"></i> ${formattedDate}</p>
          <p class="mb-1"><i class="fas fa-clock me-2"></i> ${getText(
            event.time
          )}</p>
          <p class="mb-1"><i class="fas fa-map-marker-alt me-2"></i> ${getText(
            event.location
          )}</p>
        </div>
        <a href="event.html?id=${
          event.id
        }" class="btn btn-primary btn-lg px-4">${buttonText}</a>
      </div>
    `;

    carouselInner.appendChild(carouselItem);
  });

  // Hide indicators and controls if less than 2 events
  if (featuredEventsThisWeek.length < 2) {
    carouselContainer.querySelector(".carousel-indicators").style.display =
      "none";
    carouselContainer.querySelector(".carousel-control-prev").style.display =
      "none";
    carouselContainer.querySelector(".carousel-control-next").style.display =
      "none";
  }
}

// =======================
// 5. Display Single Event Details
// =======================
function displayEventDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const eventId = parseInt(urlParams.get("id")) || 0;
  const event = events.find((e) => e.id === eventId);

  if (!event) {
    window.location.href = "events.html";
    return;
  }

  // Update event header
  const eventHeader = document.getElementById("eventHeader");
  if (eventHeader) {
    eventHeader.style.backgroundImage = `linear-gradient(rgba(78, 84, 200, 0.4), rgba(143, 148, 251, 0.4)), url('${event.image}')`;
  }

  const eventTitle = document.getElementById("eventTitle");
  if (eventTitle) {
    eventTitle.textContent = getText(event.title);
  }

  const eventDate = new Date(event.date);
  const locale = getCurrentLanguage() === "ar" ? "ar-EG" : "en-US";
  const formattedDate = eventDate.toLocaleDateString(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const eventDateLocation = document.getElementById("eventDateLocation");
  if (eventDateLocation) {
    eventDateLocation.innerHTML = `<i class="fas fa-calendar-alt me-2"></i> ${formattedDate} | <i class="fas fa-map-marker-alt me-2"></i> ${getText(
      event.location
    )}`;
  }

  // Update event details
  const eventDescription = document.getElementById("eventDescription");
  if (eventDescription) {
    eventDescription.textContent = getText(event.description);
  }

  const eventTime = document.getElementById("eventTime");
  if (eventTime) {
    eventTime.textContent = getText(event.time);
  }

  const eventCost = document.getElementById("eventCost");
  if (eventCost) {
    eventCost.textContent = getText(event.cost);
  }

  const eventAudience = document.getElementById("eventAudience");
  if (eventAudience) {
    eventAudience.textContent = getText(event.audience);
  }

  const eventContact = document.getElementById("eventContact");
  if (eventContact) {
    eventContact.textContent = event.contact;
  }

  const eventAddress = document.getElementById("eventAddress");
  if (eventAddress) {
    eventAddress.innerHTML = `<i class="fas fa-map-marker-alt me-2"></i> ${getText(
      event.address
    )}`;
  }

  // Update section titles based on language
  if (getCurrentLanguage() === "en") {
    const detailTitle = document.querySelector(
      'h4[data-lang-ar="تفاصيل الفعالية"]'
    );
    if (detailTitle) detailTitle.textContent = "Event Details";

    const scheduleTitle = document.querySelector(
      'h4[data-lang-ar="برنامج الفعالية"]'
    );
    if (scheduleTitle) scheduleTitle.textContent = "Event Schedule";

    const galleryTitle = document.querySelector(
      'h4[data-lang-ar="معرض الصور"]'
    );
    if (galleryTitle) galleryTitle.textContent = "Photo Gallery";
  }

  // Display event schedule
  const scheduleList = document.getElementById("eventSchedule");
  if (scheduleList) {
    scheduleList.innerHTML = "";

    if (event.eventSchedule && event.eventSchedule.length > 0) {
      event.eventSchedule.forEach((item) => {
        const scheduleText = getText(item);
        const [time, activity] = scheduleText.split(" - ");
        const listItem = document.createElement("li");
        listItem.className = "list-group-item schedule-item";
        listItem.innerHTML = `
          <div class="schedule-content">
            <div class="schedule-time">
              <i class="fas fa-clock me-2"></i>
              <span class="time-text">${time}</span>
            </div>
            <div class="schedule-activity">
              <i class="fas fa-arrow-left me-2"></i>
              <span class="activity-text">${activity}</span>
            </div>
          </div>
        `;

        scheduleList.appendChild(listItem);
      });
    } else {
      const noScheduleText = {
        ar: `
          <li class="list-group-item text-center text-muted">
            <i class="fas fa-info-circle me-2"></i>
            لا يتوفر برنامج مفصل لهذه الفعالية
          </li>`,
        en: `
          <li class="list-group-item text-center text-muted">
            <i class="fas fa-info-circle me-2"></i>
            No detailed schedule available for this event
          </li>`,
      };
      scheduleList.innerHTML =
        getCurrentLanguage() === "ar" ? noScheduleText.ar : noScheduleText.en;
    }
  }

  // Update button texts
  const addToCalendarBtn = document.getElementById("addToCalendar");
  const shareEventBtn = document.getElementById("shareEvent");

  if (addToCalendarBtn) {
    addToCalendarBtn.textContent =
      getCurrentLanguage() === "ar" ? "إضافة إلى التقويم" : "Add to Calendar";
  }

  if (shareEventBtn) {
    shareEventBtn.textContent =
      getCurrentLanguage() === "ar" ? "مشاركة الفعالية" : "Share Event";
  }

  // Add event listeners to buttons
  addToCalendarBtn?.addEventListener("click", () => {
    const message =
      getCurrentLanguage() === "ar"
        ? "تمت إضافة الفعالية إلى تقويمك"
        : "Event added to your calendar";
    alert(message);
  });

  shareEventBtn?.addEventListener("click", () => {
    if (navigator.share) {
      navigator.share({
        title: getText(event.title),
        text: getText(event.description),
        url: window.location.href,
      });
    } else {
      const message =
        getCurrentLanguage() === "ar" ? "شارك الرابط: " : "Share this link: ";
      alert(message + window.location.href);
    }
  });
}

// =======================
// 6. Display Event Gallery (3 images only)
// =======================
function displayEventGallery() {
  const galleryContainer = document.getElementById("eventGallery");
  if (!galleryContainer) return;
  galleryContainer.innerHTML = "";

  const urlParams = new URLSearchParams(window.location.search);
  const eventId = parseInt(urlParams.get("id")) || 0;
  const event = events.find((e) => e.id === eventId);

  if (!event || !event.gallery || event.gallery.length === 0) {
    const noGalleryText = {
      ar: `
        <div class="col-12 text-center py-5">
          <i class="fas fa-images fa-3x mb-3 text-muted"></i>
          <h4 class="text-muted">لا توجد صور لهذه الفعالية</h4>
        </div>`,
      en: `
        <div class="col-12 text-center py-5">
          <i class="fas fa-images fa-3x mb-3 text-muted"></i>
          <h4 class="text-muted">No photos available for this event</h4>
        </div>`,
    };
    galleryContainer.innerHTML =
      getCurrentLanguage() === "ar" ? noGalleryText.ar : noGalleryText.en;
    return;
  }

  event.gallery.forEach((url, index) => {
    const altText =
      getCurrentLanguage() === "ar"
        ? `صورة ${index + 1}`
        : `Photo ${index + 1}`;
    galleryContainer.innerHTML += `
      <div class="col-md-4 gallery-item mb-4">
        <img src="${url}" class="img-fluid rounded" alt="${altText}" style="height: 200px; object-fit: cover; width: 100%;" />
      </div>`;
  });
}

// =======================
// 7. Filtering and Search Functions
// =======================
function filterEvents() {
  const searchText =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const category = document.getElementById("categoryFilter")?.value || "";
  const date = document.getElementById("dateFilter")?.value || "";
  const location = document.getElementById("locationFilter")?.value || "";

  const filtered = events.filter((event) => {
    const eventTitleAr = event.title.ar.toLowerCase();
    const eventTitleEn = event.title.en.toLowerCase();
    const eventDescriptionAr = event.description.ar.toLowerCase();
    const eventDescriptionEn = event.description.en.toLowerCase();
    const eventCategoryAr = event.category.ar;
    const eventCategoryEn = event.category.en;
    const eventLocationAr = event.location.ar;
    const eventLocationEn = event.location.en;

    // Search in both languages
    const matchesSearch =
      eventTitleAr.includes(searchText) ||
      eventTitleEn.includes(searchText) ||
      eventDescriptionAr.includes(searchText) ||
      eventDescriptionEn.includes(searchText);

    // Category in both languages
    const matchesCategory =
      category === "" ||
      eventCategoryAr === category ||
      eventCategoryEn === category;

    // Location in both languages
    const matchesLocation =
      location === "" ||
      eventLocationAr === location ||
      eventLocationEn === location;

    const matchesDate = date === "" || event.date === date;

    return matchesSearch && matchesCategory && matchesDate && matchesLocation;
  });

  displayEvents(filtered);
}

// Function to update filter options based on language
function updateFilterOptions() {
  const currentLang = getCurrentLanguage();

  // Update category filter
  const categoryFilter = document.getElementById("categoryFilter");
  if (categoryFilter) {
    categoryFilter.innerHTML =
      currentLang === "ar"
        ? `
        <option value="">جميع التصنيفات</option>
        <option value="ثقافي">ثقافي</option>
        <option value="تعليمي">تعليمي</option>
        <option value="موسيقي">موسيقي</option>
        <option value="رياضي">رياضي</option>
      `
        : `
        <option value="">All Categories</option>
        <option value="Cultural">Cultural</option>
        <option value="Educational">Educational</option>
        <option value="Musical">Musical</option>
        <option value="Sports">Sports</option>
      `;
  }

  // Update location filter
  const locationFilter = document.getElementById("locationFilter");
  if (locationFilter) {
    locationFilter.innerHTML =
      currentLang === "ar"
        ? `
        <option value="">جميع المواقع</option>
        <option value="المتحف الوطني">المتحف الوطني</option>
        <option value="قاعة المؤتمرات">قاعة المؤتمرات</option>
        <option value="المسرح المفتوح">المسرح المفتوح</option>
        <option value="منتزه المدينة">منتزه المدينة</option>
        <option value="الساحة المركزية">الساحة المركزية</option>
      `
        : `
        <option value="">All Locations</option>
        <option value="National Museum">National Museum</option>
        <option value="Conference Hall">Conference Hall</option>
        <option value="Open Theater">Open Theater</option>
        <option value="City Park">City Park</option>
        <option value="Central Square">Central Square</option>
      `;
  }

  // Update search input placeholder
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.placeholder =
      currentLang === "ar" ? "ابحث في الفعاليات..." : "Search events...";
  }

  // Update filter button texts
  const applyFiltersBtn = document.getElementById("applyFilters");
  const resetFiltersBtn = document.getElementById("resetFilters");

  if (applyFiltersBtn) {
    applyFiltersBtn.textContent =
      currentLang === "ar" ? "تطبيق الفلترة" : "Apply Filters";
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.textContent =
      currentLang === "ar" ? "إعادة التعيين" : "Reset";
  }
}

// =======================
// 8. Contact Form with Success Message
// =======================
function initContactForm() {
  const form = document.getElementById("contactForm");
  const successAlert = document.getElementById("successAlert");
  if (!form || !successAlert) return;

  // Create message element if not exists
  if (!successAlert.querySelector(".alert-message")) {
    const alertMessage = document.createElement("div");
    alertMessage.className = "alert-message";
    successAlert.appendChild(alertMessage);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const successMessage =
      getCurrentLanguage() === "ar"
        ? "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً."
        : "Your message has been sent successfully! We will contact you soon.";

    successAlert.querySelector(".alert-message").textContent = successMessage;
    successAlert.classList.remove("d-none");

    setTimeout(() => {
      successAlert.classList.add("d-none");
      form.reset();
    }, 5000);
    console.log(successMessage);
  });
}

// =======================
// 9. Initialize Appropriate Functions for Each Page
// =======================
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop();

  switch (currentPage) {
    case "index.html":
      displayEvents(events.slice(0, 3));
      displayFeaturedCards();
      displayFeaturedEventsCarousel();
      break;

    case "events.html":
      console.log("Initializing events page");

      // Update filter options first
      updateFilterOptions();

      // Display all events
      displayEvents(events);

      // Add event listeners for filtering
      const searchInput = document.getElementById("searchInput");
      const applyFilters = document.getElementById("applyFilters");
      const resetFilters = document.getElementById("resetFilters");

      if (searchInput) {
        searchInput.addEventListener("input", filterEvents);
      }

      if (applyFilters) {
        applyFilters.addEventListener("click", filterEvents);
      }

      if (resetFilters) {
        resetFilters.addEventListener("click", () => {
          document.getElementById("searchInput").value = "";
          document.getElementById("categoryFilter").value = "";
          document.getElementById("dateFilter").value = "";
          document.getElementById("locationFilter").value = "";
          displayEvents(events);
        });
      }
      break;

    case "event.html":
      console.log("Initializing event details page");
      displayEventDetails();
      displayEventGallery();
      break;

    case "about.html":
      console.log("Initializing about page");
      break;

    case "contact.html":
      console.log("Initializing contact page");
      initContactForm();
      break;

    default:
      console.log("Unknown page, displaying events anyway");
      displayEvents(events.slice(0, 3));
      displayFeaturedCards();
      displayFeaturedEventsCarousel();
  }
});

// =======================
// 10. Function to Update All Texts When Language Changes
// =======================
function updateAllEventTexts() {
  // Update filter options first
  updateFilterOptions();

  const currentPage = window.location.pathname.split("/").pop();

  switch (currentPage) {
    case "index.html":
      displayEvents(events.slice(0, 3));
      displayFeaturedCards();
      displayFeaturedEventsCarousel();
      break;

    case "events.html":
      // Reapply current filtering with new language
      filterEvents();
      break;

    case "event.html":
      displayEventDetails();
      displayEventGallery();
      break;
  }
}
(function () {
  const toggleId = "themeToggle";
  const storageKey = "siteTheme";

  function applyTheme(theme) {
    // Change the body theme
    document.body.setAttribute("data-bs-theme", theme);

    // Change the button shape
    const btn = document.getElementById(toggleId);
    if (btn) btn.textContent = theme === "light" ? "🌙" : "☀️";

    // Storage of choice
    try {
      localStorage.setItem(storageKey, theme);
    } catch (e) {}
  }

  function init() {
    let theme = "light";
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === "dark" || stored === "light") theme = stored;
    } catch (e) {}

    applyTheme(theme);

    const btn = document.getElementById(toggleId);
    if (!btn) return;

    btn.addEventListener("click", () => {
      const newTheme =
        document.body.getAttribute("data-bs-theme") === "light"
          ? "dark"
          : "light";
      applyTheme(newTheme);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// Add listener for language change event
document.addEventListener("languageChanged", updateAllEventTexts);
