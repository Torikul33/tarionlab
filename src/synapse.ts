const voiceFeatures = [
      "Windows desktop application",
      "Minimalistic floating interface",
      "System tray integration",
      "Global keyboard shortcuts",
      "Real-time voice-to-text",
      "Automatic grammar correction",
      "Filler word removal",
      "Intelligent punctuation",
      "Context-aware text formatting",
      "Professional and casual writing modes",
      "Cross-application text insertion",
      "Custom dictionary and technical vocabulary",
      "Multilingual dictation",
      "Microphone and audio settings",
      "Transcription history",
      "Privacy and security settings",
      "Application installer and automatic updates",
    ]

const planned = [
  ['Meeting', 'Turn conversations into clear minutes and follow-up tasks.'],
  ['Personal', 'Get answers based on the document or app you are working in.'],
  ['Action', 'Automate routine tasks and review sensitive actions before they run.'],
  ['Connected', 'Continue your work across devices and connected apps.'],
]

export function synapseVoiceAnimation() {
  const bars = [14, 24, 11, 34, 20, 42, 27, 16, 36, 46, 28, 40, 18, 30, 12]
  const examples = [
    ['TariON Life', 'Um, the car service are due next month and I need to book an appointment.', 'service are', 'service is', 'The car service is due next month. I need to book an appointment.'],
    ['TariON Nexus', 'The guest VLAN need a check, and save the current switch settings before making changes.', 'VLAN need', 'VLAN needs', 'The guest VLAN needs a check. Save the current switch settings before making changes.'],
    ['TariON Pulse', 'The switch are back online and guest Wi-Fi still needs to be tested.', 'switch are', 'switch is', 'The switch is back online. Guest Wi-Fi still needs to be tested.'],
    ['TariON Flow', 'Um, please checks with the team and send me an update tomorrow.', 'please checks', 'Please check', 'Please check with the team and send me an update tomorrow.'],
    ['TariON Aura', 'Check that the room and both therapists is available at four thirty in the afternoon.', 'therapists is', 'therapists are', 'Check that the room and both therapists are available at 4:30 PM.'],
  ]
  return `<section class="synapse-voice" aria-labelledby="synapse-voice-title">
    <div class="wrap">
      <div class="synapse-voice-heading">
        <div><small>From voice to action</small><h2 id="synapse-voice-title">A thought becomes a clearer message.</h2></div>
        <p>Explore sample dictation and grammar corrections for other TariON product concepts. Drafts are illustrative; integrations are not confirmed. No audio is recorded.</p>
      </div>
      <div class="synapse-examples-controls" hidden>
        <div class="synapse-example-picker" role="group" aria-label="Choose a dictation example">${examples.map(([label],i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="synapse-example-${i}">${label}</button>`).join('')}</div>
        <button type="button" class="synapse-pause">Pause examples</button>
      </div>
      ${examples.map(([label,spoken,original,corrected,draft],i)=>`<div class="synapse-voice-stage synapse-example" id="synapse-example-${i}" ${i?'hidden':''} aria-label="${label} example">
        <div class="synapse-voice-stream">
          <div class="synapse-studio-label"><span>Synapse voice</span><span>Concept preview</span></div>
          <div class="synapse-wave" aria-hidden="true">${bars.map((height, index)=>`<span style="--bar:${height}px;--delay:${index * -0.09}s"></span>`).join('')}</div>
          <p class="synapse-spoken"><span>01 · Spoken example</span><span class="synapse-transcript">“${spoken}”</span></p>
        </div>
        <div class="synapse-output">
          <div class="synapse-correction">
            <small>02 · Example grammar correction</small>
            <div><span>Original: <del>${original}</del></span><span aria-hidden="true">→</span><span>Corrected: <ins>${corrected}</ins></span></div>
          </div>
          <div class="synapse-draft">
            <small>03 · Draft to review <span aria-hidden="true">↗</span></small>
            <p><span class="synapse-draft-text">${draft}</span></p>
          </div>
        </div>
      </div>`).join('')}
    </div>
  </section>
  <script>
  (() => {
    const section = document.querySelector('.synapse-voice')
    const controls = section.querySelector('.synapse-examples-controls')
    const buttons = [...section.querySelectorAll('.synapse-example-picker button')]
    const examples = [...section.querySelectorAll('.synapse-example')]
    const pause = section.querySelector('.synapse-pause')
    let active = 0, timer
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let playing = !reducedMotion.matches
    function show(index) {
      active = index
      examples.forEach((example, i) => { example.hidden = i !== index })
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)))
    }
    function schedule() {
      clearInterval(timer)
      if (playing && !document.hidden) timer = setInterval(() => show((active + 1) % examples.length), 9000)
    }
    function updatePlayback() {
      section.classList.toggle('synapse-paused', !playing)
      pause.textContent = playing ? 'Pause examples' : 'Play examples'
      schedule()
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => { show(i); schedule() }))
    pause.addEventListener('click', () => { playing = !playing; updatePlayback() })
    reducedMotion.addEventListener('change', event => {
      if (event.matches) { playing = false; updatePlayback() }
    })
    document.addEventListener('visibilitychange', schedule)
    controls.hidden = false
    updatePlayback()
  })()
  </script>`
}

export function synapseModules() {
  return `<section class="wrap intelligence" id="intelligence" aria-labelledby="intelligence-title">
    <small>First release &middot; Windows &middot; Coming soon</small>
    <h2 id="intelligence-title">Voice Intelligence</h2>
    <p>Speak naturally and get polished text in the app you already use. Synapse will remove filler words, correct grammar and format your message for you to review.</p>
    <details class="voice-features"><summary>Explore voice features</summary>
      <ul>${voiceFeatures.map(feature=>`<li>${feature}</li>`).join('')}</ul>
    </details>
    <h2 class="later-releases">Later releases &middot; Coming soon</h2>
    <div class="intelligence-grid">${planned.map(([name,purpose])=>`
      <article id="synapse-${name.toLowerCase()}">
        <h3>${name} Intelligence</h3><p>${purpose}</p>
        ${name==='Meeting'?'<a href="#synapse-note-taker">Explore the note-taker concept →</a>':''}
      </article>`).join('')}</div>
  </section>`
}

export function synapseNoteTaker() {
  return `<section class="synapse-notetaker" id="synapse-note-taker" aria-labelledby="synapse-notetaker-title">
    <div class="wrap synapse-notetaker-layout">
      <div class="synapse-notetaker-intro">
        <small>Meeting Intelligence · Coming soon</small>
        <h2 id="synapse-notetaker-title">Make room for the conversation.</h2>
        <p>Synapse Note Taker is a concept for turning conversations into a summary and follow-up points you can review.</p>
        <p class="synapse-notetaker-note">This is a sample, not a recording. Obtain participants’ consent before recording any conversation.</p>
      </div>
      <div class="synapse-notetaker-card">
        <div class="synapse-notetaker-card-header"><div><small>Illustrative example</small><h3>Branch upgrade review</h3></div><span>Sample</span></div>
        <div class="synapse-notetaker-tabs" role="group" aria-label="Note-taker example views" hidden>
          <button type="button" aria-pressed="true" aria-controls="synapse-note-conversation">Conversation</button>
          <button type="button" aria-pressed="false" aria-controls="synapse-note-summary">Summary</button>
          <button type="button" aria-pressed="false" aria-controls="synapse-note-follow-up">Follow-up</button>
        </div>
        <div class="synapse-notetaker-timeline" aria-hidden="true"><span class="synapse-notetaker-count">01 / 03</span><div class="synapse-notetaker-track"><span></span></div></div>
        <div class="synapse-notetaker-views" aria-live="polite">
          <div class="synapse-notetaker-view" id="synapse-note-conversation">
            <div class="synapse-message"><span class="synapse-avatar" aria-hidden="true">A</span><p><strong>Amina</strong> Let’s review the branch upgrade on Thursday.</p></div>
            <div class="synapse-message"><span class="synapse-avatar" aria-hidden="true">O</span><p><strong>Omar</strong> I’ll check the switch backup before the review.</p></div>
            <div class="synapse-message"><span class="synapse-avatar" aria-hidden="true">A</span><p><strong>Amina</strong> I’ll share the updated plan with the team.</p></div>
          </div>
          <div class="synapse-notetaker-view" id="synapse-note-summary" hidden>
            <div class="synapse-summary-callout"><span>Key takeaway</span><p>The team agreed to review the branch upgrade on Thursday. Omar will check the switch backup, and Amina will share the updated plan.</p></div>
          </div>
          <div class="synapse-notetaker-view" id="synapse-note-follow-up" hidden>
            <ul><li>Omar: check the switch backup before the review.</li><li>Amina: share the updated plan with the team.</li></ul>
          </div>
        </div>
        <div class="synapse-notetaker-footer"><p class="synapse-notetaker-caption">Sample data · Review notes and follow-ups for accuracy.</p><button class="synapse-notetaker-play" type="button" hidden>Pause preview</button></div>
      </div>
    </div>
  </section>
  <script>
  (() => {
    const section = document.querySelector('.synapse-notetaker')
    const tabs = section.querySelector('.synapse-notetaker-tabs')
    const buttons = [...tabs.querySelectorAll('button')]
    const views = [...section.querySelectorAll('.synapse-notetaker-view')]
    const container = section.querySelector('.synapse-notetaker-views')
    const count = section.querySelector('.synapse-notetaker-count')
    const play = section.querySelector('.synapse-notetaker-play')
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let active = 0, visible = false, timer
    let playing = !reducedMotion.matches
    function show(i) {
      active = i
      count.textContent = '0' + (i + 1) + ' / 03'
      buttons.forEach((button, j) => {
        button.setAttribute('aria-pressed', String(i === j))
        views[j].hidden = i !== j
      })
    }
    function schedule() {
      clearTimeout(timer)
      const running = playing && visible && !document.hidden
      section.classList.toggle('synapse-notetaker-playing', running)
      container.setAttribute('aria-live', playing ? 'off' : 'polite')
      play.textContent = playing ? 'Pause preview' : 'Play preview'
      if (running) timer = setTimeout(() => { show((active + 1) % views.length); schedule() }, 4000)
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      playing = false
      schedule()
      show(i)
    }))
    play.addEventListener('click', () => { playing = !playing; schedule() })
    reducedMotion.addEventListener('change', event => {
      if (event.matches) { playing = false; schedule() }
    })
    document.addEventListener('visibilitychange', schedule)
    new IntersectionObserver(entries => {
      visible = entries[0].intersectionRatio >= .25
      schedule()
    }, { threshold: .25 }).observe(section.querySelector('.synapse-notetaker-card'))
    tabs.hidden = false
    play.hidden = false
    schedule()
  })()
  </script>`
}
