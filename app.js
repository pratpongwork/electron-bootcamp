const TOTAL_MODULES = 8
let currentIdx = 0
let completedSet = new Set()
let startTime = Date.now()

const titles = [
  'ภาพรวมและ Agenda',
  'Module 1: Electron คืออะไร?',
  'Module 2: Architecture',
  'Module 3: Setup & Hello World',
  'Module 4: IPC Communication',
  'Module 5: Demo — Note App',
  'Module 6: Packaging & Distribution',
  'Module 7: Resources & Q&A',
  'Module 8: Electron + Angular',
]

function goTo(idx) {
  if (currentIdx > 0) completedSet.add(currentIdx)

  document.querySelector('.section-page.active')?.classList.remove('active')
  document.querySelector('.nav-item.active')?.classList.remove('active')

  document.getElementById('page-' + idx).classList.add('active')
  currentIdx = idx

  document.querySelectorAll('.nav-item').forEach(el => {
    const i = parseInt(el.dataset.idx)
    el.classList.remove('active', 'done')
    if (i === idx) el.classList.add('active')
    else if (completedSet.has(i)) el.classList.add('done')
  })

  document.getElementById('topBarTitle').textContent = titles[idx]
  updateProgress()
  window.scrollTo(0, 0)
  document.getElementById('main').scrollTop = 0
}

function updateProgress() {
  const done = completedSet.size
  const pct  = Math.round((done / TOTAL_MODULES) * 100)
  document.getElementById('globalProgress').style.width = pct + '%'
  document.getElementById('progressText').textContent = `${done} / ${TOTAL_MODULES} modules`
  document.getElementById('progressPct').textContent = pct + '%'
}

function updateTimer() {
  const elapsed = Math.floor((Date.now() - startTime) / 1000)
  const h = Math.floor(elapsed / 3600)
  const m = Math.floor((elapsed % 3600) / 60)
  const s = elapsed % 60
  const fmt = (n) => String(n).padStart(2, '0')
  document.getElementById('timerDisplay').textContent =
    h > 0 ? `${fmt(h)}:${fmt(m)}:${fmt(s)}` : `${fmt(m)}:${fmt(s)}`
}

setInterval(updateTimer, 1000)

function copyCode(btn) {
  const pre = btn.closest('.code-block-wrap').querySelector('pre code')
  navigator.clipboard.writeText(pre.textContent).then(() => {
    btn.textContent = '✓ Copied!'
    btn.classList.add('copied')
    setTimeout(() => {
      btn.textContent = 'Copy'
      btn.classList.remove('copied')
    }, 2000)
  })
}

function checkQuiz(el, isCorrect) {
  const box = el.closest('.quiz-options')
  if (box.querySelector('.correct, .wrong')) return

  el.classList.add(isCorrect ? 'correct' : 'wrong')
  if (!isCorrect) {
    box.querySelectorAll('.quiz-option').forEach(opt => {
      if (opt !== el && opt.getAttribute('onclick')?.includes('true')) {
        opt.classList.add('correct')
      }
    })
  }
}

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey) return
  if (e.key === 'ArrowRight' && currentIdx < TOTAL_MODULES) goTo(currentIdx + 1)
  if (e.key === 'ArrowLeft'  && currentIdx > 0)            goTo(currentIdx - 1)
})

updateProgress()
lucide.createIcons()
