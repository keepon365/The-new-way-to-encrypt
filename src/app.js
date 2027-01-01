(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const input = $('input'), output = $('output'), pass = $('pass');
  const icons = {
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
  const defaultLabel = () => encrypting ? '加密文本' : '解密文本';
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
    $('styleBar').hidden = !encrypting;
    $('readBar').hidden = encrypting;
    $('legacyBar').hidden = !mobile();
    $('customBar').hidden = !encrypting || $('format').value !== 'C';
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
      if (encrypting) result = await Mijian.seal(input.value, pass.value, $('format').value, customTable);
      else if (mobile()) result = Mijian.openMobile(input.value, pass.value, Number($('rounds').value), $('legacyMode').value === 'super', mobileTable);
      else result = await Mijian.open(input.value, pass.value);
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
  click('download', () => {
    if (!output.value) return;
    const link = document.createElement('a');
    const url = URL.createObjectURL(new Blob([output.value], {type:'text/plain;charset=utf-8'}));
    link.href = url; link.download = encrypting ? '密笺-密文.txt' : '密笺-原文.txt';
    link.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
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
  for (const id of ['legacyMode','rounds']) $(id).addEventListener('change', changed);
  $('format').addEventListener('change', () => {
    renderMode();
    if ($('format').value === 'C') editTable(false);
  });
  function clearAll() {
    pass.dataset.random = '';
    for (const field of [input, pass, $('table'), $('sharedText'), $('sharedPass')]) field.value = '';
    customTable = Mijian.makeTable(''); mobileTable = Mijian.legacyTable;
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
  let editingOld = false;
  function stats() {
    const value = $('table').value;
    $('stats').textContent = counter(value) + ' · ' + new Set(value).size + ' 个不重复';
    $('tableError').hidden = true;
  }
  function editTable(old) {
    editingOld = old;
    $('table').value = old ? mobileTable : customTable;
    $('editorTitle').textContent = old ? '旧手机版字符表' : '字符工具';
    $('tableHint').textContent = old ? '请粘贴当时使用的完整字符表，保持原顺序。默认表适用于未更改字符表的旧手机版。' : '输入喜欢的字符，自动去重后用汉字补足 256 个。字符表会随密文公开，请勿输入敏感内容。';
    $('fillTable').hidden = old;
    stats(); $('editor').showModal();
  }
  click('charsetBtn', () => editTable(mobile()));
  click('editTable', () => editTable(false));
  click('legacyTableBtn', () => editTable(true));
  $('table').addEventListener('input', stats);
  click('fillTable', () => { $('table').value = Mijian.makeTable($('table').value); stats(); });
  click('copyTable', () => copy($('table'), '字符表'));
  click('resetTable', () => { $('table').value = editingOld ? Mijian.legacyTable : Mijian.makeTable(''); stats(); });
  click('applyTable', () => {
    const value = $('table').value;
    try {
      if (editingOld) {
        if (value.length !== 256 || new Set(value).size !== 256) throw new Error('旧版字符表需要 256 个不重复的字符，不支持表情等扩展字符。');
        mobileTable = value;
      } else {
        Mijian.checkTable(value);
        customTable = value;
        $('format').value = 'C';
        encrypting = true;
      }
      $('editor').close(); renderMode(); toast('已应用字符表');
    } catch (error) {
      $('tableError').hidden = false; $('tableError').textContent = error.message;
    }
  });
  $('editor').addEventListener('close', () => { $('table').value = ''; });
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
  clearAll();
  if (location.hash === '#charset') editTable(false);
})();
