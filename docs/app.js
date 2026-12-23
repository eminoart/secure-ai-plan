{
  const get = k => { try { return localStorage.getItem('plan-' + k) } catch { return null } };
  const set = (k, v) => { try { v ? localStorage.setItem('plan-' + k, '1') : localStorage.removeItem('plan-' + k) } catch {} };
  for (const c of document.querySelectorAll('input[type=checkbox]')) {
    c.checked = !!get(c.id);
    c.addEventListener('change', () => set(c.id, c.checked));
  }
  const items = [...document.querySelectorAll('[data-ch]')];
  if (items.length) {
    let n = 0;
    for (const li of items) if (get('done-' + li.dataset.ch)) { li.classList.add('on'); n++ }
    if (n) document.getElementById('prog').textContent = `12장 가운데 ${n}장을 채웠습니다. 표시는 이 브라우저에만 남습니다.`;
  }
  for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
    const pre = document.getElementById(b.dataset.copy);
    let ok = true;
    try { await navigator.clipboard.writeText(pre.textContent) }
    catch { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); ok = document.execCommand('copy') }
    b.textContent = ok ? '복사됨' : '선택됨';
    setTimeout(() => { b.textContent = '복사' }, 1600);
  });
}
