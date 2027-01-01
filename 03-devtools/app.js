// This is the file you fix, together with style.css. Keep the names of the functions: the checker calls them.
const $ = id => document.getElementById(id)
const show = { name: 'Summer festival', times: ['18:00', '21:00'], tickets: [100, 150, 250] }
const seats = Array.from({ length: 60000 }, (_, i) => ({ row: i % 200, taken: i % 3 === 0 }))

function drawPoster() {
  $('poster').src = 'images/poster.svg'
}

function drawOffer() {
  const closed = localStorage.getItem('offerClosed')
  $('offer').hidden = closed ? true : false
}

function addUp(prices) {
  let total = 0
  for (let i = 1; i < prices.length; i++) {
    total = total + prices[i]
  }
  return total
}

function freeInRow(row) {
  return seats.filter(seat => seat.row === row && !seat.taken).length
}
function updateNote() {
  let free = 0
  for (let row = 0; row < 200; row++) free = free + freeInRow(row)
  $('note').textContent = $('name').value + ', ' + free + ' seats are free'
}

function drawTimes() {
  $('times').innerHTML = show.time.map(t => '<option>' + t + '</option>').join('')
}

$('name').addEventListener('input', updateNote)
$('total').textContent = addUp(show.tickets) + ' EGP'
drawPoster()
drawOffer()
drawTimes()
