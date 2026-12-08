import React, { useState } from 'react';
import type { GhanaShsComputingMode } from './ghanaShsComputingConfig';

export const GhanaWebAiLab: React.FC<{ mode: GhanaShsComputingMode; focus?: string }> = ({ mode, focus }) => {
  // web-wireframes & editors-media
  const [wireframeMode, setWireframeMode] = useState(focus === 'wireframe');
  const [showNav, setShowNav] = useState(true);
  const [showMedia, setShowMedia] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);
  const [editor, setEditor] = useState<'notepad' | 'atom' | 'vscode'>('vscode');
  const [altTextProvided, setAltTextProvided] = useState(true);

  // ecommerce
  const [cartQty, setCartQty] = useState(1);
  const [deliveryFee, setDeliveryFee] = useState(20);
  const [httpsCheckout, setHttpsCheckout] = useState(true);
  const [payMethod, setPayMethod] = useState<'momo' | 'card'>('momo');

  // machine-learning & ai-compare
  const [samplesCount, setSamplesCount] = useState(60);
  const [yellowScore, setYellowScore] = useState(72);
  const [aiTopic, setAiTopic] = useState<'ml' | 'nn' | 'nlp'>('ml');
  const [aiApp, setAiApp] = useState<'vision' | 'translate' | 'assistant'>('vision');
  const [noisyInput, setNoisyInput] = useState(false);

  if (mode === 'web-wireframes' || mode === 'web-editors-media') {
    if (focus === 'editors') {
      const specs = {
        notepad: { syntax: 'No syntax colouring', autocomplete: 'Manual tags only', best: 'Learning raw HTML tags from memory' },
        atom: { syntax: 'Colour-coded tags & packages', autocomplete: 'Community plugin snippets', best: 'Customisable open-source web editing' },
        vscode: { syntax: 'Full IntelliSense + Emmet', autocomplete: 'Live error checks & extensions', best: 'Modern multi-file web & JS projects' }
      }[editor];
      return (
        <div className="ml-grid">
          <div className="ml-stage">
            <div className="gcl-btn-row">
              <button type="button" className="btn ghost" aria-pressed={editor === 'notepad'} onClick={() => setEditor('notepad')}>Notepad</button>
              <button type="button" className="btn ghost" aria-pressed={editor === 'atom'} onClick={() => setEditor('atom')}>Atom</button>
              <button type="button" className="btn ghost" aria-pressed={editor === 'vscode'} onClick={() => setEditor('vscode')}>VS Code</button>
            </div>
            <pre className="gcl-code">{`<header>\n  <h1>Ghana School Hub</h1>\n</header>\n<main><p>Accessible HTML5</p></main>`}</pre>
          </div>
          <div className="ml-controls">
            <div className="ml-result" role="status">
              <small>Selected editor profile</small>
              <strong>{editor.toUpperCase()} · {specs.syntax}</strong>
            </div>
            <p>Autocomplete: {specs.autocomplete}. Best for: {specs.best}.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className={`gcl-wireframe${wireframeMode ? ' is-wire' : ''}`}>
            <div className="gcl-wf-box"><strong>&lt;header&gt;</strong> School Science Portal</div>
            {showNav && <div className="gcl-wf-box"><strong>&lt;nav&gt;</strong> Home · Lessons · Lab · Contact</div>}
            <div className="gcl-wf-body">
              <div className="gcl-wf-box">
                <strong>&lt;main&gt;</strong> Primary article copy
                {showMedia && (
                  <div>
                    {altTextProvided ? '[Image + <video> with alt/captions]' : '[Media missing alt description!]'}
                  </div>
                )}
              </div>
              {showSidebar && <div className="gcl-wf-box"><strong>&lt;aside&gt;</strong> Announcements</div>}
            </div>
          </div>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={wireframeMode} onClick={() => setWireframeMode(w => !w)}>
              {wireframeMode ? 'Switch to Styled Preview' : 'Switch to Wireframe Outline'}
            </button>
          </div>
          <label className="ml-check"><input type="checkbox" checked={showNav} onChange={e => setShowNav(e.target.checked)} /><span>Include navigation menu</span></label>
          <label className="ml-check"><input type="checkbox" checked={showMedia} onChange={e => setShowMedia(e.target.checked)} /><span>Include image / video block</span></label>
          <label className="ml-check"><input type="checkbox" checked={showSidebar} onChange={e => setShowSidebar(e.target.checked)} /><span>Include sidebar column</span></label>
          <label className="ml-check"><input type="checkbox" checked={altTextProvided} onChange={e => setAltTextProvided(e.target.checked)} /><span>Include descriptive alt text</span></label>
          <div className="ml-result" role="status">
            <small>Accessibility &amp; layout status</small>
            <strong>{altTextProvided ? 'Accessible semantic structure ready' : 'Warning: screen readers need alt text on images'}</strong>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'ecommerce') {
    const unitPrice = 85;
    const subtotal = unitPrice * cartQty;
    const total = subtotal + deliveryFee;
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-mail-card">
            <small>{httpsCheckout ? '🔒 https://craftshop.gh/checkout (TLS)' : '⚠ http://craftshop.gh (Unencrypted!)'}</small>
            <strong>Handwoven Kente Stole · GHS {unitPrice} × {cartQty}</strong>
            <p>Delivery: GHS {deliveryFee} · Payment: {payMethod === 'momo' ? 'Mobile Money (PIN + OTP)' : 'Verified Bank Card'}</p>
          </div>
          <div className="ml-result" role="status">
            <small>Shopping cart calculation</small>
            <strong className="tabular-nums">Total: GHS {total}.00</strong>
          </div>
        </div>
        <div className="ml-controls">
          <label className="ml-control">
            <span>Cart quantity <b className="tabular-nums">{cartQty}</b></span>
            <input type="range" min={1} max={6} value={cartQty} onChange={e => setCartQty(Number(e.target.value))} />
          </label>
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={payMethod === 'momo'} onClick={() => setPayMethod('momo')}>Mobile Money</button>
            <button type="button" className="btn ghost" aria-pressed={payMethod === 'card'} onClick={() => setPayMethod('card')}>Bank Card</button>
            <button type="button" className="btn ghost" onClick={() => setDeliveryFee(d => (d === 20 ? 0 : 20))}>
              {deliveryFee === 0 ? 'Add Delivery (GHS 20)' : 'Switch to Pickup (GHS 0)'}
            </button>
          </div>
          <label className="ml-check">
            <input type="checkbox" checked={httpsCheckout} onChange={e => setHttpsCheckout(e.target.checked)} />
            <span>Require HTTPS encrypted checkout</span>
          </label>
        </div>
      </div>
    );
  }

  if (mode === 'machine-learning') {
    const accuracy = Math.min(97, Math.round(54 + samplesCount * 0.42));
    const prediction = yellowScore >= 60 ? 'Ripe Cocoa Pod (Harvest)' : 'Unripe Cocoa Pod (Wait)';
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="ml-bars">
            <div className="ml-bar-row"><span>Model Accuracy</span><i style={{ width: `${accuracy}%` }} /></div>
            <div className="ml-bar-row"><span>Pod Ripeness</span><i style={{ width: `${yellowScore}%` }} /></div>
          </div>
          <div className="ml-result" role="status">
            <small>Test accuracy: {accuracy}% ({samplesCount} labelled pods)</small>
            <strong>{prediction}</strong>
          </div>
        </div>
        <div className="ml-controls">
          <label className="ml-control">
            <span>Labelled training photos <b className="tabular-nums">{samplesCount}</b></span>
            <input type="range" min={10} max={100} step={10} value={samplesCount} onChange={e => setSamplesCount(Number(e.target.value))} />
          </label>
          <label className="ml-control">
            <span>Pod yellow colour score <b className="tabular-nums">{yellowScore}%</b></span>
            <input type="range" min={10} max={95} value={yellowScore} onChange={e => setYellowScore(Number(e.target.value))} />
          </label>
        </div>
      </div>
    );
  }

  // ai-compare
  if (focus === 'conventional') {
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="ml-factor-grid">
            <div>
              <b>{noisyInput ? 'Fails exact rule' : 'Exact 100%'}</b>
              <span>Conventional (Fixed Rules)</span>
            </div>
            <div>
              <b>{noisyInput ? 'Adapts (~91% conf)' : '96% conf'}</b>
              <span>Intelligent (Learned Model)</span>
            </div>
          </div>
        </div>
        <div className="ml-controls">
          <label className="ml-check">
            <input type="checkbox" checked={noisyInput} onChange={e => setNoisyInput(e.target.checked)} />
            <span>Introduce noisy / handwritten edge-case input</span>
          </label>
          <div className="ml-result" role="status">
            <small>System comparison</small>
            <strong>
              {noisyInput
                ? 'Intelligent systems generalise on unseen variations; rigid rules break.'
                : 'Conventional code excels when inputs follow strict fixed formulas.'}
            </strong>
          </div>
        </div>
      </div>
    );
  }

  const conceptDetail = {
    ml: 'Machine Learning discovers decision rules directly from labelled or unlabelled datasets.',
    nn: 'Neural Networks stack connected node layers with adjustable weights for complex patterns.',
    nlp: 'Natural Language Processing tokenises text and grammar to translate or summarise speech.'
  }[aiTopic];

  const appDetail = {
    vision: 'Image Recognition: Detects crop disease or scans medical X-rays by spotting pixel features.',
    translate: 'Language Translation: Maps phrases across English, Twi, Ewe, Ga and Dagbani.',
    assistant: 'Virtual Assistant: Combines speech recognition (NLP) with calendar or search actions.'
  }[aiApp];

  return (
    <div className="ml-grid">
      <div className="ml-stage">
        {focus === 'apps' ? (
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={aiApp === 'vision'} onClick={() => setAiApp('vision')}>Image Recognition</button>
            <button type="button" className="btn ghost" aria-pressed={aiApp === 'translate'} onClick={() => setAiApp('translate')}>Translation</button>
            <button type="button" className="btn ghost" aria-pressed={aiApp === 'assistant'} onClick={() => setAiApp('assistant')}>Virtual Assistant</button>
          </div>
        ) : (
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={aiTopic === 'ml'} onClick={() => setAiTopic('ml')}>Machine Learning</button>
            <button type="button" className="btn ghost" aria-pressed={aiTopic === 'nn'} onClick={() => setAiTopic('nn')}>Neural Networks</button>
            <button type="button" className="btn ghost" aria-pressed={aiTopic === 'nlp'} onClick={() => setAiTopic('nlp')}>NLP</button>
          </div>
        )}
      </div>
      <div className="ml-controls">
        <div className="ml-result" role="status">
          <small>{focus === 'apps' ? 'Applied AI domain' : 'Core AI component'}</small>
          <strong>{focus === 'apps' ? appDetail : conceptDetail}</strong>
        </div>
      </div>
    </div>
  );
};
