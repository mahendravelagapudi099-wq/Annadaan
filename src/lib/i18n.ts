import type { DonationStatus, Locale } from "@/types/annadaan";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  te: "తెలుగు",
  hi: "हिन्दी",
};

type TranslationMap = {
  appName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  ctaDonate: string;
  ctaReceiveVolunteer: string;
  mealsSaved: string;
  donationsCompleted: string;
  partnersJoined: string;
  howItWorksTitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  safetyTitle: string;
  safetySubtitle: string;
  safetyRule1: string;
  safetyRule2: string;
  safetyRule3: string;
  safetyNoticeBanner: string;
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
    tagline: "Hyderabad Surplus Food Rescue",
    heroHeadline: "Don't waste food. Feed someone.",
    heroSubheadline:
      "Connecting caterers, function halls, and restaurants across Hyderabad with verified NGOs, orphanages, and shelters through local volunteers.",
    ctaDonate: "I have food to donate",
    ctaReceiveVolunteer: "I want to receive or volunteer",
    mealsSaved: "Meals Saved",
    donationsCompleted: "Donations Completed",
    partnersJoined: "NGOs & Volunteers",
    howItWorksTitle: "How Annadaan Works",
    step1Title: "1. Post Surplus Food",
    step1Desc: "Caterers or hosts list cooked food with safe-until time and pickup pin in under 2 minutes.",
    step2Title: "2. Verified NGO Claims",
    step2Desc: "Nearby shelters within 10 km get instant alerts and claim what they can serve.",
    step3Title: "3. Volunteer Delivers",
    step3Desc: "A verified local volunteer checks food quality, picks it up, and delivers safely.",
    safetyTitle: "Food Safety First",
    safetySubtitle: "Every meal shared on Annadaan follows strict hygiene and timing rules.",
    safetyRule1: "Only freshly cooked, covered food untouched by guests may be posted.",
    safetyRule2: "Auto-expires 4 hours after cooking unless extended safely with chilled storage.",
    safetyRule3: "Phone numbers stay private until an NGO claims the donation.",
    safetyNoticeBanner:
      "Food Safety Notice: Ensure food is covered, unspoiled, free of off-odors, and within its safe-until window.",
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
    tagline: "హైదరాబాద్ మిగులు ఆహార సేకరణ",
    heroHeadline: "ఆహారాన్ని వృథా చేయకండి. ఆకలి తీర్చండి.",
    heroSubheadline:
      "హైదరాబాద్‌లోని క్యాటరర్లు, ఫంక్షన్ హాళ్లు మరియు రెస్టారెంట్ల మిగులు ఆహారాన్ని స్వచ్ఛంద సేవకుల ద్వారా నమోదిత ఎన్జీవోలు, అనాథాశ్రమాలకు చేరుస్తాము.",
    ctaDonate: "నా వద్ద దానం చేయడానికి ఆహారం ఉంది",
    ctaReceiveVolunteer: "నేను ఆహారం స్వీకరించాలి లేదా వాలంటీర్ అవ్వాలి",
    mealsSaved: "ఆదా చేసిన భోజనాలు",
    donationsCompleted: "పూర్తయిన దానాలు",
    partnersJoined: "ఎన్జీవోలు & వాలంటీర్లు",
    howItWorksTitle: "అన్నదానం ఎలా పనిచేస్తుంది",
    step1Title: "1. ఆహారాన్ని పోస్ట్ చేయండి",
    step1Desc: "వండిన ఆహారం, పరిమాణం మరియు సురక్షిత సమయాన్ని 2 నిమిషాల్లో నమోదు చేయండి.",
    step2Title: "2. ఎన్జీవో క్లెయిమ్ చేస్తుంది",
    step2Desc: "10 కి.మీ పరిధిలోని ధృవీకరించిన ఆశ్రమాలకు తక్షణ నోటిఫికేషన్ అందుతుంది.",
    step3Title: "3. వాలంటీర్ డెలివరీ",
    step3Desc: "వాలంటీర్ ఆహార నాణ్యతను తనిఖీ చేసి సురక్షితంగా గమ్యస్థానానికి చేరుస్తారు.",
    safetyTitle: "ఆహార భద్రత మొదటి ప్రాధాన్యత",
    safetySubtitle: "ప్రతి భోజనం కఠినమైన పరిశుభ్రత నియమాలను పాటిస్తుంది.",
    safetyRule1: "తాజాగా వండిన, మూతపెట్టిన మరియు అతిథులు ముట్టని ఆహారాన్ని మాత్రమే పోస్ట్ చేయాలి.",
    safetyRule2: "వండిన 4 గంటల తర్వాత ఆహారం ఆటోమేటిక్‌గా ఎక్స్‌పైర్ అవుతుంది.",
    safetyRule3: "దానం క్లెయిమ్ అయ్యే వరకు ఫోన్ నంబర్లు గోప్యంగా ఉంటాయి.",
    safetyNoticeBanner:
      "ఆహార భద్రతా సూచన: ఆహారం మూతపెట్టి, తాజాగా మరియు సురక్షిత సమయంలో ఉందని నిర్ధారించండి.",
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
    tagline: "हैदराबाद अतिरिक्त भोजन बचाव",
    heroHeadline: "खाना बर्बाद न करें। किसी का पेट भरें।",
    heroSubheadline:
      "हैदराबाद में कैटरर्स, फंक्शन हॉल और रेस्तरां के बचे हुए शुद्ध भोजन को स्वयंसेवकों के माध्यम से सत्यापित एनजीओ, अनाथालयों और आश्रयों तक पहुँचाएँ।",
    ctaDonate: "मेरे पास दान करने के लिए भोजन है",
    ctaReceiveVolunteer: "मैं भोजन प्राप्त करना या स्वयंसेवा करना चाहता हूँ",
    mealsSaved: "भोजन बचाए गए",
    donationsCompleted: "पूर्ण दान",
    partnersJoined: "एनजीओ और स्वयंसेवक",
    howItWorksTitle: "अन्नदान कैसे काम करता है",
    step1Title: "1. अतिरिक्त भोजन पोस्ट करें",
    step1Desc: "पका हुआ भोजन, मात्रा और सुरक्षित समय 2 मिनट में दर्ज करें।",
    step2Title: "2. सत्यापित एनजीओ दावा करता है",
    step2Desc: "10 किमी के भीतर आश्रयों को तुरंत सूचना मिलती है और वे दावा करते हैं।",
    step3Title: "3. स्वयंसेवक पहुँचाता है",
    step3Desc: "स्वयंसेवक भोजन की गुणवत्ता जांचकर सुरक्षित रूप से डिलीवरी करता है।",
    safetyTitle: "भोजन सुरक्षा सर्वोपरि",
    safetySubtitle: "साझा किया गया हर भोजन स्वच्छता और समय के नियमों का पालन करता है।",
    safetyRule1: "केवल ताज़ा पका हुआ, ढका हुआ और मेहमानों द्वारा न छुआ गया भोजन ही पोस्ट करें।",
    safetyRule2: "पकने के 4 घंटे बाद दान स्वतः समाप्त (एक्सपायर) हो जाता है।",
    safetyRule3: "दावा होने तक फ़ोन नंबर गोपनीय रखे जाते हैं।",
    safetyNoticeBanner:
      "भोजन सुरक्षा सूचना: सुनिश्चित करें कि भोजन ढका हुआ, ताज़ा और सुरक्षित समय के भीतर है।",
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
