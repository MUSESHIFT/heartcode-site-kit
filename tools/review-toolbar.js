/* Inline review toolbar — floating bottom-right button on every project page.
   Lets you flag the page you're looking at, see open-flag count, jump to dashboard.
   Shares localStorage with am-flags.html (key: portfolio.flags.v1). */
(function(){
  const slug = (document.body && document.body.dataset && document.body.dataset.projectSlug) ||
               location.pathname.replace(/^\/am-/,'').replace(/\.html$/,'');
  if (!slug || slug === 'home' || slug === 'portfolio' || slug === 'about' || slug === 'contact' ||
      slug === 'curate' || slug === 'flags' || slug === 'review' || slug === 'review-all') return;

  const STYLE = `
    #rtb{position:fixed;bottom:18px;right:18px;z-index:9999;font-family:'Space Mono',monospace;font-size:12px}
    #rtb.expanded{bottom:18px;right:18px;width:340px}
    #rtb-btn{display:flex;align-items:center;gap:8px;padding:10px 14px;background:#ff1493;color:#fff;border:1.5px solid #1A1614;cursor:pointer;font-family:'Pixelify Sans',sans-serif;font-size:13px;border-radius:2px;box-shadow:3px 3px 0 rgba(26,22,20,.35);white-space:nowrap}
    #rtb-btn:hover{background:#1A1614;color:#00ffcc}
    #rtb-btn .cnt{background:#00ffcc;color:#1A1614;padding:1px 6px;border-radius:99px;font-family:'Space Mono',monospace;font-size:10px;border:1px solid #1A1614}
    #rtb-btn .cnt.zero{background:#EDE3CF;color:#3D3530}
    #rtb-panel{display:none;position:absolute;bottom:52px;right:0;width:340px;background:#fefefe;border:1.5px solid #1A1614;box-shadow:4px 4px 0 rgba(26,22,20,.35);padding:12px;border-radius:2px}
    #rtb.open #rtb-panel{display:block}
    #rtb-panel .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-family:'Pixelify Sans',sans-serif;font-size:13px}
    #rtb-panel .hd .cls{cursor:pointer;font-size:18px}
    #rtb-panel .mini{font-size:10px;color:#6B4F8C;letter-spacing:.06em;margin-bottom:6px;text-transform:uppercase}
    #rtb-panel textarea{width:100%;min-height:70px;padding:8px;border:1.5px solid #1A1614;font-family:'Space Mono',monospace;font-size:12px;resize:vertical;background:#fff}
    #rtb-panel textarea:focus{outline:none;border-color:#ff1493}
    #rtb-panel .row{display:flex;gap:6px;margin-top:8px}
    #rtb-panel .row button{flex:1;padding:7px 10px;border:1.5px solid #1A1614;font-family:'Pixelify Sans',sans-serif;font-size:11px;cursor:pointer;border-radius:2px}
    #rtb-panel .save{background:#ff1493;color:#fff}
    #rtb-panel .save:hover{background:#1A1614;color:#00ffcc}
    #rtb-panel .dash{background:#EDE3CF;color:#1A1614;text-decoration:none;display:flex;align-items:center;justify-content:center}
    #rtb-panel .dash:hover{background:#DBFF00}
    #rtb-flags{margin-top:12px;max-height:220px;overflow-y:auto;padding:8px;background:rgba(184,164,212,.1);border:1px solid rgba(26,22,20,.1);border-radius:2px}
    #rtb-flags:empty{display:none}
    #rtb-flags .f{padding:6px 8px;background:#fff;border:1px solid rgba(26,22,20,.2);margin-bottom:4px;border-radius:2px;font-size:11px;line-height:1.4;position:relative}
    #rtb-flags .f.done{opacity:.55;text-decoration:line-through}
    #rtb-flags .f .m{font-size:9px;color:#6B4F8C;letter-spacing:.06em;margin-bottom:2px}
    #rtb-flags .f .actions{display:flex;gap:4px;margin-top:4px}
    #rtb-flags .f .actions button{padding:2px 8px;font-size:10px;border:1px solid #1A1614;cursor:pointer;font-family:inherit;background:#EDE3CF;border-radius:2px}
    #rtb-flags .f .actions .r{background:#2E7D32;color:#fff}
    #rtb-flags .f .actions .d{background:#E53935;color:#fff}
  `;
  const s = document.createElement('style'); s.textContent = STYLE; document.head.appendChild(s);

  const root = document.createElement('div'); root.id = 'rtb';
  root.innerHTML = `
    <div id="rtb-panel">
      <div class="hd"><span>flag this page</span><span class="cls" onclick="this.closest('#rtb').classList.remove('open')">&times;</span></div>
      <div class="mini">${slug}</div>
      <textarea id="rtb-input" placeholder="what needs to change? copy · layout · wrong asset · missing slot · anything."></textarea>
      <div class="row">
        <button class="save" id="rtb-save">+ flag</button>
        <a class="dash" href="/am-flags.html">all flags &rarr;</a>
      </div>
      <div id="rtb-flags"></div>
    </div>
    <button id="rtb-btn"><span>flag</span><span class="cnt" id="rtb-cnt">0</span></button>
  `;
  document.body.appendChild(root);

  const btn = document.getElementById('rtb-btn');
  const cnt = document.getElementById('rtb-cnt');
  const flagsList = document.getElementById('rtb-flags');
  const input = document.getElementById('rtb-input');

  function load(){ try { return JSON.parse(localStorage.getItem('portfolio.flags.v1') || '{}'); } catch(e){ return {}; } }
  function save(f){ localStorage.setItem('portfolio.flags.v1', JSON.stringify(f)); }

  function render(){
    const all = load();
    const list = all[slug] || [];
    const open = list.filter(f => f.status === 'open').length;
    cnt.textContent = open;
    cnt.className = 'cnt' + (open === 0 ? ' zero' : '');
    flagsList.innerHTML = list.map(f => `
      <div class="f ${f.status==='resolved'?'done':''}">
        <div class="m">${new Date(f.created_at).toLocaleDateString()} · ${f.status}</div>
        <div>${f.note.replace(/</g,'&lt;')}</div>
        <div class="actions">
          <button class="r" data-id="${f.id}" data-act="toggle">${f.status==='open'?'mark resolved':'reopen'}</button>
          <button class="d" data-id="${f.id}" data-act="delete">delete</button>
        </div>
      </div>
    `).join('');
  }

  btn.addEventListener('click', ()=>{
    root.classList.toggle('open');
    if (root.classList.contains('open')) { input.focus(); render(); }
  });

  document.getElementById('rtb-save').addEventListener('click', ()=>{
    const note = input.value.trim();
    if (!note) return;
    const all = load();
    if (!all[slug]) all[slug] = [];
    all[slug].push({ id: Date.now()+Math.random().toString(36).slice(2,6), note, status: 'open', created_at: new Date().toISOString() });
    save(all);
    input.value = '';
    render();
  });

  input.addEventListener('keydown', (e)=>{
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) document.getElementById('rtb-save').click();
  });

  flagsList.addEventListener('click', (e)=>{
    if (e.target.tagName !== 'BUTTON') return;
    const id = e.target.dataset.id;
    const act = e.target.dataset.act;
    const all = load();
    if (!all[slug]) return;
    if (act === 'toggle'){
      const f = all[slug].find(x => x.id === id);
      if (f){ f.status = f.status === 'open' ? 'resolved' : 'open'; if (f.status === 'resolved') f.resolved_at = new Date().toISOString(); }
    } else if (act === 'delete'){
      if (!confirm('delete this flag?')) return;
      all[slug] = all[slug].filter(x => x.id !== id);
    }
    save(all);
    render();
  });

  render();
})();
