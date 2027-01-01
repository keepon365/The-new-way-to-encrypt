const test = require('node:test');
const assert = require('node:assert/strict');
const { seal, open, makeTable, checkTable, password, openMobile, limit } = require('../src/crypto.js');

const msg = '\uFEFF Hello, 你好 👋\n🌏\tJalapen\u0303o \u0000  ';
const pass = 'My-口令-2027🔐 ';
const custom = makeTable('🚀🌙.和✈️星星');
for (const style of ['S','H','X','C']) {
  test(style + ' preserves Unicode, whitespace, BOM and NUL', async () => {
    const cipher = await seal(msg, pass, style, custom);
    assert.ok(cipher.startsWith(style==='C' ? 'MJ2.CN1.' : 'MJ1.' + style + '.'));
    assert.equal(await open(cipher, pass), msg);
  });
}
test('independent messages and authenticated decoding', async () => {
  const cipher = await seal(msg, pass);
  assert.notEqual(await seal(msg, pass), cipher);
  await assert.rejects(open(cipher, pass.trim()), /无法解密/);
  const edited = cipher.slice(0, 12) + (cipher[12] === 'a' ? 'b' : 'a') + cipher.slice(13);
  await assert.rejects(open(edited, pass), /无法解密/);
  await assert.rejects(open(cipher.slice(0, -5), pass));
  await assert.rejects(open('MJ1.C.!!.', pass));
  await assert.rejects(open('MJ1.S.###', pass));
  await assert.rejects(open('unknown', pass));
});
test('old MJ1 custom fixture, compact defaults and hidden line breaks', async () => {
  const original = 'MJ1.C.' + Buffer.from(makeTable('')).toString('base64url') + '.丧仌亐习丧亞为五乄乽与丩享亽仹亂亳仞丐亨仴仍丹乱乣亣仙乫乻丩乽亍亞些丰世仑乲们乿习亍亽代么七仔乂亗亏亊';
  assert.equal(original.length,1082);
  assert.equal(await open(original,'demo-key-2027'),'你好\n');
  const compact = await seal('你好\n',pass,'C',makeTable(''));
  assert.equal(Array.from(compact).length,57);
  assert.equal(await open(compact,pass),'你好\n');
});
test('an indexed message can be reopened only with its matching table and password', async () => {
  const c = await seal(msg,pass,'C',custom,{indexed:true});
  await assert.rejects(open(c,pass), /字符表/);
  await assert.rejects(open(c,pass,makeTable('other')), /字符表/);
  assert.equal(await open(c,pass,custom),msg);
});
for (const rounds of [1,3,5,7,10]) {
  test('both modes, base rounds ' + rounds, async () => {
    for (const superMode of [false,true]) {
      const m = require('../src/crypto.js');
      const c = await seal('文',pass,'X','',{rounds,superMode});
      const info = m.describe(c);
      assert.equal(info.layers,rounds+(superMode ? 3 : 0));
      assert.equal(info.superMode,superMode);
      assert.equal(await open(c,pass),'文');
    }
  });
}
test('rejects unknown modes, counts and truncated portable tables', async () => {
  await assert.rejects(seal(msg,pass,'H','',{rounds:0}));
  for (const c of ['MJ2.CN1.9.a','MJ2.HN12.xyz','MJ2.SQ3.abc','MJ2.IN1.123']) await assert.rejects(open(c,pass));
});
test('invalid or incomplete input never returns ciphertext', async () => {
  await assert.rejects(seal('', pass));
  await assert.rejects(seal('msg', 'short'));
  await assert.rejects(seal('msg', '        '));
  await assert.rejects(seal('msg', pass, 'C', '字'.repeat(256)));
  await assert.rejects(seal('a'.repeat(limit + 1), pass));
  await assert.rejects(seal('\ud800', pass));
  assert.throws(() => checkTable(' ' + custom.slice(2)));
  assert.equal(checkTable(custom).length, 256);
  assert.equal(password().length, 24);
});
test('maximum size and supplementary characters in a portable table', async () => {
  const table = Array.from({length:256}, (_,i) => String.fromCodePoint(0x20000+i)).join('');
  const text = 'x'.repeat(limit);
  assert.equal(await open(await seal(text, pass, 'C', table), pass), text);
});
test('a separately shared copy has its own password', async () => {
  const code = password();
  const shared = await seal(msg, code);
  assert.equal(await open(shared, code), msg);
  await assert.rejects(open(shared, pass));
});
// Recorded using the unmodified mobile page at cf3661f, with the settings below.
const mobile = [
  [1, false, 'y方无机Dc小结的7B相最向里日vR十过Ck电说h气形高题合质心而IDxp线全着么开'],
  [5, false, 'm行数机明下想X的这上是利向个外提只分因CY应说过气形又因系利E十M说x后A使与么公'],
  [10, false, 'v而最种学H开R或d上他外化小象子中很然线合样dH开h想作上员他或外因然fH过R出工'],
  [1, true, '里样P有也0前4因CW是样重会理十地果4所O社两E你进0大4k0b是S有s0经4意C'],
  [5, true, '数进变法年0四8公8a是进两会立十地党作日作通用2里重样大u最会建进第义w0法8它8'],
  [10, true, '中三数R国利而本的力化数道vKf说到变因C民应说很N五第Z9下s和U说形通方T在么d']
];
for (const [rounds, superMode, text] of mobile) {
  test('original mobile ' + rounds + (superMode ? ' super' : ' regular'), () => {
    assert.equal(openMobile(text,'test-密钥-2027',rounds,superMode), 'Hello, 你好 👋\nLine 2  ');
  });
}
test('legacy decoder refuses unsuitable input', () => {
  assert.throws(() => openMobile('MJ1.S.1234',pass,5,false));
  assert.throws(() => openMobile('xyz',pass,5,false));
  assert.throws(() => openMobile('aaaa',pass,5,false,'错误字符表'));
});
