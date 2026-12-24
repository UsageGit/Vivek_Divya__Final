/**
 * ============================================================
 *  VIVEK & DIVYA — BILINGUAL WEDDING CONFIGURATION (EN / MR)
 * ============================================================
 */
window.WEDDING_CONFIG = {
  // Default language on first visit: "en" or "mr"
  defaultLang: "en",

  // Shared URLs & core settings
  countdownISO: "2026-12-27T12:35:00+05:30",
  venueMapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
  homeMapUrl: "https://maps.app.goo.gl/X6qVZbyqDWTdCnjs7",
  musicSrc: "Tum Prem Ho - Reprise.mp3",

  // Paste your deployed Google Apps Script Web App URL here for live Google Sheets RSVPs
  rsvpWebhookUrl: "",

  // Full bilingual content dictionary
  i18n: {
    en: {
      pageTitle: "Vivek & Divya — Wedding Invitation",
      langSwitchLabel: "मराठी",
      langSwitchAria: "Switch website language to Marathi",
      musicAria: "Toggle background music",

      // Envelope splash
      envelopeHint: "Tap the seal to open",
      envelopeSkip: "Skip",
      envelopeAria: "Tap the seal to open the invitation",

      // Hero
      heroKicker: "TOGETHER WITH OUR FAMILIES",
      firstName1: "Vivek",
      firstName2: "Divya",
      weddingDateLongUpper: "SUNDAY, 27 DECEMBER 2026",
      saveTheDate: "Save the Date",

      // Invite card
      blessingLine: "With the blessings of the divine",
      inviteLine: "we request the honour of your presence at the wedding celebration of",
      relation1: "S/O Mr. Shankar & Mrs. Pramila More",
      relation2: "D/O Mr. Nimba & Mrs. Shubhangi Borale",
      weddingDateShort: "27th December 2026",
      weddingTime: "12:35 PM",
      venueName: "Shagun Lawns, Chalisgaon",
      venueNameUpper: "SHAGUN LAWNS, CHALISGAON",
      viewOnMap: "View on Map",

      // Events
      eventsTitle: "Our Events",
      eventsSubtitle: "A celebration journey, in four ceremonies",
      events: [
        {
          name: "Mehendi",
          side: "left",
          date: "25TH DECEMBER 2026",
          time: "8:00 PM",
          venue: "Home, Chalisgaon",
          note: "Greens & florals encouraged",
          icon: "assets/images/event-mehendi.jpg",
          mapUrl: "https://maps.app.goo.gl/X6qVZbyqDWTdCnjs7",
        },
        {
          name: "Sakharpuda",
          side: "right",
          date: "26TH DECEMBER 2026",
          time: "5:15 PM",
          venue: "Shagun Lawns, Chalisgaon",
          note: "Traditional attire · Dhule Road, near Bypass Point",
          iconType: "rings",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
        {
          name: "Haldi",
          side: "left",
          date: "26TH DECEMBER 2026",
          time: "6:15 PM",
          venue: "Shagun Lawns, Chalisgaon",
          note: "Yellow & ivory tones · Dhule Road, near Bypass Point",
          icon: "assets/images/event-haldi.jpg",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
        {
          name: "Shaadi",
          side: "right",
          date: "27TH DECEMBER 2026",
          time: "12:35 PM",
          venue: "Shagun Lawns, Chalisgaon",
          note: "Dhule Road, near Bypass Point, Chalisgaon, Dist. Jalgaon",
          icon: "assets/images/event-shaadi.jpg",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
      ],

      // Gallery
      galleryTitle: "Our Moments",
      gallerySubtitle: "A few quiet frames before the music begins",
      gallery: [
        { src: "assets/images/gallery-1.jpg", caption: "Hand in hand" },
        { src: "assets/images/gallery-2.jpg", caption: "The first dance" },
        { src: "assets/images/gallery-4.jpg", caption: "Golden hour" },
      ],

      // RSVP
      rsvpTitle: "Will you come?",
      rsvpSubtitle: "A seat at our table is already yours",
      labelName: "Your Name",
      placeholderName: "Full name",
      labelPhone: "Phone Number",
      placeholderPhone: "+91 ...",
      labelAttend: "Will you be there?",
      choiceYes: "Joyfully Yes",
      choiceNo: "Regretfully No",
      labelGuests: "Number of Guests",
      labelMessage: "A Message for Us",
      placeholderMessage: "Your blessings & wishes...",
      sendYes: "Send RSVP",
      sendNo: "Send my regrets",
      thanksTitle: "We cannot wait to celebrate with you!",
      thanksText: (name, guests) =>
        `Thank you, ${name}. We have reserved ${guests} ${guests === 1 ? "seat" : "seats"} with love.`,
      regretsTitle: (name) => `We will miss you, ${name}.`,
      regretsText: "Would you like us to send a glowing wish lantern into the sky in your name?",
      sendLanternBtn: "Send it up for me",
      editAnother: "Edit / Send another",
      friendFallback: "friend",
      regretLanternText: (name) => `For ${name}, who cannot be with us`,

      // Countdown
      countdownEyebrow: "Counting Down to",
      countdownForever: "Forever",
      cdDays: "Days",
      cdHours: "Hours",
      cdMins: "Minutes",
      cdSecs: "Seconds",

      // Footer
      farewellLine1: "Come early. Stay late.",
      farewellLine2: "Dance badly with us.",
      releaseWishBtn: "Release a Wish Lantern",
      wishes: [
        "May the tea be hot and the arguments short.",
        "To a lifetime of shared sunsets & laughter.",
        "May your home always smell of roses and cardamom.",
        "Wishing you endless joy, grace, and adventure.",
        "May every dance step feel like your first.",
        "Here is to forever, gently and wholeheartedly.",
      ],
      signoffNote: "With all our love",
      familiesLine: "More Family, Kajgaon (Pimpri)",
      heartPrefix: "Made with",
      heartSuffix: "for our people",
      footerCredit: "#VivekwedsDivya",
    },

    mr: {
      pageTitle: "विवेक व दिव्या — शुभविवाह निमंत्रण",
      langSwitchLabel: "English",
      langSwitchAria: "Switch website language to English",
      musicAria: "संगीत सुरू किंवा बंद करा",

      // Envelope splash
      envelopeHint: "निमंत्रण उघडण्यासाठी मुद्रेवर क्लिक करा",
      envelopeSkip: "पुढे जा",
      envelopeAria: "निमंत्रण उघडण्यासाठी मुद्रेवर क्लिक करा",

      // Hero
      heroKicker: "सस्नेह निमंत्रण · सहकुटुंब सहपरिवार",
      firstName1: "विवेक",
      firstName2: "दिव्या",
      weddingDateLongUpper: "रविवार, दि. २७ डिसेंबर २०२६",
      saveTheDate: "तारीख लक्षात ठेवा",

      // Invite card
      blessingLine: "ईश्वरी कृपेने व वडीलधाऱ्यांच्या आशीर्वादाने",
      inviteLine: "आयुष्यातील एका नव्या व सुंदर प्रवासाच्या शुभ सोहळ्यास आपणांस सहकुटुंब मनःपूर्वक आमंत्रित करीत आहोत",
      relation1: "श्री. शंकर व सौ. प्रमिला मोरे यांचे सुपुत्र",
      relation2: "श्री. निंबा व सौ. शुभांगी बोराळे यांची सुकन्या",
      weddingDateShort: "२७ डिसेंबर २०२६",
      weddingTime: "दुपारी १२:३५ वाजता",
      venueName: "शगुन लॉन्स, चाळीसगाव",
      venueNameUpper: "शगुन लॉन्स, चाळीसगाव, जि. जळगाव",
      viewOnMap: "नकाशावर पहा",

      // Events
      eventsTitle: "शुभ सोहळे",
      eventsSubtitle: "चार आनंदमयी सोहळ्यांची मंगलमय परंपरा",
      events: [
        {
          name: "मेहंदी",
          side: "left",
          date: "२५ डिसेंबर २०२६",
          time: "रात्री ८:०० वाजता",
          venue: "निवासस्थान, चाळीसगाव",
          note: "हिरवा व फुलांच्या रंगातील पारंपरिक पोशाख",
          icon: "assets/images/event-mehendi.jpg",
          mapUrl: "https://maps.app.goo.gl/X6qVZbyqDWTdCnjs7",
        },
        {
          name: "साखरपुडा",
          side: "right",
          date: "२६ डिसेंबर २०२६",
          time: "सायंकाळी ५:१५ वाजता",
          venue: "शगुन लॉन्स, चाळीसगाव",
          note: "पारंपरिक पोशाख · धुळे रोड, बायपास पॉईंटजवळ",
          iconType: "rings",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
        {
          name: "हळद",
          side: "left",
          date: "२६ डिसेंबर २०२६",
          time: "सायंकाळी ६:१५ वाजता",
          venue: "शगुन लॉन्स, चाळीसगाव",
          note: "पिवळा व पांढरा पोशाख · धुळे रोड, बायपास पॉईंटजवळ",
          icon: "assets/images/event-haldi.jpg",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
        {
          name: "शुभविवाह",
          side: "right",
          date: "२७ डिसेंबर २०२६",
          time: "दुपारी १२:३५ वाजता",
          venue: "शगुन लॉन्स, चाळीसगाव",
          note: "धुळे रोड, बायपास पॉईंटजवळ, चाळीसगाव, जि. जळगाव",
          icon: "assets/images/event-shaadi.jpg",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
      ],

      // Gallery
      galleryTitle: "आमचे काही क्षण",
      gallerySubtitle: "सप्तपदीपूर्वीच्या काही सुंदर आठवणी",
      gallery: [
        { src: "assets/images/gallery-1.jpg", caption: "हातात हात" },
        { src: "assets/images/gallery-2.jpg", caption: "पहिला नृत्यक्षण" },
        { src: "assets/images/gallery-4.jpg", caption: "सोनेरी संध्याकाळ" },
      ],

      // RSVP
      rsvpTitle: "आपण उपस्थित राहणार का?",
      rsvpSubtitle: "आपली उपस्थिती हीच आमच्यासाठी अनमोल भेट",
      labelName: "आपले पूर्ण नाव",
      placeholderName: "पूर्ण नाव लिहा",
      labelPhone: "मोबाईल क्रमांक",
      placeholderPhone: "+91 ...",
      labelAttend: "आपण सोहळ्याला उपस्थित राहणार का?",
      choiceYes: "सस्नेह होकार",
      choiceNo: "विनम्र नकार",
      labelGuests: "एकूण पाहुण्यांची संख्या",
      labelMessage: "आमच्यासाठी शुभेच्छा संदेश",
      placeholderMessage: "आपले शुभाशीर्वाद व शुभेच्छा...",
      sendYes: "उपस्थिती नोंदवा",
      sendNo: "विनम्र निरोप पाठवा",
      thanksTitle: "आपले सहर्ष स्वागत करण्यास आम्ही उत्सुक आहोत!",
      thanksText: (name, guests) =>
        `धन्यवाद, ${name}. आम्ही आपणासाठी व आपल्या ${guests} पाहुण्यांसाठी सस्नेह व्यवस्था नोंदवली आहे.`,
      regretsTitle: (name) => `आपली उणीव आम्हाला नक्कीच भासेल, ${name}.`,
      regretsText: "आपल्या नावाने शुभेच्छांचा एक तेजस्वी कंदील आकाशात सोडूया का?",
      sendLanternBtn: "माझ्या नावाने कंदील सोडा",
      editAnother: "पुन्हा नोंदवा / बदला",
      friendFallback: "मित्र",
      regretLanternText: (name) => `${name} यांच्या शुभाशीर्वादांसह`,

      // Countdown
      countdownEyebrow: "आतुरता त्या मंगल क्षणाची",
      countdownForever: "शुभविवाह",
      cdDays: "दिवस",
      cdHours: "तास",
      cdMins: "मिनिटे",
      cdSecs: "सेकंद",

      // Footer
      farewellLine1: "आपली उपस्थिती, प्रेम आणि शुभाशीर्वाद",
      farewellLine2: "आमच्यासाठी अत्यंत मोलाचे आहेत.",
      releaseWishBtn: "शुभेच्छांचा कंदील सोडा",
      wishes: [
        "सुखी संसार आणि अखंड स्नेहाच्या हार्दिक शुभेच्छा.",
        "प्रत्येक सकाळ आनंदी आणि प्रत्येक संध्याकाळ सुखद जावो.",
        "नवीन आयुष्याचा हा प्रवास प्रेम व विश्वासाने फुलो.",
        "हसत-खेळत, एकमेकांच्या साथीने आयुष्य समृद्ध होवो.",
        "दोघांचे नाते सदा बहरत राहो हीच सदिच्छा.",
        "भावी आयुष्यासाठी मनःपूर्वक शुभाशीर्वाद.",
      ],
      signoffNote: "आपलाच स्नेहांकित",
      familiesLine: "समस्त मोरे परिवार, कजगाव (पिंप्री)",
      heartPrefix: "आमच्या प्रियजनांसाठी",
      heartSuffix: "ने साकारलेले",
      footerCredit: "#VivekwedsDivya",
    },
  },
};
