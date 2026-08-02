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

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (isBusy || !inputValue.trim()) return;

    const query = inputValue.trim();
    setIsBusy(true);
    setInputValue("");
    setBubbleText(query);
    setShowBubble(true);

    if (!hasShownDiagnostic) {
      const dataPromise = collectData();

      await animateTitle("thinking...", true);
      await sleep(1500);

      await animateTitle("analyzing...", true);
      await sleep(1500);

      const data = await dataPromise;
      const loc = [data.city, data.region, data.country].filter(Boolean).join(', ');

      const steps = [
        "before i answer...",
        `here is what your browser shared the moment you opened this site`,
        loc ? `you are currently in ${loc}` : null,
        data.ip ? `your public ip address is ${data.ip}` : null,
        data.isp ? `connected through ${data.isp}` : null,
        `you are on a ${data.os} device with ${data.cores} processor cores`,
        `browsing with ${data.browser} set to ${data.lang}`,
        `your timezone is ${data.tz} and it's currently ${data.time}`,
        "none of this needed your permission.",
        "so be mindful of what you click and who you trust online.",
        "now, as for your question..."
      ].filter(Boolean);

      for (const step of steps) {
        await animateTitle(step, false);
        await sleep(2200);
      }
      setHasShownDiagnostic(true);
    }

    // Call actual Flask Gemini stream backend
    await animateTitle("streaming response...", true);
    setIsLoading(true);

    try {
      const backendUrl = import.meta.env.PROD
        ? "https://renmar-api.onrender.com/api/chat" // Render production URL (swap with your Render URL when live!)
        : "http://localhost:8080/api/chat";          // Local dev server URL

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
      
      if (import.meta.env.PROD) {
        setChatResponse(`⚠️ **Production Connection Error**: Could not connect to the live AI backend.\n\n*   **Reason**: ${err.message}\n*   **Solution**: Make sure you have deployed your Flask backend to Render and replaced the placeholder URL in [AIBuddy.jsx](file:///D:/PROJECTS%20NI%20RENMAURRRRRRRRRRRRRRRR/Side%20projects/High%20Interest/Portfolio%20ni%20renmar%20-%20Updated%20with%20backend%20and%20Gemini%20AI%20Integration/src/components/AIBuddy.jsx) with your live URL.`);
      } else {
        setChatResponse(`⚠️ **Local Server Error**: Could not connect to the local AI backend.\n\n*   **Reason**: ${err.message}\n*   **Solution**: Make sure your local Python server is running at \`http://localhost:8080\` using the command: \`python server/app.py\`.`);
      }
    }

    setIsBusy(false);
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
