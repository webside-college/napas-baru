'use strict';
// Akun prototype: disimpan di browser ini saja, belum memakai server.
// Kata sandi tidak disimpan, hanya hasil acaknya (PBKDF2 dengan salt).
Object.assign(TITLES, { daftar: 'Daftar', masuk: 'Masuk' });
OPEN.push('daftar', 'masuk');
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function hashPass(pass, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 210000 }, k, 256));
}
const putAccounts = a => localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(a));
const userName = v => v.trim().toLowerCase();

const passField = (name, label, auto) => `<label><span class="label">${label}</span><input type="password" name="${name}" required maxlength="100" autocomplete="${auto}" ${auto === 'new-password' ? 'minlength="8"' : ''}></label>`;
const authPage = (title, hello, form, swap) => `<div class="auth"><div class="auth-side">${nat()}<p>${hello}</p></div><div class="auth-main stack"><h1 tabindex="-1">${title}</h1>${form}<p>${swap}</p>
  <div class="or"><span>atau</span></div><a class="btn ghost wide" href="${anonData() ? '#/beranda' : '#/mulai'}" data-act="anon">Lanjut tanpa akun</a><a class="link" href="#/demo">Pakai akun contoh untuk demo</a></div></div>`;
const anonData = () => { try { return !!clean(JSON.parse(localStorage.getItem(KEY))); } catch { return false; } };

V.daftar = () => authPage('Buat akun', 'Halo, aku NaT! Senang kamu mau mulai.', `<form class="stack" data-form="daftar">
  <label><span class="label">Nama pengguna</span><input type="text" name="user" required minlength="3" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false"><span class="small muted">3–20 karakter: huruf, angka, titik, atau garis bawah. Boleh samaran.</span></label>
  ${passField('pass', 'Kata sandi, minimal 8 karakter', 'new-password')}${passField('again', 'Ulangi kata sandi', 'new-password')}
  <label class="check"><input type="checkbox" data-show><span>Tampilkan kata sandi</span></label>
  ${anonData() ? '<label class="check"><input type="checkbox" name="move" checked><span>Pindahkan catatan tanpa akun di browser ini ke akun baruku</span></label>' : ''}
  <p class="note small"><b>Masih prototype.</b> Akun hanya ada di browser ini dan kata sandinya belum bisa dipulihkan. Jangan pakai kata sandi yang sama dengan akun lain.</p>
  <p class="error" role="alert"></p><button class="btn wide">Daftar</button></form>`, 'Sudah punya akun? <a href="#/masuk">Masuk</a>');

V.masuk = () => authPage('Masuk', 'Selamat datang lagi! Kita lanjutkan, ya.', `<form class="stack" data-form="masuk">
  <label><span class="label">Nama pengguna</span><input type="text" name="user" required maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false"></label>
  ${passField('pass', 'Kata sandi', 'current-password')}<label class="check"><input type="checkbox" data-show><span>Tampilkan kata sandi</span></label>
  <p class="error" role="alert"></p><button class="btn wide">Masuk</button></form>`, 'Belum punya akun? <a href="#/daftar">Daftar</a>');

function enter(id) {
  sessionStorage.removeItem(DEMO_KEY); demo = false; chats = {}; activeId = null;
  localStorage.setItem(SESSION_KEY, id); S = load(); go(S ? 'beranda' : 'mulai');
}
async function busy(form, fn) {
  const b = form.querySelector('button.btn'), err = form.querySelector('.error'); err.textContent = ''; b.disabled = true;
  try { const m = await fn(); if (m) err.textContent = m; }
  catch { err.textContent = crypto.subtle ? 'Akun tidak bisa diproses. Periksa apakah browser mengizinkan penyimpanan.' : 'Akun memerlukan alamat https atau localhost.'; }
  b.disabled = false;
}
FORM.daftar = (f, form) => busy(form, async () => {
  const user = userName(f.user);
  if (!/^[a-z0-9._]{3,20}$/.test(user)) return 'Nama pengguna hanya boleh berisi huruf, angka, titik, atau garis bawah, 3–20 karakter.';
  if (f.pass.length < 8) return 'Kata sandi minimal 8 karakter.';
  if (f.pass !== f.again) return 'Kedua kata sandi belum sama.';
  if (accounts().some(a => a.user === user)) return 'Nama pengguna ini sudah dipakai di browser ini.';
  const salt = hex(crypto.getRandomValues(new Uint8Array(16))), id = uid(), hash = await hashPass(f.pass, salt);
  putAccounts([...accounts(), { id, user, salt, hash }]);
  if (f.move && anonData()) { localStorage.setItem(`${KEY}.${id}`, localStorage.getItem(KEY)); localStorage.removeItem(KEY); }
  enter(id); toast(`Akun ${user} siap dipakai.`);
});
FORM.masuk = (f, form) => busy(form, async () => {
  const a = accounts().find(x => x.user === userName(f.user)), h = await hashPass(f.pass, a?.salt || 'x');
  if (!a || h !== a.hash) return 'Nama pengguna atau kata sandi salah. Akun hanya bisa dipakai di browser tempat kamu mendaftar.';
  enter(a.id); toast(`Halo lagi, ${a.user}!`);
});
document.addEventListener('change', e => { if (e.target.matches('[data-show]')) e.target.form.querySelectorAll('[autocomplete$=password]').forEach(i => { i.type = e.target.checked ? 'text' : 'password'; }); });
ACT.anon = () => { if (demo) { sessionStorage.removeItem(DEMO_KEY); demo = false; S = load(); } go(S ? 'beranda' : 'mulai'); };
ACT.logout = () => { localStorage.removeItem(SESSION_KEY); S = load(); chats = {}; activeId = null; go('masuk'); toast('Kamu sudah keluar. Catatanmu tetap tersimpan di browser ini.'); };
function removeAccount() { const a = account(); if (!a) return; putAccounts(accounts().filter(x => x.id !== a.id)); localStorage.removeItem(SESSION_KEY); }
const accountCard = () => demo ? '' : account()
  ? `<section class="card row between"><div><h2>Akun</h2><p>Masuk sebagai <b>${esc(account().user)}</b></p></div><button class="btn ghost" data-act="logout">Keluar</button></section>`
  : '<section class="card stack"><h2>Akun</h2><p>Kamu memakai Napas Track tanpa akun.</p><div class="row"><a class="btn" href="#/daftar">Daftar</a><a class="btn ghost" href="#/masuk">Masuk</a></div></section>';
