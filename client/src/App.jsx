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
      return alert(
        lang === "hi"
          ? "नाम, फोन और पासवर्ड तीनों लिखो!"
          : lang === "mr"
            ? "नाव, फोन आणि पासवर्ड तिन्ही लिहा!"
            : "Naam, Phone aur Password teeno likho!",
      );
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
                lang === "hi" || lang === "mr"
                  ? romanToHindi(e.target.value)
                  : e.target.value,
              )
            }
            placeholder={
              lang === "hi"
                ? "जैसे: kadambi लिखो -> कदम्बी बन जाएगा"
                : lang === "mr"
                  ? "जसे: kadambi लिहा -> कदम्बी होईल"
                  : "Jaise: Kadambi"
            }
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
            placeholder={
              lang === "hi"
                ? "10 नंबर"
                : lang === "mr"
                  ? "10 नंबर"
                  : "10 number"
            }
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
            placeholder={
              lang === "hi"
                ? "कुछ भी रखो"
                : lang === "mr"
                  ? "काही पण ठेवा"
                  : "Kuch bhi rakho"
            }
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
            🌐{" "}
            {lang === "hi"
              ? "भाषा बदलो - 22 भाषा"
              : lang === "mr"
                ? "भाषा बदला - 22 भाषा"
                : "Language Badlo - 22 Bhasha"}
          </button>
          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              color: "#888",
              marginTop: "10px",
            }}
          >
            💾{" "}
            {lang === "hi"
              ? "सब कुछ फोन में सेव रहेगा"
              : lang === "mr"
                ? "सगळं फोन मध्ये सेव राहील"
                : "Sab kuch phone me save rahega"}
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
          onChange={(e) => setState(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        >
          <option>Maharashtra</option>
          <option>Uttar Pradesh</option>
          <option>Delhi</option>
          <option>Bihar</option>
          <option>West Bengal</option>
          <option>Tamil Nadu</option>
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
          <option>Chandrapur</option>
          <option>Nagpur</option>
          <option>Pune</option>
          <option>Mumbai</option>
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
              Abhi koi nahi hai. Neeche se Contact se add karo 👇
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
                  {mem.emoji} {mem.name}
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
