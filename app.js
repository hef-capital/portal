(() => {
  const STORAGE_KEY = "hef_portal_state_v6";
  const USERS_KEY = "hef_users_v1";

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });

  const BD_BANKS = [
    "বিকাশ (bKash)",
    "নগদ (Nagad)",
    "রকেট (Rocket)",
    "উপায় (Upay)",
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
    "উরি ব্যাংক (Woori Bank)"
  ];

  const defaultState = {
    user: null,
    approvalStatus: "pending",
    walletBalance: 0,
    loanBalance: 0,
    revealAccount: false,
    activeProfileTab: "personal",
    mfs: { bkash: "", nagad: "" },
    banks: {},
    nidVerification: {
      frontDataUrl: "",
      frontName: "",
      backDataUrl: "",
      backName: "",
      signatureName: "",
      signatureDataUrl: "",
      status: "pending"
    },
    otp: { code: "", expiresAt: 0 },
    notifications: [],
    receipts: [],
    history: [],
    corrections: []
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  let state = loadState();
  let currentRegCode = "";
  let pendingRechargeProof = { dataUrl: "", name: "" };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("hef_portal_state_v5");
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        mfs: { ...defaultState.mfs, ...(parsed.mfs || {}) },
        banks: parsed.banks && typeof parsed.banks === "object" ? parsed.banks : {},
        nidVerification: { ...defaultState.nidVerification, ...(parsed.nidVerification || {}) },
        otp: { ...defaultState.otp, ...(parsed.otp || {}) },
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
        receipts: Array.isArray(parsed.receipts) ? parsed.receipts : [],
        history: Array.isArray(parsed.history) ? parsed.history : [],
        corrections: Array.isArray(parsed.corrections) ? parsed.corrections : []
      };
    } catch {
      return cloneDefault();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function formatBDT(num) {
    return `৳${Number(num || 0).toLocaleString("en-BD", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  }

  function maskValue(val, showFull) {
    const s = String(val || "");
    if (!s) return "যুক্ত করা হয়নি";
    if (showFull || s.length <= 4) return s;
    return `${s.slice(0, 2)}${"*".repeat(Math.max(2, s.length - 4))}${s.slice(-2)}`;
  }

  function showFeedback(msg, isError = false) {
    const box = document.getElementById("feedbackBox");
    if (!box) return;
    box.className = isError ? "err-box" : "ok-box";
    box.textContent = msg;
  }

  function addLedgerEntry({ title, amount = null, type = "credit", ref = "" }) {
    state.history.unshift({
      id: Date.now() + Math.floor(Math.random() * 1000),
      title,
      amount: amount === null ? null : Number(amount || 0),
      type,
      ref,
      time: new Date().toLocaleString("bn-BD")
    });
    state.history = state.history.slice(0, 120);
    saveState();
  }

  function drawRegCode(customCode = null) {
    currentRegCode = customCode || String(Math.floor(100000 + Math.random() * 900000));
    const canvas = document.getElementById("captchaCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#162440";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 8; i++) {
      ctx.strokeStyle = "rgba(243,210,153,0.28)";
      ctx.beginPath();
      ctx.moveTo(Math.random() * w, Math.random() * h);
      ctx.lineTo(Math.random() * w, Math.random() * h);
      ctx.stroke();
    }

    ctx.save();
    ctx.filter = "blur(1.3px)";
    ctx.font = "bold 24px monospace";
    ctx.textBaseline = "middle";
    const step = w / (currentRegCode.length + 1);
    for (let i = 0; i < currentRegCode.length; i++) {
      const x = step * (i + 0.65);
      const y = h / 2 + (Math.random() * 6 - 3);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((Math.random() - 0.5) * 0.35);
      ctx.fillStyle = "#eef4ff";
      ctx.fillText(currentRegCode[i], -7, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  window.HEF_UPLOAD_LEDGER = function HEF_UPLOAD_LEDGER(entries = []) {
    if (!Array.isArray(entries)) return state;
    entries.forEach((item) => {
      const amt = Number(item.amount || 0);
      const type = item.type === "debit" ? "debit" : "credit";
      if (type === "credit") {
        state.walletBalance += amt;
        if (item.isLoan) state.loanBalance += amt;
      } else {
        state.walletBalance = Math.max(0, state.walletBalance - amt);
      }
      addLedgerEntry({
        title: item.title || (type === "debit" ? "ডেবিট এন্ট্রি" : "ক্রেডিট এন্ট্রি"),
        amount: amt,
        type,
        ref: item.ref || ""
      });
    });
    saveState();
    render();
    return state;
  };

  window.HEF_PANEL_SYNC = function HEF_PANEL_SYNC(patch = {}) {
    if (patch.user && state.user) state.user = { ...state.user, ...patch.user };
    if (patch.mfs) state.mfs = { ...state.mfs, ...patch.mfs };
    if (patch.banks && typeof patch.banks === "object") state.banks = { ...state.banks, ...patch.banks };
    if (typeof patch.walletBalance === "number") state.walletBalance = patch.walletBalance;
    if (typeof patch.loanBalance === "number") state.loanBalance = patch.loanBalance;

    if (patch.approvalStatus) {
      state.approvalStatus = patch.approvalStatus;
      if (patch.approvalStatus === "approved" && typeof patch.approvedLoanAmount === "number" && patch.approvedLoanAmount > 0) {
        state.loanBalance += patch.approvedLoanAmount;
        state.walletBalance += patch.approvedLoanAmount;
        addLedgerEntry({ title: "লোন অ্যাপ্রুভ ও ব্যালেন্সে যুক্ত", amount: patch.approvedLoanAmount, type: "credit" });
      }
    }

    if (typeof patch.releaseLoanAmount === "number" && patch.releaseLoanAmount > 0) {
      state.loanBalance += patch.releaseLoanAmount;
      state.walletBalance += patch.releaseLoanAmount;
      addLedgerEntry({ title: "প্যানেল থেকে লোন ছাড়া হয়েছে", amount: patch.releaseLoanAmount, type: "credit" });
    }

    if (patch.otpCode) {
      const code = String(patch.otpCode).trim();
      state.otp = { code, expiresAt: Date.now() + (patch.otpMinutes || 5) * 60 * 1000 };
      state.notifications.unshift({
        id: Date.now(),
        title: "উত্তোলনের OTP কোড এসেছে",
        code,
        time: new Date().toLocaleTimeString("bn-BD"),
        read: false
      });
      state.notifications = state.notifications.slice(0, 20);
    }

    if (patch.receipt) {
      const r = patch.receipt;
      const newReceipt = {
        id: Date.now(),
        receiptNo: r.receiptNo || `HEF-${Math.floor(100000 + Math.random() * 900000)}`,
        channel: r.channel || "বিকাশ",
        amount: Number(r.amount || 0),
        trx: r.trx || "",
        status: r.status || "অনুমোদিত",
        note: r.note || "প্যানেল থেকে পেমেন্ট রিসিট ইস্যু করা হয়েছে",
        imageUrl: r.imageUrl || "",
        time: new Date().toLocaleString("bn-BD")
      };
      state.receipts.unshift(newReceipt);
      state.receipts = state.receipts.slice(0, 30);
      if (patch.creditReceiptAmount && newReceipt.amount > 0) {
        state.walletBalance += newReceipt.amount;
        addLedgerEntry({ title: `পেমেন্ট রিসিট অনুমোদিত (${newReceipt.receiptNo})`, amount: newReceipt.amount, type: "credit" });
      }
    }

    if (patch.note) addLedgerEntry({ title: `প্যানেল আপডেট: ${patch.note}`, amount: null, type: "credit" });
    saveState();
    render();
    return state;
  };

  function populateBankSelects() {
    const html = BD_BANKS.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join("");
    document.querySelectorAll("select.bank-select").forEach((sel) => {
      const prev = sel.value;
      sel.innerHTML = html;
      if (prev && BD_BANKS.includes(prev)) sel.value = prev;
    });
  }

  function syncProfileSubTabs() {
    const active = state.activeProfileTab || "personal";
    document.querySelectorAll(".ptab-btn").forEach((b) => b.classList.toggle("active", b.dataset.ptab === active));
    document.querySelectorAll(".ptab-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `ptab-${active}`));
  }

  function renderBankForm() {
    const provider = document.getElementById("bankProvider")?.value;
    if (!provider) return;
    const entry = state.banks[provider] || { account: "", branch: "", holder: "", flagged: false };
    document.getElementById("bankAccount").value = entry.account || "";
    document.getElementById("bankBranch").value = entry.branch || "";
    document.getElementById("bankHolder").value = entry.holder || state.user?.name || "";

    const errBox = document.getElementById("errorBox");
    if (errBox) {
      if (entry.flagged) {
        errBox.classList.remove("hidden");
        errBox.textContent = `সতর্কতা: ${provider} নম্বর (${maskValue(entry.account, state.revealAccount)}) ভুল হিসেবে হাইলাইট করা হয়েছে।`;
      } else {
        errBox.classList.add("hidden");
        errBox.textContent = "";
      }
    }
  }

  function updateLoanPreview() {
    const amt = Number(document.getElementById("loanAmount")?.value);
    const months = Number(document.getElementById("loanMonths")?.value);
    const el = document.getElementById("loanCalcPreview");
    if (!el) return;
    if (!amt || !months || amt <= 0 || months <= 0) {
      el.textContent = "লোন অ্যামাউন্ট ও মাস লিখলে আনুমানিক মাসিক কিস্তি দেখাবে।";
      return;
    }
    el.innerHTML = `আবেদন: <strong>${formatBDT(amt)}</strong> • মেয়াদ: <strong>${months} মাস</strong> • আনুমানিক কিস্তি: <strong>${formatBDT(amt / months)}</strong>`;
  }

  function renderReceipts() {
    const el = document.getElementById("receiptList");
    if (!el) return;
    if (!state.receipts.length) {
      el.textContent = "এখনও কোনো পেমেন্ট রিসিট আসেনি।";
      return;
    }
    el.innerHTML = state.receipts.map((r) => `
      <div class="log-item">
        <div><strong>রিসিট #${escapeHtml(r.receiptNo)}</strong> — ${escapeHtml(r.channel)} (${formatBDT(r.amount)})</div>
        <div class="muted">অবস্থা: <strong>${escapeHtml(r.status)}</strong>${r.trx ? ` • TrxID: ${escapeHtml(r.trx)}` : ""} • ${escapeHtml(r.time)}</div>
        ${r.note ? `<div class="muted">${escapeHtml(r.note)}</div>` : ""}
        ${r.imageUrl ? `<div style="margin-top:6px;"><img src="${r.imageUrl}" alt="Receipt" style="max-height:140px;border-radius:8px;" /></div>` : ""}
      </div>
    `).join("");
  }

  function render() {
    const loggedIn = Boolean(state.user);
    const authSec = document.getElementById("authSection") || document.getElementById("regSection");
    const dashSec = document.getElementById("dashSection");
    if (authSec) authSec.classList.toggle("hidden", loggedIn);
    if (dashSec) dashSec.classList.toggle("hidden", !loggedIn);

    const badge = document.getElementById("sessionBadge");
    if (!loggedIn) {
      if (badge) badge.textContent = "অতিথি";
      drawRegCode();
      return;
    }

    const statusMap = { approved: "অনুমোদিত", rejected: "পুনরায় যাচাই প্রয়োজন", pending: "অ্যাপ্রুভালের অপেক্ষায়" };
    if (badge) badge.textContent = statusMap[state.approvalStatus] || "সদস্য";

    document.getElementById("memberTitle").textContent = `${state.user.name} (${state.user.phone})`;
    document.getElementById("walletBalance").textContent = formatBDT(state.walletBalance);
    document.getElementById("loanBalance").textContent = formatBDT(state.loanBalance);

    const latestOtpNotif = state.notifications.find((n) => n.code);
    const notifText = document.getElementById("notifText");
    const copyBtn = document.getElementById("copyOtpBtn");
    if (notifText && copyBtn) {
      if (latestOtpNotif) {
        notifText.innerHTML = `${escapeHtml(latestOtpNotif.title)}: <strong>${escapeHtml(latestOtpNotif.code)}</strong> (${escapeHtml(latestOtpNotif.time)})`;
        copyBtn.onclick = async () => {
          try { await navigator.clipboard.writeText(latestOtpNotif.code); } catch {}
          const inp = document.getElementById("withdrawOtpInput");
          if (inp) inp.value = latestOtpNotif.code;
          showFeedback(`OTP ${latestOtpNotif.code} কপি হয়েছে।`);
        };
      } else {
        notifText.textContent = "নতুন কোনো কোড বা আপডেট নেই।";
        copyBtn.onclick = null;
      }
    }

    document.getElementById("bkashNumberInput").value = state.mfs.bkash || "";
    document.getElementById("nagadNumberInput").value = state.mfs.nagad || "";
    document.getElementById("mfsSavedSummary").innerHTML =
      `বিকাশ: <strong>${escapeHtml(maskValue(state.mfs.bkash, state.revealAccount))}</strong> | নগদ: <strong>${escapeHtml(maskValue(state.mfs.nagad, state.revealAccount))}</strong>`;

    updateLoanPreview();
    renderReceipts();

    const savedEntries = Object.entries(state.banks).filter(([, b]) => b && b.account);
    document.getElementById("bankSavedList").innerHTML = savedEntries.length
      ? savedEntries.map(([name, b]) => {
          const acc = maskValue(b.account, state.revealAccount);
          const br = b.branch ? ` • শাখা: ${escapeHtml(b.branch)}` : "";
          const flag = b.flagged ? " • <span style='color:#ef4444'>ভুল নম্বর</span>" : "";
          return `<div class="log-item"><strong>${escapeHtml(name)}</strong>: ${escapeHtml(acc)}${br}${flag}</div>`;
        }).join("")
      : `<div class="log-item">এখনও কোনো ব্যাংক/MFS নম্বর সেভ করা হয়নি।</div>`;

    const wMethod = document.getElementById("withdrawMethod")?.value;
    const wBank = state.banks[wMethod] || {};
    document.getElementById("withdrawBankSummary").innerHTML = wBank.account
      ? `নির্বাচিত: <strong>${escapeHtml(wMethod)}</strong> — <strong>${escapeHtml(maskValue(wBank.account, false))}</strong>`
      : `নির্বাচিত: <strong>${escapeHtml(wMethod || "")}</strong> — প্রোফাইল → ব্যাংক তথ্য থেকে নম্বর যুক্ত করুন।`;

    if (document.getElementById("toggleMaskBtn")) {
      document.getElementById("toggleMaskBtn").textContent = state.revealAccount ? "নম্বর লুকান" : "পূর্ণ নম্বর দেখুন";
    }

    const nv = state.nidVerification;
    const nidVerified = nv.status === "verified";
    if (document.getElementById("nidStatusBox")) {
      document.getElementById("nidStatusBox").innerHTML =
        `<div class="${nidVerified ? "ok-box" : "err-box"}">অবস্থা: <strong>${nidVerified ? "যাচাই সম্পন্ন" : "অপেক্ষমাণ"}</strong> | সাইন নাম: <strong>${escapeHtml(nv.signatureName || "নেই")}</strong></div>`;
    }
    if (document.getElementById("nidFrontPreview")) {
      document.getElementById("nidFrontPreview").innerHTML = nv.frontDataUrl ? `<img src="${nv.frontDataUrl}" alt="NID Front" />` : "ছবি নেই";
    }
    if (document.getElementById("nidBackPreview")) {
      document.getElementById("nidBackPreview").innerHTML = nv.backDataUrl ? `<img src="${nv.backDataUrl}" alt="NID Back" />` : "ছবি নেই";
    }
    if (document.getElementById("sigNameInput")) document.getElementById("sigNameInput").value = nv.signatureName || "";

    const sigWrap = document.getElementById("sigPreviewWrap");
    if (sigWrap) {
      if (nv.signatureDataUrl) {
        sigWrap.classList.remove("hidden");
        document.getElementById("sigPreviewImg").src = nv.signatureDataUrl;
      } else {
        sigWrap.classList.add("hidden");
      }
    }

    if (document.getElementById("pName")) {
      document.getElementById("pName").value = state.user.name || "";
      document.getElementById("pPhone").value = state.user.phone || "";
      document.getElementById("pNid").value = state.user.nid || "";
      if (document.getElementById("pNominee")) document.getElementById("pNominee").value = state.user.nominee || "";
      if (document.getElementById("pNomineePhone")) document.getElementById("pNomineePhone").value = state.user.nomineePhone || "";
      document.getElementById("pDob").value = state.user.dob || "";
      document.getElementById("pAddress").value = state.user.address || "";
      document.getElementById("personalSummary").innerHTML =
        `নাম: <strong>${escapeHtml(state.user.name)}</strong> | NID: <strong>${escapeHtml(maskValue(state.user.nid, state.revealAccount))}</strong> | নমিনি: <strong>${escapeHtml(state.user.nominee || "নেই")}</strong>`;
    }

    renderBankForm();
    syncProfileSubTabs();

    const combined = [
      ...state.corrections.map((c) => ({ title: `নোট: ${c.note}`, amount: null, type: "note", time: c.time })),
      ...state.history
    ];
    document.getElementById("historyList").innerHTML = combined.length
      ? combined.map((item) => {
          const isDebit = item.type === "debit";
          const sign = item.amount ? (isDebit ? "-" : "+") : "";
          const color = item.amount ? (isDebit ? "#ef4444" : "#22c55e") : "#9fb0cc";
          const tag = item.amount ? `<span style="color:${color};font-weight:700;">${sign}${formatBDT(item.amount)}</span>` : "";
          return `<div class="log-item"><div><strong>${escapeHtml(item.title)}</strong> ${tag}</div><div class="muted">${escapeHtml(item.time)}${item.ref ? ` • Ref: ${escapeHtml(item.ref)}` : ""}</div></div>`;
        }).join("")
      : "কোনো লেনদেন নেই।";
  }

  const canvas = document.getElementById("sigCanvas");
  const ctx = canvas?.getContext("2d");
  let drawing = false;
  function clearCanvas() {
    if (!canvas || !ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#09101d";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
  }
  clearCanvas();

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  }
  canvas?.addEventListener("pointerdown", (e) => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
  canvas?.addEventListener("pointermove", (e) => { if (!drawing) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
  window.addEventListener("pointerup", () => { drawing = false; });

  document.getElementById("clearSigBtn")?.addEventListener("click", () => {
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
  document.getElementById("nidFrontInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (url) => { state.nidVerification.frontDataUrl = url; state.nidVerification.frontName = file.name; saveState(); render(); });
  });
  document.getElementById("nidBackInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (url) => { state.nidVerification.backDataUrl = url; state.nidVerification.backName = file.name; saveState(); render(); });
  });
  document.getElementById("submitNidBtn")?.addEventListener("click", () => {
    state.nidVerification.signatureName = document.getElementById("sigNameInput")?.value.trim() || "";
    if (canvas) state.nidVerification.signatureDataUrl = canvas.toDataURL("image/png");
    if (state.nidVerification.frontDataUrl && state.nidVerification.backDataUrl) state.nidVerification.status = "verified";
    addLedgerEntry({ title: `এনআইডি ও সাইন জমা (${state.nidVerification.signatureName || "নামহীন"})`, amount: null, type: "credit" });
    saveState();
    render();
    showFeedback("এনআইডি কার্ড ও সাইন সেভ হয়েছে।");
  });

  document.getElementById("showLoginBtn")?.addEventListener("click", () => {
    document.getElementById("loginForm")?.classList.remove("hidden");
    document.getElementById("regForm")?.classList.add("hidden");
    document.getElementById("showLoginBtn")?.classList.add("btn-primary");
    document.getElementById("showRegisterBtn")?.classList.remove("btn-primary");
  });
  document.getElementById("showRegisterBtn")?.addEventListener("click", () => {
    document.getElementById("regForm")?.classList.remove("hidden");
    document.getElementById("loginForm")?.classList.add("hidden");
    document.getElementById("showRegisterBtn")?.classList.add("btn-primary");
    document.getElementById("showLoginBtn")?.classList.remove("btn-primary");
    drawRegCode();
  });

  document.getElementById("loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = document.getElementById("loginPhone")?.value.trim() || "";
    const pass = document.getElementById("loginPassword")?.value.trim() || "";
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
    const acc = users[phone];
    if (!acc) return alert("এই নম্বরে কোনো অ্যাকাউন্ট নেই। আগে নতুন অ্যাকাউন্ট খুলুন।");
    if (acc.passHash !== btoa(unescape(encodeURIComponent(pass)))) return alert("পাসওয়ার্ড ভুল হয়েছে।");
    state.user = acc.user;
    saveState();
    render();
  });

  document.getElementById("refreshCaptchaBtn")?.addEventListener("click", () => drawRegCode());

  document.getElementById("regForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName")?.value.trim() || "";
    const phone = document.getElementById("regPhone")?.value.trim() || "";
    const code = document.getElementById("regCodeInput")?.value.trim() || "";
    const pass = document.getElementById("regPassword")?.value.trim() || "";
    if (!name || !phone) return alert("নাম ও মোবাইল নম্বর দিন।");
    if (code !== currentRegCode) { drawRegCode(); return alert("৬ সংখ্যার কোড মিলেনি।"); }
    if (!/^\d{6}$/.test(pass)) return alert("৬ সংখ্যার পাসওয়ার্ড দিন।");

    const passHash = btoa(unescape(encodeURIComponent(pass)));
    state.user = { name, phone, passHash, nid: "", nominee: "", nomineePhone: "", dob: "", address: "" };
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
    users[phone] = { passHash, user: state.user };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    addLedgerEntry({ title: "রেজিস্ট্রেশন সম্পন্ন", amount: null, type: "credit" });
    saveState();
    render();
  });

  document.getElementById("installAppBtn")?.addEventListener("click", async () => {
    if (deferredInstallPrompt) { deferredInstallPrompt.prompt(); deferredInstallPrompt = null; }
    else showFeedback("ব্রাউজার মেনু থেকে 'Install app' বা 'Add to Home screen' চাপুন।");
  });

  document.getElementById("logoutBtn")?.addEventListener("click", () => { state.user = null; saveState(); render(); });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `tab-${tab}`));
      render();
    });
  });

  document.querySelectorAll(".ptab-btn").forEach((btn) => {
    btn.addEventListener("click", () => { state.activeProfileTab = btn.dataset.ptab; saveState(); syncProfileSubTabs(); });
  });

  document.getElementById("saveMfsBtn")?.addEventListener("click", () => {
    state.mfs.bkash = document.getElementById("bkashNumberInput").value.trim();
    state.mfs.nagad = document.getElementById("nagadNumberInput").value.trim();
    addLedgerEntry({ title: "বিকাশ/নগদ নম্বর সেভ", amount: null, type: "credit" });
    saveState(); render(); showFeedback("বিকাশ ও নগদ নম্বর সেভ হয়েছে।");
  });

  document.getElementById("rechargeProofInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, (url) => {
      pendingRechargeProof = { dataUrl: url, name: file.name };
      const box = document.getElementById("rechargeProofPreview");
      if (box) box.innerHTML = `<img src="${url}" alt="Payment Screenshot" />`;
    });
  });

  document.getElementById("rechargeBtn")?.addEventListener("click", () => {
    const channel = document.getElementById("rechargeChannel").value;
    const amt = Number(document.getElementById("rechargeAmount").value);
    const trx = document.getElementById("rechargeTrx").value.trim();
    if (!amt || amt <= 0) return showFeedback("সঠিক সঞ্চয়/রিচার্জ অ্যামাউন্ট দিন।", true);

    state.receipts.unshift({
      id: Date.now(),
      receiptNo: `REQ-${String(Date.now()).slice(-6)}`,
      channel,
      amount: amt,
      trx,
      status: "যাচাইাধীন (প্যানেলের রিসিট অপেক্ষমাণ)",
      note: pendingRechargeProof.name ? `স্ক্রিনশট: ${pendingRechargeProof.name}` : "স্ক্রিনশট ছাড়া জমা",
      imageUrl: pendingRechargeProof.dataUrl || "",
      time: new Date().toLocaleString("bn-BD")
    });

    document.getElementById("rechargeAmount").value = "";
    document.getElementById("rechargeTrx").value = "";
    if (document.getElementById("rechargeProofInput")) document.getElementById("rechargeProofInput").value = "";
    pendingRechargeProof = { dataUrl: "", name: "" };
    const box = document.getElementById("rechargeProofPreview");
    if (box) box.textContent = "স্ক্রিনশট যুক্ত হয়নি";

    addLedgerEntry({ title: `${channel} সঞ্চয় স্ক্রিনশট জমা${trx ? ` (${trx})` : ""}`, amount: amt, type: "credit" });
    saveState(); render(); showFeedback("স্ক্রিনশট জমা হয়েছে। প্যানেল থেকে রিসিট দিলে এখানে দেখাবে।");
  });

  document.getElementById("printReceiptBtn")?.addEventListener("click", () => window.print());

  document.getElementById("loanAmount")?.addEventListener("input", updateLoanPreview);
  document.getElementById("loanMonths")?.addEventListener("input", updateLoanPreview);

  document.getElementById("loanBtn")?.addEventListener("click", () => {
    const amt = Number(document.getElementById("loanAmount").value);
    const months = Number(document.getElementById("loanMonths").value);
    if (!amt || amt <= 0 || !months || months <= 0) return showFeedback("লোন অ্যামাউন্ট ও মাস লিখুন।", true);
    state.loanBalance += amt;
    state.walletBalance += amt;
    document.getElementById("loanAmount").value = "";
    document.getElementById("loanMonths").value = "";
    addLedgerEntry({ title: `লোন ফাইল জমা (${months} মাস)`, amount: amt, type: "credit" });
    saveState(); render(); showFeedback("লোন আবেদন জমা হয়েছে।");
  });

  document.getElementById("sendOtpBtn")?.addEventListener("click", () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    state.otp = { code, expiresAt: Date.now() + 5 * 60 * 1000 };
    state.notifications.unshift({ id: Date.now(), title: "উত্তোলনের OTP কোড এসেছে", code, time: new Date().toLocaleTimeString("bn-BD"), read: false });
    saveState(); render(); showFeedback("OTP কোড নোটিফিকেশন বারে পাঠানো হয়েছে।");
  });

  document.getElementById("withdrawMethod")?.addEventListener("change", render);
  document.getElementById("withdrawBtn")?.addEventListener("click", () => {
    const method = document.getElementById("withdrawMethod").value;
    const amt = Number(document.getElementById("withdrawAmount").value);
    const otp = document.getElementById("withdrawOtpInput").value.trim();
    if (!amt || amt <= 0) return showFeedback("উত্তোলন অ্যামাউন্ট দিন।", true);
    if (amt > state.walletBalance) return showFeedback("ব্যালেন্সের চেয়ে বেশি উত্তোলন সম্ভব নয়।", true);
    if (!state.otp.code || Date.now() > state.otp.expiresAt || otp !== state.otp.code) return showFeedback("সঠিক ৬ সংখ্যার OTP দিন।", true);

    state.walletBalance -= amt;
    state.otp = { code: "", expiresAt: 0 };
    document.getElementById("withdrawAmount").value = "";
    document.getElementById("withdrawOtpInput").value = "";
    addLedgerEntry({ title: `${method} উত্তোলন (OTP যাচাইকৃত)`, amount: amt, type: "debit" });
    saveState(); render(); showFeedback("উত্তোলন অনুরোধ সম্পন্ন হয়েছে।");
  });

  document.getElementById("bankProvider")?.addEventListener("change", renderBankForm);
  document.getElementById("saveBankBtn")?.addEventListener("click", () => {
    const provider = document.getElementById("bankProvider").value;
    const account = document.getElementById("bankAccount").value.trim();
    const branch = document.getElementById("bankBranch").value.trim();
    const holder = document.getElementById("bankHolder").value.trim();
    if (!account) return showFeedback("অ্যাকাউন্ট নম্বর দিন।", true);
    state.banks[provider] = { account, branch, holder, flagged: false };
    addLedgerEntry({ title: `ব্যাংক তথ্য সেভ (${provider})`, amount: null, type: "credit" });
    saveState(); render(); showFeedback(`${provider} সেভ হয়েছে।`);
  });

  document.getElementById("toggleMaskBtn")?.addEventListener("click", () => { state.revealAccount = !state.revealAccount; saveState(); render(); });
  document.getElementById("flagErrorBtn")?.addEventListener("click", () => {
    const provider = document.getElementById("bankProvider").value;
    const cur = state.banks[provider] || { account: "", branch: "", holder: "", flagged: false };
    cur.flagged = !cur.flagged;
    state.banks[provider] = cur;
    saveState(); render();
  });

  document.getElementById("savePersonalBtn")?.addEventListener("click", () => {
    if (!state.user) return;
    state.user = {
      ...state.user,
      name: document.getElementById("pName").value.trim() || state.user.name,
      phone: document.getElementById("pPhone").value.trim() || state.user.phone,
      nid: document.getElementById("pNid").value.trim(),
      nominee: document.getElementById("pNominee")?.value.trim() || "",
      nomineePhone: document.getElementById("pNomineePhone")?.value.trim() || "",
      dob: document.getElementById("pDob").value,
      address: document.getElementById("pAddress").value.trim()
    };
    addLedgerEntry({ title: "ব্যক্তিগত তথ্য আপডেট", amount: null, type: "credit" });
    saveState(); render(); showFeedback("ব্যক্তিগত তথ্য জমা হয়েছে।");
  });

  document.getElementById("correctionBtn")?.addEventListener("click", () => {
    const note = document.getElementById("correctionNote").value.trim();
    if (!note) return;
    state.corrections.unshift({ note, time: new Date().toLocaleString("bn-BD") });
    document.getElementById("correctionNote").value = "";
    saveState(); render();
  });

  populateBankSelects();
  render();
})();
