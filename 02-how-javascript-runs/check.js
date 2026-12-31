// The checker. Read it if you like, but do not change it.
{
  const $ = s => document.querySelector(s)
  const sleep = ms => new Promise(r => setTimeout(r, ms))
  const text = () => $('#status').textContent
  const until = async (test, ms) => { const end = performance.now() + ms; while (!test() && performance.now() < end) await sleep(20); return test() }

  $('#check').onclick = async () => {
    $('#check').disabled = true; $('#results').textContent = ''
    const line = (ok, msg) => { const li = document.createElement('li'); li.className = ok ? 'pass' : 'fail'; li.textContent = (ok ? 'PASS  ' : 'FAIL  ') + msg; $('#results').append(li) }

    let expected = 0
    for (let n = 0; n < orders.length; n++) {
      let h = n + 1; for (let i = 0; i < 120000; i++) h = (h * 31 + i) >>> 0
      expected = (expected + h) >>> 0
      if (n % 20 === 0) await sleep(0)
    }

    let gap = 0, last = performance.now(), working = false, on = true
    const beat = setInterval(() => { const now = performance.now(); gap = Math.max(gap, now - last); last = now }, 10)
    const frame = () => { if (text().startsWith('Working')) working = true; if (on) requestAnimationFrame(frame) }
    await sleep(100); gap = 0; requestAnimationFrame(frame)
    const started = performance.now()
    $('#build').click()
    const done = await until(() => text().startsWith('Done'), 60000)
    const took = performance.now() - started
    await sleep(50); clearInterval(beat); on = false
    const result = text()

    $('#build').click(); await sleep(100)
    const stillWorking = text().startsWith('Working')
    $('#cancel').click()
    const cancelled = await until(() => text() === 'Cancelled', 1000)
    await sleep(took * 2 + 500)

    let passed = 0; const say = (ok, msg) => { passed += ok; line(ok, msg) }
    say(done && result === 'Done: ' + expected, 'the report finishes with the right total')
    say(gap < 200, 'the page never stops for 200 ms (longest stop: ' + Math.round(gap) + ' ms)')
    say(working, '"Working..." really appears on the screen')
    say(stillWorking && cancelled && text() === 'Cancelled', 'Cancel works in the middle of the report, and it stays cancelled')
    if (passed === 4) { const li = document.createElement('li'); li.textContent = 'All four pass. You fixed it yourself.'; $('#results').append(li) }
    $('#check').disabled = false
  }
}
