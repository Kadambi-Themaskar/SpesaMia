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
        else if (eng !== "a") result += hin;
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

const CONTACTS = [
  { name: "Mummy", phone: "98765 43210", emoji: "👩" },
  { name: "Papa", phone: "98765 43211", emoji: "👨" },
  { name: "Didi", phone: "98765 43212", emoji: "👧" },
  { name: "Bhai", phone: "98765 43213", emoji: "👦" },
  { name: "Kaki", phone: "98765 43214", emoji: "👩‍🦰" },
  { name: "Mausi", phone: "98765 43215", emoji: "👩‍🦳" },
  { name: "Friend Priya", phone: "98765 43216", emoji: "👭" },
];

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

// 28 STATE + 8 UNION TERRITORY = 36, HAR STATE KE DISTRICT
const INDIA_DATA = {
  "Andhra Pradesh": [
    "Anantapur",
    "Chittoor",
    "East Godavari",
    "Guntur",
    "Krishna",
    "Kurnool",
    "Nellore",
    "Prakasam",
    "Srikakulam",
    "Visakhapatnam",
    "Vizianagaram",
    "West Godavari",
    "YSR Kadapa",
  ],
  "Arunachal Pradesh": [
    "Changlang",
    "East Kameng",
    "East Siang",
    "Itanagar",
    "Lohit",
    "Lower Subansiri",
    "Papum Pare",
    "Tawang",
    "Tirap",
    "Upper Subansiri",
    "West Kameng",
    "West Siang",
  ],
  Assam: [
    "Baksa",
    "Barpeta",
    "Bongaigaon",
    "Cachar",
    "Darrang",
    "Dhemaji",
    "Dhubri",
    "Dibrugarh",
    "Goalpara",
    "Golaghat",
    "Hailakandi",
    "Jorhat",
    "Kamrup",
    "Karbi Anglong",
    "Karimganj",
    "Kokrajhar",
    "Lakhimpur",
    "Morigaon",
    "Nagaon",
    "Nalbari",
    "Sivasagar",
    "Sonitpur",
    "Tinsukia",
    "Udalguri",
  ],
  Bihar: [
    "Araria",
    "Arwal",
    "Aurangabad",
    "Banka",
    "Begusarai",
    "Bhagalpur",
    "Bhojpur",
    "Buxar",
    "Darbhanga",
    "Gaya",
    "Gopalganj",
    "Jamui",
    "Jehanabad",
    "Kaimur",
    "Katihar",
    "Khagaria",
    "Kishanganj",
    "Lakhisarai",
    "Madhepura",
    "Madhubani",
    "Munger",
    "Muzaffarpur",
    "Nalanda",
    "Nawada",
    "Patna",
    "Purnia",
    "Rohtas",
    "Saharsa",
    "Samastipur",
    "Saran",
    "Sheikhpura",
    "Sheohar",
    "Sitamarhi",
    "Siwan",
    "Supaul",
    "Vaishali",
    "West Champaran",
  ],
  Chhattisgarh: [
    "Balod",
    "Baloda Bazar",
    "Balrampur",
    "Bastar",
    "Bemetara",
    "Bijapur",
    "Bilaspur",
    "Dantewada",
    "Dhamtari",
    "Durg",
    "Gariaband",
    "Janjgir-Champa",
    "Jashpur",
    "Kabirdham",
    "Kanker",
    "Kondagaon",
    "Korba",
    "Koriya",
    "Mahasamund",
    "Mungeli",
    "Narayanpur",
    "Raigarh",
    "Raipur",
    "Rajnandgaon",
    "Sukma",
    "Surajpur",
    "Surguja",
  ],
  Goa: ["North Goa", "South Goa"],
  Gujarat: [
    "Ahmedabad",
    "Amreli",
    "Anand",
    "Aravalli",
    "Banaskantha",
    "Bharuch",
    "Bhavnagar",
    "Botad",
    "Chhota Udaipur",
    "Dahod",
    "Dang",
    "Devbhoomi Dwarka",
    "Gandhinagar",
    "Gir Somnath",
    "Jamnagar",
    "Junagadh",
    "Kheda",
    "Kutch",
    "Mahisagar",
    "Mehsana",
    "Morbi",
    "Narmada",
    "Navsari",
    "Panchmahal",
    "Patan",
    "Porbandar",
    "Rajkot",
    "Sabarkantha",
    "Surat",
    "Surendranagar",
    "Tapi",
    "Vadodara",
    "Valsad",
  ],
  Haryana: [
    "Ambala",
    "Bhiwani",
    "Charkhi Dadri",
    "Faridabad",
    "Fatehabad",
    "Gurugram",
    "Hisar",
    "Jhajjar",
    "Jind",
    "Kaithal",
    "Karnal",
    "Kurukshetra",
    "Mahendragarh",
    "Nuh",
    "Palwal",
    "Panchkula",
    "Panipat",
    "Rewari",
    "Rohtak",
    "Sirsa",
    "Sonipat",
    "Yamunanagar",
  ],
  "Himachal Pradesh": [
    "Bilaspur",
    "Chamba",
    "Hamirpur",
    "Kangra",
    "Kinnaur",
    "Kullu",
    "Lahaul and Spiti",
    "Mandi",
    "Shimla",
    "Sirmaur",
    "Solan",
    "Una",
  ],
  Jharkhand: [
    "Bokaro",
    "Chatra",
    "Deoghar",
    "Dhanbad",
    "Dumka",
    "East Singhbhum",
    "Garhwa",
    "Giridih",
    "Godda",
    "Gumla",
    "Hazaribagh",
    "Jamtara",
    "Khunti",
    "Koderma",
    "Latehar",
    "Lohardaga",
    "Pakur",
    "Palamu",
    "Ramgarh",
    "Ranchi",
    "Sahibganj",
    "Seraikela Kharsawan",
    "Simdega",
    "West Singhbhum",
  ],
  Karnataka: [
    "Bagalkot",
    "Ballari",
    "Belagavi",
    "Bengaluru Rural",
    "Bengaluru Urban",
    "Bidar",
    "Chamarajanagar",
    "Chikkaballapur",
    "Chikkamagaluru",
    "Chitradurga",
    "Dakshina Kannada",
    "Davanagere",
    "Dharwad",
    "Gadag",
    "Hassan",
    "Haveri",
    "Kalaburagi",
    "Kodagu",
    "Kolar",
    "Koppal",
    "Mandya",
    "Mysuru",
    "Raichur",
    "Ramanagara",
    "Shivamogga",
    "Tumakuru",
    "Udupi",
    "Uttara Kannada",
    "Vijayapura",
    "Yadgir",
  ],
  Kerala: [
    "Alappuzha",
    "Ernakulam",
    "Idukki",
    "Kannur",
    "Kasaragod",
    "Kollam",
    "Kottayam",
    "Kozhikode",
    "Malappuram",
    "Palakkad",
    "Pathanamthitta",
    "Thiruvananthapuram",
    "Thrissur",
    "Wayanad",
  ],
  "Madhya Pradesh": [
    "Agar Malwa",
    "Alirajpur",
    "Anuppur",
    "Ashoknagar",
    "Balaghat",
    "Barwani",
    "Betul",
    "Bhind",
    "Bhopal",
    "Burhanpur",
    "Chhatarpur",
    "Chhindwara",
    "Damoh",
    "Datia",
    "Dewas",
    "Dhar",
    "Dindori",
    "Guna",
    "Gwalior",
    "Harda",
    "Hoshangabad",
    "Indore",
    "Jabalpur",
    "Jhabua",
    "Katni",
    "Khandwa",
    "Khargone",
    "Mandla",
    "Mandsaur",
    "Morena",
    "Narsinghpur",
    "Neemuch",
    "Panna",
    "Raisen",
    "Rajgarh",
    "Ratlam",
    "Rewa",
    "Sagar",
    "Satna",
    "Sehore",
    "Seoni",
    "Shahdol",
    "Shajapur",
    "Sheopur",
    "Shivpuri",
    "Sidhi",
    "Singrauli",
    "Tikamgarh",
    "Ujjain",
    "Umaria",
    "Vidisha",
  ],
  Maharashtra: [
    "Ahmednagar",
    "Akola",
    "Amravati",
    "Aurangabad",
    "Beed",
    "Bhandara",
    "Buldhana",
    "Chandrapur",
    "Dhule",
    "Gadchiroli",
    "Gondia",
    "Hingoli",
    "Jalgaon",
    "Jalna",
    "Kolhapur",
    "Latur",
    "Mumbai City",
    "Mumbai Suburban",
    "Nagpur",
    "Nanded",
    "Nandurbar",
    "Nashik",
    "Osmanabad",
    "Palghar",
    "Parbhani",
    "Pune",
    "Raigad",
    "Ratnagiri",
    "Sangli",
    "Satara",
    "Sindhudurg",
    "Solapur",
    "Thane",
    "Wardha",
    "Washim",
    "Yavatmal",
  ],
  Manipur: [
    "Bishnupur",
    "Chandel",
    "Churachandpur",
    "Imphal East",
    "Imphal West",
    "Senapati",
    "Tamenglong",
    "Thoubal",
    "Ukhrul",
  ],
  Meghalaya: [
    "East Garo Hills",
    "East Jaintia Hills",
    "East Khasi Hills",
    "North Garo Hills",
    "Ri Bhoi",
    "South Garo Hills",
    "South West Garo Hills",
    "South West Khasi Hills",
    "West Garo Hills",
    "West Jaintia Hills",
    "West Khasi Hills",
  ],
  Mizoram: [
    "Aizawl",
    "Champhai",
    "Kolasib",
    "Lawngtlai",
    "Lunglei",
    "Mamit",
    "Saiha",
    "Serchhip",
  ],
  Nagaland: [
    "Dimapur",
    "Kiphire",
    "Kohima",
    "Longleng",
    "Mokokchung",
    "Mon",
    "Peren",
    "Phek",
    "Tuensang",
    "Wokha",
    "Zunheboto",
  ],
  Odisha: [
    "Angul",
    "Balangir",
    "Balasore",
    "Bargarh",
    "Bhadrak",
    "Boudh",
    "Cuttack",
    "Deogarh",
    "Dhenkanal",
    "Gajapati",
    "Ganjam",
    "Jagatsinghpur",
    "Jajpur",
    "Jharsuguda",
    "Kalahandi",
    "Kandhamal",
    "Kendrapara",
    "Kendujhar",
    "Khordha",
    "Koraput",
    "Malkangiri",
    "Mayurbhanj",
    "Nabarangpur",
    "Nayagarh",
    "Nuapada",
    "Puri",
    "Rayagada",
    "Sambalpur",
    "Subarnapur",
    "Sundargarh",
  ],
  Punjab: [
    "Amritsar",
    "Barnala",
    "Bathinda",
    "Faridkot",
    "Fatehgarh Sahib",
    "Fazilka",
    "Ferozepur",
    "Gurdaspur",
    "Hoshiarpur",
    "Jalandhar",
    "Kapurthala",
    "Ludhiana",
    "Mansa",
    "Moga",
    "Mohali",
    "Muktsar",
    "Pathankot",
    "Patiala",
    "Rupnagar",
    "Sangrur",
    "Tarn Taran",
  ],
  Rajasthan: [
    "Ajmer",
    "Alwar",
    "Banswara",
    "Baran",
    "Barmer",
    "Bharatpur",
    "Bhilwara",
    "Bikaner",
    "Bundi",
    "Chittorgarh",
    "Churu",
    "Dausa",
    "Dholpur",
    "Dungarpur",
    "Hanumangarh",
    "Jaipur",
    "Jaisalmer",
    "Jalore",
    "Jhalawar",
    "Jhunjhunu",
    "Jodhpur",
    "Karauli",
    "Kota",
    "Nagaur",
    "Pali",
    "Pratapgarh",
    "Rajsamand",
    "Sawai Madhopur",
    "Sikar",
    "Sirohi",
    "Sri Ganganagar",
    "Tonk",
    "Udaipur",
  ],
  Sikkim: ["East Sikkim", "North Sikkim", "South Sikkim", "West Sikkim"],
  "Tamil Nadu": [
    "Ariyalur",
    "Chengalpattu",
    "Chennai",
    "Coimbatore",
    "Cuddalore",
    "Dharmapuri",
    "Dindigul",
    "Erode",
    "Kallakurichi",
    "Kanchipuram",
    "Kanyakumari",
    "Karur",
    "Krishnagiri",
    "Madurai",
    "Mayiladuthurai",
    "Nagapattinam",
    "Namakkal",
    "Nilgiris",
    "Perambalur",
    "Pudukkottai",
    "Ramanathapuram",
    "Ranipet",
    "Salem",
    "Sivaganga",
    "Tenkasi",
    "Thanjavur",
    "Theni",
    "Thoothukudi",
    "Tiruchirappalli",
    "Tirunelveli",
    "Tirupathur",
    "Tiruppur",
    "Tiruvallur",
    "Tiruvannamalai",
    "Tiruvarur",
    "Vellore",
    "Viluppuram",
    "Virudhunagar",
  ],
  Telangana: [
    "Adilabad",
    "Bhadradri Kothagudem",
    "Hyderabad",
    "Jagtial",
    "Jangaon",
    "Jayashankar Bhupalpally",
    "Jogulamba Gadwal",
    "Kamareddy",
    "Karimnagar",
    "Khammam",
    "Komaram Bheem",
    "Mahabubabad",
    "Mahabubnagar",
    "Mancherial",
    "Medak",
    "Medchal-Malkajgiri",
    "Mulugu",
    "Nagarkurnool",
    "Nalgonda",
    "Narayanpet",
    "Nirmal",
    "Nizamabad",
    "Peddapalli",
    "Rajanna Sircilla",
    "Ranga Reddy",
    "Sangareddy",
    "Siddipet",
    "Suryapet",
    "Vikarabad",
    "Wanaparthy",
    "Warangal Rural",
    "Warangal Urban",
    "Yadadri Bhuvanagiri",
  ],
  Tripura: [
    "Dhalai",
    "Gomati",
    "Khowai",
    "North Tripura",
    "Sepahijala",
    "South Tripura",
    "Unakoti",
    "West Tripura",
  ],
  "Uttar Pradesh": [
    "Agra",
    "Aligarh",
    "Allahabad",
    "Ambedkar Nagar",
    "Auraiya",
    "Azamgarh",
    "Baghpat",
    "Bahraich",
    "Ballia",
    "Balrampur",
    "Banda",
    "Barabanki",
    "Bareilly",
    "Basti",
    "Bhadohi",
    "Bijnor",
    "Budaun",
    "Bulandshahr",
    "Chandauli",
    "Chitrakoot",
    "Deoria",
    "Etah",
    "Etawah",
    "Faizabad",
    "Farrukhabad",
    "Fatehpur",
    "Firozabad",
    "Gautam Buddha Nagar",
    "Ghaziabad",
    "Ghazipur",
    "Gonda",
    "Gorakhpur",
    "Hamirpur",
    "Hapur",
    "Hardoi",
    "Hathras",
    "Jalaun",
    "Jaunpur",
    "Jhansi",
    "Kannauj",
    "Kanpur Dehat",
    "Kanpur Nagar",
    "Kasganj",
    "Kaushambi",
    "Kushinagar",
    "Lakhimpur Kheri",
    "Lalitpur",
    "Lucknow",
    "Maharajganj",
    "Mahoba",
    "Mainpuri",
    "Mathura",
    "Mau",
    "Meerut",
    "Mirzapur",
    "Moradabad",
    "Muzaffarnagar",
    "Pilibhit",
    "Pratapgarh",
    "Raebareli",
    "Rampur",
    "Saharanpur",
    "Sambhal",
    "Sant Kabir Nagar",
    "Shahjahanpur",
    "Shamli",
    "Shravasti",
    "Siddharthnagar",
    "Sitapur",
    "Sonbhadra",
    "Sultanpur",
    "Unnao",
    "Varanasi",
  ],
  Uttarakhand: [
    "Almora",
    "Bageshwar",
    "Chamoli",
    "Champawat",
    "Dehradun",
    "Haridwar",
    "Nainital",
    "Pauri Garhwal",
    "Pithoragarh",
    "Rudraprayag",
    "Tehri Garhwal",
    "Udham Singh Nagar",
    "Uttarkashi",
  ],
  "West Bengal": [
    "Alipurduar",
    "Bankura",
    "Birbhum",
    "Cooch Behar",
    "Dakshin Dinajpur",
    "Darjeeling",
    "Hooghly",
    "Howrah",
    "Jalpaiguri",
    "Jhargram",
    "Kalimpong",
    "Kolkata",
    "Malda",
    "Murshidabad",
    "Nadia",
    "North 24 Parganas",
    "Paschim Bardhaman",
    "Paschim Medinipur",
    "Purba Bardhaman",
    "Purba Medinipur",
    "Purulia",
    "South 24 Parganas",
    "Uttar Dinajpur",
  ],
  "Andaman and Nicobar Islands": [
    "Nicobar",
    "North and Middle Andaman",
    "South Andaman",
  ],
  Chandigarh: ["Chandigarh"],
  "Dadra and Nagar Haveli and Daman and Diu": [
    "Dadra and Nagar Haveli",
    "Daman",
    "Diu",
  ],
  Delhi: [
    "Central Delhi",
    "East Delhi",
    "New Delhi",
    "North Delhi",
    "North East Delhi",
    "North West Delhi",
    "Shahdara",
    "South Delhi",
    "South East Delhi",
    "South West Delhi",
    "West Delhi",
  ],
  "Jammu and Kashmir": [
    "Anantnag",
    "Bandipora",
    "Baramulla",
    "Budgam",
    "Doda",
    "Ganderbal",
    "Jammu",
    "Kathua",
    "Kishtwar",
    "Kulgam",
    "Kupwara",
    "Poonch",
    "Pulwama",
    "Rajouri",
    "Ramban",
    "Reasi",
    "Samba",
    "Shopian",
    "Srinagar",
    "Udhampur",
  ],
  Ladakh: ["Kargil", "Leh"],
  Lakshadweep: ["Lakshadweep"],
  Puducherry: ["Karaikal", "Mahe", "Puducherry", "Yanam"],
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
    loginBtn: "लॉगिन करो ✅",
    signupBtn: "साइनअप करो ✅",
    newUser: "नए हो?",
    oldUser: "पहले से अकाउंट है?",
    add: "नया सामान ऐड करो",
    addBtn: "लिस्ट में ऐड करो ✅",
    total: "टोटल खर्चा",
    list: "आज की लिस्ट",
    shareBtn: "शेयर करो",
    namePh: "जैसे: kadambi लिखो",
    phonePh: "10 नंबर",
    passPh: "कुछ भी रखो",
    footer: "सब कुछ फोन में सेव रहेगा",
    langBtn: "भाषा बदलो - 22 भाषा",
    alertAll: "नाम, फोन और पासवर्ड तीनों लिखो!",
  },
  mr: {
    app: "SpesaMia",
    sub: "घराची यादी",
    welcomeBack: "परत आला",
    signupTitle: "नवीन अकाउंट बनवा",
    name: "तुमचं नाव",
    phone: "फोन नंबर",
    pass: "पासवर्ड",
    loginBtn: "लॉगिन करा ✅",
    signupBtn: "साइनअप करा ✅",
    newUser: "नवीन आहात?",
    oldUser: "आधी अकाउंट आहे?",
    add: "नवीन सामान ऐड करा",
    addBtn: "यादीत ऐड करा ✅",
    total: "एकूण खर्च",
    list: "आजची यादी",
    shareBtn: "शेअर करा",
    namePh: "जसे: kadambi लिहा",
    phonePh: "10 नंबर",
    passPh: "काही पण ठेवा",
    footer: "सगळं फोन मध्ये सेव राहील",
    langBtn: "भाषा बदला - 22 भाषा",
    alertAll: "नाव, फोन आणि पासवर्ड तिन्ही लिहा!",
  },
  en: {
    app: "SpesaMia",
    sub: "Ghar Ki List",
    welcomeBack: "Welcome Back",
    signupTitle: "Create New Account",
    name: "Your Name",
    phone: "Phone Number",
    pass: "Password",
    loginBtn: "Login ✅",
    signupBtn: "Signup ✅",
    newUser: "New here?",
    oldUser: "Already have account?",
    add: "Add New Item",
    addBtn: "Add to List ✅",
    total: "Total Expense",
    list: "Today List",
    shareBtn: "Share",
    namePh: "Like: Kadambi",
    phonePh: "10 number",
    passPh: "Keep anything",
    footer: "Everything will be saved in phone",
    langBtn: "Change Language - 22 Languages",
    alertAll: "Write Name, Phone and Password all three!",
  },
  bn: {
    app: "SpesaMia",
    sub: "বাড়ির তালিকা",
    welcomeBack: "ফিরে এলে",
    signupTitle: "নতুন অ্যাকাউন্ট বানাও",
    name: "তোমার নাম",
    phone: "ফোন নম্বর",
    pass: "পাসওয়ার্ড",
    loginBtn: "লগইন করো ✅",
    signupBtn: "সাইনআপ করো ✅",
    newUser: "নতুন?",
    oldUser: "আগে থেকে অ্যাকাউন্ট আছে?",
    add: "নতুন জিনিস যোগ করো",
    addBtn: "তালিকায় যোগ করো ✅",
    total: "মোট খরচ",
    list: "আজকের তালিকা",
    shareBtn: "শেয়ার করো",
    namePh: "যেমন: kadambi লেখো",
    phonePh: "10 নম্বর",
    passPh: "যা খুশি রাখো",
    footer: "সব কিছু ফোনে সেভ থাকবে",
    langBtn: "ভাষা বদলাও - 22 ভাষা",
    alertAll: "নাম, ফোন আর পাসওয়ার্ড তিনটেই লেখো!",
  },
  te: {
    app: "SpesaMia",
    sub: "ఇంటి జాబితా",
    welcomeBack: "తిరిగి వచ్చావు",
    signupTitle: "కొత్త ఖాతా సృష్టించు",
    name: "నీ పేరు",
    phone: "ఫోన్ నంబర్",
    pass: "పాస్‌వర్డ్",
    loginBtn: "లాగిన్ చేయి ✅",
    signupBtn: "సైనప్ చేయి ✅",
    newUser: "కొత్తవా?",
    oldUser: "ఇప్పటికే ఖాతా ఉందా?",
    add: "కొత్త వస్తువు చేర్చు",
    addBtn: "జాబితాలో చేర్చు ✅",
    total: "మొత్తం ఖర్చు",
    list: "ఈరోజు జాబితా",
    shareBtn: "షేర్ చేయి",
    namePh: "ఉదా: kadambi రాయి",
    phonePh: "10 నంబర్",
    passPh: "ఏదైనా పెట్టు",
    footer: "అంతా ఫోన్‌లో సేవ్ అవుతుంది",
    langBtn: "భాష మార్చు - 22 భాషలు",
    alertAll: "పేరు, ఫోన్, పాస్‌వర్డ్ మూడూ రాయి!",
  },
  ta: {
    app: "SpesaMia",
    sub: "வீட்டு பட்டியல்",
    welcomeBack: "மீண்டும் வந்தாய்",
    signupTitle: "புதிய கணக்கு உருவாக்கு",
    name: "உன் பெயர்",
    phone: "தொலைபேசி எண்",
    pass: "கடவுச்சொல்",
    loginBtn: "உள்நுழை ✅",
    signupBtn: "பதிவு செய் ✅",
    newUser: "புதியவரா?",
    oldUser: "ஏற்கனவே கணக்கு உள்ளதா?",
    add: "புதிய பொருள் சேர்",
    addBtn: "பட்டியலில் சேர் ✅",
    total: "மொத்த செலவு",
    list: "இன்றைய பட்டியல்",
    shareBtn: "பகிர்",
    namePh: "எ.கா: kadambi எழுது",
    phonePh: "10 எண்",
    passPh: "எதையும் வை",
    footer: "எல்லாம் போனில் சேமிக்கப்படும்",
    langBtn: "மொழி மாற்று - 22 மொழிகள்",
    alertAll: "பெயர், போன், கடவுச்சொல் மூன்றையும் எழுது!",
  },
  gu: {
    app: "SpesaMia",
    sub: "ઘરની યાદી",
    welcomeBack: "પાછા આવ્યા",
    signupTitle: "નવું એકાઉન્ટ બનાવો",
    name: "તમારું નામ",
    phone: "ફોન નંબર",
    pass: "પાસવર્ડ",
    loginBtn: "લોગિન કરો ✅",
    signupBtn: "સાઇનઅપ કરો ✅",
    newUser: "નવા છો?",
    oldUser: "પહેલેથી એકાઉન્ટ છે?",
    add: "નવી વસ્તુ ઉમેરો",
    addBtn: "યાદીમાં ઉમેરો ✅",
    total: "કુલ ખર્ચ",
    list: "આજની યાદી",
    shareBtn: "શેર કરો",
    namePh: "જેમ કે: kadambi લખો",
    phonePh: "10 નંબર",
    passPh: "કંઈ પણ રાખો",
    footer: "બધું ફોનમાં સેવ રહેશે",
    langBtn: "ભાષા બદલો - 22 ભાષા",
    alertAll: "નામ, ફોન અને પાસવર્ડ ત્રણેય લખો!",
  },
  kn: {
    app: "SpesaMia",
    sub: "ಮನೆಯ ಪಟ್ಟಿ",
    welcomeBack: "ಮರಳಿ ಬಂದೆ",
    signupTitle: "ಹೊಸ ಖಾತೆ ರಚಿಸಿ",
    name: "ನಿನ್ನ ಹೆಸರು",
    phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
    pass: "ಪಾಸ್‌ವರ್ಡ್",
    loginBtn: "ಲಾಗಿನ್ ಮಾಡಿ ✅",
    signupBtn: "ಸೈನ್‌ಅಪ್ ಮಾಡಿ ✅",
    newUser: "ಹೊಸಬರೇ?",
    oldUser: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
    add: "ಹೊಸ ವಸ್ತು ಸೇರಿಸಿ",
    addBtn: "ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ ✅",
    total: "ಒಟ್ಟು ಖರ್ಚು",
    list: "ಇಂದಿನ ಪಟ್ಟಿ",
    shareBtn: "ಹಂಚಿಕೊಳ್ಳಿ",
    namePh: "ಉದಾ: kadambi ಬರೆಯಿರಿ",
    phonePh: "10 ಸಂಖ್ಯೆ",
    passPh: "ಏನಾದರೂ ಇಡಿ",
    footer: "ಎಲ್ಲವೂ ಫೋನ್‌ನಲ್ಲಿ ಸೇವ್ ಆಗುತ್ತದೆ",
    langBtn: "ಭಾಷೆ ಬದಲಾಯಿಸಿ - 22 ಭಾಷೆಗಳು",
    alertAll: "ಹೆಸರು, ಫೋನ್, ಪಾಸ್‌ವರ್ಡ್ ಮೂರೂ ಬರೆಯಿರಿ!",
  },
  ml: {
    app: "SpesaMia",
    sub: "വീട്ടിലെ ലിസ്റ്റ്",
    welcomeBack: "തിരിച്ചു വന്നു",
    signupTitle: "പുതിയ അക്കൗണ്ട് ഉണ്ടാക്കുക",
    name: "നിന്റെ പേര്",
    phone: "ഫോൺ നമ്പർ",
    pass: "പാസ്‌വേഡ്",
    loginBtn: "ലോഗിൻ ചെയ്യുക ✅",
    signupBtn: "സൈൻഅപ്പ് ചെയ്യുക ✅",
    newUser: "പുതിയ ആളാണോ?",
    oldUser: "ഇപ്പോൾ തന്നെ അക്കൗണ്ട് ഉണ്ടോ?",
    add: "പുതിയ സാധനം ചേർക്കുക",
    addBtn: "ലിസ്റ്റിൽ ചേർക്കുക ✅",
    total: "ആകെ ചെലവ്",
    list: "ഇന്നത്തെ ലിസ്റ്റ്",
    shareBtn: "ഷെയർ ചെയ്യുക",
    namePh: "ഉദാ: kadambi എഴുതുക",
    phonePh: "10 നമ്പർ",
    passPh: "എന്തെങ്കിലും വെക്കുക",
    footer: "എല്ലാം ഫോണിൽ സേവ് ആകും",
    langBtn: "ഭാഷ മാറ്റുക - 22 ഭാഷകൾ",
    alertAll: "പേര്, ഫോൺ, പാസ്‌വേഡ് മൂന്നും എഴുതുക!",
  },
  pa: {
    app: "SpesaMia",
    sub: "ਘਰ ਦੀ ਸੂਚੀ",
    welcomeBack: "ਵਾਪਸ ਆ ਗਏ",
    signupTitle: "ਨਵਾਂ ਖਾਤਾ ਬਣਾਓ",
    name: "ਤੁਹਾਡਾ ਨਾਂ",
    phone: "ਫੋਨ ਨੰਬਰ",
    pass: "ਪਾਸਵਰਡ",
    loginBtn: "ਲਾਗਿਨ ਕਰੋ ✅",
    signupBtn: "ਸਾਈਨਅੱਪ ਕਰੋ ✅",
    newUser: "ਨਵੇਂ ਹੋ?",
    oldUser: "ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਹੈ?",
    add: "ਨਵਾਂ ਸਮਾਨ ਪਾਓ",
    addBtn: "ਸੂਚੀ ਵਿੱਚ ਪਾਓ ✅",
    total: "ਕੁੱਲ ਖਰਚਾ",
    list: "ਅੱਜ ਦੀ ਸੂਚੀ",
    shareBtn: "ਸਾਂਝਾ ਕਰੋ",
    namePh: "ਜਿਵੇਂ: kadambi ਲਿਖੋ",
    phonePh: "10 ਨੰਬਰ",
    passPh: "ਕੁਝ ਵੀ ਰੱਖੋ",
    footer: "ਸਭ ਕੁਝ ਫੋਨ ਵਿੱਚ ਸੇਵ ਰਹੇਗਾ",
    langBtn: "ਭਾਸ਼ਾ ਬਦਲੋ - 22 ਭਾਸ਼ਾਵਾਂ",
    alertAll: "ਨਾਂ, ਫੋਨ ਤੇ ਪਾਸਵਰਡ ਤਿੰਨੇ ਲਿਖੋ!",
  },
  ur: {
    app: "SpesaMia",
    sub: "گھر کی فہرست",
    welcomeBack: "واپس آئے",
    signupTitle: "نیا اکاؤنٹ بناؤ",
    name: "تمہارا نام",
    phone: "فون نمبر",
    pass: "پاس ورڈ",
    loginBtn: "لاگ ان کرو ✅",
    signupBtn: "سائن اپ کرو ✅",
    newUser: "نئے ہو؟",
    oldUser: "پہلے سے اکاؤنٹ ہے؟",
    add: "نیا سامان شامل کرو",
    addBtn: "فہرست میں شامل کرو ✅",
    total: "کل خرچہ",
    list: "آج کی فہرست",
    shareBtn: "شیئر کرو",
    namePh: "جیسے: kadambi لکھو",
    phonePh: "10 نمبر",
    passPh: "کچھ بھی رکھو",
    footer: "سب کچھ فون میں محفوظ رہے گا",
    langBtn: "زبان بدلو - 22 زبانیں",
    alertAll: "نام، فون اور پاس ورڈ تینوں لکھو!",
  },
  or: {
    app: "SpesaMia",
    sub: "ଘର ତାଲିକା",
    welcomeBack: "ଫେରି ଆସିଲ",
    signupTitle: "ନୂଆ ଆକାଉଣ୍ଟ ବନାଅ",
    name: "ତୁମ ନାମ",
    phone: "ଫୋନ୍ ନମ୍ବର",
    pass: "ପାସୱାର୍ଡ",
    loginBtn: "ଲଗଇନ୍ କର ✅",
    signupBtn: "ସାଇନଅପ୍ କର ✅",
    newUser: "ନୂଆ କି?",
    oldUser: "ଆଗରୁ ଆକାଉଣ୍ଟ ଅଛି କି?",
    add: "ନୂଆ ଜିନିଷ ଯୋଡ଼",
    addBtn: "ତାଲିକାରେ ଯୋଡ଼ ✅",
    total: "ମୋଟ ଖର୍ଚ୍ଚ",
    list: "ଆଜିର ତାଲିକା",
    shareBtn: "ସେୟାର୍ କର",
    namePh: "ଯେପରି: kadambi ଲେଖ",
    phonePh: "10 ନମ୍ବର",
    passPh: "କିଛି ବି ରଖ",
    footer: "ସବୁ ଫୋନରେ ସେଭ୍ ରହିବ",
    langBtn: "ଭାଷା ବଦଳାଅ - 22 ଭାଷା",
    alertAll: "ନାମ, ଫୋନ୍ ଆଉ ପାସୱାର୍ଡ ତିନିଟା ଲେଖ!",
  },
  as: {
    app: "SpesaMia",
    sub: "ঘৰৰ তালিকা",
    welcomeBack: "উভতি আহিলা",
    signupTitle: "নতুন একাউণ্ট বনোৱা",
    name: "তোমাৰ নাম",
    phone: "ফোন নম্বৰ",
    pass: "পাছৱৰ্ড",
    loginBtn: "লগইন কৰা ✅",
    signupBtn: "ছাইনআপ কৰা ✅",
    newUser: "নতুন নেকি?",
    oldUser: "আগৰ পৰা একাউণ্ট আছে নেকি?",
    add: "নতুন বস্তু যোগ কৰা",
    addBtn: "তালিকাত যোগ কৰা ✅",
    total: "মুঠ খৰচ",
    list: "আজিৰ তালিকা",
    shareBtn: "শ্বেয়াৰ কৰা",
    namePh: "যেনে: kadambi লিখা",
    phonePh: "10 নম্বৰ",
    passPh: "যিকোনো এটা ৰাখা",
    footer: "সকলো ফোনত ছেভ থাকিব",
    langBtn: "ভাষা সলনি কৰা - 22 ভাষা",
    alertAll: "নাম, ফোন আৰু পাছৱৰ্ড তিনিওটা লিখা!",
  },
  ne: {
    app: "SpesaMia",
    sub: "घरको सूची",
    welcomeBack: "फर्केर आयौ",
    signupTitle: "नयाँ खाता बनाऊ",
    name: "तिम्रो नाम",
    phone: "फोन नम्बर",
    pass: "पासवर्ड",
    loginBtn: "लगइन गर ✅",
    signupBtn: "साइनअप गर ✅",
    newUser: "नयाँ हौ?",
    oldUser: "पहिल्यै खाता छ?",
    add: "नयाँ सामान थप",
    addBtn: "सूचीमा थप ✅",
    total: "जम्मा खर्च",
    list: "आजको सूची",
    shareBtn: "सेयर गर",
    namePh: "जस्तै: kadambi लेख",
    phonePh: "10 नम्बर",
    passPh: "जे पनि राख",
    footer: "सबै फोनमा सेभ रहन्छ",
    langBtn: "भाषा बदल्नुहोस् - 22 भाषा",
    alertAll: "नाम, फोन र पासवर्ड तीनै लेख!",
  },
  sa: {
    app: "SpesaMia",
    sub: "गृहसूची",
    welcomeBack: "पुनः आगतम्",
    signupTitle: "नूतनं खातं रचय",
    name: "तव नाम",
    phone: "दूरवाणी संख्या",
    pass: "गुप्तशब्दः",
    loginBtn: "प्रविश ✅",
    signupBtn: "पञ्जीकरणं कुरु ✅",
    newUser: "नूतनः असि?",
    oldUser: "पूर्वमेव खातम् अस्ति?",
    add: "नूतनं वस्तु योजय",
    addBtn: "सूच्यां योजय ✅",
    total: "कुल व्ययः",
    list: "अद्य सूची",
    shareBtn: "प्रेषय",
    namePh: "यथा: kadambi लिख",
    phonePh: "10 संख्या",
    passPh: "किमपि स्थापय",
    footer: "सर्वं दूरवाण्यां रक्षितं भविष्यति",
    langBtn: "भाषां परिवर्तय - 22 भाषाः",
    alertAll: "नाम, दूरवाणी, गुप्तशब्दः त्रयमपि लिख!",
  },
  ks: {
    app: "SpesaMia",
    sub: "گھرٕچ لِسٹ",
    welcomeBack: "واپس آمِت",
    signupTitle: "نوٚو اکاؤنٹ بناوٕ",
    name: "توہُنٛد ناو",
    phone: "فون نَمبَر",
    pass: "پاس ورڈ",
    loginBtn: "لاگن کٔرِو ✅",
    signupBtn: "سائن اپ کٔرِو ✅",
    newUser: "نوٚو چھِو؟",
    oldUser: "برٛونٛہہ اکاؤنٹ چھُ؟",
    add: "نوٚو سامان شٲمِل کٔرِو",
    addBtn: "لِسٹَس مَنٛز شٲمِل کٔرِو ✅",
    total: "کُل خرچہٕ",
    list: "اَزُک لِسٹ",
    shareBtn: "شیئر کٔرِو",
    namePh: "یِتھ کٔن: kadambi لیکھو",
    phonePh: "10 نَمبَر",
    passPh: "کاہٕ تِی تھٲوِو",
    footer: "سٲری فونس مَنٛز سیو روزِ",
    langBtn: "زبان بدلٲوِو - 22 زبانہٕ",
    alertAll: "ناو، فون تہٕ پاس ورڈ ترٛے لیکھو!",
  },
  sd: {
    app: "SpesaMia",
    sub: "گھر جي لسٽ",
    welcomeBack: "واپس آئين",
    signupTitle: "نئون اڪائونٽ ٺاهيو",
    name: "تنهنجو نالو",
    phone: "فون نمبر",
    pass: "پاسورڊ",
    loginBtn: "لاگ ان ڪيو ✅",
    signupBtn: "سائن اپ ڪيو ✅",
    newUser: "نئون آهين؟",
    oldUser: "اڳ ۾ ئي اڪائونٽ آهي؟",
    add: "نئون سامان شامل ڪيو",
    addBtn: "لسٽ ۾ شامل ڪيو ✅",
    total: "ڪل خرچ",
    list: "اڄ جي لسٽ",
    shareBtn: "شيئر ڪيو",
    namePh: "جيئن: kadambi لکو",
    phonePh: "10 نمبر",
    passPh: "ڪجھ به رکو",
    footer: "سڀ ڪجھ فون ۾ محفوظ رهندو",
    langBtn: "ٻولي بدليو - 22 ٻوليون",
    alertAll: "نالو، فون ۽ پاسورڊ ٽئي لکو!",
  },
  kok: {
    app: "SpesaMia",
    sub: "घराची वळेरी",
    welcomeBack: "परतून आयलो",
    signupTitle: "नवें खातें तयार कर",
    name: "तुजें नांव",
    phone: "फोन नंबर",
    pass: "पासवर्ड",
    loginBtn: "लॉगिन कर ✅",
    signupBtn: "साइनअप कर ✅",
    newUser: "नवो आसाय?",
    oldUser: "पयलींच खातें आसा?",
    add: "नवें सामान घाल",
    addBtn: "वळेरेंत घाल ✅",
    total: "एकूण खर्च",
    list: "आयची वळेरी",
    shareBtn: "शेअर कर",
    namePh: "जशें: kadambi बरय",
    phonePh: "10 नंबर",
    passPh: "कितेंय दवर",
    footer: "सगळें फोनांत सेव उरतलें",
    langBtn: "भास बदल - 22 भासो",
    alertAll: "नांव, फोन आनी पासवर्ड तिनूय बरय!",
  },
  mai: {
    app: "SpesaMia",
    sub: "घरक सूची",
    welcomeBack: "घुरि अएलहुँ",
    signupTitle: "नव खाता बनाउ",
    name: "तोहर नाम",
    phone: "फोन नम्बर",
    pass: "पासवर्ड",
    loginBtn: "लगइन करू ✅",
    signupBtn: "साइनअप करू ✅",
    newUser: "नव छी?",
    oldUser: "पहिने सँ खाता अछि?",
    add: "नव सामान जोड़ू",
    addBtn: "सूचीमे जोड़ू ✅",
    total: "कुल खर्च",
    list: "आजुक सूची",
    shareBtn: "शेयर करू",
    namePh: "जैना: kadambi लिखू",
    phonePh: "10 नम्बर",
    passPh: "किछु राखू",
    footer: "सब किछु फोनमे सेभ रहत",
    langBtn: "भाषा बदलू - 22 भाषा",
    alertAll: "नाम, फोन आ पासवर्ड तीनू लिखू!",
  },
  mni: {
    app: "SpesaMia",
    sub: "য়ুমগী লিস্ট",
    welcomeBack: "অমুক হন্না লাক্লে",
    signupTitle: "অনৌবা একাউন্ট শেম্মু",
    name: "নঙগী মিং",
    phone: "ফোন নম্বর",
    pass: "পাসৱার্ড",
    loginBtn: "লগইন তৌ ✅",
    signupBtn: "সাইনঅপ তৌ ✅",
    newUser: "অনৌবা নত্রা?",
    oldUser: "মমাংদগী একাউন্ট লৈরে?",
    add: "অনৌবা পোৎলোম হাপ্পু",
    addBtn: "লিস্টতা হাপ্পু ✅",
    total: "অপুনবা খরচ",
    list: "ঙসিগী লিস্ট",
    shareBtn: "শেয়ার তৌ",
    namePh: "মখা: kadambi ইয়ু",
    phonePh: "10 নম্বর",
    passPh: "করিগুম্বা অমা থম্মু",
    footer: "পুম্নমক ফোনদা সেভ ওইগনি",
    langBtn: "লোলোং হোংদোকউ - 22 লোলোং",
    alertAll: "মিং, ফোন অমসুং পাসৱার্ড অহুম্মক ইয়ু!",
  },
  sat: {
    app: "SpesaMia",
    sub: "ᱚᱲᱟᱜ ᱞᱤᱥᱴ",
    welcomeBack: "ᱨᱩᱣᱟᱹᱲ ᱦᱮᱡ ᱮᱱᱟ",
    signupTitle: "ᱱᱟᱶᱟ ᱮᱠᱟᱣᱩᱱᱴ ᱵᱮᱱᱟᱣ",
    name: "ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ",
    phone: "ᱯᱷᱚᱱ ᱱᱚᱢᱵᱚᱨ",
    pass: "ᱯᱟᱥᱣᱟᱨᱰ",
    loginBtn: "ᱞᱚᱜᱤᱱ ᱢᱮ ✅",
    signupBtn: "ᱥᱟᱭᱤᱱᱟᱯ ᱢᱮ ✅",
    newUser: "ᱱᱟᱶᱟ ᱠᱟᱱᱟᱢ?",
    oldUser: "ᱞᱟᱦᱟ ᱠᱷᱚᱱ ᱮᱠᱟᱣᱩᱱᱴ ᱢᱮᱱᱟᱜᱼᱟ?",
    add: "ᱱᱟᱶᱟ ᱡᱤᱱᱤᱥ ᱥᱮᱞᱮᱫ ᱢᱮ",
    addBtn: "ᱞᱤᱥᱴ ᱨᱮ ᱥᱮᱞᱮᱫ ᱢᱮ ✅",
    total: "ᱜᱩᱴ ᱠᱷᱚᱨᱪᱟ",
    list: "ᱛᱮᱦᱮᱧᱟᱜ ᱞᱤᱥᱴ",
    shareBtn: "ᱦᱟᱹᱴᱤᱧ ᱢᱮ",
    namePh: "ᱞᱮᱠᱟ: kadambi ᱚᱞ ᱢᱮ",
    phonePh: "10 ᱱᱚᱢᱵᱚᱨ",
    passPh: "ᱡᱟᱦᱟᱸᱱᱟᱜ ᱫᱚᱦᱚ ᱢᱮ",
    footer: "ᱡᱚᱛᱚ ᱯᱷᱚᱱ ᱨᱮ ᱥᱮᱵᱷ ᱛᱟᱦᱮᱸᱱᱟ",
    langBtn: "ᱯᱟᱹᱨᱥᱤ ᱵᱚᱫᱚᱞ ᱢᱮ - 22 ᱯᱟᱹᱨᱥᱤ",
    alertAll: "ᱧᱩᱛᱩᱢ, ᱯᱷᱚᱱ ᱟᱨ ᱯᱟᱥᱣᱟᱨᱰ ᱯᱮᱭᱟ ᱚᱞ ᱢᱮ!",
  },
  doi: {
    app: "SpesaMia",
    sub: "घरै दी सूची",
    welcomeBack: "मुड़ि आई गेओ",
    signupTitle: "नमां खाता बनाओ",
    name: "तुंदा नां",
    phone: "फोन नंबर",
    pass: "पासवर्ड",
    loginBtn: "लॉगिन करो ✅",
    signupBtn: "साइनअप करो ✅",
    newUser: "नमें ओ?",
    oldUser: "पैलें थमां खाता ऐ?",
    add: "नमां समान पाओ",
    addBtn: "सूची च पाओ ✅",
    total: "कुल खर्चा",
    list: "अज्जै दी सूची",
    shareBtn: "शेयर करो",
    namePh: "जियां: kadambi लिखो",
    phonePh: "10 नंबर",
    passPh: "कुझ वी रखो",
    footer: "सब कुझ फोन च सेभ रौग",
    langBtn: "बोली बदलो - 22 बोली",
    alertAll: "नां, फोन ते पासवर्ड त्रै लिखो!",
  },
  bo: {
    app: "SpesaMia",
    sub: "घर सूची",
    welcomeBack: "फिरि आइल",
    signupTitle: "नया खाता बनाव",
    name: "तोर नाम",
    phone: "फोन नम्बर",
    pass: "पासवर्ड",
    loginBtn: "लगिन कर ✅",
    signupBtn: "साइनअप कर ✅",
    newUser: "नया हस?",
    oldUser: "पहिले से खाता बा?",
    add: "नया सामान जोड़",
    addBtn: "सूची में जोड़ ✅",
    total: "कुल खर्च",
    list: "आज के सूची",
    shareBtn: "शेयर कर",
    namePh: "जैसे: kadambi लिख",
    phonePh: "10 नम्बर",
    passPh: "कुछु रख",
    footer: "सब कुछु फोन में सेभ रहत",
    langBtn: "भाषा बदल - 22 भाषा",
    alertAll: "नाम, फोन आ पासवर्ड तीनो लिख!",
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
  { code: "ks", native: "کشمीरी - Kashmiri", state: "J&K" },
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
  const t = LANG_TEXT[lang] || LANG_TEXT["hi"];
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
  const [manualName, setManualName] = useState("");
  const [manualPhone, setManualPhone] = useState("");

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
      return alert(t.alertAll);
    const code = "FAMILY-" + Math.floor(1000 + Math.random() * 9000);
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
    if (!name.trim()) return alert(t.add);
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
  const addManualContact = () => {
    if (!manualName.trim() || manualPhone.trim().length < 10)
      return alert("Naam aur 10 number ka mobile likho");
    setFamilyMembers([
      ...familyMembers,
      { name: manualName.trim(), phone: manualPhone.trim(), emoji: "👤" },
    ]);
    setManualName("");
    setManualPhone("");
  };

  const langBox = showLang && (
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
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        🇮🇳 22 भाषा{" "}
        <span onClick={() => setShowLang(false)} style={{ cursor: "pointer" }}>
          ❌
        </span>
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
            <span style={{ fontSize: "12px", color: "#666" }}>{l.state}</span>
          </div>
        ))}
      </div>
    </div>
  );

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
                lang === "hi" || lang === "mr"
                  ? romanToHindi(e.target.value)
                  : e.target.value,
              )
            }
            placeholder={t.namePh}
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
            placeholder={t.phonePh}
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
            placeholder={t.passPh}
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
            🌐 {t.langBtn}
          </button>
          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              color: "#888",
              marginTop: "10px",
            }}
          >
            💾 {t.footer}
          </p>
        </div>
        {langBox}
      </div>
    );
  }

  const filteredContacts = CONTACTS.filter((c) =>
    c.name.toLowerCase().includes(searchContact.toLowerCase()),
  );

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
          onChange={(e) => {
            setState(e.target.value);
            setDistrict(INDIA_DATA[e.target.value][0]);
          }}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        >
          {Object.keys(INDIA_DATA)
            .sort()
            .map((s) => (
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
          {(INDIA_DATA[state] || []).map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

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
            <p style={{ color: "#666", fontSize: "14px" }}>
              Abhi koi nahi hai. Neeche se manually add karo 👇
            </p>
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
            + Manually Add Karo 📲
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
          placeholder="Jaise: Doodh, Gas Cylinder..."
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
              flex: 1,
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
          placeholder="💰 Price khud likho - Jaise 1100"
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
          📅 Kab Kharida?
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
              <h3 style={{ margin: 0 }}>📲 Manually Add Karo</h3>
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
            <input
              value={manualName}
              onChange={(e) => setManualName(e.target.value)}
              placeholder="Naam likho"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                margin: "12px 0 8px",
                boxSizing: "border-box",
              }}
            />
            <input
              value={manualPhone}
              onChange={(e) => setManualPhone(e.target.value)}
              placeholder="Mobile number likho"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                margin: "0 0 8px",
                boxSizing: "border-box",
              }}
            />
            <button
              onClick={addManualContact}
              style={{
                width: "100%",
                background: "#ea580c",
                color: "white",
                border: "none",
                padding: "12px",
                borderRadius: "10px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              + Add Karo
            </button>
            <input
              value={searchContact}
              onChange={(e) => setSearchContact(e.target.value)}
              placeholder="🔍 Contact dhoondo..."
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                margin: "12px 0",
                boxSizing: "border-box",
              }}
            />
            {filteredContacts.map((c) => {
              const already = familyMembers.find((m) => m.phone === c.phone);
              return (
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
                  {already ? (
                    <span style={{ color: "green", fontWeight: "bold" }}>
                      ✅ Added
                    </span>
                  ) : (
                    <button
                      onClick={() => setFamilyMembers([...familyMembers, c])}
                      style={{
                        background: "#ea580c",
                        color: "white",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "20px",
                        cursor: "pointer",
                      }}
                    >
                      + Add
                    </button>
                  )}
                </div>
              );
            })}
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
                  alt="list"
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                  }}
                />
                <a
                  href={shareImage}
                  download="SpesaMia-List.png"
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
      {langBox}
    </div>
  );
}

export default App;
