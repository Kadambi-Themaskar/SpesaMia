import { useState, useEffect } from "react";

const romanToHindi = (text) => {
  if (!text) return "";
  let t = text.toLowerCase();
  const map = [
    ["ksh", "क्ष"],
    ["tr", "त्र"],
    ["gy", "ज्ञ"],
    ["kh", "ख"],
    ["gh", "घ"],
    ["ch", "छ"],
    ["jh", "झ"],
    ["th", "थ"],
    ["dh", "ध"],
    ["ph", "फ"],
    ["bh", "भ"],
    ["sh", "श"],
    ["aa", "ा"],
    ["ii", "ी"],
    ["uu", "ू"],
    ["ee", "ी"],
    ["oo", "ू"],
    ["ai", "ै"],
    ["au", "ौ"],
    ["a", ""],
    ["i", "ि"],
    ["u", "ु"],
    ["e", "े"],
    ["o", "ो"],
    ["k", "क"],
    ["g", "ग"],
    ["c", "क"],
    ["j", "ज"],
    ["t", "त"],
    ["d", "द"],
    ["n", "न"],
    ["p", "प"],
    ["b", "ब"],
    ["m", "म"],
    ["y", "य"],
    ["r", "र"],
    ["l", "ल"],
    ["v", "व"],
    ["w", "व"],
    ["s", "स"],
    ["h", "ह"],
  ];
  const startMap = {
    a: "अ",
    aa: "आ",
    i: "इ",
    ii: "ई",
    u: "उ",
    uu: "ऊ",
    e: "ए",
    o: "ओ",
  };
  let result = "";
  let i = 0;
  while (i < t.length) {
    let matched = false;
    for (let [eng, hin] of map) {
      if (t.startsWith(eng, i)) {
        if (i === 0 && startMap[eng]) result += startMap[eng];
        else if (eng === "a") {
        } else result += hin;
        i += eng.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      result += t[i];
      i++;
    }
  }
  return result;
};

// 28 STATE + 8 UT = 36 - PURA INDIA + HAR STATE KE CITIES A-Z
const STATES_CITIES = {
  "Andhra Pradesh": [
    "Anantapur",
    "Chittoor",
    "Eluru",
    "Guntur",
    "Kadapa",
    "Kakinada",
    "Kurnool",
    "Machilipatnam",
    "Nellore",
    "Ongole",
    "Rajahmundry",
    "Srikakulam",
    "Tirupati",
    "Vijayawada",
    "Visakhapatnam",
    "Vizianagaram",
  ],
  "Arunachal Pradesh": [
    "Along",
    "Bomdila",
    "Itanagar",
    "Naharlagun",
    "Pasighat",
    "Tawang",
    "Tezu",
    "Ziro",
  ],
  Assam: [
    "Barpeta",
    "Bongaigaon",
    "Dhubri",
    "Dibrugarh",
    "Dispur",
    "Guwahati",
    "Jorhat",
    "Nagaon",
    "Nalbari",
    "Silchar",
    "Tezpur",
    "Tinsukia",
  ],
  Bihar: [
    "Ara",
    "Begusarai",
    "Bhagalpur",
    "Bihar Sharif",
    "Chhapra",
    "Darbhanga",
    "Gaya",
    "Hajipur",
    "Katihar",
    "Motihari",
    "Muzaffarpur",
    "Patna",
    "Purnia",
    "Sasaram",
    "Siwan",
  ],
  Chhattisgarh: [
    "Bhilai",
    "Bilaspur",
    "Dhamtari",
    "Durg",
    "Jagdalpur",
    "Korba",
    "Raigarh",
    "Raipur",
    "Rajnandgaon",
  ],
  Goa: [
    "Bicholim",
    "Canacona",
    "Madgaon",
    "Mapusa",
    "Panaji",
    "Ponda",
    "Quepem",
    "Vasco da Gama",
  ],
  Gujarat: [
    "Ahmedabad",
    "Amreli",
    "Anand",
    "Bharuch",
    "Bhavnagar",
    "Gandhinagar",
    "Jamnagar",
    "Junagadh",
    "Mehsana",
    "Morbi",
    "Nadiad",
    "Navsari",
    "Porbandar",
    "Rajkot",
    "Surat",
    "Vadodara",
    "Valsad",
  ],
  Haryana: [
    "Ambala",
    "Bhiwani",
    "Faridabad",
    "Gurugram",
    "Hisar",
    "Jind",
    "Kaithal",
    "Karnal",
    "Kurukshetra",
    "Panipat",
    "Rohtak",
    "Sirsa",
    "Sonipat",
    "Yamunanagar",
  ],
  "Himachal Pradesh": [
    "Bilaspur",
    "Chamba",
    "Dharamshala",
    "Hamirpur",
    "Kangra",
    "Kullu",
    "Mandi",
    "Shimla",
    "Solan",
    "Una",
  ],
  Jharkhand: [
    "Bokaro",
    "Chaibasa",
    "Deoghar",
    "Dhanbad",
    "Dumka",
    "Giridih",
    "Hazaribagh",
    "Jamshedpur",
    "Ranchi",
  ],
  Karnataka: [
    "Ballari",
    "Belagavi",
    "Bengaluru",
    "Bidar",
    "Chikkamagaluru",
    "Davanagere",
    "Hubballi",
    "Kalaburagi",
    "Mangalore",
    "Mysuru",
    "Raichur",
    "Shivamogga",
    "Tumakuru",
    "Udupi",
  ],
  Kerala: [
    "Alappuzha",
    "Ernakulam",
    "Idukki",
    "Kannur",
    "Kasaragod",
    "Kochi",
    "Kollam",
    "Kottayam",
    "Kozhikode",
    "Malappuram",
    "Palakkad",
    "Thiruvananthapuram",
    "Thrissur",
    "Wayanad",
  ],
  "Madhya Pradesh": [
    "Bhopal",
    "Burhanpur",
    "Chhindwara",
    "Dewas",
    "Gwalior",
    "Indore",
    "Jabalpur",
    "Khandwa",
    "Ratlam",
    "Rewa",
    "Sagar",
    "Satna",
    "Ujjain",
    "Vidisha",
  ],
  Maharashtra: [
    "Ahmednagar",
    "Akola",
    "Amravati",
    "Aurangabad",
    "Baramati",
    "Beed",
    "Bhandara",
    "Chandrapur",
    "Dhule",
    "Gondia",
    "Jalgaon",
    "Kolhapur",
    "Latur",
    "Mumbai",
    "Nagpur",
    "Nanded",
    "Nashik",
    "Osmanabad",
    "Pune",
    "Ratnagiri",
    "Satara",
    "Solapur",
    "Thane",
    "Wardha",
    "Yavatmal",
  ],
  Manipur: [
    "Bishnupur",
    "Churachandpur",
    "Imphal",
    "Kakching",
    "Thoubal",
    "Ukhrul",
  ],
  Meghalaya: ["Cherrapunji", "Jowai", "Nongpoh", "Shillong", "Tura"],
  Mizoram: ["Aizawl", "Champhai", "Kolasib", "Lunglei", "Saiha"],
  Nagaland: [
    "Chumoukedima",
    "Dimapur",
    "Kohima",
    "Mokokchung",
    "Mon",
    "Tuensang",
    "Wokha",
  ],
  Odisha: [
    "Balasore",
    "Berhampur",
    "Bhubaneswar",
    "Cuttack",
    "Jeypore",
    "Puri",
    "Rourkela",
    "Sambalpur",
  ],
  Punjab: [
    "Amritsar",
    "Bathinda",
    "Ferozepur",
    "Hoshiarpur",
    "Jalandhar",
    "Ludhiana",
    "Moga",
    "Mohali",
    "Pathankot",
    "Patiala",
  ],
  Rajasthan: [
    "Ajmer",
    "Alwar",
    "Bikaner",
    "Chittorgarh",
    "Jaipur",
    "Jodhpur",
    "Kota",
    "Nagaur",
    "Sikar",
    "Udaipur",
  ],
  Sikkim: ["Gangtok", "Gyalshing", "Mangan", "Namchi"],
  "Tamil Nadu": [
    "Chennai",
    "Coimbatore",
    "Cuddalore",
    "Erode",
    "Madurai",
    "Nagercoil",
    "Salem",
    "Thanjavur",
    "Tiruchirappalli",
    "Tirunelveli",
    "Tiruppur",
    "Vellore",
  ],
  Telangana: [
    "Adilabad",
    "Hyderabad",
    "Karimnagar",
    "Khammam",
    "Mahabubnagar",
    "Medak",
    "Nalgonda",
    "Nizamabad",
    "Warangal",
  ],
  Tripura: [
    "Agartala",
    "Ambassa",
    "Belonia",
    "Dharmanagar",
    "Kailasahar",
    "Udaipur",
  ],
  "Uttar Pradesh": [
    "Agra",
    "Aligarh",
    "Ayodhya",
    "Bareilly",
    "Ghaziabad",
    "Gorakhpur",
    "Jhansi",
    "Kanpur",
    "Lucknow",
    "Mathura",
    "Meerut",
    "Moradabad",
    "Noida",
    "Prayagraj",
    "Varanasi",
  ],
  Uttarakhand: [
    "Almora",
    "Dehradun",
    "Haridwar",
    "Haldwani",
    "Nainital",
    "Rishikesh",
    "Roorkee",
    "Rudrapur",
  ],
  "West Bengal": [
    "Asansol",
    "Bardhaman",
    "Durgapur",
    "Hooghly",
    "Howrah",
    "Kolkata",
    "Malda",
    "Siliguri",
  ],
  "Andaman and Nicobar Islands": ["Port Blair", "Car Nicobar", "Mayabunder"],
  Chandigarh: ["Chandigarh"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Diu", "Silvassa"],
  Delhi: [
    "Central Delhi",
    "East Delhi",
    "New Delhi",
    "North Delhi",
    "South Delhi",
    "West Delhi",
  ],
  "Jammu and Kashmir": [
    "Anantnag",
    "Baramulla",
    "Jammu",
    "Kathua",
    "Srinagar",
    "Udhampur",
  ],
  Ladakh: ["Kargil", "Leh"],
  Lakshadweep: ["Kavaratti", "Minicoy"],
  Puducherry: ["Karaikal", "Mahe", "Puducherry", "Yanam"],
};
const STATE_LIST = Object.keys(STATES_CITIES);

const CHANDRAPUR_RATES = {
  Doodh: 58.5,
  Dahi: 77,
  Paneer: 374,
  Ghee: 523,
  Pyaz: 70,
  Aloo: 40,
  Tamatar: 38,
  Bhindi: 38,
  Gajar: 48,
  Gobhi: 38,
  Adrak: 165,
  Lehsun: 200,
  "Hari Mirchi": 72,
  Kela: 65,
  Seb: 220,
  Chawal: 65,
  Atta: 45,
  Dal: 150,
  Cheeni: 42,
  Tel: 150,
  Namak: 28,
  Sabzi: 100,
  Bread: 30,
  Anda: 72,
};

const LANG_TEXT = {
  hi: {
    app: "SpesaMia",
    sub: "घर की लिस्ट",
    welcomeBack: "वापस आओ",
    signupTitle: "नया अकाउंट बनाओ",
    name: "तुम्हारा नाम",
    phone: "फोन नंबर",
    pass: "पासवर्ड",
    familyCode: "फैमिली कोड - अगर है तो",
    loginBtn: "लॉगिन करो ✅",
    signupBtn: "साइनअप करो ✅",
    newUser: "नए हो?",
    oldUser: "पहले से अकाउंट है?",
    add: "नया सामान ऐड करो",
    addBtn: "लिस्ट में ऐड करो ✅",
    total: "टोटल खर्चा",
    list: "आज की लिस्ट",
    shareBtn: "शेयर करो",
    itemPlaceholder: "Jaise: Doodh, Gas Cylinder...",
    pricePlaceholder: "💰 Price khud likho - Jaise 1100",
    boughtLabel: "📅 Kab Kharida?",
    searchPlaceholder: "🔍 Contact dhoondo...",
    manualTitle: "➕ Apne Se Number Add Karo",
    manualNote:
      "Kisi ka bhi contact apne aap nahi liya jayega. Jisko add karna hai, uska naam-number khud likho.",
    manualName: "Naam - Jaise Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Family Me Add Karo",
    manualEmpty: "Abhi koi nahi hai. Neeche se apne se add karo 👇",
  },
  mr: {
    app: "SpesaMia",
    sub: "घराची यादी",
    welcomeBack: "परत आला",
    signupTitle: "नवीन अकाउंट बनवा",
    name: "तुमचं नाव",
    phone: "फोन नंबर",
    pass: "पासवर्ड",
    familyCode: "फॅमिली कोड - असेल तर",
    loginBtn: "लॉगिन करा ✅",
    signupBtn: "साइनअप करा ✅",
    newUser: "नवीन आहात?",
    oldUser: "आधी अकाउंट आहे?",
    add: "नवीन सामान ऐड करा",
    addBtn: "यादीत ऐड करा ✅",
    total: "एकूण खर्च",
    list: "आजची यादी",
    shareBtn: "शेअर करा",
    itemPlaceholder: "उदा: दूध, गॅस सिलेंडर...",
    pricePlaceholder: "💰 किंमत स्वतः लिहा - उदा 1100",
    boughtLabel: "📅 कधी घेतलं?",
    searchPlaceholder: "🔍 संपर्क शोधा...",
    manualTitle: "➕ स्वतःहून नंबर जोडा",
    manualNote:
      "कोणाचाही संपर्क आपोआप घेतला जाणार नाही. ज्याला जोडायचे आहे त्याचे नाव-नंबर स्वतः लिहा.",
    manualName: "नाव - जसे आई",
    manualPhone: "10 अंकी मोबाईल नंबर",
    manualBtn: "✅ फॅमिलीत जोडा",
    manualEmpty: "अजून कोणी नाही. खालून स्वतःहून जोडा 👇",
  },
  en: {
    app: "SpesaMia",
    sub: "Home Grocery List",
    welcomeBack: "Welcome Back",
    signupTitle: "Create New Account",
    name: "Your Name",
    phone: "Phone Number",
    pass: "Password",
    familyCode: "Family Code - If you have",
    loginBtn: "Login ✅",
    signupBtn: "Signup ✅",
    newUser: "New here?",
    oldUser: "Already have account?",
    add: "Add New Item",
    addBtn: "Add to List ✅",
    total: "Total Expense",
    list: "Today List",
    shareBtn: "Share",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote:
      "No contact will be taken automatically. Only add whom you want, by typing name & number yourself.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  bn: {
    app: "SpesaMia",
    sub: "ঘরের তালিকা",
    welcomeBack: "ফিরে আসুন",
    signupTitle: "নতুন অ্যাকাউন্ট বানান",
    name: "তোমার নাম",
    phone: "ফোন নম্বর",
    pass: "পাসওয়ার্ড",
    familyCode: "ফ্যামিলি কোড - থাকলে",
    loginBtn: "লগইন করো ✅",
    signupBtn: "সাইনআপ করো ✅",
    newUser: "নতুন?",
    oldUser: "আগে থেকে অ্যাকাউন্ট আছে?",
    add: "নতুন জিনিস যোগ করো",
    addBtn: "তালিকায় যোগ করো ✅",
    total: "মোট খরচ",
    list: "আজকের তালিকা",
    shareBtn: "শেয়ার করো",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  te: {
    app: "SpesaMia",
    sub: "ఇంటి జాబితా",
    welcomeBack: "తిరిగి రండి",
    signupTitle: "కొత్త ఖాతా సృష్టించండి",
    name: "నీ పేరు",
    phone: "ఫోన్ నంబర్",
    pass: "పాస్‌వర్డ్",
    familyCode: "ఫ్యామిలీ కోడ్ - ఉంటే",
    loginBtn: "లాగిన్ చేయండి ✅",
    signupBtn: "సైనప్ చేయండి ✅",
    newUser: "కొత్తవారా?",
    oldUser: "ఖాతా ఉందా?",
    add: "కొత్త వస్తువు చేర్చండి",
    addBtn: "జాబితాలో చేర్చండి ✅",
    total: "మొత్తం ఖర్చు",
    list: "ఈరోజు జాబితా",
    shareBtn: "షేర్ చేయండి",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  ta: {
    app: "SpesaMia",
    sub: "வீட்டு பட்டியல்",
    welcomeBack: "மீண்டும் வருக",
    signupTitle: "புதிய கணக்கு உருவாக்கு",
    name: "உன் பெயர்",
    phone: "தொலைபேசி எண்",
    pass: "கடவுச்சொல்",
    familyCode: "குடும்ப குறியீடு - இருந்தால்",
    loginBtn: "உள்நுழை ✅",
    signupBtn: "பதிவு செய் ✅",
    newUser: "புதியவரா?",
    oldUser: "ஏற்கனவே கணக்கு உள்ளதா?",
    add: "புதிய பொருள் சேர்",
    addBtn: "பட்டியலில் சேர் ✅",
    total: "மொத்த செலவு",
    list: "இன்றைய பட்டியல்",
    shareBtn: "பகிர்",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  gu: {
    app: "SpesaMia",
    sub: "ઘરની યાદી",
    welcomeBack: "પાછા આવો",
    signupTitle: "નવું એકાઉન્ટ બનાવો",
    name: "તમારું નામ",
    phone: "ફોન નંબર",
    pass: "પાસવર્ડ",
    familyCode: "ફેમિલી કોડ - હોય તો",
    loginBtn: "લોગિન કરો ✅",
    signupBtn: "સાઇનઅપ કરો ✅",
    newUser: "નવા છો?",
    oldUser: "પહેલેથી એકાઉન્ટ છે?",
    add: "નવો સામાન ઉમેરો",
    addBtn: "યાદીમાં ઉમેરો ✅",
    total: "કુલ ખર્ચ",
    list: "આજની યાદી",
    shareBtn: "શેર કરો",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  kn: {
    app: "SpesaMia",
    sub: "ಮನೆಯ ಪಟ್ಟಿ",
    welcomeBack: "ಮರಳಿ ಬನ್ನಿ",
    signupTitle: "ಹೊಸ ಖಾತೆ ರಚಿಸಿ",
    name: "ನಿನ್ನ ಹೆಸರು",
    phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
    pass: "ಪಾಸ್‌ವರ್ಡ್",
    familyCode: "ಕುಟುಂಬ ಕೋಡ್ - ಇದ್ದರೆ",
    loginBtn: "ಲಾಗಿನ್ ಮಾಡಿ ✅",
    signupBtn: "ಸೈನ್‌ಅಪ್ ಮಾಡಿ ✅",
    newUser: "ಹೊಸಬರೇ?",
    oldUser: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
    add: "ಹೊಸ ಸಾಮಾನು ಸೇರಿಸಿ",
    addBtn: "ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ ✅",
    total: "ಒಟ್ಟು ಖರ್ಚು",
    list: "ಇಂದಿನ ಪಟ್ಟಿ",
    shareBtn: "ಹಂಚಿಕೊಳ್ಳಿ",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  ml: {
    app: "SpesaMia",
    sub: "വീട്ടിലെ ലിസ്റ്റ്",
    welcomeBack: "തിരികെ വന്നു",
    signupTitle: "പുതിയ അക്കൗണ്ട് ഉണ്ടാക്കുക",
    name: "നിന്റെ പേര്",
    phone: "ഫോൺ നമ്പർ",
    pass: "പാസ്‌വേഡ്",
    familyCode: "ഫാമിലി കോഡ് - ഉണ്ടെങ്കിൽ",
    loginBtn: "ലോഗിൻ ചെയ്യുക ✅",
    signupBtn: "സൈൻഅപ്പ് ചെയ്യുക ✅",
    newUser: "പുതിയതാണോ?",
    oldUser: "അക്കൗണ്ട് ഉണ്ടോ?",
    add: "പുതിയ സാധനം ചേർക്കുക",
    addBtn: "ലിസ്റ്റിൽ ചേർക്കുക ✅",
    total: "ആകെ ചെലവ്",
    list: "ഇന്നത്തെ ലിസ്റ്റ്",
    shareBtn: "ഷെയർ ചെയ്യുക",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  pa: {
    app: "SpesaMia",
    sub: "ਘਰ ਦੀ ਸੂਚੀ",
    welcomeBack: "ਵਾਪਸ ਆਓ",
    signupTitle: "ਨਵਾਂ ਅਕਾਊਂਟ ਬਣਾਓ",
    name: "ਤੁਹਾਡਾ ਨਾਂ",
    phone: "ਫੋਨ ਨੰਬਰ",
    pass: "ਪਾਸਵਰਡ",
    familyCode: "ਫੈਮਿਲੀ ਕੋਡ - ਜੇ ਹੈ ਤਾਂ",
    loginBtn: "ਲਾਗਿਨ ਕਰੋ ✅",
    signupBtn: "ਸਾਈਨਅੱਪ ਕਰੋ ✅",
    newUser: "ਨਵੇਂ ਹੋ?",
    oldUser: "ਪਹਿਲਾਂ ਤੋਂ ਅਕਾਊਂਟ ਹੈ?",
    add: "ਨਵਾਂ ਸਮਾਨ ਸ਼ਾਮਲ ਕਰੋ",
    addBtn: "ਸੂਚੀ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ ✅",
    total: "ਕੁੱਲ ਖਰਚਾ",
    list: "ਅੱਜ ਦੀ ਸੂਚੀ",
    shareBtn: "ਸ਼ੇਅਰ ਕਰੋ",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  ur: {
    app: "SpesaMia",
    sub: "گھر کی فہرست",
    welcomeBack: "واپس آؤ",
    signupTitle: "نیا اکاؤنٹ بناؤ",
    name: "تمہارا نام",
    phone: "فون نمبر",
    pass: "پاس ورڈ",
    familyCode: "فیملی کوڈ - اگر ہے تو",
    loginBtn: "لاگن کرو ✅",
    signupBtn: "سائن اپ کرو ✅",
    newUser: "نئے ہو؟",
    oldUser: "پہلے سے اکاؤنٹ ہے؟",
    add: "نیا سامان شامل کرو",
    addBtn: "فہرست میں شامل کرو ✅",
    total: "کل خرچہ",
    list: "آج کی فہرست",
    shareBtn: "شیئر کرو",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  or: {
    app: "SpesaMia",
    sub: "ଘର ତାଲିକା",
    welcomeBack: "ଫେରି ଆସନ୍ତୁ",
    signupTitle: "ନୂଆ ଆକାଉଣ୍ଟ ବନାନ୍ତୁ",
    name: "ତୁମ ନାମ",
    phone: "ଫୋନ୍ ନମ୍ବର",
    pass: "ପାସୱାର୍ଡ",
    familyCode: "ଫ୍ୟାମିଲି କୋଡ୍ - ଥିଲେ",
    loginBtn: "ଲଗଇନ୍ କର ✅",
    signupBtn: "ସାଇନଅପ୍ କର ✅",
    newUser: "ନୂଆ?",
    oldUser: "ଆଗରୁ ଆକାଉଣ୍ଟ ଅଛି?",
    add: "ନୂଆ ଜିନିଷ ଯୋଡନ୍ତୁ",
    addBtn: "ତାଲିକାରେ ଯୋଡନ୍ତୁ ✅",
    total: "ମୋଟ ଖର୍ଚ୍ଚ",
    list: "ଆଜିର ତାଲିକା",
    shareBtn: "ସେୟାର କର",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  as: {
    app: "SpesaMia",
    sub: "ঘৰৰ তালিকা",
    welcomeBack: "উভতি আহক",
    signupTitle: "নতুন একাউণ্ট বনাওক",
    name: "তোমাৰ নাম",
    phone: "ফোন নম্বৰ",
    pass: "পাছৱৰ্ড",
    familyCode: "ফেমিলি ক’ড - থাকিলে",
    loginBtn: "লগইন কৰক ✅",
    signupBtn: "চাইনআপ কৰক ✅",
    newUser: "নতুন?",
    oldUser: "আগৰে একাউণ্ট আছে?",
    add: "নতুন বস্তু যোগ কৰক",
    addBtn: "তালিকাত যোগ কৰক ✅",
    total: "মুঠ খৰচ",
    list: "আজিৰ তালিকা",
    shareBtn: "শ্বেয়াৰ কৰক",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  ne: {
    app: "SpesaMia",
    sub: "घरको सूची",
    welcomeBack: "फेरि आउनुहोस्",
    signupTitle: "नयाँ खाता बनाउनुहोस्",
    name: "तिम्रो नाम",
    phone: "फोन नम्बर",
    pass: "पासवर्ड",
    familyCode: "फ्यामिली कोड - भएमा",
    loginBtn: "लगइन गर्नुहोस् ✅",
    signupBtn: "साइनअप गर्नुहोस् ✅",
    newUser: "नयाँ हो?",
    oldUser: "पहिले नै खाता छ?",
    add: "नयाँ सामान थप्नुहोस्",
    addBtn: "सूचीमा थप्नुहोस् ✅",
    total: "कुल खर्च",
    list: "आजको सूची",
    shareBtn: "सेयर गर्नुहोस्",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  sa: {
    app: "SpesaMia",
    sub: "गृहसूची",
    welcomeBack: "पुनः आगच्छतु",
    signupTitle: "नूतनं खातं रचयतु",
    name: "तव नाम",
    phone: "दूरवाणी संख्या",
    pass: "गुप्तशब्दः",
    familyCode: "कुटुम्ब सङ्केतः - यदि अस्ति",
    loginBtn: "प्रविश ✅",
    signupBtn: "पञ्जीकरणं कुरु ✅",
    newUser: "नूतनः?",
    oldUser: "पूर्वं खातम् अस्ति?",
    add: "नूतनं वस्तु योजयतु",
    addBtn: "सूच्यां योजयतु ✅",
    total: "कुल व्ययः",
    list: "अद्य सूची",
    shareBtn: "प्रेषयतु",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  ks: {
    app: "SpesaMia",
    sub: "گھرٕچ لسٹ",
    welcomeBack: "واپس یِو",
    signupTitle: "نٔو اکاؤنٹ بنٲو",
    name: "تُہُنٛد ناو",
    phone: "فون نمبر",
    pass: "پاس ورڈ",
    familyCode: "فیملی کوڈ - اگر چھُ",
    loginBtn: "لاگن کٔرِو ✅",
    signupBtn: "سائن اپ کٔرِو ✅",
    newUser: "نٔوے چھیو؟",
    oldUser: "پٔہلے اکاؤنٹ چھُ؟",
    add: "نٔو سامان شٲمِل کٔرِو",
    addBtn: "لسٹَس مَنٛز شٲمِل کٔرِو ✅",
    total: "کُل خرچہ",
    list: "آجٕچ لسٹ",
    shareBtn: "شیئر کٔرِو",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  sd: {
    app: "SpesaMia",
    sub: "گھر جي لسٽ",
    welcomeBack: "واپس اچو",
    signupTitle: "نئون اڪائونٽ ٺاهيو",
    name: "توهانجو نالو",
    phone: "فون نمبر",
    pass: "پاسورڊ",
    familyCode: "فيملِي ڪوڊ - جيڪڏهن آهي",
    loginBtn: "لاگ اِن ڪيو ✅",
    signupBtn: "سائن اپ ڪيو ✅",
    newUser: "نوان آھيو؟",
    oldUser: "اڳ ۾ ئي اڪائونٽ آھي؟",
    add: "نئون سامان شامل ڪيو",
    addBtn: "لسٽ ۾ شامل ڪيو ✅",
    total: "ڪل خرچ",
    list: "اڄ جي لسٽ",
    shareBtn: "شيئر ڪيو",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  kok: {
    app: "SpesaMia",
    sub: "घराची वळेरी",
    welcomeBack: "परत ये",
    signupTitle: "नवें खातें तयार कर",
    name: "तुजें नांव",
    phone: "फोन नंबर",
    pass: "पासवर्ड",
    familyCode: "फॅमिली कोड - आसल्यार",
    loginBtn: "लॉगिन कर ✅",
    signupBtn: "साइनअप कर ✅",
    newUser: "नवें आसाय?",
    oldUser: "पयलींच खातें आसा?",
    add: "नवें सामान घाल",
    addBtn: "वळेरेंत घाल ✅",
    total: "एकूण खर्च",
    list: "आयची वळेरी",
    shareBtn: "शेअर कर",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  mai: {
    app: "SpesaMia",
    sub: "घर के सूची",
    welcomeBack: "फेर आबू",
    signupTitle: "नया खाता बनाबू",
    name: "तोहर नाम",
    phone: "फोन नम्बर",
    pass: "पासवर्ड",
    familyCode: "परिवार कोड - यदि अछि",
    loginBtn: "लॉगिन करू ✅",
    signupBtn: "साइनअप करू ✅",
    newUser: "नया छी?",
    oldUser: "पहिने से खाता अछि?",
    add: "नया सामान जोडू",
    addBtn: "सूची मे जोडू ✅",
    total: "कुल खर्च",
    list: "आज के सूची",
    shareBtn: "शेयर करू",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  mni: {
    app: "SpesaMia",
    sub: "য়ুমগী লিস্ট",
    welcomeBack: "অমুক হন্না লাকউ",
    signupTitle: "অনৌবা একাউন্ট শেম্মু",
    name: "নহাক্কী মমিং",
    phone: "ফোন নম্বর",
    pass: "পাসৱার্ড",
    familyCode: "ফেমিলি কোড - লৈরবদি",
    loginBtn: "লগইন তৌ ✅",
    signupBtn: "সাইনঅপ তৌ ✅",
    newUser: "অনৌবা?",
    oldUser: "মমাংদা একাউন্ট লৈ?",
    add: "অনৌবা পোৎ চিন্নবা",
    addBtn: "লিস্টতা চিন্নবা ✅",
    total: "অপুনবা খরচ",
    list: "ঙসিগী লিস্ট",
    shareBtn: "শেয়ার তৌ",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  sat: {
    app: "SpesaMia",
    sub: "ᱚᱲᱟᱜ ᱨᱮᱱᱟᱜ ᱛᱟᱹᱞᱠᱟᱹ",
    welcomeBack: "ᱨᱩᱣᱟᱹᱲ ᱦᱮᱡ ᱢᱮ",
    signupTitle: "ᱱᱟᱶᱟ ᱮᱠᱟᱣᱩᱱᱴ ᱵᱮᱱᱟᱣ ᱢᱮ",
    name: "ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ",
    phone: "ᱯᱷᱚᱱ ᱱᱚᱢᱵᱚᱨ",
    pass: "ᱯᱟᱥᱣᱟᱨᱰ",
    familyCode: "ᱜᱷᱟᱨᱚᱸᱡᱽ ᱠᱚᱰ - ᱢᱮᱱᱟᱜ ᱠᱷᱟᱱ",
    loginBtn: "ᱞᱚᱜᱤᱱ ᱢᱮ ✅",
    signupBtn: "ᱥᱟᱭᱤᱱᱚᱯ ᱢᱮ ✅",
    newUser: "ᱱᱟᱶᱟ ᱠᱟᱱᱟᱢ?",
    oldUser: "ᱢᱟᱲᱟᱝ ᱠᱷᱚᱱ ᱮᱠᱟᱣᱩᱱᱴ ᱢᱮᱱᱟᱜᱼᱟ?",
    add: "ᱱᱟᱶᱟ ᱡᱤᱱᱤᱥ ᱥᱮᱞᱮᱫ ᱢᱮ",
    addBtn: "ᱛᱟᱹᱞᱠᱟᱹᱨᱮ ᱥᱮᱞᱮᱫ ᱢᱮ ✅",
    total: "ᱜᱩᱴ ᱠᱷᱚᱨᱪᱟ",
    list: "ᱛᱮᱦᱮᱧᱟᱜ ᱛᱟᱹᱞᱠᱟᱹ",
    shareBtn: "ᱦᱟᱹᱴᱤᱧ ᱢᱮ",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  doi: {
    app: "SpesaMia",
    sub: "घरै दी सूची",
    welcomeBack: "वापस आओ",
    signupTitle: "नवां खाता बनाओ",
    name: "तुंदा नां",
    phone: "फोन नंबर",
    pass: "पासवर्ड",
    familyCode: "परिवार कोड - जे होवे तां",
    loginBtn: "लॉगिन करो ✅",
    signupBtn: "साइनअप करो ✅",
    newUser: "नवें ओ?",
    oldUser: "पैलें थमां खाता ऐ?",
    add: "नवां सामान पाओ",
    addBtn: "सूची च पाओ ✅",
    total: "कुल खर्चा",
    list: "अज्ज दी सूची",
    shareBtn: "शेयर करो",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
  bo: {
    app: "SpesaMia",
    sub: "नखरनि फारिलाइ",
    welcomeBack: "फिन फैय",
    signupTitle: "गोदान अकाउन्ट दानाय",
    name: "नोंनि मुँ",
    phone: "फोन नम्बर",
    pass: "पासवार्ड",
    familyCode: "नखर कोड - दंङा ब्ला",
    loginBtn: "लोगिन खालाम ✅",
    signupBtn: "साइनअप खालाम ✅",
    newUser: "गोदान?",
    oldUser: "सिगाङावनो अकाउन्ट दंङा?",
    add: "गोदान बेसाद दानाय",
    addBtn: "फारिलाइआव दानाय ✅",
    total: "गासै खरसा",
    list: "दिनैनि फारिलाइ",
    shareBtn: "शेयर खालाम",
    itemPlaceholder: "e.g. Milk, Gas Cylinder...",
    pricePlaceholder: "💰 Enter price yourself - e.g. 1100",
    boughtLabel: "📅 When did you buy?",
    searchPlaceholder: "🔍 Search contact...",
    manualTitle: "➕ Add Number Manually",
    manualNote: "No contact will be taken automatically.",
    manualName: "Name - e.g. Mummy",
    manualPhone: "10 digit Mobile Number",
    manualBtn: "✅ Add to Family",
    manualEmpty: "No one yet. Add manually from below 👇",
  },
};

const LANG_LIST = [
  { code: "hi", native: "हिन्दी - Hindi", state: "Default" },
  { code: "mr", native: "मराठी - Marathi", state: "Maharashtra" },
  { code: "en", native: "English", state: "All India" },
  { code: "bn", native: "বাংলা - Bengali", state: "West Bengal" },
  { code: "te", native: "తెలుగు - Telugu", state: "Andhra Pradesh" },
  { code: "ta", native: "தமிழ் - Tamil", state: "Tamil Nadu" },
  { code: "gu", native: "ગુજરાતી - Gujarati", state: "Gujarat" },
  { code: "kn", native: "ಕನ್ನಡ - Kannada", state: "Karnataka" },
  { code: "ml", native: "മലയാളം - Malayalam", state: "Kerala" },
  { code: "pa", native: "ਪੰਜਾਬੀ - Punjabi", state: "Punjab" },
  { code: "ur", native: "اردو - Urdu", state: "UP, J&K" },
  { code: "or", native: "ଓଡ଼ିଆ - Odia", state: "Odisha" },
  { code: "as", native: "অসমীয়া - Assamese", state: "Assam" },
  { code: "ne", native: "नेपाली - Nepali", state: "Sikkim" },
  { code: "sa", native: "संस्कृतम् - Sanskrit", state: "Uttarakhand" },
  { code: "ks", native: "कश्मीरी - Kashmiri", state: "J&K" },
  { code: "sd", native: "Sindhi", state: "Gujarat" },
  { code: "kok", native: "कोंकणी - Konkani", state: "Goa" },
  { code: "mai", native: "मैथिली - Maithili", state: "Bihar" },
  { code: "mni", native: "মণিপুরী - Manipuri", state: "Manipur" },
  { code: "sat", native: "Santali", state: "Jharkhand" },
  { code: "doi", native: "डोगरी - Dogri", state: "Jammu" },
  { code: "bo", native: "बड़ो - Bodo", state: "Assam" },
];

const formatDate = (d) => {
  const x = new Date(d);
  return `${x.getDate()} ${x.toLocaleString("en-IN", { month: "short" })} ${x.getFullYear()}`;
};

function App() {
  const [lang, setLang] = useState(
    () => localStorage.getItem("spesamia-lang") || "hi",
  );
  const t = { ...LANG_TEXT["en"], ...LANG_TEXT[lang] };
  const [showLang, setShowLang] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("spesamia-user"));
    } catch {
      return null;
    }
  });
  const [isSignup, setIsSignup] = useState(false);
  const [loginName, setLoginName] = useState("");
  const [loginPhone, setLoginPhone] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [familyCode, setFamilyCode] = useState("");
  const today = new Date().toISOString().split("T")[0];
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("spesamia-items"));
      if (saved && saved.length > 0) return saved;
    } catch {}
    return [
      {
        id: 1,
        name: "Doodh",
        qty: 1,
        unit: "Litre",
        price: 58.5,
        by: "Mummy",
        date: today,
        done: false,
      },
      {
        id: 2,
        name: "Aloo",
        qty: 2,
        unit: "Kg",
        price: 40,
        by: "Mummy",
        date: today,
        done: false,
      },
    ];
  });
  const [name, setName] = useState("");
  const [qty, setQty] = useState(1);
  const [unit, setUnit] = useState("Kg");
  const [by, setBy] = useState("Mummy");
  const [manualPrice, setManualPrice] = useState("");
  const [buyDate, setBuyDate] = useState(today);
  const [mode, setMode] = useState("Meri List 🔒");
  const [state, setState] = useState(
    () => localStorage.getItem("spesamia-state") || "Maharashtra",
  );
  const [district, setDistrict] = useState(
    () => localStorage.getItem("spesamia-district") || "Chandrapur",
  );
  const [familyMembers, setFamilyMembers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("spesamia-family")) || [];
    } catch {
      return [];
    }
  });
  const [showAddContact, setShowAddContact] = useState(false);
  const [searchContact, setSearchContact] = useState("");
  const [showShare, setShowShare] = useState(false);
  const [shareImage, setShareImage] = useState(null);
  const [newContactName, setNewContactName] = useState("");
  const [newContactPhone, setNewContactPhone] = useState("");

  // State badla to usi state ka pehla city select karo
  const handleStateChange = (newState) => {
    setState(newState);
    const cities = STATES_CITIES[newState] || [];
    if (cities.length > 0) setDistrict(cities[0]);
  };

  const addManualContact = () => {
    if (!newContactName.trim()) return alert("Naam to likho!");
    if (!newContactPhone.trim() || newContactPhone.length < 10)
      return alert("Sahi 10 digit ka number likho!");
    const already = familyMembers.find(
      (m) => m.phone === newContactPhone.trim(),
    );
    if (already) return alert("Ye number pehle se add hai!");
    setFamilyMembers([
      ...familyMembers,
      {
        name: newContactName.trim(),
        phone: newContactPhone.trim(),
        emoji: "👤",
      },
    ]);
    setNewContactName("");
    setNewContactPhone("");
    alert(`${newContactName} add ho gaya! ✅`);
  };

  useEffect(() => {
    localStorage.setItem("spesamia-items", JSON.stringify(items));
  }, [items]);
  useEffect(() => {
    localStorage.setItem("spesamia-family", JSON.stringify(familyMembers));
  }, [familyMembers]);
  useEffect(() => {
    localStorage.setItem("spesamia-lang", lang);
  }, [lang]);
  useEffect(() => {
    localStorage.setItem("spesamia-state", state);
    localStorage.setItem("spesamia-district", district);
  }, [state, district]);
  useEffect(() => {
    if (user) localStorage.setItem("spesamia-user", JSON.stringify(user));
    else localStorage.removeItem("spesamia-user");
  }, [user]);

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const doneCount = items.filter((i) => i.done).length;

  const handleAuth = () => {
    if (!loginName.trim() || !loginPhone.trim() || !loginPass.trim())
      return alert(t.name + " / " + t.phone + " / " + t.pass);
    const code = isSignup
      ? "FAMILY-" + Math.floor(1000 + Math.random() * 9000)
      : familyCode || "FAMILY-1234";
    setUser({ name: loginName, phone: loginPhone, familyCode: code });
    alert(
      isSignup
        ? `Welcome ${loginName}! Family Code: ${code}`
        : `Welcome back ${loginName}!`,
    );
  };
  const handleLogout = () => {
    setUser(null);
    alert("Logout ho gaya. List save rahegi.");
  };
  const addItem = () => {
    if (!name.trim()) return alert("Samaan ka naam to likho!");
    let finalPrice = Number(manualPrice) || 0;
    if (finalPrice === 0) {
      for (let k in CHANDRAPUR_RATES) {
        if (name.toLowerCase().includes(k.toLowerCase())) {
          finalPrice = CHANDRAPUR_RATES[k];
          break;
        }
      }
    }
    if (finalPrice === 0) finalPrice = 50;
    setItems([
      ...items,
      {
        id: Date.now(),
        name: name.trim(),
        qty: Number(qty),
        unit,
        price: finalPrice,
        by: user ? user.name : by,
        date: buyDate,
        done: false,
      },
    ]);
    setName("");
    setQty(1);
    setManualPrice("");
    setBuyDate(today);
  };
  const makeShareImage = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 500;
    canvas.height = 150 + items.length * 50;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(0, 0, 500, canvas.height);
    ctx.fillStyle = "#ea580c";
    ctx.fillRect(0, 0, 500, 90);
    ctx.fillStyle = "white";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("SpesaMia - Ghar Ki List", 20, 55);
    ctx.fillStyle = "#333";
    ctx.font = "16px sans-serif";
    let y = 120;
    items.forEach((item, i) => {
      ctx.fillText(
        `${i + 1}. ${item.name} - ${item.qty} ${item.unit} - Rs.${item.price * item.qty} - ${formatDate(item.date)}`,
        20,
        y,
      );
      y += 45;
    });
    ctx.fillStyle = "#16a34a";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(`Total: Rs.${total.toFixed(0)}`, 20, y + 20);
    setShareImage(canvas.toDataURL("image/png"));
  };

  if (!user) {
    return (
      <div
        style={{
          fontFamily: "sans-serif",
          background: "#fff7ed",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        <div
          style={{
            background: "white",
            width: "100%",
            maxWidth: "400px",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <h1
            style={{
              textAlign: "center",
              color: "#ea580c",
              margin: "0",
              fontSize: "36px",
              lineHeight: "1.2",
            }}
          >
            🏠 {t.app}
          </h1>
          <p
            style={{
              textAlign: "center",
              color: "#ea580c",
              margin: "5px 0 0",
              fontSize: "20px",
              fontWeight: "bold",
            }}
          >
            {t.sub}
          </p>
          <p
            style={{
              textAlign: "center",
              color: "#666",
              margin: "10px 0 20px",
              fontSize: "15px",
            }}
          >
            {isSignup ? t.signupTitle : t.welcomeBack}
          </p>
          <label style={{ fontWeight: "bold", fontSize: "14px" }}>
            👤 {t.name}
          </label>
          <input
            value={loginName}
            onChange={(e) =>
              setLoginName(
                lang === "hi" || lang === "mr" || lang === "ne" || lang === "sa"
                  ? romanToHindi(e.target.value)
                  : e.target.value,
              )
            }
            placeholder={t.name}
            autoComplete="off"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "2px solid #fbbf24",
              margin: "5px 0 12px",
              boxSizing: "border-box",
              background: "#fffbeb",
              fontSize: "17px",
            }}
          />
          <label style={{ fontWeight: "bold", fontSize: "14px" }}>
            📱 {t.phone}
          </label>
          <input
            value={loginPhone}
            onChange={(e) => setLoginPhone(e.target.value)}
            placeholder={t.phone}
            autoComplete="off"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              margin: "5px 0 12px",
              boxSizing: "border-box",
            }}
          />
          <label style={{ fontWeight: "bold", fontSize: "14px" }}>
            🔒 {t.pass}
          </label>
          <input
            type="password"
            value={loginPass}
            onChange={(e) => setLoginPass(e.target.value)}
            placeholder={t.pass}
            autoComplete="new-password"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              margin: "5px 0 12px",
              boxSizing: "border-box",
            }}
          />
          {!isSignup && (
            <>
              <label style={{ fontWeight: "bold", fontSize: "14px" }}>
                👨‍👩‍👧 {t.familyCode}
              </label>
              <input
                value={familyCode}
                onChange={(e) => setFamilyCode(e.target.value)}
                placeholder="FAMILY-1234"
                autoComplete="off"
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                  margin: "5px 0 12px",
                  boxSizing: "border-box",
                }}
              />
            </>
          )}
          <button
            onClick={handleAuth}
            style={{
              width: "100%",
              background: "#ea580c",
              color: "white",
              border: "none",
              padding: "13px",
              borderRadius: "12px",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            {isSignup ? t.signupBtn : t.loginBtn}
          </button>
          <p style={{ textAlign: "center", marginTop: "15px" }}>
            {isSignup ? t.oldUser + " " : t.newUser + " "}
            <span
              onClick={() => setIsSignup(!isSignup)}
              style={{
                color: "#ea580c",
                fontWeight: "bold",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              {isSignup ? t.loginBtn : t.signupBtn}
            </span>
          </p>
          <button
            onClick={() => setShowLang(!showLang)}
            style={{
              width: "100%",
              background: "#fff7ed",
              border: "1px solid #ea580c",
              color: "#ea580c",
              padding: "10px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🌐 Language / भाषा - 22 भाषा
          </button>
          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              color: "#888",
              marginTop: "10px",
            }}
          >
            💾 Saved
          </p>
        </div>
        {showLang && (
          <div
            style={{
              position: "fixed",
              bottom: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "320px",
              maxHeight: "400px",
              background: "white",
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              overflow: "hidden",
              zIndex: 999,
            }}
          >
            <div
              style={{
                padding: "12px",
                background: "#ea580c",
                color: "white",
                fontWeight: "bold",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              🇮🇳 22 भाषा{" "}
              <span
                onClick={() => setShowLang(false)}
                style={{ cursor: "pointer" }}
              >
                ❌
              </span>
            </div>
            <div style={{ overflowY: "auto", maxHeight: "330px" }}>
              {LANG_LIST.map((l) => (
                <div
                  key={l.code}
                  onClick={() => {
                    setLang(l.code);
                    setShowLang(false);
                  }}
                  style={{
                    padding: "10px 15px",
                    cursor: "pointer",
                    borderBottom: "1px solid #f0f0f0",
                  }}
                >
                  <b>{l.native}</b> {lang === l.code ? "✅" : ""}
                  <br />
                  <span style={{ fontSize: "12px", color: "#666" }}>
                    {l.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const filteredContacts = familyMembers.filter((c) =>
    c.name.toLowerCase().includes(searchContact.toLowerCase()),
  );
  const currentCities = STATES_CITIES[state] || [];

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        background: "#fff7ed",
        minHeight: "100vh",
        paddingBottom: "80px",
      }}
    >
      <div
        style={{ background: "#ea580c", color: "white", padding: "15px 20px" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h1 style={{ margin: 0, fontSize: "24px" }}>
            🏠 {t.app} - {t.sub}
          </h1>
          <button
            onClick={handleLogout}
            style={{
              background: "white",
              color: "#ea580c",
              border: "none",
              padding: "6px 12px",
              borderRadius: "20px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>
        <p style={{ margin: "8px 0 0", fontSize: "13px" }}>
          👋 Hi {user.name}! | 📍 {district}, {state} | Code: {user.familyCode}{" "}
          | 💾 Saved ✅
        </p>
      </div>

      {/* STATE + CITY - PURA INDIA 28 STATE + 8 UT */}
      <div
        style={{
          background: "white",
          margin: "12px 15px",
          padding: "12px",
          borderRadius: "12px",
          display: "flex",
          gap: "10px",
        }}
      >
        <select
          value={state}
          onChange={(e) => handleStateChange(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        >
          {STATE_LIST.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        >
          {currentCities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <p
        style={{
          textAlign: "center",
          fontSize: "12px",
          color: "#888",
          margin: "-5px 0 10px",
        }}
      >
        🇮🇳 28 States + 8 UT - Total {STATE_LIST.length} | Cities:{" "}
        {currentCities.length} in {state}
      </p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          margin: "10px 15px",
          flexWrap: "wrap",
        }}
      >
        {["Meri List 🔒", "Family Group 👨‍👩‍👧", "Share 📲"].map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              if (m === "Family Group 👨‍👩‍👧" && familyMembers.length === 0)
                setShowAddContact(true);
              if (m === "Share 📲") setShowShare(true);
            }}
            style={{
              padding: "8px 15px",
              borderRadius: "20px",
              border: "none",
              background: mode === m ? "#ea580c" : "white",
              color: mode === m ? "white" : "black",
              cursor: "pointer",
            }}
          >
            {m}
          </button>
        ))}
      </div>
      {mode === "Family Group 👨‍👩‍👧" && (
        <div
          style={{
            background: "white",
            margin: "0 15px 12px",
            padding: "12px",
            borderRadius: "12px",
          }}
        >
          <b>👨‍👩‍👧 Family Members ({familyMembers.length})</b>
          {familyMembers.length === 0 ? (
            <p style={{ color: "#666", fontSize: "14px" }}>{t.manualEmpty}</p>
          ) : (
            familyMembers.map((mem, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 0",
                }}
              >
                <span>
                  {mem.emoji} {mem.name} - {mem.phone}
                </span>
                <button
                  onClick={() =>
                    setFamilyMembers(
                      familyMembers.filter((_, idx) => idx !== i),
                    )
                  }
                  style={{
                    border: "none",
                    background: "#fee2e2",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Remove ❌
                </button>
              </div>
            ))
          )}
          <button
            onClick={() => setShowAddContact(true)}
            style={{
              width: "100%",
              background: "#ea580c",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "10px",
              marginTop: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            + Contact Se Add Karo 📲
          </button>
        </div>
      )}
      <div
        style={{
          background: "white",
          margin: "0 15px",
          padding: "15px",
          borderRadius: "15px",
        }}
      >
        <h3 style={{ margin: "0 0 10px" }}>➕ {t.add}</h3>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.itemPlaceholder}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            boxSizing: "border-box",
          }}
        />
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <input
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            style={{
              width: "80px",
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          >
            <option>Kg</option>
            <option>Litre</option>
            <option>Pcs</option>
            <option>Packet</option>
            <option>Mahina</option>
            <option>Bill</option>
          </select>
          <select
            value={by}
            onChange={(e) => setBy(e.target.value)}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          >
            <option>Mummy</option>
            <option>Papa</option>
            <option>Didi</option>
            <option>Bhai</option>
            <option>Main</option>
          </select>
        </div>
        <input
          value={manualPrice}
          onChange={(e) => setManualPrice(e.target.value)}
          type="number"
          placeholder={t.pricePlaceholder}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "2px solid #fbbf24",
            marginTop: "10px",
            boxSizing: "border-box",
            background: "#fffbeb",
          }}
        />
        <label
          style={{
            display: "block",
            marginTop: "12px",
            fontWeight: "bold",
            fontSize: "14px",
          }}
        >
          {t.boughtLabel}
        </label>
        <input
          type="date"
          value={buyDate}
          onChange={(e) => setBuyDate(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            marginTop: "5px",
            boxSizing: "border-box",
          }}
        />
        <button
          onClick={addItem}
          style={{
            width: "100%",
            background: "#ea580c",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: "10px",
            marginTop: "12px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {t.addBtn}
        </button>
      </div>
      <div
        style={{
          background: "#16a34a",
          color: "white",
          margin: "15px",
          padding: "15px",
          borderRadius: "15px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div>
          <b>
            {t.total}: ₹{total.toFixed(0)}
          </b>
          <br />
          <span style={{ fontSize: "13px" }}>
            {items.length} cheezein | {doneCount} le li gayi ✅
          </span>
        </div>
        <div style={{ fontSize: "30px" }}>🧮</div>
      </div>
      <div style={{ padding: "0 15px" }}>
        <h3>
          🛒 {t.list} - {district}
        </h3>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              padding: "12px",
              borderRadius: "12px",
              marginBottom: "10px",
              display: "flex",
              gap: "10px",
              alignItems: "center",
              opacity: item.done ? 0.5 : 1,
            }}
          >
            <input
              type="checkbox"
              checked={item.done}
              onChange={() =>
                setItems(
                  items.map((i) =>
                    i.id === item.id ? { ...i, done: !i.done } : i,
                  ),
                )
              }
              style={{ width: "22px", height: "22px" }}
            />
            <div style={{ flex: 1 }}>
              <b
                style={{ textDecoration: item.done ? "line-through" : "none" }}
              >
                {item.name} - {item.qty} {item.unit}
              </b>
              <br />
              <span style={{ fontSize: "13px", color: "#666" }}>
                {item.by} ne bola • ₹{item.price}
              </span>
              <br />
              <span
                style={{
                  fontSize: "13px",
                  color: "#ea580c",
                  fontWeight: "bold",
                }}
              >
                📅 {formatDate(item.date)}
              </span>
            </div>
            <div style={{ textAlign: "right" }}>
              <b style={{ color: "#ea580c" }}>
                ₹{(item.price * item.qty).toFixed(0)}
              </b>
              <br />
              <button
                onClick={() => {
                  if (window.confirm("Pakka delete?"))
                    setItems(items.filter((i) => i.id !== item.id));
                }}
                style={{
                  border: "none",
                  background: "#fee2e2",
                  borderRadius: "8px",
                  padding: "6px 10px",
                  cursor: "pointer",
                  marginTop: "5px",
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      {showAddContact && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            zIndex: 2000,
          }}
        >
          <div
            style={{
              background: "white",
              width: "100%",
              maxWidth: "500px",
              maxHeight: "80vh",
              borderRadius: "20px 20px 0 0",
              padding: "20px",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3 style={{ margin: 0 }}>📲 Contact Se Add Karo</h3>
              <button
                onClick={() => setShowAddContact(false)}
                style={{
                  border: "none",
                  background: "none",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                ❌
              </button>
            </div>
            <div
              style={{
                background: "#fff7ed",
                padding: "12px",
                borderRadius: "12px",
                margin: "12px 0",
                border: "1px solid #fed7aa",
              }}
            >
              <b>{t.manualTitle}</b>
              <p
                style={{
                  fontSize: "12px",
                  color: "#666",
                  margin: "5px 0 10px",
                }}
              >
                {t.manualNote}
              </p>
              <input
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                placeholder={t.manualName}
                style={{
                  width: "100%",
                  padding: "11px",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                  marginBottom: "8px",
                  boxSizing: "border-box",
                }}
              />
              <input
                value={newContactPhone}
                onChange={(e) =>
                  setNewContactPhone(
                    e.target.value.replace(/[^0-9]/g, "").slice(0, 10),
                  )
                }
                placeholder={t.manualPhone}
                type="tel"
                style={{
                  width: "100%",
                  padding: "11px",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                  marginBottom: "8px",
                  boxSizing: "border-box",
                }}
              />
              <button
                onClick={addManualContact}
                style={{
                  width: "100%",
                  background: "#16a34a",
                  color: "white",
                  border: "none",
                  padding: "11px",
                  borderRadius: "10px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {t.manualBtn}
              </button>
            </div>
            <input
              value={searchContact}
              onChange={(e) => setSearchContact(e.target.value)}
              placeholder={t.searchPlaceholder}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                margin: "12px 0",
                boxSizing: "border-box",
              }}
            />
            {filteredContacts.length === 0 ? (
              <p
                style={{ textAlign: "center", color: "#888", fontSize: "13px" }}
              >
                {t.manualEmpty}
              </p>
            ) : (
              filteredContacts.map((c) => (
                <div
                  key={c.phone}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <div>
                    <b>
                      {c.emoji} {c.name}
                    </b>
                    <br />
                    <span style={{ fontSize: "13px", color: "#666" }}>
                      {c.phone}
                    </span>
                  </div>
                  <span style={{ color: "green", fontWeight: "bold" }}>
                    ✅ Added
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
      {showShare && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: "15px",
          }}
        >
          <div
            style={{
              background: "white",
              width: "100%",
              maxWidth: "450px",
              borderRadius: "20px",
              padding: "20px",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3 style={{ margin: 0 }}>📲 Share Karo</h3>
              <button
                onClick={() => setShowShare(false)}
                style={{
                  border: "none",
                  background: "none",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                ❌
              </button>
            </div>
            <button
              onClick={makeShareImage}
              style={{
                width: "100%",
                background: "#ea580c",
                color: "white",
                border: "none",
                padding: "12px",
                borderRadius: "10px",
                fontWeight: "bold",
                cursor: "pointer",
                margin: "12px 0",
              }}
            >
              🖼️ Puri List Ki FULL IMAGE Banao
            </button>
            {shareImage && (
              <div style={{ textAlign: "center" }}>
                <img
                  src={shareImage}
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                  }}
                />
                <a
                  href={shareImage}
                  download={`SpesaMia-List.png`}
                  style={{
                    display: "block",
                    marginTop: "8px",
                    background: "#16a34a",
                    color: "white",
                    padding: "10px",
                    borderRadius: "10px",
                    textDecoration: "none",
                    fontWeight: "bold",
                  }}
                >
                  ⬇️ Image Download Karo
                </a>
              </div>
            )}
          </div>
        </div>
      )}
      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => setShowShare(true)}
          style={{
            background: "#25D366",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "25px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          📲 {t.shareBtn} - Image / Link / Contact
        </button>
      </div>
      <button
        onClick={() => setShowLang(!showLang)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#ea580c",
          color: "white",
          fontSize: "28px",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
          zIndex: 1000,
        }}
      >
        🌐
      </button>
      {showLang && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "320px",
            maxHeight: "500px",
            background: "white",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            overflow: "hidden",
            zIndex: 999,
          }}
        >
          <div
            style={{
              padding: "12px",
              background: "#ea580c",
              color: "white",
              fontWeight: "bold",
            }}
          >
            🇮🇳 22 भाषा
          </div>
          <div style={{ overflowY: "auto", maxHeight: "400px" }}>
            {LANG_LIST.map((l) => (
              <div
                key={l.code}
                onClick={() => {
                  setLang(l.code);
                  setShowLang(false);
                }}
                style={{
                  padding: "10px 15px",
                  cursor: "pointer",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <b>{l.native}</b> {lang === l.code ? "✅" : ""}
                <br />
                <span style={{ fontSize: "12px", color: "#666" }}>
                  {l.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
