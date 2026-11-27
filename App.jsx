import React, { useEffect, useMemo, useState } from 'react'

const copy = {
  te: {
    hello: 'నమస్కారం రైతు సోదరా!',
    subtitle: 'మీ వ్యవసాయానికి మీ స్వరం',
    ask: 'మీ పంట గురించి ఏం తెలుసుకోవాలి?',
    placeholder: 'మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...',
    send: 'పంపండి',
    listen: 'మాట్లాడండి',
    stop: 'ఆపండి',
    home: 'హోమ్',
    weather: 'వాతావరణం',
    market: 'మార్కెట్ ధరలు',
    schemes: 'ప్రభుత్వ పథకాలు',
    saved: 'సేవ్ చేసిన సలహాలు',
    history: 'చరిత్ర',
    profile: 'రైతు వివరాలు',
    photo: 'పంట ఫోటో జోడించండి',
    greeting: 'నేను మీ వ్యవసాయ సహాయకుడిని. మీ ప్రశ్న అడగండి.',
    offline: 'ఇంటర్నెట్ అందుబాటులో లేకపోవచ్చు. సేవ్ చేసిన సమాచారం చూపిస్తున్నాం.',
    demo: 'డెమో సమాచారం — ప్రత్యక్ష డేటా కాదు',
    crop: 'పంట సలహా',
    irrigation: 'నీటి నిర్వహణ',
    fertilizer: 'ఎరువుల సమాచారం',
    health: 'పంట ఆరోగ్యం',
    name: 'మీ పేరు',
    district: 'జిల్లా',
    save: 'వివరాలు సేవ్ చేయండి'
  },
  en: {
    hello: 'Hello, farmer!',
    subtitle: 'Your voice for your farming',
    ask: 'What would you like to know about your crop?',
    placeholder: 'Type your question here...',
    send: 'Send',
    listen: 'Speak',
    stop: 'Stop',
    home: 'Home',
    weather: 'Weather',
    market: 'Market prices',
    schemes: 'Government schemes',
    saved: 'Saved guidance',
    history: 'History',
    profile: 'Farmer profile',
    photo: 'Add crop photo',
    greeting: 'I am your farming assistant. Ask me a question.',
    offline: 'Internet may be unavailable. Showing saved information.',
    demo: 'DEMO INFORMATION — NOT LIVE DATA',
    crop: 'Crop advice',
    irrigation: 'Irrigation',
    fertilizer: 'Fertilizer',
    health: 'Crop health',
    name: 'Your name',
    district: 'District',
    save: 'Save profile'
  }
}

const quickQuestions = [
  ['🌿', 'నా పంట ఆకులు పసుపు రంగులోకి మారుతున్నాయి', 'My crop leaves are turning yellow'],
  ['💧', 'పంటకు ఎప్పుడు నీరు పెట్టాలి?', 'When should I irrigate my crop?'],
  ['🌱', 'ఎరువుల గురించి సలహా కావాలి', 'I need fertilizer guidance'],
  ['🌾', 'ఈ సీజన్‌లో ఏ పంట వేయాలి?', 'Which crop should I grow this season?']
]

function readLocal(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export default function App() {
  const [lang, setLang] = useState(readLocal('mr-lang', 'te'))
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState(readLocal('mr-history', []))
  const [saved, setSaved] = useState(readLocal('mr-saved', []))
  const [profile, setProfile] = useState(readLocal('mr-profile', { name: '', district: '' }))
  const [active, setActive] = useState('home')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [photo, setPhoto] = useState('')
  const [online, setOnline] = useState(navigator.onLine)
  const t = copy[lang]

  useEffect(() => { localStorage.setItem('mr-lang', JSON.stringify(lang)) }, [lang])
  useEffect(() => { localStorage.setItem('mr-history', JSON.stringify(messages)) }, [messages])
  useEffect(() => { localStorage.setItem('mr-saved', JSON.stringify(saved)) }, [saved])
  useEffect(() => { localStorage.setItem('mr-profile', JSON.stringify(profile)) }, [profile])
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false)
    window.addEventListener('online', on); window.addEventListener('offline', off)
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])

  const speak = (text) => {
    if (!('speechSynthesis' in window)) { setNotice('Speech playback is not supported in this browser.'); return }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang === 'te' ? 'te-IN' : 'en-IN'
    window.speechSynthesis.speak(utterance)
  }

  const listen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) { setNotice('Voice recognition is not supported here. Try Chrome on Android, or type your question.'); return }
    const recognition = new SpeechRecognition()
    recognition.lang = lang === 'te' ? 'te-IN' : 'en-IN'
    recognition.interimResults = false
    recognition.onresult = (event) => setQuestion(event.results[0][0].transcript)
    recognition.onerror = () => setNotice('Could not hear clearly. Please try again or type your question.')
    recognition.start()
    setNotice('Listening…')
  }

  async function ask(text = question) {
    const clean = text.trim()
    if (!clean || busy) return
    setBusy(true); setNotice('')
    const userMessage = { role: 'user', text: clean, time: new Date().toISOString() }
    setMessages(old => [...old, userMessage])
    setQuestion('')
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: clean, language: lang })
      })
      if (!response.ok) throw new Error('API unavailable')
      const data = await response.json()
      setMessages(old => [...old, { role: 'assistant', text: data.answer, category: data.category,
        followups: data.followups, safety: data.safety_note, time: new Date().toISOString() }])
    } catch {
      const fallback = lang === 'te'
        ? 'ఇప్పుడు సర్వర్‌కు కనెక్ట్ కాలేకపోతున్నాం. దయచేసి పంట పేరు, జిల్లా, పంట వయస్సు నమోదు చేసి మళ్లీ ప్రయత్నించండి. తీవ్రమైన సమస్యకు వ్యవసాయ అధికారిని సంప్రదించండి.'
        : 'The server is unavailable. Please note your crop, district and crop age, then try again. Contact an Agriculture Officer for serious crop problems.'
      setMessages(old => [...old, { role: 'assistant', text: fallback, category: 'offline', time: new Date().toISOString() }])
      setNotice(t.offline)
    } finally { setBusy(false) }
  }

  const saveMessage = (message) => {
    setSaved(old => old.some(x => x.text === message.text) ? old : [...old, message])
    setNotice(lang === 'te' ? 'సలహా సేవ్ అయింది' : 'Guidance saved')
  }

  const latestMessages = useMemo(() => messages.slice(-8), [messages])

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand-mark">🌾</div>
      <div className="brand-copy"><strong>Mana Rythu</strong><small>{t.subtitle}</small></div>
      <div className="top-actions">
        <span className={`connection ${online ? 'online' : 'offline'}`}>{online ? '●' : '○'} {online ? 'Online' : 'Offline'}</span>
        <button className="lang-toggle" onClick={() => setLang(lang === 'te' ? 'en' : 'te')}>{lang === 'te' ? 'English' : 'తెలుగు'}</button>
      </div>
    </header>

    <main>
      {active === 'home' && <>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">🌱 రైతు మిత్రుడు • FARMER FRIEND</span>
            <h1>{t.hello}</h1>
            <p>{t.ask}</p>
          </div>
          <div className="hero-art" aria-hidden="true">🌾</div>
        </section>
        {!online && <div className="offline-banner">⚠️ {t.offline}</div>}
        <section className="ask-card">
          <div className="section-heading"><span className="mic-icon">🎙️</span><div><h2>{lang === 'te' ? 'మీ మాటే మా మార్గం' : 'Ask in your own words'}</h2><p>{t.greeting}</p></div></div>
          <textarea value={question} onChange={e => setQuestion(e.target.value)} placeholder={t.placeholder} rows="3" />
          <div className="ask-actions">
            <button className="voice-button" onClick={listen}>🎤 {t.listen}</button>
            <button className="primary-button" disabled={!question.trim() || busy} onClick={() => ask()}>{busy ? '…' : t.send} ➜</button>
          </div>
          {notice && <p className="notice" role="status">{notice}</p>}
        </section>
        <section className="quick-section">
          <div className="section-title"><h2>{lang === 'te' ? 'త్వరగా అడగండి' : 'Quick questions'}</h2><span>✦</span></div>
          <div className="quick-grid">{quickQuestions.map(([icon, te, en]) => <button key={te} className="quick-card" onClick={() => ask(lang === 'te' ? te : en)}><span>{icon}</span><strong>{lang === 'te' ? te : en}</strong><small>Ask now ↗</small></button>)}</div>
        </section>
        <section className="feature-grid">
          <button onClick={() => setActive('weather')}><span>☀️</span><b>{t.weather}</b><small>{t.demo}</small></button>
          <button onClick={() => setActive('market')}><span>📈</span><b>{t.market}</b><small>{t.demo}</small></button>
          <button onClick={() => setActive('schemes')}><span>🏛️</span><b>{t.schemes}</b><small>Verify officially</small></button>
          <button onClick={() => setActive('saved')}><span>📚</span><b>{t.saved}</b><small>{saved.length} saved</small></button>
        </section>
        <section className="photo-card">
          <div><h2>📷 {t.photo}</h2><p>{lang === 'te' ? 'ఫోటోను చూసి లక్షణాలను వివరించడంలో సహాయం పొందండి. ఇది నిర్ధారణ కాదు.' : 'Get help describing visible symptoms. A photo is not a confirmed diagnosis.'}</p></div>
          <label className="upload-button">Choose photo<input type="file" accept="image/*" capture="environment" onChange={e => setPhoto(e.target.files?.[0] ? URL.createObjectURL(e.target.files[0]) : '')} /></label>
          {photo && <img className="photo-preview" src={photo} alt="Selected crop for discussion" />}
        </section>
        {photo && <div className="offline-banner">Photo preview only. No AI image diagnosis is connected in this demo. Ask a local agriculture expert to verify symptoms.</div>}
      </>}

      {active === 'weather' && <DataPanel title={t.weather} endpoint="/api/weather" language={lang} />}
      {active === 'market' && <DataPanel title={t.market} endpoint="/api/market" language={lang} />}
      {active === 'schemes' && <DataPanel title={t.schemes} endpoint="/api/schemes" language={lang} />}
      {active === 'saved' && <section className="content-panel"><h1>{t.saved}</h1>{saved.length ? saved.map((m,i)=><article className="message assistant" key={i}><p>{m.text}</p></article>) : <p>No saved guidance yet.</p>}</section>}
      {active === 'history' && <section className="content-panel"><h1>{t.history}</h1>{latestMessages.length ? latestMessages.map((m,i)=><article className={`message ${m.role}`} key={i}><b>{m.role === 'user' ? 'You' : 'Mana Rythu'}</b><p>{m.text}</p>{m.role === 'assistant' && <button onClick={() => speak(m.text)}>🔊 Replay</button>}</article>) : <p>No conversations yet.</p>}</section>}
      {active === 'profile' && <section className="content-panel profile-form"><h1>{t.profile}</h1><label>{t.name}<input value={profile.name} onChange={e => setProfile({...profile, name:e.target.value})} /></label><label>{t.district}<input value={profile.district} onChange={e => setProfile({...profile, district:e.target.value})} placeholder="e.g. Guntur / Warangal" /></label><button className="primary-button" onClick={() => setNotice(lang === 'te' ? 'వివరాలు సేవ్ అయ్యాయి' : 'Profile saved')}>{t.save}</button>{notice && <p className="notice">{notice}</p>}</section>}
    </main>

    {messages.length > 0 && active === 'home' && <section className="conversation">
      <div className="section-title"><h2>{lang === 'te' ? 'మన సంభాషణ' : 'Our conversation'}</h2><button onClick={() => setActive('history')}>View all →</button></div>
      {latestMessages.slice(-4).map((m,i)=><article className={`message ${m.role}`} key={i}><b>{m.role === 'user' ? (profile.name || (lang === 'te' ? 'మీరు' : 'You')) : '🌾 Mana Rythu'}</b><p>{m.text}</p>{m.role === 'assistant' && <div className="message-actions"><button onClick={() => speak(m.text)}>🔊 {lang === 'te' ? 'వినండి' : 'Listen'}</button><button onClick={() => saveMessage(m)}>♡ {lang === 'te' ? 'సేవ్' : 'Save'}</button></div>}{m.followups?.map(f=><button className="followup" key={f} onClick={() => setQuestion(f)}>{f} +</button>)}</article>)}
    </section>}

    <nav className="bottom-nav">
      <button className={active==='home'?'active':''} onClick={() => setActive('home')}><span>⌂</span>{t.home}</button>
      <button className={active==='weather'?'active':''} onClick={() => setActive('weather')}><span>☀</span>{t.weather}</button>
      <button className={active==='saved'?'active':''} onClick={() => setActive('saved')}><span>♡</span>{t.saved}</button>
      <button className={active==='history'?'active':''} onClick={() => setActive('history')}><span>▤</span>{t.history}</button>
      <button className={active==='profile'?'active':''} onClick={() => setActive('profile')}><span>♙</span>{t.profile}</button>
    </nav>
  </div>
}

function DataPanel({ title, endpoint, language }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { fetch(endpoint).then(r => r.json()).then(setData).catch(() => setError('Could not load demo data.')) }, [endpoint])
  return <section className="content-panel"><h1>{title}</h1><div className="warning-label">⚠️ {data?.status || 'SIMULATED'} — not a live feed</div>
    {error && <p>{error}</p>}
    {data?.items?.map((item,i)=><article className="data-card" key={i}>{Object.entries(item).map(([k,v])=><p key={k}><b>{k.replaceAll('_',' ')}:</b> {v}</p>)}</article>)}
  </section>
}
