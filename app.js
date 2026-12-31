if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

(function () {
  const form = document.getElementById('loanForm');
  if (!form) return;

  function makeRefId() {
    const now = new Date();
    const y = String(now.getFullYear()).slice(-2);
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = Math.floor(100000 + Math.random() * 900000);
    return HEF-${y}${m}${d}-${rand};
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const refId = makeRefId();
    const name = (document.getElementById('name')?.value || '').trim();
    const phone = (document.getElementById('phone')?.value || '').trim();
    const loanType = (document.getElementById('loanType')?.value || '').trim();
    const amount = (document.getElementById('amount')?.value || '').trim();
    const notes = (document.getElementById('notes')?.value  '').trim()  'N/A';

    const summary = [
      Reference ID: ${refId},
      Name: ${name},
      Contact: ${phone},
      Loan Type: ${loanType},
      Requested Amount: ${amount},
      Notes: ${notes}
    ].join('\n');

    let box = document.getElementById('refResult');
    if (!box) {
      box = document.createElement('div');
      box.id = 'refResult';
      box.style.marginTop = '14px';
      box.style.padding = '14px';
      box.style.borderRadius = '10px';
      box.style.background = '#0b1220';
      box.style.border = '1px solid #eab308';
      form.after(box);
    }

    box.innerHTML = 
      <div style="font-weight:700;color:#eab308;margin-bottom:6px;">Reference ID: ${escapeHtml(refId)}</div>
      <pre id="refSummaryText" style="white-space:pre-wrap;margin:0 0 10px;font-size:12px;color:#e2e8f0;">${escapeHtml(summary)}</pre>
      <button id="copyRefBtn" type="button" style="width:auto;padding:8px 14px;margin:0;font-size:13px;">Summary কপি করুন</button>
      <div style="font-size:12px;color:#94a3b8;margin-top:8px;">
        অ্যাপসে কোনো WhatsApp নম্বর সংরক্ষিত নেই। মেটা বা ফোনে কথা বলে যে WhatsApp নম্বর/লিংক দেওয়া হবে, সেখানে এই Reference ID পাঠাবেন।
      </div>
    ;

    const copyBtn = document.getElementById('copyRefBtn');
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(summary);
        copyBtn.textContent = 'কপি হয়েছে';
      } catch {
        const range = document.createRange();
        const pre = document.getElementById('refSummaryText');
        if (pre) {
          range.selectNodeContents(pre);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
        copyBtn.textContent = 'সিলেক্ট হয়েছে — কপি করুন';
      }
    });
  });
})();
