/* Browser and Node share this implementation. No network or persistence. */
const Mijian = (() => {
  'use strict';
  const enc = new TextEncoder();
  const dec = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
  const limit = 128 * 1024;
  const iterations = 600000;
  const maxPacket = limit + 16 + 12 + 16;
  const alphabet = (start, n) => Array.from({ length: n }, (_, i) => String.fromCodePoint(start + i)).join('');
  const tables = Object.freeze({
    H: alphabet(0x4e00, 256),
    X: alphabet(0x2800 + 1, 255) + '◈',
  });
  const legacyTable = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz的一是在不了有和人这中大为上个国我以要他时来用们生到作地于出就分对成会可主发年动同工也能下过子说产种面而方后多定行学法所民得经十三之进着等部度家电力里如水化高自二理起小物现实加量都两体制机当使点从业本去把性好应开它合还因由其些然前外天政四日那社义事平形相全表间样与关各重新线内数正心反你明看原又么利比或但质气第向道命此变条只没结解问意建月公无系军很情者最立代想已通并提直题党程展五果料象员';
  const fail = message => { throw new Error(message); };
  const invalid = () => fail('密文格式有误或内容不完整，请重新复制完整密文。');
  const isSymbol = ch => /^[\p{L}\p{N}\p{P}\p{S}]$/u.test(ch) && !/\p{Default_Ignorable_Code_Point}/u.test(ch);
  function checkTable(value) {
    const chars = Array.from(value);
    if (chars.length !== 256 || new Set(chars).size !== 256) fail('请使用恰好 256 个不重复的字符。');
    if (!chars.every(isSymbol)) fail('请去掉空白、组合标记或不可见字符。');
    return chars;
  }
  function makeTable(text) {
    const chars = new Set();
    for (const ch of text) {
      if (isSymbol(ch)) chars.add(ch);
      if (chars.size === 256) break;
    }
    for (const ch of tables.H) {
      if (chars.size === 256) break;
      chars.add(ch);
    }
    return Array.from(chars).join('');
  }
  function base64url(data) {
    let str = '';
    for (let i = 0; i < data.length; i += 8192) str += String.fromCharCode(...data.subarray(i, i + 8192));
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unbase64url(text) {
    if (!/^[A-Za-z0-9_-]+$/.test(text)) invalid();
    let raw;
    try { raw = atob(text.replace(/-/g, '+').replace(/_/g, '/')); }
    catch { invalid(); }
    const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
    if (base64url(bytes) !== text) invalid();
    return bytes;
  }
  const random = size => crypto.getRandomValues(new Uint8Array(size));
  const password = () => base64url(random(18));
  function checkPassword(value, creating) {
    if (!value || !value.trim()) fail('请输入口令，不能只用空格。');
    if (value.length > 1024) fail('口令过长，请控制在 1024 个字符以内。');
    if (creating && Array.from(value).length < 8) fail('口令至少需要 8 个字符，也可以点击「生成」使用随机口令。');
    if (dec.decode(enc.encode(value)) !== value) fail('口令中含有不完整的字符，请重新输入。');
  }
  async function derive(value, salt) {
    if (!globalThis.crypto?.subtle) fail('请使用支持 Web Crypto 的现代浏览器，通过 HTTPS 或本地文件打开。');
    const secret = await crypto.subtle.importKey('raw', enc.encode(value), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, secret,
      { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
    );
  }
  function mapBytes(data, table) {
    return Array.from(data, byte => table[byte]).join('');
  }
  function unmap(text, table) {
    const lookup = new Map(table.map((ch, i) => [ch, i]));
    return Uint8Array.from(Array.from(text), ch => lookup.get(ch) ?? invalid());
  }
  function params(iv, header) {
    return { name: 'AES-GCM', iv, tagLength: 128, additionalData: enc.encode(header) };
  }
  async function seal(text, value, style = 'S', custom = '') {
    if (!text) fail('请先输入原文。');
    if (text.length > limit) fail('原文超出 128 KiB，请分段加密。');
    const input = enc.encode(text);
    if (input.length > limit) fail('原文超出 128 KiB，请分段加密。');
    if (dec.decode(input) !== text) fail('原文中含有不完整的字符，请重新输入。');
    checkPassword(value, true);
    if (!['S', 'H', 'X', 'C'].includes(style)) fail('请选择密文样式。');
    const table = style === 'C' ? checkTable(custom) : Array.from(tables[style] || '');
    const header = 'MJ1.' + style + '.' + (style === 'C' ? base64url(enc.encode(custom)) + '.' : '');
    const salt = random(16), iv = random(12);
    const key = await derive(value, salt);
    const encrypted = await crypto.subtle.encrypt(params(iv, header), key, input);
    const packet = new Uint8Array(28 + encrypted.byteLength);
    packet.set(salt); packet.set(iv, 16); packet.set(new Uint8Array(encrypted), 28);
    return header + (style === 'S' ? base64url(packet) : mapBytes(packet, table));
  }
  async function open(text, value) {
    if (!text) fail('请先输入密文。');
    if (text.length > maxPacket * 2 + 2048) invalid();
    const source = text.trim();
    if (!source.startsWith('MJ1.')) fail('新版密文以 MJ1. 开头。旧手机版密文请在右上角切换解密格式。');
    if (!/^MJ1\.[SHXC]\./.test(source)) invalid();
    const style = source[4];
    let offset = 6, table = tables[style];
    if (style === 'C') {
      const sep = source.indexOf('.', offset);
      if (sep < 0 || sep > 1372) invalid();
      try { table = dec.decode(unbase64url(source.slice(offset, sep))); checkTable(table); }
      catch { invalid(); }
      offset = sep + 1;
    }
    const header = source.slice(0, offset);
    const body = source.slice(offset);
    const data = style === 'S' ? unbase64url(body) : unmap(body, Array.from(table));
    if (data.length < 45 || data.length > maxPacket) invalid();
    checkPassword(value, false);
    const key = await derive(value, data.subarray(0, 16));
    try {
      const plain = await crypto.subtle.decrypt(params(data.subarray(16, 28), header), key, data.subarray(28));
      return dec.decode(plain);
    } catch {
      fail('无法解密，请检查口令是否正确、密文是否完整。');
    }
  }
  // Read-only compatibility with the original mobile page. No authenticity check existed.
  function openMobile(source, value, rounds, superMode, table = legacyTable) {
    if (!source) fail('请先输入旧版手机密文。');
    if (source.trimStart().startsWith('MJ1.')) fail('这是新版密文，请切换到「自动识别」。');
    if (!value) fail('请输入旧版加密时使用的口令。');
    if (source.length > limit * 2 || source.length % 2) fail('旧版密文长度异常，请检查输入。');
    if (table.length !== 256 || new Set(table).size !== 256) fail('请输入旧版使用的 256 字符表。');
    if (![1, 3, 5, 7, 10].includes(rounds)) fail('请选择旧版轮次。');
    const bytes = unmap(source, Array.from(table));
    const keyBytes = enc.encode(value);
    for (let r = rounds + (superMode ? 3 : 0) - 1; r >= 0; r--) {
      for (let i = 0; i < bytes.length; i++) {
        bytes[i] ^= (keyBytes[i % keyBytes.length] + r * 17 + i * 13) & 255;
      }
    }
    return new TextDecoder('utf-16le', { ignoreBOM: true }).decode(bytes);
  }
  return Object.freeze({ seal, open, openMobile, password, makeTable, checkTable, legacyTable, limit });
})();
if (typeof module !== 'undefined') module.exports = Mijian;
