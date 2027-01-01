(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const input = $('input'), output = $('output'), pass = $('pass');
  const icons = {
    archive:'M3 4h18v4H3z M5 8v12h14V8 M10 12h4',
    upload:'M12 16V3m-5 5 5-5 5 5M4 16v4h16v-4',
    book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1Zm0 0v14',
    bolt:'M13 2 4 14h7l-1 8L20 9h-8Z',
    chart:'M4 20v-6m5 6V5m6 15V9m5 11V3',
    grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    help: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M9 9a3 3 0 1 1 5 2.24C12.6 12.25 12 12.5 12 14 M12 17h.01',
    github: 'M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.14c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.95.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.12-3.05 0 0 .96-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.44-2.7 5.4-5.27 5.69.41.35.78 1.05.78 2.13v3.17c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .7Z',
    moon:'M20.9 13A9.1 9.1 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
    lock:'M6.5 10h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2 M7.5 10V7a4.5 4.5 0 0 1 9 0v3 M12 14v3',
    unlock:'M6.5 10h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2 M7.5 10V7a4.5 4.5 0 0 1 9-1 M12 14v3',
    type:'M2 19 8 5l6 14M4.5 14h7M16 10c7-2 6 2 6 5v4m0-5c-10-1-7 9 0 3',
    down:'m6 9 6 6 6-6',
    scan:'M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M3 12h18',
    text:'M3 5h18M3 10h14M3 15h18M3 20h10',
    paste:'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3 M9 3h6v4H9z M8 12h8M8 16h6',
    spark:'m10 5 2.1 6.9L19 14l-6.9 2.1L10 23l-2.1-6.9L1 14l6.9-2.1Z M19 1v7m-3.5-3.5h7',
    erase:'m3 13 10-10a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3L11 21H7l-4-4a3 3 0 0 1 0-4ZM7 9l8 8m-4 4h10',
    swap:'M3 8h17l-4.5-4.5M21 16H4l4.5 4.5',
    cipher:'M3 4h5v5H3z M16 4h5v5h-5z M3 15h5v5H3z M12 4v3m0 4v3h4v-1h5m-9 4v3h3m5-3v3h-2M4 12h3',
    copy:'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1',
    download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
    key:'M21 7.8a5.8 5.8 0 0 1-7.8 5.45L10.5 16H8v2.5H5.5V21H2v-4l7.4-7.4A5.9 5.9 0 1 1 21 7.8Z M16.8 6.4h.1',
    eye:'M2 12Q12-4 22 12 12 28 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    hide:'M3 3l18 18M6 6.5A17 17 0 0 0 2 12q6 10 15 6m2-2q2-2 3-4Q17 4 10 5m0 5a3 3 0 0 0 4 4',
    dice:'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3M7.5 7.5h.2M16.3 7.5h.2M7.5 16.5h.2M16.3 16.5h.2M12 12h.2',
    shield:'M12 2c3 2 6 3 9 3v6c0 5-3 9-9 11-6-2-9-6-9-11V5c3 0 6-1 9-3ZM8 12l3 3 5-6',
    trash:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15m-9 4v7m4-7v7',
    share:'M20.5 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M20.5 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M8.6 10.5l6.3-4m-6.3 7 6.3 4',
    close:'M6 6l12 12M6 18 18 6'
  };
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    for (const [k,v] of Object.entries({class:'i',viewBox:'0 0 24 24',fill:name === 'github' ? 'currentColor':'none',stroke:name === 'github' ? 'none':'currentColor','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'})) svg.setAttribute(k,v);
    const path = document.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d', icons[name]); svg.append(path);
    return svg;
  }
  document.querySelectorAll('[data-i]').forEach(el => el.replaceWith(icon(el.dataset.i)));
  const click = (id, fn) => $(id).addEventListener('click', fn);
  const count = str => Array.from(str).length;
  const counter = str => count(str).toLocaleString('zh-CN') + ' 字符';
  let encrypting = true, revision = 0, busy = false, toastTimer;
  let customTable = Mijian.makeTable(''), mobileTable = Mijian.legacyTable;
  const mobile = () => !encrypting && $('readFormat').value === 'mobile';
  let superMode = false, previousStyle = 'S', supplied = '';
  const defaultLabel = () => encrypting ? (superMode ? '超级加密' : '加密文本') : '解密文本';
  const info = () => !encrypting && !mobile() ? Mijian.describe(input.value.trim()) : null;
  const matches = (table, id) => table && id && table.id === id ? table.value : '';
  const tableFor = id => matches(supplied, id) || readLibrary()[id] || '';
  function analyze() {
    const text = input.value;
    const list = {汉字:0,英文:0,数字:0,标点:0,表情:0,空白:0,其他:0};
    for (const ch of text) {
      if (/\p{Unified_Ideograph}/u.test(ch)) list.汉字++;
      else if (/[A-Za-z]/.test(ch)) list.英文++;
      else if (/\p{Nd}/u.test(ch)) list.数字++;
      else if (/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(ch)) list.表情++;
      else if (/\p{P}/u.test(ch)) list.标点++;
      else if (/\s/u.test(ch)) list.空白++;
      else list.其他++;
    }
    const items = Object.entries(list).filter(([k,n]) => n || !text && k !== '其他');
    $('breakdown').replaceChildren(...items.map(([k,n])=>{
      const el = document.createElement('span');
      el.textContent = k + ' ' + n;
      el.classList.toggle('active',Boolean(n)); return el;
    }));
    const current = info();
    const layers = encrypting ? +$('layers').value + (superMode ? 3 : 0) :
      mobile() ? +$('rounds').value + ($('legacyMode').value === 'super' ? 3 : 0) : current?.layers;
    const bytes = new TextEncoder().encode(text).length.toLocaleString('zh-CN');
    $('metrics').textContent = bytes + ' B' + (layers ? '  ·  共 ' + layers + ' 轮' : '');
    $('identified').textContent = current ? (current.superMode ? '超级' : '普通') + ' · ' + current.layers + ' 轮' : '';
    $('needTable').hidden = !current?.id;
    if (current?.id) $('missingInfo').textContent = (tableFor(current.id) ? '已加载字符表 ' : '需要字符表 ') + current.id;
  }
  function toast(message) {
    clearTimeout(toastTimer);
    const layer = document.querySelector('dialog[open]') || document.body;
    layer.append($('toast'));
    $('toast').textContent = message;
    $('toast').hidden = false;
    toastTimer = setTimeout(() => $('toast').hidden = true, 2300);
  }
  function notice(message = '', info = false) {
    $('notice').hidden = !message;
    $('notice').classList.toggle('info', info);
    $('notice').textContent = message;
  }
  function renderResult(text = '') {
    output.value = text;
    $('empty').hidden = Boolean(text);
    $('outCount').textContent = counter(text);
    $('copy').disabled = $('download').disabled = !text;
    $('resultStatus').classList.toggle('caution', mobile());
    $('resultStatus').textContent = text ? (encrypting ? '已加密' : mobile() ? '旧版结果，请自行核对' : '已验证并解密') : '';
  }
  function changed() {
    revision++;
    notice();
    renderResult();
    $('inCount').textContent = counter(input.value);
    $('sample').hidden = !!input.value || !encrypting;
    $('clearInput').hidden = !input.value;
    analyze();
  }
  function setVisibility(show) {
    pass.type = show ? 'text' : 'password';
    $('reveal').replaceChildren(icon(show ? 'hide' : 'eye'));
    $('reveal').title = show ? '隐藏口令' : '显示口令';
    $('reveal').setAttribute('aria-label', $('reveal').title);
  }
  function generator(generated = false) {
    $('generate').hidden = !encrypting || generated;
    $('copyPass').hidden = !encrypting || !generated;
    $('genDivider').hidden = !encrypting;
  }
  function renderMode() {
    $('encrypt').setAttribute('aria-pressed', String(encrypting));
    $('decrypt').setAttribute('aria-pressed', String(!encrypting));
    $('settings').hidden = !encrypting;
    $('normal').setAttribute('aria-pressed',String(!superMode));
    $('super').setAttribute('aria-pressed',String(superMode));
    $('layers').title = superMode ? '超级模式额外加 3 轮' : '基础加密轮次';
    $('readBar').hidden = encrypting;
    $('legacyBar').hidden = !mobile();
    $('customBar').hidden = !encrypting || $('format').value !== 'C';
    $('tablePreview').textContent = Array.from(customTable).slice(0,12).join('') + '…';
    $('storageHint').textContent = $('storageMode').value === 'id' ? '请先备份字符表。跨设备解密需另行导入。' :
      (customTable === Mijian.makeTable('') ? '默认字符表无需随附。' : '只附必要的公开字符，自动补齐其余部分。');
    $('inTitle').textContent = encrypting ? '原文' : '密文';
    $('outTitle').textContent = encrypting ? '密文' : '原文';
    $('inTitle').previousElementSibling.replaceWith(icon(encrypting ? 'text' : 'cipher'));
    $('outTitle').previousElementSibling.replaceWith(icon(encrypting ? 'cipher' : 'text'));
    input.placeholder = encrypting ? '输入或粘贴要加密的文字…' : '粘贴完整密文…';
    pass.placeholder = encrypting ? '设置加密口令，至少 8 个字符' : '输入加密时使用的口令';
    $('emptyText').textContent = encrypting ? '加密结果将显示在这里' : '解密结果将显示在这里';
    $('submit').querySelector('svg').replaceWith(icon(encrypting ? 'lock' : 'unlock'));
    $('submit').querySelector('span').textContent = defaultLabel();
    $('securityText').textContent = mobile() ? '旧版兼容' : 'AES-256-GCM';
    generator(pass.dataset.random === 'yes');
    changed();
  }
  function mode(toEncrypt) {
    if (toEncrypt === encrypting) return;
    if (output.value) {
      input.value = output.value;
      if (!toEncrypt) $('readFormat').value = 'auto';
    }
    encrypting = toEncrypt;
    renderMode();
  }
  async function run() {
    if (busy) return;
    if (!input.value) { notice(encrypting ? '请先输入原文。' : '请先输入密文。'); input.focus(); return; }
    if (!pass.value) { notice('请先输入口令。'); pass.focus(); return; }
    const token = revision;
    busy = true;
    $('submit').disabled = true;
    $('submit').querySelector('span').textContent = '处理中…';
    notice(); renderResult();
    try {
      let result;
      if (encrypting) {
        const indexed = $('format').value === 'C' && $('storageMode').value === 'id';
        const opts = {rounds:Number($('layers').value), superMode, indexed};
        result = await Mijian.seal(input.value,pass.value,$('format').value,customTable,opts);
        if (indexed && revision === token) supplied = {id:Mijian.describe(result).id,value:customTable};
      }
      else if (mobile()) result = Mijian.openMobile(input.value, pass.value, Number($('rounds').value), $('legacyMode').value === 'super', mobileTable);
      else result = await Mijian.open(input.value, pass.value, info()?.id ? tableFor(info().id) : '');
      if (token !== revision) return;
      renderResult(result);
      if (encrypting && pass.dataset.random === 'yes') notice('请复制并妥善保存随机口令，页面关闭后无法找回。', true);
      if (matchMedia('(max-width: 700px)').matches) output.scrollIntoView({block:'nearest'});
    } catch (error) {
      if (token === revision) notice(error.message);
    } finally {
      busy = false; $('submit').disabled = false;
      $('submit').querySelector('span').textContent = defaultLabel();
    }
  }
  async function copy(field, label) {
    if (!field.value) return;
    try { await navigator.clipboard.writeText(field.value); }
    catch {
      field.focus(); field.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch {}
      if (!ok) { toast('请手动复制选中的内容'); return; }
    }
    toast(label + '已复制');
  }
  click('copy', () => copy(output, '结果'));
  click('copyPass', () => copy(pass, '口令'));
  click('paste', async () => {
    const token = revision;
    try {
      const text = await navigator.clipboard.readText();
      if (token !== revision) return;
      if (!text) { toast('剪贴板中没有文字'); return; }
      input.value = text; changed(); input.focus();
    } catch { input.focus(); toast('请长按输入框或使用 Ctrl / ⌘ + V 粘贴'); }
  });
  function download(text,filename) {
    if (!text) return;
    const link = document.createElement('a');
    const url = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
    link.href = url; link.download = filename;
    link.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  click('download', () => download(output.value,encrypting ? '密笺-密文.txt' : '密笺-原文.txt'));
  click('super', () => {
    if (superMode) return;
    previousStyle = $('format').value; superMode = true;
    $('format').value = 'X'; renderMode(); toast('已切换外星文，额外加密 3 轮');
  });
  click('normal', () => {
    if (!superMode) return;
    superMode = false;
    if ($('format').value==='X') $('format').value = previousStyle;
    renderMode();
  });
  click('encrypt', () => mode(true));
  click('decrypt', () => mode(false));
  click('swap', () => mode(!encrypting));
  click('sample', () => {
    input.value = '见字如面。\n今晚八点，在老地方等你。🌙';
    changed(); pass.focus();
  });
  click('clearInput', () => { input.value = ''; changed(); input.focus(); });
  click('reveal', () => setVisibility(pass.type === 'password'));
  click('generate', () => {
    pass.value = Mijian.password();
    pass.dataset.random = 'yes';
    generator(true); setVisibility(true); changed();
    notice('请复制并妥善保存随机口令，页面关闭后无法找回。', true);
  });
  click('submit', run);
  $('workspace').addEventListener('keydown', event => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && !event.isComposing) { event.preventDefault(); run(); }
  });
  input.addEventListener('input', changed);
  pass.addEventListener('input', () => { pass.dataset.random = ''; generator(); changed(); });
  $('readFormat').addEventListener('change', renderMode);
  for (const id of ['legacyMode','rounds','layers']) $(id).addEventListener('change', changed);
  $('storageMode').addEventListener('change',renderMode);
  $('format').addEventListener('change', () => {
    renderMode();
    if ($('format').value === 'C') editTable(false);
  });
  function clearAll() {
    pass.dataset.random = '';
    for (const field of [input, pass, $('table'), $('sharedText'), $('sharedPass')]) field.value = '';
    customTable = Mijian.makeTable(''); mobileTable = Mijian.legacyTable;
    supplied = ''; superMode = false; previousStyle = 'S';
    $('layers').value = '1'; $('storageMode').value = 'portable';
    $('article').value = $('indexCode').value = '';
    $('format').value = 'S'; $('readFormat').value = 'auto';
    $('legacyMode').value = 'plain'; $('rounds').value = '5';
    setVisibility(false); renderMode();
  }
  click('clear', () => { clearAll(); toast('已清空页面内容和口令'); });
  window.addEventListener('pagehide', () => {
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    clearAll();
  });
  click('theme', () => {
    const dark = document.documentElement.classList.toggle('dark');
    $('theme').replaceChildren(icon(dark ? 'sun' : 'moon'));
    $('theme').title = dark ? '切换到浅色模式' : '切换到深色模式';
    $('theme').setAttribute('aria-label', $('theme').title);
  });
  document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => btn.closest('dialog').close()));
  click('helpBtn', () => $('help').showModal());
  let editingOld = false, wanted = '', changeId = 0;
  const savedKey = 'mijian.tables.v2';
  function readLibrary(key = savedKey) {
    try {
      const data = JSON.parse(localStorage.getItem(key) || '{}');
      if (data && typeof data === 'object') return Object.fromEntries(Object.entries(data)
        .filter(([k,v]) => /^[a-zA-Z0-9+/_=-]{1,80}$/.test(k) && typeof v === 'string' && v.length<=512));
    } catch {}
    return {};
  }
  function message(text = '') {
    $('tableError').textContent = text;
    $('tableError').hidden = !text;
  }
  function validate(value) {
    if (editingOld) {
      if (value.length!==256 || new Set(value).size!==256) throw Error('旧表需要 256 个不重复的字符，不支持扩展字符。');
    } else Mijian.checkTable(value);
  }
  async function stats() {
    const seq = ++changeId;
    const value = $('table').value;
    $('indexCode').value = '';
    $('stats').textContent = count(value) + ' 字符 · ' + new Set(value).size + ' 个不重复';
    message();
    try { validate(value); } catch { return; }
    try {
      const code = await Mijian.tableId(value);
      if (seq === changeId) $('indexCode').value = code;
    } catch (error) { message(error.message); }
  }
  function setTable(value) { $('table').value = value; stats(); }
  function updateLibrary() {
    const local = readLibrary();
    const entries = Object.entries({...readLibrary('savedCharsets'),...local});
    $('libraryCount').textContent = '本地字符表 · ' + entries.length;
    const panel = $('inventory');
    panel.replaceChildren();
    if (!entries.length) panel.textContent = '没有已保存的表。仅在本浏览器保存，可导出文件备份。';
    for (const [id,value] of entries) {
      const row = document.createElement('div');
      const load = document.createElement('button');
      load.textContent = id + '  ' + Array.from(value).slice(0,8).join('') + '…';
      load.onclick = () => { setTable(value); toast('已载入，请确认后应用'); };
      row.append(load);
      if (Object.hasOwn(local,id)) {
        const remove = document.createElement('button');
        remove.textContent = '移除';
        remove.onclick = () => {
          if (remove.textContent === '移除') { remove.textContent = '确认移除'; return; }
          try {
            const saved = readLibrary(); delete saved[id];
            localStorage.setItem(savedKey,JSON.stringify(saved)); updateLibrary(); analyze();
          } catch { message('无法修改本地库，请检查浏览器存储设置。'); }
        };
        row.append(remove);
      }
      panel.append(row);
    }
  }
  function editTable(old) {
    editingOld = old;
    wanted = info()?.id || '';
    $('editorTitle').textContent = old ? '旧手机版字符表' : wanted ? '导入解密字符表' : '字符工具';
    $('tableHint').textContent = old ? '按原顺序粘贴旧表，或从同一浏览器的本地库选择。' : wanted ?
      '请提供索引码为 ' + wanted + ' 的字符表，导入后点击应用。' :
      '选择 256 个不重复的字符。随文模式会公开部分或全部字符表，请勿使用敏感内容。';
    $('fillTable').hidden = $('presets').hidden = old || !!wanted;
    $('articleBox').hidden = true; $('library').open = false;
    updateLibrary(); setTable(old ? mobileTable : wanted ? tableFor(wanted) : customTable);
    $('editor').showModal();
  }
  click('charsetBtn', () => editTable(mobile()));
  click('editTable', () => editTable(false));
  click('legacyTableBtn', () => editTable(true));
  click('provideTable', () => editTable(false));
  $('table').addEventListener('input',stats);
  $('indexCode').addEventListener('input',()=>{ changeId++; });
  click('fillTable', () => setTable(Mijian.makeTable($('table').value)));
  click('copyTable', () => copy($('table'), '字符表'));
  click('copyIndex', () => $('indexCode').value ? copy($('indexCode'),'索引码') : message('请先生成有效的字符表。'));
  click('resetTable', () => setTable(editingOld ? Mijian.legacyTable : Mijian.makeTable('')));
  click('validateTable', () => {
    try { validate($('table').value); stats(); toast('验证通过，256 个字符均不重复'); }
    catch (error) { message(error.message); }
  });
  click('loadIndex', () => {
    const id = $('indexCode').value.trim();
    const store = {...readLibrary('savedCharsets'), ...readLibrary()};
    if (Object.hasOwn(store,id)) { setTable(store[id]); toast('已从本地加载'); }
    else message('本地未保存该索引对应的表。请从原设备导出并导入字符表文件。');
  });
  click('saveTable',async()=>{
    const value = $('table').value;
    try { validate(value); } catch (error) { message(error.message); return; }
    try {
      const id = await Mijian.tableId(value);
      if (value !== $('table').value || !$('editor').open) return;
      localStorage.setItem(savedKey,JSON.stringify({...readLibrary(),[id]:value}));
      $('indexCode').value = id; updateLibrary(); analyze(); message(); toast('字符表已保存到本地');
    } catch { message('本地存储不可用，请使用「导出文件」保存。'); }
  });
  click('exportTable', async()=>{
    const value = $('table').value;
    try { validate(value); download(value,'密笺-字符表-' + await Mijian.tableId(value) + '.txt'); }
    catch (error) { message(error.message); }
  });
  click('importTable', ()=>$('file').click());
  $('file').onchange = async()=>{
    const file = $('file').files[0]; $('file').value = '';
    if (!file) return;
    if (file.size>8192) { message('请导入包含 256 个字符的小型 UTF-8 文本。'); return; }
    try {
      const value = (await file.text()).replace(/\r?\n$/,'');
      if (!$('editor').open) return;
      validate(value); setTable(value); toast('已导入，点击应用生效');
    } catch (error) { message(error.message); }
  };
  function shuffle(items) {
    const x = crypto.getRandomValues(new Uint32Array(items.length));
    for (let i=items.length-1;i>0;i--) {
      const j = x[i]%(i+1); [items[i],items[j]]=[items[j],items[i]];
    }
    return items;
  }
  const pool = (start,n) => Array.from({length:n},(_,i)=>String.fromCodePoint(start+i));
  const hanzi = () => shuffle(pool(0x4e00,4096));
  const alien = () => shuffle([...pool(0x2801,255), ...pool(0x2500,128), ...pool(0x2460,60)]);
  click('han',()=>setTable(hanzi().slice(0,256).join('')));
  click('alien',()=>setTable(alien().slice(0,256).join('')));
  click('mix',()=>setTable(shuffle([...pool(33,94),...hanzi().slice(0,96),...alien().slice(0,50),...pool(0x1f600,16)]).join('')));
  function articleStats() {
    const chars = $('article').value.match(/\p{Unified_Ideograph}/gu) || [];
    const unique = new Set(chars);
    $('hanStats').textContent = chars.length + ' 汉字 · 去重后 ' + unique.size + ' 字';
    $('fromText').disabled = !unique.size;
    return unique;
  }
  click('extract',()=>{ $('articleBox').hidden = !$('articleBox').hidden; articleStats(); if (!$('articleBox').hidden) $('article').focus(); });
  $('article').addEventListener('input',articleStats);
  click('fromText',()=>{
    const unique = articleStats();
    const n = Math.min(256,unique.size);
    setTable(Mijian.makeTable(Array.from(unique).slice(0,n).join('')));
    toast('提取 ' + n + ' 字，补齐 ' + (256-n) + ' 字');
  });
  click('applyTable',async()=>{
    const value = $('table').value;
    try {
      validate(value);
      if (editingOld) mobileTable = value;
      else if (wanted) {
        const id = await Mijian.tableId(value);
        if (!$('editor').open || $('table').value!==value) return;
        if (id !== wanted) throw Error('这张表与密文中的索引码不匹配，请核对文件。');
        supplied = {id,value};
      } else {
        customTable = value; $('format').value = 'C';
        if (!encrypting && output.value) input.value = output.value;
        encrypting = true;
      }
      $('editor').close(); renderMode(); toast('已应用字符表');
    } catch (error) { message(error.message); }
  });
  $('editor').addEventListener('close', () => {
    changeId++; $('table').value = $('article').value = $('indexCode').value = '';
    $('inventory').replaceChildren(); wanted = '';
  });
  const shareSource = () => encrypting ? input.value : output.value;
  let shareRequest = 0;
  function resetGrant() {
    shareRequest++;
    $('sharedPass').value = $('sharedText').value = '';
    $('granted').hidden = $('grantError').hidden = true;
    $('consent').hidden = false;
    $('createShare').disabled = false;
  }
  click('share', () => {
    resetGrant();
    const source = shareSource();
    $('shareIntro').textContent = source ? '本次分享当前原文，共 ' + counter(source) + '。' : '请先输入原文或成功解密一段文字。';
    $('createShare').disabled = !source;
    $('grant').showModal();
  });
  $('grant').addEventListener('close', resetGrant);
  click('createShare', async () => {
    const request = ++shareRequest;
    const token = revision;
    $('createShare').disabled = true;
    try {
      const code = Mijian.password();
      const text = await Mijian.seal(shareSource(), code);
      if (request !== shareRequest || token !== revision || !$('grant').open) return;
      $('sharedText').value = text; $('sharedPass').value = code;
      $('granted').hidden = false; $('consent').hidden = true;
    } catch (error) {
      if (request !== shareRequest) return;
      $('grantError').hidden = false; $('grantError').textContent = error.message;
    } finally {
      if (request === shareRequest) $('createShare').disabled = false;
    }
  });
  click('copyShared', () => copy($('sharedText'), '副本'));
  click('copyCode', () => copy($('sharedPass'), '分享口令'));
  // Personal backups contain a new encrypted copy of an available plaintext.
  // They never store, wrap or recover the main password.
  let backupText = '', backupRun = 0;
  const backupReady = () => !!output.value && !mobile();
  function hideBackup() {
    backupRun++;
    backupText = $('backupCode').value = $('backupFile').value = '';
    $('backupDone').hidden = $('backupError').hidden = true;
    $('backupStart').hidden = false;
  }
  function backupError(error) {
    $('backupError').hidden = false;
    $('backupError').textContent = error.message;
  }
  click('backup',()=>{
    hideBackup();
    $('backupNote').textContent = backupReady() ? '当前原文共 ' + counter(shareSource()) + '。' :
      '请先成功加密或解密一段新版消息。只有旧密文时，无法事后补办恢复码。';
    $('importWarning').hidden = !input.value && !pass.value;
    $('makeBackup').disabled = !backupReady();
    $('vault').showModal();
  });
  $('vault').addEventListener('close',hideBackup);
  click('makeBackup',async()=>{
    if (!backupReady()) return;
    const ticket = ++backupRun;
    const token = revision;
    $('makeBackup').disabled = true;
    try {
      const code = Mijian.password();
      const encrypted = await Mijian.seal(shareSource(), code);
      if (ticket!==backupRun || token!==revision || !$('vault').open) return;
      backupText = encrypted;
      $('backupCode').value = code;
      $('backupStart').hidden = true;
      $('backupDone').hidden = false;
    } catch (error) { if (ticket===backupRun) backupError(error); }
    finally { if (ticket===backupRun) $('makeBackup').disabled=false; }
  });
  click('saveBackup',()=>download(backupText,'密笺-个人备份-' + backupText.slice(6,14) + '.txt'));
  click('copyBackup',()=>copy($('backupCode'),'恢复码'));
  click('pickBackup',()=>$('backupFile').click());
  $('backupFile').onchange = async()=>{
    const file = $('backupFile').files[0]; $('backupFile').value = '';
    if (!file) return;
    const ticket = backupRun;
    try {
      if (file.size>180000) throw Error('文件过大，请选择密笺生成的个人备份。');
      const source = (await file.text()).trim();
      if (!$('vault').open || ticket!==backupRun) return;
      if (!/^MJ1\.S\.[A-Za-z0-9_-]{60,}$/.test(source)) throw Error('请导入完整的密笺个人备份 TXT 文件。');
      $('vault').close();
      clearAll(); encrypting = false; input.value = source;
      renderMode(); pass.focus();
      notice('已导入备份。请在口令栏输入配套的恢复码，再点击「解密文本」。',true);
    } catch (error) { if (ticket===backupRun) backupError(error); }
  };
  // The teaching lab only encrypts its own fixtures, never workspace values.
  const samples = ['Hi','你好','你好\n','🌙'];
  const demoPass = 'mijian-demo-2027';
  const utf8 = new TextEncoder();
  let sample = 1, chapter = 0, job = 0, first = '', second = '';
  function showSample(n) {
    sample = n; first = second = ''; job++;
    Array.from($('samples').children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===n)));
    const text = samples[n];
    $('byteGrid').replaceChildren(...Array.from(text,ch=>{
      const cell = document.createElement('div');
      const sym = document.createElement('strong'), hex = document.createElement('code');
      sym.textContent = ch === '\n' ? '↵' : ch;
      hex.textContent = Array.from(utf8.encode(ch),b=>b.toString(16).toUpperCase().padStart(2,'0')).join(' ');
      cell.append(sym,hex); return cell;
    }));
    $('byteTotal').textContent = count(text) + ' 个字符  →  ' + utf8.encode(text).length + ' 个字节';
  }
  const parts = [
    '盐 · 16 字节。和口令一起参与密钥派生。它随密文传递，接收者也要用到它。',
    '初始向量 IV · 12 字节。每次加密都要在同一把密钥下保持唯一。',
    '密文 · 本例中与 UTF-8 原文等长。原文变长时，这一段跟着变长。',
    '认证标签 · 16 字节。浏览器用它检查内容和经过认证的格式信息。验证失败时页面不会显示原文。'
  ];
  function inspectPart(n) {
    Array.from($('packet').children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===n)));
    $('packetTip').textContent = parts[n];
  }
  Array.from($('samples').children).forEach((button,i)=>button.onclick=()=>showSample(i));
  Array.from($('packet').children).forEach((button,i)=>button.onclick=()=>inspectPart(i));
  function demoError(error) { $('lessonError').textContent=error.message; $('lessonError').hidden=false; }
  async function lessonStep(n,redo=false) {
    const current = ++job;
    const text = samples[sample], bytes = utf8.encode(text).length;
    chapter = n;
    $('lessonError').hidden = true;
    for (let i=0;i<3;i++) {
      $('part'+i).hidden = i!==n;
      $('step'+i).setAttribute('aria-pressed',String(i===n));
    }
    $('lesson').scrollTop = 0;
    $('advance').textContent = ['试试加密','试试解密','再来一次'][n];
    $('advance').disabled = $('readDemo').disabled = $('rerun').disabled = false;
    if (!n) return;
    $('labSetup').textContent = '原文「' + text.replace('\n','↵') + '」和示例口令 ' + demoPass + ' 都保持不变。比较两次真实加密的结果。';
    $('packetSize').textContent = '16 + 12 + ' + bytes + ' + 16 = ' + (bytes+44) + ' 字节';
    inspectPart(0);
    $('readout').textContent = '等待验证';
    $('a').textContent = first || '正在加密…';
    $('b').textContent = $('lessonCipher').textContent = '正在加密…';
    $('advance').disabled = $('readDemo').disabled = $('rerun').disabled = true;
    try {
      const [x,y] = await Promise.all([first || Mijian.seal(text,demoPass), (!redo && second) || Mijian.seal(text,demoPass)]);
      if (current !== job) return;
      first = x; second = y;
      $('a').textContent = $('lessonCipher').textContent = first; $('b').textContent = second;
      $('encodingNote').textContent = '本例共 ' + (bytes+44) + ' 字节。Base64URL 将它们写成 ' + (first.length-6) +
        ' 个字符，再加 MJ1.S. 的 6 个字符，共 ' + first.length + ' 个。换成内置汉字表，每字节用一个汉字，只需 ' + (bytes+50) + ' 个字符（含前缀）。';
      $('readDemo').disabled = false;
    } catch (error) { if (current === job) demoError(error); }
    finally { if (current === job) $('advance').disabled = $('rerun').disabled = false; }
  }
  click('readDemo',async()=>{
    const current = job;
    try {
      const decoded = await Mijian.open(first,demoPass);
      if (current === job) $('readout').textContent = '验证通过，原文为「' + decoded.replace('\n','↵') + '」';
    } catch (error) { if (current === job) demoError(error); }
  });
  click('rerun',()=>lessonStep(1,true));
  click('advance',()=>{ if (chapter===2) showSample(sample); lessonStep((chapter+1)%3); });
  for (let i=0;i<3;i++) click('step'+i,()=>lessonStep(i));
  function startLesson() { showSample(1); lessonStep(0); $('lesson').showModal(); }
  click('learnBtn',startLesson);
  $('lesson').addEventListener('close',()=>{job++;});
  clearAll();
  if (location.hash === '#charset') editTable(false);
  if (location.hash === '#learn') startLesson();
  window.addEventListener('hashchange',()=>{ if(location.hash==='#learn' && !document.querySelector('dialog[open]')) startLesson(); });
})();
