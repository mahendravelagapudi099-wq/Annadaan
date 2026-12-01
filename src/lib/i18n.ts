import type { DonationStatus, Locale } from "@/types/annadaan";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  te: "తెలుగు",
  hi: "हिन्दी",
};

export type TranslationMap = {
  appName: string;
  cityName: string;
  tagline: string;
  brandMotif: string;
  skipToContent: string;
  navHowItWorks: string;
  navWhereWeServe: string;
  navFoodSafety: string;
  navJoin: string;
  ctaJoinNetwork: string;
  heroHeadline: string;
  heroSubheadline: string;
  ctaDonate: string;
  ctaReceiveVolunteer: string;
  trustChipNgos: string;
  trustChipSafety: string;
  trustChipVolunteers: string;
  heroStatusReady: string;
  scrollExplore: string;
  pilotBadge: string;
  liveNetworkBadge: string;
  mealsSaved: string;
  donationsCompleted: string;
  partnersJoined: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  mockAlertBadge: string;
  mockAlertTitle: string;
  mockAlertItems: string;
  mockAlertWindow: string;
  mockAlertClaim: string;
  mockAlertNote: string;
  whereWeServeTitle: string;
  whereWeServeSubtitle: string;
  mosaicBusStand: string;
  mosaicRailway: string;
  mosaicElderly: string;
  mosaicFootpath: string;
  lightboxClose: string;
  lightboxPrev: string;
  lightboxNext: string;
  beforeAfterTitle: string;
  beforeAfterSubtitle: string;
  beforeAfterBeforeLabel: string;
  beforeAfterAfterLabel: string;
  beforeAfterAriaLabel: string;
  beforeAfterCaption: string;
  joinTitle: string;
  joinSubtitle: string;
  joinDonorTitle: string;
  joinDonorBenefit: string;
  joinDonorCta: string;
  joinReceiverTitle: string;
  joinReceiverBenefit: string;
  joinReceiverCta: string;
  joinVolunteerTitle: string;
  joinVolunteerBenefit: string;
  joinVolunteerCta: string;
  safetyTitle: string;
  safetySubtitle: string;
  safetyWindowValue: string;
  safetyWindowLabel: string;
  safetyRule1: string;
  safetyRule2: string;
  safetyRule3: string;
  safetyNoticeBanner: string;
  finalCtaTitle: string;
  finalCtaSubtitle: string;
  footerQuickLinks: string;
  footerAreasTitle: string;
  footerLanguageTitle: string;
  footerCopyright: string;
  footerSignIn: string;
  footerImpactLedger: string;
  mobileDonateSticky: string;
  loginTitle: string;
  phoneLabel: string;
  sendOtp: string;
  verifyOtp: string;
  resendIn: string;
  resendOtp: string;
  postSurplusFood: string;
  activeTab: string;
  pastTab: string;
  availableFood: string;
  claimedByMe: string;
  pickupsTitle: string;
  myPickups: string;
  needsVolunteer: string;
  notificationsTitle: string;
  markAllRead: string;
  historyImpactTitle: string;
  profileSettingsTitle: string;
  adminPanelTitle: string;
  shareOnWhatsapp: string;
  retry: string;
  logout: string;
  pendingVerificationTitle: string;
  pendingVerificationDesc: string;
  claimFood: string;
  acceptPickup: string;
  cancelDonation: string;
  editDonation: string;
  confirmReceipt: string;
  searchPlaceholder: string;
  statusLabels: Record<DonationStatus, string>;
};

export const TRANSLATIONS: Record<Locale, TranslationMap> = {
  en: {
    appName: "Annadaan",
    cityName: "Hyderabad",
    tagline: "Save Food Share Food",
    brandMotif: "Save Food Share Food • Hyderabad",
    skipToContent: "Skip to content",
    navHowItWorks: "How it works",
    navWhereWeServe: "Where we serve",
    navFoodSafety: "Food safety",
    navJoin: "Join",
    ctaJoinNetwork: "Join Hyderabad Network",
    heroHeadline: "Don't waste food. Feed someone.",
    heroSubheadline:
      "Connecting caterers, function halls and restaurants across Hyderabad with verified NGOs, orphanages and shelters through local volunteers.",
    ctaDonate: "I have food to donate",
    ctaReceiveVolunteer: "I want to receive or volunteer",
    trustChipNgos: "Verified NGOs",
    trustChipSafety: "4-hour safety rule",
    trustChipVolunteers: "Hyderabad volunteers",
    heroStatusReady: "Fresh food ready to share",
    scrollExplore: "Scroll to explore",
    pilotBadge: "Our pilot so far",
    liveNetworkBadge: "Verified city rescue",
    mealsSaved: "Meals saved",
    donationsCompleted: "Donations done",
    partnersJoined: "NGOs & volunteers",
    howItWorksTitle: "How it works",
    howItWorksSubtitle: "Three calm, accountable steps from kitchen surplus to a hot plate.",
    step1Title: "Post Surplus Food",
    step1Desc: "Caterers or hosts list cooked food with safe-until time and pickup pin in under 2 minutes.",
    step2Title: "Verified NGO Claims",
    step2Desc: "Nearby shelters within 10 km get instant alerts and claim what they can serve.",
    step3Title: "Volunteer Delivers",
    step3Desc: "A verified local volunteer checks food quality, picks it up, and delivers safely.",
    mockAlertBadge: "Sample alert preview",
    mockAlertTitle: "New donation near you",
    mockAlertItems: "Freshly packed cooked meals • Madhapur kitchen",
    mockAlertWindow: "Safe-until window active",
    mockAlertClaim: "Claim",
    mockAlertNote: "Phone details stay masked until a verified shelter claims.",
    whereWeServeTitle: "Where we serve",
    whereWeServeSubtitle:
      "Local pickup routes reaching families, commuters, and elders across Hyderabad neighbourhoods.",
    mosaicBusStand: "Bus stands",
    mosaicRailway: "Railway platforms",
    mosaicElderly: "Elderly homes",
    mosaicFootpath: "Street footpaths",
    lightboxClose: "Close gallery",
    lightboxPrev: "Previous photo",
    lightboxNext: "Next photo",
    beforeAfterTitle: "The evening handoff",
    beforeAfterSubtitle: "Slide across to see what one rescued meal changes.",
    beforeAfterBeforeLabel: "Before",
    beforeAfterAfterLabel: "After",
    beforeAfterAriaLabel: "Compare evening street footpath before and after hot meal delivery",
    beforeAfterCaption: "One meal changes the evening.",
    joinTitle: "Join us across Hyderabad",
    joinSubtitle: "Choose how you participate—donating surplus, serving communities, or driving a route.",
    joinDonorTitle: "Donate surplus food",
    joinDonorBenefit: "List unserved freshly cooked trays from halls, caterers, and canteens in minutes.",
    joinDonorCta: "Join as Donor",
    joinReceiverTitle: "Receive for your shelter",
    joinReceiverBenefit: "Verified NGOs, orphanages, and old-age homes claim hot meals within nearby zones.",
    joinReceiverCta: "Join as Receiver",
    joinVolunteerTitle: "Volunteer delivery",
    joinVolunteerBenefit: "Run verified kitchen-to-shelter pickups along your daily Hyderabad commute.",
    joinVolunteerCta: "Join as Volunteer",
    safetyTitle: "Food Safety First",
    safetySubtitle: "Every meal shared on Annadaan follows strict hygiene and timing rules.",
    safetyWindowValue: "4 hrs",
    safetyWindowLabel: "Safe rescue window",
    safetyRule1: "Only freshly cooked, covered food untouched by guests may be posted.",
    safetyRule2: "Auto-expires 4 hours after cooking unless extended safely with chilled storage.",
    safetyRule3: "Phone numbers stay private until an NGO claims the donation.",
    safetyNoticeBanner:
      "Food Safety Notice: Ensure food is covered, unspoiled, free of off-odors, and within its safe-until window.",
    finalCtaTitle: "Ready tonight in Hyderabad?",
    finalCtaSubtitle:
      "Partner kitchens, verified shelters, and evening volunteers keeping fresh food off the bin.",
    footerQuickLinks: "Quick links",
    footerAreasTitle: "Areas we cover",
    footerLanguageTitle: "Language",
    footerCopyright: "© 2026 Annadaan Hyderabad. Community surplus food rescue network.",
    footerSignIn: "Sign in",
    footerImpactLedger: "Impact ledger",
    mobileDonateSticky: "Donate food",
    loginTitle: "Sign in with Phone",
    phoneLabel: "10-digit Mobile Number (+91)",
    sendOtp: "Send 6-digit OTP",
    verifyOtp: "Verify & Continue",
    resendIn: "Resend OTP in",
    resendOtp: "Resend OTP",
    postSurplusFood: "Post surplus food",
    activeTab: "Active",
    pastTab: "Past",
    availableFood: "Available Food",
    claimedByMe: "Claimed by me",
    pickupsTitle: "Pickups",
    myPickups: "My pickups",
    needsVolunteer: "Needs Volunteer",
    notificationsTitle: "Notifications",
    markAllRead: "Mark all read",
    historyImpactTitle: "History & Impact",
    profileSettingsTitle: "Profile & Settings",
    adminPanelTitle: "Admin Verification & Monitor",
    shareOnWhatsapp: "Share on WhatsApp",
    retry: "Retry",
    logout: "Log out",
    pendingVerificationTitle: "Verification Pending",
    pendingVerificationDesc:
      "An Annadaan admin is reviewing your organization/volunteer details. You can view your profile while waiting.",
    claimFood: "Claim this food",
    acceptPickup: "Accept pickup",
    cancelDonation: "Cancel Donation",
    editDonation: "Edit Donation",
    confirmReceipt: "Confirm Receipt & Feedback",
    searchPlaceholder: "Search area or food item (e.g. Madhapur, Biryani)",
    statusLabels: {
      posted: "Posted",
      claimed: "Claimed",
      volunteer_assigned: "Volunteer Assigned",
      picked_up: "Picked Up",
      delivered: "Delivered",
      completed: "Completed",
      expired: "Expired",
      cancelled: "Cancelled",
    },
  },
  te: {
    appName: "అన్నదానం",
    cityName: "హైదరాబాద్",
    tagline: "ఆహారాన్ని కాపాడండి పంచుకోండి",
    brandMotif: "ఆహారాన్ని కాపాడండి • హైదరాబాద్",
    skipToContent: "విషయానికి వెళ్ళండి",
    navHowItWorks: "ఎలా పనిచేస్తుంది",
    navWhereWeServe: "సేవా ప్రాంతాలు",
    navFoodSafety: "ఆహార భద్రత",
    navJoin: "చేరండి",
    ctaJoinNetwork: "హైదరాబాద్ నెట్‌వర్క్‌లో చేరండి",
    heroHeadline: "ఆహారాన్ని వృథా చేయకండి. ఆకలి తీర్చండి.",
    heroSubheadline:
      "హైదరాబాద్‌లోని క్యాటరర్లు, ఫంక్షన్ హాళ్లు మరియు రెస్టారెంట్ల మిగులు ఆహారాన్ని స్వచ్ఛంద సేవకుల ద్వారా నమోదిత ఎన్జీవోలు, అనాథాశ్రమాలకు చేరుస్తాము.",
    ctaDonate: "నా వద్ద దానం చేయడానికి ఆహారం ఉంది",
    ctaReceiveVolunteer: "నేను ఆహారం స్వీకరించాలి లేదా వాలంటీర్ అవ్వాలి",
    trustChipNgos: "ధృవీకరించిన ఎన్జీవోలు",
    trustChipSafety: "4-గంటల భద్రతా నియమం",
    trustChipVolunteers: "హైదరాబాద్ వాలంటీర్లు",
    heroStatusReady: "పంచుకోవడానికి తాజా ఆహారం సిద్ధం",
    scrollExplore: "కిందికి స్క్రోల్ చేయండి",
    pilotBadge: "ఇప్పటివరకు మా పైలట్ ప్రయాణం",
    liveNetworkBadge: "నగర ఆహార సేకరణ",
    mealsSaved: "ఆదా భోజనాలు",
    donationsCompleted: "పూర్తయిన దానాలు",
    partnersJoined: "భాగస్వాములు",
    howItWorksTitle: "ఎలా పనిచేస్తుంది",
    howItWorksSubtitle: "వంటగది మిగులు నుండి ఆకలి తీర్చే ప్లేట్ వరకు మూడు బాధ్యతాయుత దశలు.",
    step1Title: "మిగులు ఆహారాన్ని పోస్ట్ చేయండి",
    step1Desc: "వండిన ఆహారం, సురక్షిత సమయం మరియు పికప్ పిన్‌ను 2 నిమిషాల్లో నమోదు చేయండి.",
    step2Title: "ధృవీకరించిన ఎన్జీవో క్లెయిమ్ చేస్తుంది",
    step2Desc: "10 కి.మీ పరిధిలోని ఆశ్రమాలకు తక్షణ నోటిఫికేషన్ అందుతుంది.",
    step3Title: "వాలంటీర్ డెలివరీ",
    step3Desc: "ధృవీకరించిన వాలంటీర్ ఆహార నాణ్యతను చూసి సురక్షితంగా చేరుస్తారు.",
    mockAlertBadge: "నమూనా అలర్ట్",
    mockAlertTitle: "మీ సమీపంలో కొత్త ఆహార దానం",
    mockAlertItems: "తాజాగా ప్యాక్ చేసిన భోజనాలు • మాధాపూర్",
    mockAlertWindow: "సురక్షిత సమయ పరిధి లోపల ఉంది",
    mockAlertClaim: "క్లెయిమ్",
    mockAlertNote: "ఆశ్రమం క్లెయిమ్ చేసే వరకు ఫోన్ నంబర్లు గోప్యంగా ఉంటాయి.",
    whereWeServeTitle: "మేము సేవ చేసే ప్రాంతాలు",
    whereWeServeSubtitle:
      "హైదరాబాద్ అంతటా కుటుంబాలు, ప్రయాణికులు మరియు వృద్ధులకు చేరుతున్న స్థానిక మార్గాలు.",
    mosaicBusStand: "బస్ స్టాండ్లు",
    mosaicRailway: "రైల్వే ప్లాట్‌ఫారమ్‌లు",
    mosaicElderly: "వృద్ధాశ్రమాలు",
    mosaicFootpath: "వీధి ఫుట్‌పాత్‌లు",
    lightboxClose: "గ్యాలరీ మూసివేయండి",
    lightboxPrev: "మునుపటి చిత్రం",
    lightboxNext: "తదుపరి చిత్రం",
    beforeAfterTitle: "సాయంత్రం మార్పు",
    beforeAfterSubtitle: "ఒక్క వేడి భోజనం తీసుకువచ్చే మార్పును స్లైడ్ చేసి చూడండి.",
    beforeAfterBeforeLabel: "ముందు",
    beforeAfterAfterLabel: "తర్వాత",
    beforeAfterAriaLabel: "భోజనానికి ముందు మరియు తర్వాత ఫుట్‌పాత్ దృశ్యాన్ని పోల్చండి",
    beforeAfterCaption: "ఒక భోజనం సాయంత్రాన్ని మారుస్తుంది.",
    joinTitle: "హైదరాబాద్ నెట్‌వర్క్‌లో చేరండి",
    joinSubtitle: "మీరు ఆహారాన్ని దానం చేయండి, స్వీకరించండి లేదా వాలంటీర్‌గా చేరండి.",
    joinDonorTitle: "మిగులు ఆహారాన్ని దానం చేయండి",
    joinDonorBenefit: "ఫంక్షన్ హాళ్లు మరియు రెస్టారెంట్లలో మిగిలిన తాజా ఆహారాన్ని నిమిషాల్లో నమోదు చేయండి.",
    joinDonorCta: "దాతగా చేరండి",
    joinReceiverTitle: "ఆశ్రమం కోసం స్వీకరించండి",
    joinReceiverBenefit: "ధృవీకరించిన ఎన్జీవోలు సమీప ప్రాంతాల నుండి తాజా భోజనాలను క్లెయిమ్ చేయవచ్చు.",
    joinReceiverCta: "స్వీకర్తగా చేరండి",
    joinVolunteerTitle: "వాలంటీర్ డెలివరీ",
    joinVolunteerBenefit: "మీ రోజువారీ ప్రయాణంలో వంటగది నుండి ఆశ్రమానికి ఆహారాన్ని చేరవేయండి.",
    joinVolunteerCta: "వాలంటీర్‌గా చేరండి",
    safetyTitle: "ఆహార భద్రత మొదటి ప్రాధాన్యత",
    safetySubtitle: "అన్నదానంలో ప్రతి భోజనం కఠినమైన పరిశుభ్రత మరియు సమయ నియమాలను పాటిస్తుంది.",
    safetyWindowValue: "4 గం",
    safetyWindowLabel: "సురక్షిత పంపిణీ సమయం",
    safetyRule1: "తాజాగా వండిన, మూతపెట్టిన మరియు అతిథులు ముట్టని ఆహారాన్ని మాత్రమే పోస్ట్ చేయాలి.",
    safetyRule2: "వండిన 4 గంటల తర్వాత ఆహారం ఆటోమేటిక్‌గా ఎక్స్‌పైర్ అవుతుంది.",
    safetyRule3: "దానం క్లెయిమ్ అయ్యే వరకు ఫోన్ నంబర్లు గోప్యంగా ఉంటాయి.",
    safetyNoticeBanner:
      "ఆహార భద్రతా సూచన: ఆహారం మూతపెట్టి, తాజాగా మరియు సురక్షిత సమయంలో ఉందని నిర్ధారించండి.",
    finalCtaTitle: "ఈ రోజు సాయం చేయడానికి సిద్ధమా?",
    finalCtaSubtitle: "హైదరాబాద్‌లో తాజా ఆహారాన్ని అవసరమైన వారికి చేర్చే భాగస్వాములతో కలవండి.",
    footerQuickLinks: "త్వరిత లింకులు",
    footerAreasTitle: "సేవా ప్రాంతాలు",
    footerLanguageTitle: "భాష",
    footerCopyright: "© 2026 అన్నదానం హైదరాబాద్. కమ్యూనిటీ మిగులు ఆహార సేకరణ నెట్‌వర్క్.",
    footerSignIn: "సైన్ ఇన్",
    footerImpactLedger: "ప్రభావ నివేదిక",
    mobileDonateSticky: "ఆహారం దానం చేయండి",
    loginTitle: "ఫోన్ నంబర్‌తో సైన్ ఇన్ చేయండి",
    phoneLabel: "10 అంకెల మొబైల్ నంబర్ (+91)",
    sendOtp: "6 అంకెల OTP పంపండి",
    verifyOtp: "ధృవీకరించండి",
    resendIn: "OTP మళ్లీ పంపడానికి",
    resendOtp: "OTP మళ్లీ పంపండి",
    postSurplusFood: "మిగులు ఆహారాన్ని పోస్ట్ చేయండి",
    activeTab: "యాక్టివ్",
    pastTab: "గత దానాలు",
    availableFood: "అందుబాటులో ఉన్న ఆహారం",
    claimedByMe: "నేను క్లెయిమ్ చేసినవి",
    pickupsTitle: "పికప్‌లు",
    myPickups: "నా పికప్‌లు",
    needsVolunteer: "వాలంటీర్ అవసరం",
    notificationsTitle: "నోటిఫికేషన్లు",
    markAllRead: "అన్నీ చదివినట్లు గుర్తించు",
    historyImpactTitle: "చరిత్ర & ప్రభావం",
    profileSettingsTitle: "ప్రొఫైల్ & సెట్టింగ్స్",
    adminPanelTitle: "అడ్మిన్ ధృవీకరణ ప్యానెల్",
    shareOnWhatsapp: "WhatsApp లో షేర్ చేయండి",
    retry: "మళ్లీ ప్రయత్నించండి",
    logout: "లాగ్ అవుట్",
    pendingVerificationTitle: "ధృవీకరణ పెండింగ్‌లో ఉంది",
    pendingVerificationDesc:
      "అన్నదానం అడ్మిన్ మీ వివరాలను పరిశీలిస్తున్నారు. ఆమోదం తర్వాత మీరు అన్ని ఫీచర్లను ఉపయోగించవచ్చు.",
    claimFood: "ఈ ఆహారాన్ని క్లెయిమ్ చేయండి",
    acceptPickup: "పికప్ అంగీకరించండి",
    cancelDonation: "దానాన్ని రద్దు చేయండి",
    editDonation: "దానాన్ని సవరించండి",
    confirmReceipt: "స్వీకరణను నిర్ధారించండి",
    searchPlaceholder: "ప్రాంతం లేదా ఆహారం వెతకండి",
    statusLabels: {
      posted: "పోస్ట్ చేయబడింది",
      claimed: "క్లెయిమ్ అయింది",
      volunteer_assigned: "వాలంటీర్ నియమించబడ్డారు",
      picked_up: "పికప్ అయింది",
      delivered: "డెలివరీ అయింది",
      completed: "పూర్తయింది",
      expired: "గడువు ముగిసింది",
      cancelled: "రద్దు చేయబడింది",
    },
  },
  hi: {
    appName: "अन्नदान",
    cityName: "हैदराबाद",
    tagline: "भोजन बचाएँ भोजन बाँटें",
    brandMotif: "भोजन बचाएँ • हैदराबाद",
    skipToContent: "सामग्री पर जाएँ",
    navHowItWorks: "कैसे काम करता है",
    navWhereWeServe: "सेवा क्षेत्र",
    navFoodSafety: "भोजन सुरक्षा",
    navJoin: "जुड़ें",
    ctaJoinNetwork: "हैदराबाद नेटवर्क से जुड़ें",
    heroHeadline: "खाना बर्बाद न करें। किसी का पेट भरें।",
    heroSubheadline:
      "हैदराबाद में कैटरर्स, फंक्शन हॉल और रेस्तरां के बचे हुए शुद्ध भोजन को स्वयंसेवकों के माध्यम से सत्यापित एनजीओ, अनाथालयों और आश्रयों तक पहुँचाएँ।",
    ctaDonate: "मेरे पास दान करने के लिए भोजन है",
    ctaReceiveVolunteer: "मैं भोजन प्राप्त करना या स्वयंसेवा करना चाहता हूँ",
    trustChipNgos: "सत्यापित एनजीओ",
    trustChipSafety: "4-घंटे का सुरक्षा नियम",
    trustChipVolunteers: "हैदराबाद स्वयंसेवक",
    heroStatusReady: "साझा करने के लिए ताज़ा भोजन तैयार",
    scrollExplore: "नीचे स्क्रॉल करें",
    pilotBadge: "हमारा अब तक का पायलट",
    liveNetworkBadge: "सत्यापित भोजन बचाव",
    mealsSaved: "भोजन बचाए",
    donationsCompleted: "दान पूर्ण",
    partnersJoined: "एनजीओ व स्वयंसेवक",
    howItWorksTitle: "कैसे काम करता है",
    howItWorksSubtitle: "रसोई के अतिरिक्त भोजन से सम्मानपूर्वक थाली तक तीन स्पष्ट चरण।",
    step1Title: "अतिरिक्त भोजन पोस्ट करें",
    step1Desc: "पका हुआ भोजन, सुरक्षित समय और पिकअप पिन 2 मिनट से कम में दर्ज करें।",
    step2Title: "सत्यापित एनजीओ दावा करता है",
    step2Desc: "10 किमी के भीतर आश्रयों को तुरंत सूचना मिलती है और वे दावा करते हैं।",
    step3Title: "स्वयंसेवक पहुँचाता है",
    step3Desc: "सत्यापित स्वयंसेवक गुणवत्ता जांचकर सुरक्षित रूप से डिलीवरी करता है।",
    mockAlertBadge: "नमूना सूचना",
    mockAlertTitle: "आपके पास नया भोजन दान",
    mockAlertItems: "ताज़ा पैक किया पका भोजन • माधापुर",
    mockAlertWindow: "सुरक्षित समय सीमा सक्रिय",
    mockAlertClaim: "दावा करें",
    mockAlertNote: "सत्यापित एनजीओ के दावे तक फ़ोन नंबर निजी रहते हैं।",
    whereWeServeTitle: "हम जहाँ सेवा देते हैं",
    whereWeServeSubtitle:
      "हैदराबाद के बस अड्डों, स्टेशनों और बस्तियों तक पहुँचते स्थानीय स्वयंसेवक मार्ग।",
    mosaicBusStand: "बस स्टैंड",
    mosaicRailway: "रेलवे प्लेटफ़ॉर्म",
    mosaicElderly: "वृद्धाश्रम",
    mosaicFootpath: "सड़क फ़ुटपाथ",
    lightboxClose: "गैलरी बंद करें",
    lightboxPrev: "पिछली तस्वीर",
    lightboxNext: "अगली तस्वीर",
    beforeAfterTitle: "शाम का बदलाव",
    beforeAfterSubtitle: "एक बचाए गए भोजन का अंतर देखने के लिए स्लाइड करें।",
    beforeAfterBeforeLabel: "पहले",
    beforeAfterAfterLabel: "बाद में",
    beforeAfterAriaLabel: "गर्म भोजन से पहले और बाद के फ़ुटपाथ दृश्य की तुलना करें",
    beforeAfterCaption: "एक थाली पूरी शाम बदल देती है।",
    joinTitle: "हैदराबाद नेटवर्क से जुड़ें",
    joinSubtitle: "अतिरिक्त भोजन दान करें, आश्रय के लिए प्राप्त करें या डिलीवरी स्वयंसेवक बनें।",
    joinDonorTitle: "अतिरिक्त भोजन दान करें",
    joinDonorBenefit: "हॉल, कैटरर और कैंटीन का ताज़ा अनछुआ भोजन मिनटों में सूचीबद्ध करें।",
    joinDonorCta: "दाता के रूप में जुड़ें",
    joinReceiverTitle: "आश्रय के लिए प्राप्त करें",
    joinReceiverBenefit: "सत्यापित एनजीओ और अनाथालय नजदीकी क्षेत्रों से गर्म भोजन प्राप्त करें।",
    joinReceiverCta: "प्राप्तकर्ता बनें",
    joinVolunteerTitle: "स्वयंसेवक डिलीवरी",
    joinVolunteerBenefit: "हैदराबाद में अपने दैनिक मार्ग पर सुरक्षित पिकअप और डिलीवरी करें।",
    joinVolunteerCta: "स्वयंसेवक बनें",
    safetyTitle: "भोजन सुरक्षा सर्वोपरि",
    safetySubtitle: "अन्नदान पर साझा किया गया हर भोजन स्वच्छता और समय के नियमों का पालन करता है।",
    safetyWindowValue: "4 घंटे",
    safetyWindowLabel: "सुरक्षित बचाव समय",
    safetyRule1: "केवल ताज़ा पका हुआ, ढका हुआ और मेहमानों द्वारा न छुआ गया भोजन ही पोस्ट करें।",
    safetyRule2: "पकने के 4 घंटे बाद दान स्वतः समाप्त (एक्सपायर) हो जाता है।",
    safetyRule3: "एनजीओ के दावा करने तक फ़ोन नंबर गोपनीय रखे जाते हैं।",
    safetyNoticeBanner:
      "भोजन सुरक्षा सूचना: सुनिश्चित करें कि भोजन ढका हुआ, ताज़ा और सुरक्षित समय के भीतर है।",
    finalCtaTitle: "आज रात मदद के लिए तैयार?",
    finalCtaSubtitle:
      "हैदराबाद में रसोइयों, आश्रयों और स्वयंसेवकों के साथ ताज़ा भोजन जरूरतमंदों तक पहुँचाएँ।",
    footerQuickLinks: "त्वरित लिंक",
    footerAreasTitle: "सेवा क्षेत्र",
    footerLanguageTitle: "भाषा",
    footerCopyright: "© 2026 अन्नदान हैदराबाद। सामुदायिक अतिरिक्त भोजन बचाव नेटवर्क।",
    footerSignIn: "साइन इन",
    footerImpactLedger: "प्रभाव विवरण",
    mobileDonateSticky: "भोजन दान करें",
    loginTitle: "फ़ोन से साइन इन करें",
    phoneLabel: "10-अंकीय मोबाइल नंबर (+91)",
    sendOtp: "6-अंकीय OTP भेजें",
    verifyOtp: "सत्यापित करें और आगे बढ़ें",
    resendIn: "OTP पुनः भेजें",
    resendOtp: "OTP पुनः भेजें",
    postSurplusFood: "अतिरिक्त भोजन पोस्ट करें",
    activeTab: "सक्रिय",
    pastTab: "पिछले",
    availableFood: "उपलब्ध भोजन",
    claimedByMe: "मेरे द्वारा दावा किया गया",
    pickupsTitle: "पिकअप",
    myPickups: "मेरे पिकअप",
    needsVolunteer: "स्वयंसेवक आवश्यक",
    notificationsTitle: "सूचनाएँ",
    markAllRead: "सभी को पढ़ा हुआ चिह्नित करें",
    historyImpactTitle: "इतिहास और प्रभाव",
    profileSettingsTitle: "प्रोफ़ाइल और सेटिंग्स",
    adminPanelTitle: "एडमिन सत्यापन पैनल",
    shareOnWhatsapp: "WhatsApp पर साझा करें",
    retry: "पुनः प्रयास करें",
    logout: "लॉग आउट",
    pendingVerificationTitle: "सत्यापन लंबित है",
    pendingVerificationDesc:
      "अन्नदान एडमिन आपके विवरण की समीक्षा कर रहा है। स्वीकृति के बाद आप सभी सुविधाएँ उपयोग कर सकेंगे।",
    claimFood: "इस भोजन का दावा करें",
    acceptPickup: "पिकअप स्वीकार करें",
    cancelDonation: "दान रद्द करें",
    editDonation: "दान संपादित करें",
    confirmReceipt: "प्राप्ति की पुष्टि करें",
    searchPlaceholder: "क्षेत्र या भोजन खोजें (जैसे माधापुर, बिरयानी)",
    statusLabels: {
      posted: "पोस्ट किया गया",
      claimed: "दावा किया गया",
      volunteer_assigned: "स्वयंसेवक नियुक्त",
      picked_up: "पिकअप हुआ",
      delivered: "डिलीवर हुआ",
      completed: "पूर्ण",
      expired: "समाप्त",
      cancelled: "रद्द",
    },
  },
};

export function getTranslations(locale: Locale): TranslationMap {
  return TRANSLATIONS[locale] ?? TRANSLATIONS.en;
}
