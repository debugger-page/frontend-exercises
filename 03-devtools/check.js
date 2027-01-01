// The checker. Read it if you like, but do not change it.
{
  const $ = id => document.getElementById(id), sleep = ms => new Promise(r => setTimeout(r, ms))
  const safe = f => { try { return !!f() } catch { return false } }
  $('check').onclick = async () => {
    $('check').disabled = true; $('results').textContent = ''; let passed = 0
    const say = (ok, msg) => { passed += ok; const li = document.createElement('li'); li.className = ok ? 'pass' : 'fail'; li.textContent = (ok ? 'PASS  ' : 'FAIL  ') + msg; $('results').append(li) }
    const gap = document.querySelector('.tickets').getBoundingClientRect().top - $('title').getBoundingClientRect().bottom
    say(gap >= 0 && gap <= 40, 'the tickets sit right under the title (now ' + Math.round(gap) + ' px away)')
    say(safe(() => [...$('times').options].map(o => o.text).join() === '18:00,21:00'), 'the list of times is there')
    say($('poster').complete && $('poster').naturalWidth > 0, 'the poster loads')
    say(safe(() => addUp([100, 150, 250]) === 500 && addUp([70]) === 70 && addUp([]) === 0) && $('total').textContent === '500 EGP', 'the total is right')
    const saved = localStorage.getItem('offerClosed'), hidden = v => { v === null ? localStorage.removeItem('offerClosed') : localStorage.setItem('offerClosed', v); drawOffer(); return $('offer').hidden }
    say(safe(() => !hidden('false') && !hidden(null) && hidden('true')), 'the offer hides only for people who closed it')
    localStorage.setItem('offerClosed', saved ?? 'false'); safe(() => { drawOffer(); return true })
    const old = $('name').value; let worst = 0
    for (const v of ['M', 'Mo', 'Mon', 'Mona']) { $('name').value = v; const t = performance.now(); $('name').dispatchEvent(new Event('input', { bubbles: true })); worst = Math.max(worst, performance.now() - t); await sleep(30) }
    await sleep(300); const right = $('note').textContent === 'Mona, 40000 seats are free'
    say(right && worst < 50, 'typing is smooth, and the note is still right (slowest key: ' + Math.round(worst) + ' ms)')
    $('name').value = old
    if (passed === 6) { const li = document.createElement('li'); li.textContent = 'All six pass. You fixed it yourself.'; $('results').append(li) }
    $('check').disabled = false
  }
}
