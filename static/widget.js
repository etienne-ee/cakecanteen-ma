// Cake Canteen AI Shopping Assistant Widget
//
// Loaded on cakecanteen.co.za by the one-line embed in chat-widget-script.html
// (WordPress: Avada → Options → Advanced → Code Fields → Space before </body>).
// Widget changes ship by pushing this file to Railway, not by re-pasting into
// WordPress; /static is served no-cache so browsers pick up a deploy at once.
(function () {
  // The backend is wherever this file was loaded from, so the one-line WordPress
  // embed needs no editing. data-backend overrides it; the src lookup covers a
  // theme that defers scripts (document.currentScript is null then).
  const _script = document.currentScript
    || Array.from(document.scripts).find(s => s.src && s.src.includes('/static/widget.js'));
  const BACKEND = (_script && _script.getAttribute('data-backend'))
    || (_script ? new URL(_script.src).origin : 'https://web-production-d8a27a.up.railway.app');

  // Cake Canteen "cc" mark, 72x72 WebP (2x the 36px display size), inlined so
  // the avatar costs no extra request. Made from static/avatar.jpg on 2026-10-26.
  const CC_AVATAR = 'data:image/webp;base64,UklGRsYFAABXRUJQVlA4ILoFAAAwIACdASpIAEgAPikOhUIhhuIdkgYAoS0AGOyHMgvzv8QPyq6xzXftv+I2KlfNfzI/jvsAc5n/M/sl4QH6wf4j+Qe0R/JesA/YfrAP1A9g/9wPVP/xX7i/Aj+1H61/AR+sGaifxjs7/qtkM+qf5H+kcQO8K/mv+A+Y7jCeP/1D/Q8YHeh/bfjBqAHh1/6/9V84n5Z/jv2E+Ab+Q/17/mcC0Yym/VxZRos39Usw3I6g5ie41EI65R5MPnHYkP2yDU5zVzVg1XCc67Vqr41tzYjFHgBt0wAzO9J9FFOjXB2cXKicLNFLxd4eS8qSS0opzkM3f4I4GSeyf8cWUlIPfYWuttd7LNzEZBxkAAD+/6UJYRXAn8q+MBXLKsBPfyMhjrRBuyYgbePf57Dv/4mXE9KXTG8yy8dkF8sGJtUk57CpXJvYZiqZ96m0fPj1K++1xX9bZYJ2H/K+D2/uaQG/MpQg4uWHX8Q/hljiAcASGm39ROtG75f2bJ3F8dt0bRG/+CAnvc0EOjW/mFm7W4ZRzlCFBDoYBOstN07dHmbkH737raiVKqI9nEvvH+mpb4BE4uwdInFGsZyE5ztRYkFGlodIT6zEIGwpnqEcknma1IVphpuARt+p+mtES7nf0kjRxm+8KorNO8m7/jY2F4aLZf7alu0qrypmw96DRsf/cOnF4RWRZVhWZ77E6st2dLVP3oOVx0/Qr3/Hjj2LZq+ArQ8Vcq+/bvYm0YCwv4/8yWODB1yaQ5m07/olWur6SNYu62yCcK4Gj7JUytmgH8FaupdMd4gjpA5kBAdnb/35Ye7ACGis/B7Ez7aK4t9NOIOy8e40bb5qP/igJsJ99g9up8Q5lsFc2ngUXRqeXDvD4ddJ99ZPGpg76m5N++Xtf2/iaV/xV0IvTR+sYF6IO9PX/V6UWHzrdqjWZTUs5JnK6ShiHrMX/KHV/tTzeLsJL5T64sHNV7AGS9lCrStLvLaCi/z8XS9ANGO2SQ8Ijo0bDELwXhQxnIp7SmcZfxNhhwULNEhLr+bS9+pY6GNOJXvYRgdqzdW79v9jXf7jgS24+cr/BS8QyLMOiM+02boAaQBW7ZLhDQzu4fTcfyH38R4TlMMkIyiAp55eBKfwu/ZHvHkk0jHlZ8FJqouPxQ/oO5QNtWeNsfPY5jtseGQYtZJbx2OMP/zIpBSzlHBPXtjprWZVC2u1nF8I9EmqHGzAbh9PlmSWGtC6Pn1MmLZkovHKwPyugf8TE9NQDlU/UkZ8yS26oRNmwYJ71z+2P6QXLs5WufS7VdtznnkBYzi7csU075UBb7evhM/fQeSEdL/Zmzf0zGd+3b3lYZ8WLXVwIg5iFWhNs0Jv9LwQtpI+gqjduXg1Jb5Z943g6Ee2L717ls/9xDhqrpUccq75IJZ8ZdU7mvr9rN/PzcIZB/QpHL5ax6aMOlxkZ72/Mvx/8UPS3HQgqBfblHf9iL7d/6dTG55Uv5uxmJszTDK/VTWKV0fC5/dfI7d2h0MtzwiHBIAWzx9bmHzeUbxL08BGuwKFU4GU+keKmRNPzpkKnFKAIdxbozzPZPPW3/Dyl9+H6fnC8Zqc/Zo5bc2Ul0hhuvXh3bVmp7+OH9lt74PFQLkcOI/WFRSqhA2HoFN9X0zp8+R8X8dX52uZ1t+A/Y7qK6KnWSDhiOguVwoAoKMjG/ElivkmuKu9BHaAjuiZOz7fSU1+zrl2D9+kB4hYpal/9KT3pLQ16jvMDW/gv+LTcSWBiRhEZ84dofbtTLI2lav9AZSlUQpAtU2lBZRc03f9HpJPVnWtr/6aPLkx1RZwWSqwPB+nq334csb1iW/Uoz5Ay5LlIWcsDq0Ln4k6XLBEgaSBljVLc0okoZafhklhw6f4TSNyqdVz4Ppw4uMEGd9sueKs85YLmpTLloakgwupAndcwzfU2ScjA89JjNeaAzavT6in66aoD121CHPCyoAAAA==';

  const style = document.createElement('style');
  style.textContent = `
    #ai-chat-root {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    #cc-chat-tab {
      position: fixed; left: 0; top: 50%; transform: translateY(-50%);
      background: #B6E0F7; color: #fff; padding: 16px 10px;
      border-radius: 0 8px 8px 0; cursor: pointer;
      writing-mode: vertical-rl; text-orientation: mixed;
      font-family: inherit; font-size: 14px; font-weight: 700;
      box-shadow: 3px 0 12px rgba(0,0,0,0.15);
      display: flex; align-items: center; gap: 6px;
      z-index: 2147483647; user-select: none;
    }
    #cc-chat-tab.chat-is-open { display: none; }
    @media (max-width: 768px) {
      #cc-chat-tab {
        writing-mode: horizontal-tb; top: auto; bottom: 20px;
        left: 50%; transform: translateX(-50%); border-radius: 50px;
        padding: 14px 26px;
      }
    }
    #cc-chat-close { display: none; }
    #ai-chat-window {
      position: fixed; bottom: 80px; right: 24px; z-index: 99999;
      width: 360px; height: 520px;
      background: #fff; border-radius: 16px;
      box-shadow: 0 8px 40px rgba(0,0,0,0.18);
      display: none; flex-direction: column; overflow: hidden;
      font-family: 'Chivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      animation: ai-slide-up 0.2s ease;
    }
    #ai-chat-window.open { display: flex; }
    @keyframes ai-slide-up {
      from { opacity: 0; transform: translateY(12px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    #ai-chat-header {
      background: #EC008C; color: #fff;
      padding: 14px 16px; display: flex; align-items: center; justify-content: space-between;
    }
    #ai-chat-header-info { display: flex; align-items: center; gap: 10px; }
    #ai-chat-avatar {
      width: 36px; height: 36px; border-radius: 50%; overflow: hidden;
      background: rgba(255,255,255,0.15);
      display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-weight: 700; flex-shrink: 0;
    }
    #ai-chat-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
    #ai-chat-header-close {
      background: rgba(255,255,255,0.2); border: none; color: #fff;
      border-radius: 50%; width: 28px; height: 28px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      font-size: 16px; line-height: 1; flex-shrink: 0;
      transition: background 0.15s;
    }
    #ai-chat-header-close:hover { background: rgba(255,255,255,0.35); }
    #ai-chat-title  { font-weight: 600; font-size: 14px; }
    #ai-chat-status { font-size: 11px; opacity: 0.65; margin-top: 2px; }
    #ai-chat-messages {
      flex: 1; overflow-y: auto; padding: 16px;
      display: flex; flex-direction: column; gap: 10px; scroll-behavior: smooth;
    }
    .ai-msg {
      max-width: 82%; padding: 10px 14px; border-radius: 16px;
      font-size: 14px; line-height: 1.5; white-space: pre-wrap; word-break: break-word;
    }
    .ai-msg a { color: inherit; text-decoration: underline; }
    .ai-msg--user {
      background: #EC008C; color: #fff;
      align-self: flex-end; border-bottom-right-radius: 4px;
    }
    .ai-msg--assistant {
      background: #f4f4f4; color: #111;
      align-self: flex-start; border-bottom-left-radius: 4px;
    }
    #ai-chat-typing { padding: 0 16px 10px; display: flex; gap: 4px; align-items: center; }
    #ai-chat-typing span {
      width: 7px; height: 7px; background: #bbb; border-radius: 50%;
      animation: ai-bounce 1.2s infinite;
    }
    #ai-chat-typing span:nth-child(2) { animation-delay: 0.2s; }
    #ai-chat-typing span:nth-child(3) { animation-delay: 0.4s; }
    @keyframes ai-bounce {
      0%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-5px); }
    }
    #ai-chat-input-area {
      display: flex; align-items: center; gap: 8px;
      padding: 12px; border-top: 1px solid #eee;
    }
    #ai-chat-input {
      flex: 1; padding: 9px 14px;
      border: 1.5px solid #e0e0e0; border-radius: 24px;
      font-size: 14px; outline: none; transition: border-color 0.15s;
    }
    #ai-chat-input:focus { border-color: #EC008C; }
    #ai-chat-send {
      width: 38px; height: 38px; border-radius: 50%;
      background: #EC008C; color: #fff; border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; transition: background 0.15s;
    }
    #ai-chat-send:hover    { background: #C70074; }
    #ai-chat-send:disabled { background: #ccc; cursor: default; }
    .ai-order-confirmed {
      background: #f0fdf4; border: 1.5px solid #86efac;
      border-radius: 12px; padding: 14px 16px;
      display: flex; flex-direction: column; gap: 4px; width: 100%;
    }
    .ai-order-confirmed__icon  { font-size: 20px; }
    .ai-order-confirmed__title { font-weight: 700; font-size: 14px; color: #15803d; }
    .ai-order-confirmed__number { font-size: 13px; color: #166534; }
    .ai-order-confirmed__note  { font-size: 11px; color: #16a34a; margin-top: 2px; }
    .ai-defect-reported {
      background: #fffbeb; border: 1.5px solid #fcd34d;
      border-radius: 12px; padding: 14px 16px;
      display: flex; flex-direction: column; gap: 4px; width: 100%;
    }
    .ai-defect-reported__icon  { font-size: 20px; }
    .ai-defect-reported__title { font-weight: 700; font-size: 14px; color: #92400e; }
    .ai-defect-reported__note  { font-size: 12px; color: #b45309; margin-top: 2px; }
    #ai-chat-suggestions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 2px; }
    .ai-chip {
      border: 1.5px solid #EC008C; color: #EC008C; background: #fff;
      border-radius: 16px; padding: 7px 12px; font-size: 13px;
      cursor: pointer; transition: background 0.15s, color 0.15s; white-space: nowrap;
    }
    .ai-chip:hover { background: #EC008C; color: #fff; }
    /* Product cards: rows inside the reply bubble (Planned-Updates/30.11.2026.md) */
    .ai-msg--rich { max-width: 96%; background: #FBF1F6; padding: 12px 12px 4px; }
    .ai-msg--rich .ai-seg { margin: 0 2px 10px; }
    .ai-cards { white-space: normal; }
    .ai-pcard {
      display: grid; grid-template-columns: 76px 1fr; gap: 12px; background: #fff;
      border: 1px solid #F0DCE7; border-radius: 12px; padding: 10px; margin: 0 0 8px;
    }
    .ai-pcard__ph { width: 76px; height: 76px; border-radius: 8px; overflow: hidden; background: #FBF1F6; display: block; }
    .ai-pcard__ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .ai-pcard__body { min-width: 0; display: flex; flex-direction: column; }
    .ai-pcard__name { font-weight: 700; font-size: 14px; line-height: 1.3; color: #1d1d1f; text-decoration: none; }
    .ai-msg .ai-pcard__name { text-decoration: none; color: #1d1d1f; }
    .ai-pcard__name:hover { color: #EC008C !important; }
    .ai-pcard__meta { font-size: 12px; color: #6b6b70; margin-top: 2px; line-height: 1.35; }
    .ai-pcard__dot { margin: 0 5px; opacity: .7; }
    .ai-pcard__row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 8px; margin-top: 8px; }
    .ai-pcard__row > div { white-space: nowrap; }
    .ai-pcard__price { font-weight: 700; font-size: 15px; color: #1d1d1f; white-space: nowrap; }
    .ai-pcard__stock { display: block; font-size: 11px; color: #2f7a46; margin-top: 1px; }
    .ai-pcard__stock::before {
      content: ""; display: inline-block; width: 6px; height: 6px; border-radius: 50%;
      background: currentColor; margin-right: 5px; vertical-align: 1px;
    }
    .ai-pcard__stock.out { color: #9a9a9f; }
    .ai-pcard__add {
      font: 700 12px/1 inherit; font-family: inherit; letter-spacing: .02em; color: #fff; background: #EC008C;
      border: 0; border-radius: 8px; padding: 9px 12px; cursor: pointer; white-space: nowrap; transition: background .15s;
    }
    .ai-pcard__add:hover:not(:disabled) { background: #C70074; }
    .ai-pcard__add:disabled { background: #e6e6e8; color: #8a8a8f; cursor: default; }
    .ai-pcard__add.added { background: #2f7a46; color: #fff; }
    .ai-pcard--sold .ai-pcard__ph img { opacity: .55; }
  `;
  document.head.appendChild(style);

  // Left-side tab trigger
  const tab = document.createElement('div');
  tab.id = 'cc-chat-tab';
  tab.innerHTML = '<span>🎂</span><span>Order Help</span>';
  document.body.appendChild(tab);

  // Close button (top-right when open)
  const closeBtn = document.createElement('div');
  closeBtn.id = 'cc-chat-close';
  closeBtn.textContent = '✕';
  document.body.appendChild(closeBtn);

  // Chat window
  const root = document.createElement('div');
  root.id = 'ai-chat-root';
  root.innerHTML = `
    <div id="ai-chat-window" aria-live="polite">
      <div id="ai-chat-header">
        <div id="ai-chat-header-info">
          <div id="ai-chat-avatar">
            <img src="${CC_AVATAR}" alt="Cake Canteen" width="36" height="36" />
          </div>
          <div>
            <div id="ai-chat-title">Cake Canteen Assistant</div>
            <div id="ai-chat-status">Online</div>
          </div>
        </div>
        <button id="ai-chat-header-close" aria-label="Close chat">✕</button>
      </div>
      <div id="ai-chat-messages">
        <div class="ai-msg ai-msg--assistant">Hi there! 🍰 Welcome to CakeCanteen!

Craving something sweet? 😋 Ask me anything — I can help you find the perfect cake, check prices, place an order, or sort out a question about a delivery or existing order. What can I help you with today? 🎂</div>
        <div id="ai-chat-suggestions"></div>
      </div>
      <div id="ai-chat-typing" style="display:none">
        <span></span><span></span><span></span>
      </div>
      <div id="ai-chat-input-area">
        <input type="text" id="ai-chat-input" placeholder="Search products, ask questions..." autocomplete="off" />
        <button id="ai-chat-send" aria-label="Send message">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  let sessionId = null;
  let isOpen    = false;
  let isBusy    = false;

  function renderText(el, text) {
    el.textContent = '';
    const linkRe = /\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g;
    let last = 0, m;
    while ((m = linkRe.exec(text)) !== null) {
      if (m.index > last) el.appendChild(document.createTextNode(text.slice(last, m.index)));
      try {
        const u = new URL(m[2]);
        if (u.protocol !== 'https:' && u.protocol !== 'http:') throw 0;
        const a = document.createElement('a');
        a.href = u.href; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.textContent = m[1];
        el.appendChild(a);
      } catch { el.appendChild(document.createTextNode(m[0])); }
      last = m.index + m[0].length;
    }
    if (last < text.length) el.appendChild(document.createTextNode(text.slice(last)));
  }

  const window_     = document.getElementById('ai-chat-window');
  const messages    = document.getElementById('ai-chat-messages');
  const input       = document.getElementById('ai-chat-input');
  const sendBtn     = document.getElementById('ai-chat-send');
  const typing      = document.getElementById('ai-chat-typing');
  const suggestions = document.getElementById('ai-chat-suggestions');
  const headerClose = document.getElementById('ai-chat-header-close');

  const CHIPS = [
    { label: '🎂 Find a cake',            message: "I'm looking for a cake — what do you have?" },
    { label: '🚚 Delivery & collection',  message: 'Can you tell me about delivery and collection options?' },
    { label: '📦 Ask about my order',     message: 'I have a question about my order.' },
    { label: '😟 Report a problem',       message: 'My order arrived damaged.' },
  ];
  CHIPS.forEach(({ label, message }) => {
    const btn = document.createElement('button');
    btn.className = 'ai-chip';
    btn.textContent = label;
    btn.addEventListener('click', () => { input.value = message; sendMessage(); });
    suggestions.appendChild(btn);
  });

  async function ensureSession() {
    if (sessionId) return;
    try {
      const res  = await fetch(`${BACKEND}/api/sessions`, { method: 'POST' });
      const data = await res.json();
      sessionId  = data.session_id;
    } catch (err) {
      appendMessage('assistant', 'Could not connect to the assistant. Please try again later.');
    }
  }

  async function toggleAiChat() {
    isOpen = !isOpen;
    window_.classList.toggle('open', isOpen);
    tab.classList.toggle('chat-is-open', isOpen);
    if (isOpen) { await ensureSession(); input.focus(); }
  }

  tab.addEventListener('click', toggleAiChat);
  headerClose.addEventListener('click', toggleAiChat);

  function appendMessage(role, text) {
    const div = document.createElement('div');
    div.className = `ai-msg ai-msg--${role}`;
    renderText(div, text);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  function appendOrderConfirmed(orderNumber) {
    const card = document.createElement('div');
    card.className = 'ai-order-confirmed';
    const icon = document.createElement('div'); icon.className = 'ai-order-confirmed__icon'; icon.textContent = '✅';
    const title = document.createElement('div'); title.className = 'ai-order-confirmed__title'; title.textContent = 'Order confirmed!';
    const num = document.createElement('div'); num.className = 'ai-order-confirmed__number'; num.textContent = 'Order #' + orderNumber;
    const note = document.createElement('div'); note.className = 'ai-order-confirmed__note'; note.textContent = 'Payment collected on delivery — no card needed.';
    card.append(icon, title, num, note);
    messages.appendChild(card);
    messages.scrollTop = messages.scrollHeight;
  }

  function appendDefectReported(orderNumber) {
    const card = document.createElement('div');
    card.className = 'ai-defect-reported';
    const icon = document.createElement('div'); icon.className = 'ai-defect-reported__icon'; icon.textContent = '📋';
    const title = document.createElement('div'); title.className = 'ai-defect-reported__title'; title.textContent = 'Report submitted';
    const note = document.createElement('div'); note.className = 'ai-defect-reported__note';
    note.textContent = (orderNumber ? 'Order ' + orderNumber + ' — ' : '') + 'The store team has been notified and will follow up within 24 hours.';
    card.append(icon, title, note);
    messages.appendChild(card);
    messages.scrollTop = messages.scrollHeight;
  }

  async function addToCartAjax(productId, btn) {
    if (!window.wc_add_to_cart_params) {
      btn.textContent = 'Visit site →';
      return;
    }
    btn.disabled = true;
    btn.textContent = 'Adding…';
    try {
      const ajaxUrl = window.wc_add_to_cart_params.wc_ajax_url.replace('%%endpoint%%', 'add_to_cart');
      const body = new FormData();
      body.append('product_id', productId);
      body.append('quantity', 1);
      const res = await fetch(ajaxUrl, { method: 'POST', body, credentials: 'same-origin' });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      btn.textContent = 'Added ✓';
      btn.classList.add('added');
      if (window.jQuery) window.jQuery(document.body).trigger('wc_fragment_refresh');
    } catch {
      btn.textContent = 'Failed';
      btn.disabled = false;
    }
  }

  function safeUrl(raw) {
    try {
      const u = new URL(raw);
      if (u.protocol === 'https:' || u.protocol === 'http:') return u.href;
    } catch {}
    return '#';
  }

  // Product cards as rows, built from server-resolved store data. Returns the list
  // element; the caller puts it inside the reply bubble.
  function buildProductCards(products) {
    const list = document.createElement('div');
    list.className = 'ai-cards';
    products.forEach(p => {
      const url = safeUrl(p.url);
      const inStock = !p.stock_status || p.stock_status === 'instock';
      const card = document.createElement('div');
      card.className = 'ai-pcard' + (inStock ? '' : ' ai-pcard--sold');

      const ph = document.createElement('a');
      ph.className = 'ai-pcard__ph';
      ph.href = url; ph.target = '_blank'; ph.rel = 'noopener noreferrer';
      if (p.image_url) {
        // Only build the <img> when there is a URL: one with no src never fires
        // onerror and shows the browser's broken-image icon instead.
        const img = document.createElement('img');
        img.alt = p.title || ''; img.loading = 'lazy';
        img.onerror = () => { img.style.visibility = 'hidden'; };
        img.src = p.image_url;
        ph.appendChild(img);
      }

      const body = document.createElement('div');
      body.className = 'ai-pcard__body';
      const name = document.createElement('a');
      name.className = 'ai-pcard__name';
      name.href = url; name.target = '_blank'; name.rel = 'noopener noreferrer';
      name.textContent = p.title || '';
      body.appendChild(name);

      if (p.meta) {
        const meta = document.createElement('div');
        meta.className = 'ai-pcard__meta';
        p.meta.split(' · ').forEach((part, idx) => {
          if (idx) {
            const dot = document.createElement('span');
            dot.className = 'ai-pcard__dot'; dot.textContent = '·';
            meta.appendChild(dot);
          }
          meta.appendChild(document.createTextNode(part));
        });
        body.appendChild(meta);
      }

      const row = document.createElement('div');
      row.className = 'ai-pcard__row';
      const left = document.createElement('div');
      const price = document.createElement('span');
      price.className = 'ai-pcard__price'; price.textContent = p.price || '';
      const stock = document.createElement('span');
      stock.className = 'ai-pcard__stock' + (inStock ? '' : ' out');
      stock.textContent = inStock ? 'In stock' : 'Sold out';
      left.append(price, stock);

      const btn = document.createElement('button');
      btn.className = 'ai-pcard__add';
      if (inStock && p.has_options) {
        // Variable product (flavour / colour to pick): a bare product_id add fails,
        // so open the product page to choose there.
        btn.textContent = 'Choose options';
        btn.addEventListener('click', () => window.open(url, '_blank', 'noopener,noreferrer'));
      } else if (inStock && p.id) {
        btn.textContent = 'Add to cart';
        btn.addEventListener('click', () => addToCartAjax(p.id, btn));
      } else {
        btn.textContent = 'Sold out';
        btn.disabled = true;
      }
      row.append(left, btn);
      body.appendChild(row);

      card.append(ph, body);
      list.appendChild(card);
    });
    return list;
  }

  async function sendMessage() {
    const text = input.value.trim();
    if (!text || isBusy || !sessionId) return;

    isBusy = true;
    input.value = '';
    sendBtn.disabled = true;
    suggestions.style.display = 'none';
    appendMessage('user', text);

    typing.style.display = 'flex';
    messages.scrollTop   = messages.scrollHeight;

    const bubble = appendMessage('assistant', '');
    // The reply is built from segments: text, product cards, more text, in the
    // order the server sends them (Planned-Updates/30.11.2026.md).
    let   seg = null;
    let   segBuf = '';
    const addText = (t) => {
      if (!seg) {
        seg = document.createElement('div');
        seg.className = 'ai-seg';
        bubble.appendChild(seg);
        segBuf = '';
      }
      segBuf += t;
      renderText(seg, segBuf);
    };

    try {
      const res = await fetch(`${BACKEND}/api/sessions/${sessionId}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      const reader  = res.body.getReader();
      const decoder = new TextDecoder();
      let   raw     = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        raw += decoder.decode(value, { stream: true });
        const lines = raw.split('\n');
        raw = lines.pop();

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          let event;
          try { event = JSON.parse(line.slice(6)); } catch { continue; }

          if (event.type === 'text') {
            typing.style.display = 'none';
            addText(event.content);
            messages.scrollTop = messages.scrollHeight;
          } else if (event.type === 'products') {
            typing.style.display = 'none';
            if (event.products && event.products.length) {
              bubble.classList.add('ai-msg--rich');
              bubble.appendChild(buildProductCards(event.products));
              seg = null;
              messages.scrollTop = messages.scrollHeight;
            }
          } else if (event.type === 'order_confirmed') {
            typing.style.display = 'none';
            appendOrderConfirmed(event.order_number);
          } else if (event.type === 'defect_reported') {
            typing.style.display = 'none';
            appendDefectReported(event.order_number);
          } else if (event.type === 'tool') {
            typing.style.display = 'flex';
          } else if (event.type === 'done') {
            typing.style.display = 'none';
          } else if (event.type === 'error') {
            typing.style.display = 'none';
            bubble.textContent = 'Something went wrong: ' + (event.message || 'Please try again.');
          }
        }
      }
    } catch (err) {
      typing.style.display = 'none';
      bubble.textContent = 'Connection lost. Please try again.';
    }

    isBusy = false;
    sendBtn.disabled = false;
    input.focus();
  }

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });
})();
