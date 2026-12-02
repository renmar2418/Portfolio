import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import './AIBuddy.css';

export default function AIBuddy() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [typedText, setTypedText] = useState("");
  const [titleText, setTitleText] = useState("what do you want to ask?");
  const [isShimmer, setIsShimmer] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleText, setBubbleText] = useState("");
  const [chatResponse, setChatResponse] = useState("");
  const [hasShownDiagnostic, setHasShownDiagnostic] = useState(false);

  const inputRef = useRef(null);
  const overlayRef = useRef(null);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Detect OS & Browser
  const detectOS = (ua) => {
    if (/Windows/.test(ua)) return 'Windows';
    if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
    if (/Mac OS X/.test(ua)) return 'macOS';
    if (/Android/.test(ua)) return 'Android';
    if (/Linux/.test(ua)) return 'Linux';
    return 'your device';
  };

  const detectBrowser = (ua) => {
    if (/Edg\//.test(ua)) return 'Edge ' + ((ua.match(/Edg\/(\d+)/) || [])[1] || '');
    if (/OPR\//.test(ua)) return 'Opera ' + ((ua.match(/OPR\/(\d+)/) || [])[1] || '');
    if (/Firefox\//.test(ua)) return 'Firefox ' + ((ua.match(/Firefox\/(\d+)/) || [])[1] || '');
    if (/Chrome\//.test(ua)) return 'Chrome ' + ((ua.match(/Chrome\/(\d+)/) || [])[1] || '');
    if (/Safari\//.test(ua) && /Version\//.test(ua)) return 'Safari ' + ((ua.match(/Version\/(\d+)/) || [])[1] || '');
    return 'your browser';
  };

  const collectData = async () => {
    const ua = navigator.userAgent;
    const data = {
      ip: 'Unknown', city: '', region: '', country: '', isp: '',
      os: detectOS(ua),
      browser: detectBrowser(ua),
      screen: window.screen.width + '×' + window.screen.height,
      cores: navigator.hardwareConcurrency || '?',
      lang: navigator.language || '—',
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone || '—',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    try {
      const res = await fetch('https://ipwho.is/');
      const j = await res.json();
      if (j && j.success !== false) {
        data.ip = j.ip || 'Unknown';
        data.city = j.city || '';
        data.region = j.region || '';
        data.country = j.country || '';
        data.isp = (j.connection && j.connection.isp) || j.org || '';
      }
    } catch (e) {
      console.warn("Location fetch blocked or failed.", e);
    }
    return data;
  };

  const animateTitle = async (text, shimmer = false) => {
    setTitleText("");
    setIsShimmer(shimmer);
    await sleep(250);
    setTitleText(text);
  };

  const handleOpen = () => {
    setIsOpen(true);
    setIsBusy(false);
    setInputValue("");
    setTypedText("");
    setBubbleText("");
    setChatResponse("");
    setShowBubble(false);
    setTitleText("what do you want to ask?");
    setIsShimmer(false);
    setIsLoading(false);
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => inputRef.current?.focus(), 80);
  };

  const handleClose = () => {
    setIsOpen(false);
    document.documentElement.style.overflow = '';
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.altKey) && e.code === 'KeyK') {
        e.preventDefault();
        if (isOpen) handleClose();
        else handleOpen();
      }
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const quickPrompts = [
    "What freelance services do you offer?",
    "Show me your best projects",
    "How can I hire Renmar?",
    "/trace"
  ];

  const runQuery = async (rawQuery) => {
    const query = rawQuery.trim();
    if (isBusy || !query) return;

    setIsBusy(true);
    setInputValue("");
    setTypedText("");
    setBubbleText(query);
    setShowBubble(true);
    setChatResponse("");

    // Easter egg: only run the browser diagnostic sequence when visitor explicitly enters /trace
    if (query.toLowerCase() === '/trace') {
      const dataPromise = collectData();

      await animateTitle("running diagnostic...", true);
      await sleep(900);

      const data = await dataPromise;
      const loc = [data.city, data.region, data.country].filter(Boolean).join(', ');

      const steps = [
        "easter egg unlocked: /trace",
        "here is what a browser shares on any webpage:",
        loc ? `approx location: ${loc}` : null,
        data.ip ? `public ip: ${data.ip}` : null,
        data.isp ? `network: ${data.isp}` : null,
        `device: ${data.os} (${data.cores} cores) • ${data.browser}`,
        `timezone: ${data.tz} • local time: ${data.time}`,
        "pretty cool, right? ask me anything about renmar's work!"
      ].filter(Boolean);

      for (const step of steps) {
        await animateTitle(step, false);
        await sleep(1600);
      }

      setChatResponse(`**Trace complete.** Built as a fun developer easter egg.\n\nWant to build a fast website or custom AI widget for your business? Email **gombiorenmar998@gmail.com** or [book a 15-minute call](https://calendly.com/gombiorenmar998/15-minute-meeting).`);
      setHasShownDiagnostic(true);
      setIsBusy(false);
      return;
    }

    // Call Flask LLM stream backend immediately for real visitors & clients
    await animateTitle("streaming response...", true);
    setIsLoading(true);

    try {
      const backendUrl = import.meta.env.PROD
        ? "https://portfolio-backend-plsj.onrender.com/api/chat"
        : "http://localhost:8080/api/chat";

      const response = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query }),
      });

      setIsLoading(false);
      setIsShimmer(false);

      if (!response.ok) {
        throw new Error(`Server returned status code ${response.status}`);
      }

      setTitleText("response from renmar's assistant:");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let accumulatedText = "";

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        const chunkValue = decoder.decode(value, { stream: true });
        accumulatedText += chunkValue;
        setChatResponse(accumulatedText);
      }
    } catch (err) {
      console.error(err);
      setIsLoading(false);
      setIsShimmer(false);
      setIsBusy(false);
      setTitleText("assistant is waking up...");

      setChatResponse(
        `The live AI server is currently waking up from sleep mode. Try sending your question again in a few seconds — or reach Renmar directly:\n\n- **Email:** gombiorenmar998@gmail.com\n- **Book a 15-min call:** [Calendly](https://calendly.com/gombiorenmar998/15-minute-meeting)`
      );
    }

    setIsBusy(false);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    await runQuery(inputValue);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setTypedText(e.target.value);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button onClick={handleOpen} className="ai-trigger-btn floating-animation">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="waving-icon">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <path d="M8 10h.01"></path>
          <path d="M12 10h.01"></path>
          <path d="M16 10h.01"></path>
        </svg>
        <span>Ask anything (⌥K)</span>
      </button>

      {/* Overlay Modal */}
      {isOpen && (
        <div id="askOverlay" className="is-visible is-open" ref={overlayRef}>
          <div className="ask-backdrop" onClick={handleClose}></div>
          <div className="ask-content" onClick={() => !isBusy && inputRef.current?.focus()}>
            
            {showBubble && (
              <div className={`ask-bubble is-on`}>
                <span>{bubbleText}</span>
              </div>
            )}

            <div className="ask-head">
              {isShimmer && <div className="loader is-on"></div>}
              <h2 className={`ask-title ${titleText.length > 30 ? 'is-small' : ''} ${isShimmer ? 'is-shimmer' : ''}`}>
                {titleText}
              </h2>
            </div>

            {chatResponse && (
              <div className="ask-chat-response">
                <ReactMarkdown>{chatResponse}</ReactMarkdown>
              </div>
            )}

            {!chatResponse && !isLoading && !isBusy && (
              <>
                <form onSubmit={handleSubmit} className="ask-field-wrapper">
                  <div className="ask-field">
                    <span>{typedText || "type your question..."}</span>
                    <span className="ask-caret"></span>
                  </div>
                  <input
                    ref={inputRef}
                    id="askInput"
                    className="ask-hidden-input"
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    autoComplete="off"
                    disabled={isBusy}
                    placeholder="type your question..."
                  />
                </form>
                <div className="ask-chips">
                  {quickPrompts.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="ask-chip"
                      onClick={(ev) => {
                        ev.stopPropagation();
                        runQuery(q);
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </>
            )}

            {isBusy && !chatResponse && (
              <div style={{ height: "40px" }} />
            )}

            {chatResponse && (
              <button 
                onClick={() => {
                  setChatResponse("");
                  setShowBubble(false);
                  setTypedText("");
                  setInputValue("");
                  setTitleText("what do you want to ask?");
                  setTimeout(() => inputRef.current?.focus(), 80);
                }} 
                className="ask-reset-btn"
              >
                ← Ask another question
              </button>
            )}

            <button onClick={handleClose} className="ask-close-btn">&times;</button>
          </div>
        </div>
      )}
    </>
  );
}
