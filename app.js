(() => {
  const STORAGE_KEY = "hef_portal_state_v5";

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  const BD_BANKS = [
    "সোনালী ব্যাংক পিএলসি (Sonali Bank PLC)",
    "অগ্রণী ব্যাংক পিএলসি (Agrani Bank PLC)",
    "জনতা ব্যাংক পিএলসি (Janata Bank PLC)",
    "রূপালী ব্যাংক পিএলসি (Rupali Bank PLC)",
    "বেসিক ব্যাংক পিএলসি (BASIC Bank PLC)",
    "বাংলাদেশ ডেভেলপমেন্ট ব্যাংক পিএলসি (BDBL)",
    "সম্মিলিত ইসলামী ব্যাংক পিএলসি (Sammilito Islami Bank PLC)",
    "বাংলাদেশ কৃষি ব্যাংক (Bangladesh Krishi Bank)",
    "রাজশাহী কৃষি উন্নয়ন ব্যাংক (RAKUB)",
    "প্রবাসী কল্যাণ ব্যাংক (Probashi Kallyan Bank)",
    "ডাচ-বাংলা ব্যাংক পিএলসি (Dutch-Bangla Bank PLC)",
    "ইসলামী ব্যাংক বাংলাদেশ পিএলসি (Islami Bank Bangladesh PLC)",
    "দ্য সিটি ব্যাংক পিএলসি (City Bank PLC)",
    "ব্র্যাক ব্যাংক পিএলসি (BRAC Bank PLC)",
    "ইস্টার্ন ব্যাংক পিএলসি (Eastern Bank PLC)",
    "প্রাইম ব্যাংক পিএলসি (Prime Bank PLC)",
    "ইউনাইটেড কমার্শিয়াল ব্যাংক পিএলসি (UCB PLC)",
    "পূবালী ব্যাংক পিএলসি (Pubali Bank PLC)",
    "উত্তরা ব্যাংক পিএলসি (Uttara Bank PLC)",
    "এবি ব্যাংক পিএলসি (AB Bank PLC)",
    "ন্যাশনাল ব্যাংক পিএলসি (National Bank PLC)",
    "এনসিসি ব্যাংক পিএলসি (NCC Bank PLC)",
    "মার্কেন্টাইল ব্যাংক পিএলসি (Mercantile Bank PLC)",
    "মিউচুয়াল ট্রাস্ট ব্যাংক পিএলসি (Mutual Trust Bank PLC)",
    "ঢাকা ব্যাংক পিএলসি (Dhaka Bank PLC)",
    "প্রিমিয়ার ব্যাংক পিএলসি (Premier Bank PLC)",
    "সাউথইস্ট ব্যাংক পিএলসি (Southeast Bank PLC)",
    "ব্যাংক এশিয়া পিএলসি (Bank Asia PLC)",
    "ট্রাস্ট ব্যাংক পিএলসি (Trust Bank PLC)",
    "শাহজালাল ইসলামী ব্যাংক পিএলসি (Shahjalal Islami Bank PLC)",
    "এক্সিম ব্যাংক পিএলসি (EXIM Bank PLC)",
    "আল-আরাফাহ্ ইসলামী ব্যাংক পিএলসি (Al-Arafah Islami Bank PLC)",
    "সোশ্যাল ইসলামী ব্যাংক পিএলসি (Social Islami Bank PLC)",
    "ফার্স্ট সিকিউরিটি ইসলামী ব্যাংক পিএলসি (First Security Islami Bank PLC)",
    "গ্লোবাল ইসলামী ব্যাংক পিএলসি (Global Islami Bank PLC)",
    "ইউনিয়ন ব্যাংক পিএলসি (Union Bank PLC)",
    "যমুনা ব্যাংক পিএলসি (Jamuna Bank PLC)",
    "ওয়ান ব্যাংক পিএলসি (ONE Bank PLC)",
    "আইএফআইসি ব্যাংক পিএলসি (IFIC Bank PLC)",
    "মেঘনা ব্যাংক পিএলসি (Meghna Bank PLC)",
    "মধুমতি ব্যাংক পিএলসি (Modhumoti Bank PLC)",
    "মিডল্যান্ড ব্যাংক পিএলসি (Midland Bank PLC)",
    "এনআরবি ব্যাংক পিএলসি (NRB Bank PLC)",
    "এনআরবিসি ব্যাংক পিএলসি (NRBC Bank PLC)",
    "এসবিএসি ব্যাংক পিএলসি (SBAC Bank PLC)",
    "কমিউনিটি ব্যাংক বাংলাদেশ পিএলসি (Community Bank Bangladesh PLC)",
    "সিটিজেন্স ব্যাংক পিএলসি (Citizens Bank PLC)",
    "বেঙ্গল কমার্শিয়াল ব্যাংক পিএলসি (Bengal Commercial Bank PLC)",
    "পদ্মা ব্যাংক পিএলসি (Padma Bank PLC)",
    "স্ট্যান্ডার্ড ব্যাংক পিএলসি (Standard Bank PLC)",
    "আইসিবি ইসলামিক ব্যাংক লিমিটেড (ICB Islamic Bank Ltd)",
    "বাংলাদেশ কমার্স ব্যাংক লিমিটেড (Bangladesh Commerce Bank Ltd)",
    "সীমান্ত ব্যাংক পিএলসি (Shimanto Bank PLC)",
    "স্ট্যান্ডার্ড চার্টার্ড ব্যাংক (Standard Chartered Bank)",
    "এইচএসবিসি (HSBC Bangladesh)",
    "সিটিব্যাংক এনএ (Citibank N.A.)",
    "কমার্শিয়াল ব্যাংক অব সিলন পিএলসি (Commercial Bank of Ceylon PLC)",
    "হাবিব ব্যাংক লিমিটেড (Habib Bank Ltd)",
    "ন্যাশনাল ব্যাংক অব পাকিস্তান (National Bank of Pakistan)",
    "স্টেট ব্যাংক অব ইন্ডিয়া (State Bank of India)",
    "ব্যাংক আল-ফালাহ লিমিটেড (Bank Al-Falah Ltd)",
    "উরি ব্যাংক (Woori Bank)",
    "বিকাশ (bKash)",
    "নগদ (Nagad)",
    "রকেট (Rocket)",
    "উপায় (Upay)"
  ];

  const defaultState = {
    user: null,
    walletBalance: 0,
    loanBalance: 0,
    revealAccount: false,
    activeProfileTab: "bank",
    mfs: { bkash: "", nagad: "" },
    banks: {},
    nidVerification: {
      frontDataUrl: "",
      frontName: "",
      backDataUrl: "",
      backName: "",
      signatureDataUrl: "",
      status: "pending"
    },
    otp: { code: "", expiresAt: 0 },
    history: [],
    corrections: []
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        mfs: { ...defaultState.mfs, ...(parsed.mfs || {}) },
        banks: parsed.banks && typeof parsed.banks === "object" ? parsed.banks : {},
        nidVerification: { ...defaultState.nidVerification, ...(parsed.nidVerification || {}) },
        otp: { ...defaultState.otp, ...(parsed.otp || {}) }
      };
    } catch {
      return cloneDefault();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function populateBankSelects() {
    const html = BD_BANKS.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join("");
    document.querySelectorAll("select.bank-select").forEach((sel) => {
      const prev = sel.value;
      sel.innerHTML = html;
      if (prev && BD_BANKS.includes(prev)) sel.value = prev;
    });
  }

  function maskValue(val, showFull) {
    const s = String(val || "");
    if (!s) return "যুক্ত করা হয়নি";
    if (showFull || s.length <= 4) return s;
    return `${s.slice(0, 2)}${"*".repeat(Math.max(2, s.length - 4))}${s.slice(-2)}`;
  }

  function formatBDT(num) {
    return `৳${Number(num || 0).toLocaleString("en-BD", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function showFeedback(msg, isError = false) {
    const box = document.getElementById("feedbackBox");
    box.className = isError ? "err-box" : "ok-box";
    box.textContent = msg;
  }

  function addHistory(title, amount = null) {
    state.history.unshift({
      id: Date.now(),
      title,
      amount,
      time: new Date().toLocaleString("bn-BD")
    });
    state.history = state.history.slice(0, 60);
    saveState();
  }

  window.HEF_PANEL_SYNC = function HEF_PANEL_SYNC(patch = {}) {
    if (patch.user && state.user) state.user = { ...state.user, ...patch.user };
    if (patch.mfs) state.mfs = { ...state.mfs, ...patch.mfs };
    if (patch.banks && typeof patch.banks === "object") state.banks = { ...state.banks, ...patch.banks };
    if (typeof patch.walletBalance === "number") state.walletBalance = patch.walletBalance;
    if (typeof patch.loanBalance === "number") state.loanBalance = patch.loanBalance;
    if (patch.note) addHistory(`প্যানেল আপডেট: ${patch.note}`);
    saveState();
    render();
    return state;
  };

  const regSection = document.getElementById("regSection");
  const dashSection = document.getElementById("dashSection");
  const sessionBadge = document.getElementById("sessionBadge");

  function syncProfileSubTabs() {
    const active = state.activeProfileTab || "bank";
    document.querySelectorAll(".ptab-btn").forEach((b) => b.classList.toggle("active", b.dataset.ptab === active));
    document.querySelectorAll(".ptab-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `ptab-${active}`));
  }

  function renderBankForm() {
    const provider = document.getElementById("bankProvider").value;
    const entry = state.banks[provider] || { account: "", branch: "", holder: "", flagged: false };
    document.getElementById("bankAccount").value = entry.account || "";
    document.getElementById("bankBranch").value = entry.branch || "";
    document.getElementById("bankHolder").value = entry.holder || state.user?.name || "";

    const errBox = document.getElementById("errorBox");
    if (entry.flagged) {
      errBox.classList.remove("hidden");
      errBox.textContent = `সতর্কতা: ${provider} নম্বর (${maskValue(entry.account, state.revealAccount)}) ভুল হিসেবে হাইলাইট করা হয়েছে।`;
    } else {
      errBox.classList.add("hidden");
      errBox.textContent = "";
    }
  }

  function updateLoanPreview() {
    const amt = Number(document.getElementById("loanAmount").value);
    const months = Number(document.getElementById("loanMonths").value);
    const el = document.getElementById("loanCalcPreview");
    if (!amt || !months || amt <= 0 || months <= 0) {
      el.textContent = "লোন অ্যামাউন্ট ও মাস লিখলে আনুমানিক মাসিক কিস্তি দেখাবে।";
      return;
    }
    const monthly = amt / months;
    el.innerHTML = `আবেদন: <strong>${formatBDT(amt)}</strong> • মেয়াদ: <strong>${months} মাস</strong> • আনুমানিক মাসিক কিস্তি: <strong>${formatBDT(monthly)}</strong>`;
  }

  function render() {
    const loggedIn = Boolean(state.user);
    regSection.classList.toggle("hidden", loggedIn);
    dashSection.classList.toggle("hidden", !loggedIn);

    if (!loggedIn) {
      sessionBadge.textContent = "অতিথি";
      return;
    }

    const nidVerified = state.nidVerification.status === "verified";
    sessionBadge.textContent = nidVerified ? "NID যাচাইকৃত" : "যাচাইাধীন";
    document.getElementById("memberTitle").textContent = `${state.user.name} (${state.user.phone})`;
    document.getElementById("loanBalance").textContent = formatBDT(state.loanBalance);
    document.getElementById("walletBalance").textContent = formatBDT(state.walletBalance);

    document.getElementById("bkashNumberInput").value = state.mfs.bkash || "";
    document.getElementById("nagadNumberInput").value = state.mfs.nagad || "";
    document.getElementById("mfsSavedSummary").innerHTML = `
      সেভকৃত বিকাশ: <strong>${escapeHtml(maskValue(state.mfs.bkash, state.revealAccount))}</strong> |
      সেভকৃত নগদ: <strong>${escapeHtml(maskValue(state.mfs.nagad, state.revealAccount))}</strong>
    `;

    updateLoanPreview();

    const savedEntries = Object.entries(state.banks).filter(([, b]) => b && b.account);
    document.getElementById("bankSavedList").innerHTML = savedEntries.length
      ? savedEntries.map(([name, b]) => {
          const acc = maskValue(b.account, state.revealAccount);
          const br = b.branch ? ` • শাখা: ${escapeHtml(b.branch)}` : "";
          const flag = b.flagged ? " • <span style='color:#ef4444'>ভুল নম্বর</span>" : "";
          return `<div class="log-item"><strong>${escapeHtml(name)}</strong>: ${escapeHtml(acc)}${br}${flag}</div>`;
        }).join("")
      : `<div class="log-item">এখনও কোনো ব্যাংক অ্যাকাউন্ট সেভ করা হয়নি। নিচে নিজের পছন্দের ব্যাংক সিলেক্ট করে সেভ করুন।</div>`;

    const wMethod = document.getElementById("withdrawMethod").value;
    const wBank = state.banks[wMethod] || {};
    document.getElementById("withdrawBankSummary").innerHTML = wBank.account
      ? `নির্বাচিত: <strong>${escapeHtml(wMethod)}</strong> — <strong>${escapeHtml(maskValue(wBank.account, false))}</strong> (${escapeHtml(wBank.branch || "শাখা নেই")})`
      : `নির্বাচিত: <strong>${escapeHtml(wMethod)}</strong> — প্রোফাইল → <strong>ব্যাংক তথ্য অ্যাড</strong> থেকে নম্বর যুক্ত করুন।`;

    document.getElementById("toggleMaskBtn").textContent = state.revealAccount ? "নম্বর লুকান" : "পূর্ণ নম্বর দেখুন";

    const nv = state.nidVerification;
    document.getElementById("nidStatusBox").innerHTML = `
      <div class="${nidVerified ? "ok-box" : "err-box"}">
        অবস্থা: <strong>${nidVerified ? "যাচাই সম্পন্ন" : "অপেক্ষমাণ"}</strong> |
        সামনের ছবি: <strong>${escapeHtml(nv.frontName || "নেই")}</strong> |
        পেছনের ছবি: <strong>${escapeHtml(nv.backName || "নেই")}</strong> |
        সাইন: <strong>${nv.signatureDataUrl ? "যুক্ত আছে" : "নেই"}</strong>
      </div>
    `;
    document.getElementById("nidFrontPreview").innerHTML = nv.frontDataUrl
      ? `<img src="${nv.frontDataUrl}" alt="NID Front" />`
      : "সামনের ছবি যুক্ত হয়নি";
    document.getElementById("nidBackPreview").innerHTML = nv.backDataUrl
      ? `<img src="${nv.backDataUrl}" alt="NID Back" />`
      : "পেছনের ছবি যুক্ত হয়নি";

    const sigWrap = document.getElementById("sigPreviewWrap");
    if (nv.signatureDataUrl) {
      sigWrap.classList.remove("hidden");
      document.getElementById("sigPreviewImg").src = nv.signatureDataUrl;
    } else {
      sigWrap.classList.add("hidden");
    }

    document.getElementById("pName").value = state.user.name || "";
    document.getElementById("pNid").value = state.user.nid || "";
    document.getElementById("pParents").value = state.user.parents || "";
    document.getElementById("pDob").value = state.user.dob || "";
    document.getElementById("pPhone").value = state.user.phone || "";
    document.getElementById("pAddress").value = state.user.address || "";
    document.getElementById("personalSummary").innerHTML = `
      নাম: <strong>${escapeHtml(state.user.name)}</strong> | NID: <strong>${escapeHtml(maskValue(state.user.nid, state.revealAccount))}</strong> | মোবাইল: <strong>${escapeHtml(state.user.phone)}</strong>
    `;

    renderBankForm();
    syncProfileSubTabs();

    const histEl = document.getElementById("historyList");
    const combined = [
      ...state.corrections.map((c) => ({ title: `সংশোধন লগ: ${c.note}`, time: c.time })),
      ...state.history
    ];
    histEl.innerHTML = combined.length
      ? combined.map((item) => `
          <div class="log-item">
            <div><strong>${escapeHtml(item.title)}</strong>${item.amount ? ` — ${formatBDT(item.amount)}` : ""}</div>
            <div class="muted">${escapeHtml(item.time)}</div>
          </div>
        `).join("")
      : "কোনো লেনদেন নেই।";
  }

  const canvas = document.getElementById("sigCanvas");
  const ctx = canvas.getContext("2d");
  let drawing = false;

  function clearCanvas() {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#09101d";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
  }
  clearCanvas();

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  }

  canvas.addEventListener("pointerdown", (e) => {
    drawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  });
  window.addEventListener("pointerup", () => { drawing = false; });

  document.getElementById("clearSigBtn").addEventListener("click", () => {
    clearCanvas();
    state.nidVerification.signatureDataUrl = "";
    saveState();
    render();
  });

  function readFileAsDataUrl(file, cb) {
    const reader = new FileReader();
    reader.onload = () => cb(String(reader.result || ""));
    reader.readAsDataURL(file);
  }

  document.getElementById("nidFrontInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (url) => {
      state.nidVerification.frontDataUrl = url;
      state.nidVerification.frontName = file.name;
      saveState();
      render();
    });
  });

  document.getElementById("nidBackInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (url) => {
      state.nidVerification.backDataUrl = url;
      state.nidVerification.backName = file.name;
      saveState();
      render();
    });
  });

  document.getElementById("submitNidBtn").addEventListener("click", () => {
    state.nidVerification.signatureDataUrl = canvas.toDataURL("image/png");
    if (state.nidVerification.frontDataUrl && state.nidVerification.backDataUrl) {
      state.nidVerification.status = "verified";
    }
    addHistory("এনআইডি কার্ডের ছবি ও সাইন সাবমিট করা হয়েছে");
    saveState();
    render();
    showFeedback("এনআইডি কার্ড ও সাইন সেভ হয়েছে।");
  });

  document.getElementById("regForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const method = document.getElementById("regMethod").value;
    state.user = {
      name: document.getElementById("regName").value.trim(),
      phone: document.getElementById("regPhone").value.trim(),
      nid: document.getElementById("regNid").value.trim(),
      parents: "",
      dob: "",
      address: ""
    };
    document.getElementById("withdrawMethod").value = method;
    document.getElementById("bankProvider").value = method;
    addHistory("রেজিস্ট্রেশন সম্পন্ন");
    saveState();
    render();
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    state.user = null;
    saveState();
    render();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `tab-${tab}`));
      render();
    });
  });

  document.querySelectorAll(".ptab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeProfileTab = btn.dataset.ptab;
      saveState();
      syncProfileSubTabs();
    });
  });

  document.getElementById("saveMfsBtn").addEventListener("click", () => {
    state.mfs.bkash = document.getElementById("bkashNumberInput").value.trim();
    state.mfs.nagad = document.getElementById("nagadNumberInput").value.trim();
    addHistory("বিকাশ ও নগদ নম্বর সেভ করা হয়েছে");
    saveState();
    render();
    showFeedback("বিকাশ ও নগদ নম্বর সেভ হয়েছে।");
  });

  document.getElementById("rechargeBtn").addEventListener("click", () => {
    const channel = document.getElementById("rechargeChannel").value;
    const amt = Number(document.getElementById("rechargeAmount").value);
    const trx = document.getElementById("rechargeTrx").value.trim();
    if (!amt || amt <= 0) {
      showFeedback("সঠিক রিচার্জ অ্যামাউন্ট লিখুন।", true);
      return;
    }
    state.walletBalance += amt;
    document.getElementById("rechargeAmount").value = "";
    document.getElementById("rechargeTrx").value = "";
    const num = channel === "বিকাশ" ? state.mfs.bkash : state.mfs.nagad;
    addHistory(`${channel} রিচার্জ${num ? ` (${maskValue(num, false)})` : ""}${trx ? ` • Trx: ${trx}` : ""}`, amt);
    saveState();
    render();
    showFeedback(`${channel} রিচার্জ সফলভাবে যুক্ত হয়েছে।`);
  });

  document.getElementById("loanAmount").addEventListener("input", updateLoanPreview);
  document.getElementById("loanMonths").addEventListener("input", updateLoanPreview);

  document.getElementById("loanBtn").addEventListener("click", () => {
    const amt = Number(document.getElementById("loanAmount").value);
    const months = Number(document.getElementById("loanMonths").value);
    if (!amt || amt <= 0 || !months || months <= 0) {
      showFeedback("লোন অ্যামাউন্ট এবং কত মাসের জন্য নিবেন তা লিখুন।", true);
      return;
    }
    state.loanBalance += amt;
    state.walletBalance += amt;
    document.getElementById("loanAmount").value = "";
    document.getElementById("loanMonths").value = "";
    addHistory(`লোন আবেদন (${months} মাস মেয়াদ)`, amt);
    saveState();
    render();
    showFeedback(`${formatBDT(amt)} লোন (${months} মাস) সাবমিট ও ব্যালেন্সে যুক্ত হয়েছে।`);
  });

  document.getElementById("sendOtpBtn").addEventListener("click", () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    state.otp = { code, expiresAt: Date.now() + 3 * 60 * 1000 };
    saveState();
    document.getElementById("otpStatusBox").innerHTML =
      `ডেমো OTP জেনারেট হয়েছে: <strong>${code}</strong> (৩ মিনিট মেয়াদ; লাইভ SMS/Email গেটওয়ে থাকলে ব্যাকএন্ড থেকে পাঠান)।`;
    showFeedback("উত্তোলনের OTP কোড পাঠানো হয়েছে।");
  });

  document.getElementById("withdrawMethod").addEventListener("change", render);

  document.getElementById("withdrawBtn").addEventListener("click", () => {
    const method = document.getElementById("withdrawMethod").value;
    const amt = Number(document.getElementById("withdrawAmount").value);
    const otpEntered = document.getElementById("withdrawOtpInput").value.trim();

    if (!amt || amt <= 0) {
      showFeedback("উত্তোলন অ্যামাউন্ট লিখুন।", true);
      return;
    }
    if (amt > state.walletBalance) {
      showFeedback("ওয়ালেট ব্যালেন্সের চেয়ে বেশি উত্তোলন সম্ভব নয়।", true);
      return;
    }
    if (!state.otp.code || Date.now() > state.otp.expiresAt || otpEntered !== state.otp.code) {
      showFeedback("সঠিক ওটিপি কোড দিন (আগে OTP পাঠান বাটনে চাপুন)।", true);
      return;
    }

    const bank = state.banks[method] || {};
    state.walletBalance -= amt;
    state.otp = { code: "", expiresAt: 0 };
    document.getElementById("withdrawAmount").value = "";
    document.getElementById("withdrawOtpInput").value = "";
    document.getElementById("otpStatusBox").textContent = "";

    const detail = bank.account
      ? ` (${maskValue(bank.account, false)}, ${bank.branch || "শাখা নেই"})`
      : " (ব্যাংক নম্বর যুক্ত নয়)";
    addHistory(`${method} উত্তোলন অনুরোধ${detail} • OTP যাচাইকৃত`, amt);
    saveState();
    render();
    showFeedback(`${method} উত্তোলন অনুরোধ সম্পন্ন হয়েছে।`);
  });

  document.getElementById("bankProvider").addEventListener("change", renderBankForm);

  document.getElementById("saveBankBtn").addEventListener("click", () => {
    const provider = document.getElementById("bankProvider").value;
    const account = document.getElementById("bankAccount").value.trim();
    const branch = document.getElementById("bankBranch").value.trim();
    const holder = document.getElementById("bankHolder").value.trim();
    if (!account) {
      showFeedback("ব্যাংক অ্যাকাউন্ট নম্বর দিন।", true);
      return;
    }
    state.banks[provider] = { account, branch, holder, flagged: false };
    addHistory(`ব্যাংক তথ্য সেভ (${provider})`);
    saveState();
    render();
    showFeedback(`${provider} তথ্য সেভ হয়েছে।`);
  });

  document.getElementById("toggleMaskBtn").addEventListener("click", () => {
    state.revealAccount = !state.revealAccount;
    saveState();
    render();
  });

  document.getElementById("flagErrorBtn").addEventListener("click", () => {
    const provider = document.getElementById("bankProvider").value;
    const cur = state.banks[provider] || { account: "", branch: "", holder: "", flagged: false };
    cur.flagged = !cur.flagged;
    state.banks[provider] = cur;
    addHistory(`${provider} নম্বর ${cur.flagged ? "ভুল হিসেবে হাইলাইট" : "হাইলাইট মুক্ত"}`);
    saveState();
    render();
  });

  document.getElementById("savePersonalBtn").addEventListener("click", () => {
    if (!state.user) return;
    state.user = {
      name: document.getElementById("pName").value.trim() || state.user.name,
      nid: document.getElementById("pNid").value.trim() || state.user.nid,
      parents: document.getElementById("pParents").value.trim(),
      dob: document.getElementById("pDob").value,
      phone: document.getElementById("pPhone").value.trim() || state.user.phone,
      address: document.getElementById("pAddress").value.trim()
    };
    addHistory("ব্যক্তিগত তথ্য আপডেট করা হয়েছে");
    saveState();
    render();
    showFeedback("ব্যক্তিগত তথ্য সেভ হয়েছে।");
  });

  document.getElementById("correctionBtn").addEventListener("click", () => {
    const note = document.getElementById("correctionNote").value.trim();
    if (!note) return;
    state.corrections.unshift({ note, time: new Date().toLocaleString("bn-BD") });
    document.getElementById("correctionNote").value = "";
    saveState();
    render();
    showFeedback("সংশোধন লগ জমা হয়েছে।");
  });

  populateBankSelects();
  render();
})();
