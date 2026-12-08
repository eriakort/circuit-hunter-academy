import React, { useState } from 'react';
import type { GhanaShsComputingMode } from './ghanaShsComputingConfig';

type GateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'XOR';

const evaluateGate = (gate: GateType, a: number, b: number): number => {
  switch (gate) {
    case 'AND': return a & b;
    case 'OR': return a | b;
    case 'NOT': return a ? 0 : 1;
    case 'NAND': return (a & b) ? 0 : 1;
    case 'XOR': return a ^ b;
  }
};

export const GhanaLogicCodeLab: React.FC<{ mode: GhanaShsComputingMode; focus?: string }> = ({ mode, focus }) => {
  // Logic gates & boolean simplify
  const [inA, setInA] = useState(1);
  const [inB, setInB] = useState(0);
  const [gate, setGate] = useState<GateType>('AND');
  const [simplified, setSimplified] = useState(true);

  // Binary arithmetic & overflow
  const [valA, setValA] = useState(6);
  const [valB, setValB] = useState(5);
  const [arithOp, setArithOp] = useState<'add' | 'sub'>('add');

  // Shift & rotate
  const [regVal, setRegVal] = useState(22); // 00010110
  const [lastShiftOp, setLastShiftOp] = useState('Initial');

  // Barcodes & QR
  const [productIdx, setProductIdx] = useState(0);
  const [codeFormat, setCodeFormat] = useState<'barcode' | 'qr'>('barcode');
  const [scanned, setScanned] = useState(false);

  // Data structures
  const [dsKind, setDsKind] = useState<'array' | 'stack' | 'queue'>('stack');
  const [stackItems, setStackItems] = useState<string[]>(['Open File', 'Edit Heading']);
  const [queueItems, setQueueItems] = useState<string[]>(['Ama', 'Kojo', 'Esi']);
  const [nextItemId, setNextItemId] = useState(1);
  const [arrayIdx, setArrayIdx] = useState(1);

  // Algorithms & Flowchart
  const [devPhase, setDevPhase] = useState(0);
  const [examScore, setExamScore] = useState(64);

  // Python calculator
  const [pyA, setPyA] = useState(18);
  const [pyB, setPyB] = useState(3);
  const [pyOp, setPyOp] = useState<'+' | '-' | '*' | '/'>('+');

  if (mode === 'logic-gates' || mode === 'boolean-simplify') {
    if (mode === 'boolean-simplify') {
      // Compare A·B + A·!B against simplified A
      const rawOut = (inA & inB) | (inA & (1 - inB));
      const simpOut = inA;
      return (
        <div className="ml-grid">
          <div className="ml-stage">
            <div className="ml-operation">
              <span>{simplified ? 'Y = A' : 'Y = A·B + A·B̄'}</span>
              <b>=</b>
              <strong>{simplified ? simpOut : rawOut}</strong>
            </div>
            <p>{simplified ? '1 direct wire (0 extra gates needed!)' : 'Uses 1 NOT gate, 2 AND gates and 1 OR gate.'}</p>
          </div>
          <div className="ml-controls">
            <div className="gcl-btn-row">
              <button type="button" className="btn ghost" aria-pressed={inA === 1} onClick={() => setInA(1 - inA)}>Input A: {inA}</button>
              <button type="button" className="btn ghost" aria-pressed={inB === 1} onClick={() => setInB(1 - inB)}>Input B: {inB}</button>
              <button type="button" className="btn" onClick={() => setSimplified(s => !s)}>
                {simplified ? 'Show Unsimplified (4 gates)' : 'Simplify with Identity Law'}
              </button>
            </div>
            <div className="ml-result" role="status">
              <small>Boolean equivalence check (B + B̄ = 1)</small>
              <strong>Both circuits always output {simpOut} for A={inA}, B={inB}</strong>
            </div>
          </div>
        </div>
      );
    }

    const out = evaluateGate(gate, inA, inB);
    const problemTitle = focus === 'problem'
      ? `Smart Pump: SoilDry(A=${inA}) ${gate} ${gate === 'NOT' ? '' : `TankOK(B=${inB}) `}→ Pump = ${out}`
      : `${gate} output = ${out}`;
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="ml-operation">
            <span>A={inA}</span>
            {gate !== 'NOT' && <span>B={inB}</span>}
            <b>→ [{gate}] →</b>
            <strong>{out}</strong>
          </div>
          <table className="gcl-table" aria-label={`${gate} truth table`}>
            <thead>
              <tr><th>A</th>{gate !== 'NOT' && <th>B</th>}<th>Output</th></tr>
            </thead>
            <tbody>
              {(gate === 'NOT' ? [[0, 0], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]]).map(([a, b], idx) => {
                const match = a === inA && (gate === 'NOT' || b === inB);
                return (
                  <tr key={idx} className={match ? 'is-active' : ''}>
                    <td>{a}</td>{gate !== 'NOT' && <td>{b}</td>}<td>{evaluateGate(gate, a, b)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={inA === 1} onClick={() => setInA(1 - inA)}>Toggle A ({inA})</button>
            {gate !== 'NOT' && (
              <button type="button" className="btn ghost" aria-pressed={inB === 1} onClick={() => setInB(1 - inB)}>Toggle B ({inB})</button>
            )}
          </div>
          <label className="ml-control">
            <span>Select gate</span>
            <select value={gate} onChange={e => setGate(e.target.value as GateType)}>
              <option value="AND">AND (both must be 1)</option>
              <option value="OR">OR (either is 1)</option>
              <option value="NOT">NOT (invert A)</option>
              <option value="NAND">NAND (universal gate)</option>
              <option value="XOR">XOR (inputs differ)</option>
            </select>
          </label>
          <div className="ml-result" role="status">
            <small>Live gate signal</small>
            <strong>{problemTitle}</strong>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'binary-add-sub') {
    const raw = arithOp === 'add' ? valA + valB : valA - valB;
    const masked = ((raw % 16) + 16) % 16;
    const overflow = arithOp === 'add' ? raw > 15 : raw < 0;
    const bin4 = (n: number) => n.toString(2).padStart(4, '0');
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="ml-operation">
            <span className="tabular-nums">{bin4(valA)} ({valA})</span>
            <b>{arithOp === 'add' ? '+' : '−'}</b>
            <span className="tabular-nums">{bin4(valB)} ({valB})</span>
            <b>=</b>
            <strong className="tabular-nums">{bin4(masked)} ({masked})</strong>
          </div>
          <div className="ml-result" role="status">
            <small>{focus === 'overflow' ? '4-bit ALU carry/overflow flag' : '4-bit register result'}</small>
            <strong>
              {overflow
                ? `Overflow / Borrow Flag SET! Exact ${raw} wraps to ${masked} in 4 bits`
                : `Clean 4-bit result: ${bin4(masked)}₂ = ${masked}₁₀`}
            </strong>
          </div>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={arithOp === 'add'} onClick={() => setArithOp('add')}>Addition (+)</button>
            <button type="button" className="btn ghost" aria-pressed={arithOp === 'sub'} onClick={() => setArithOp('sub')}>Subtraction (−)</button>
          </div>
          <label className="ml-control">
            <span>Operand A <b className="tabular-nums">{valA} ({bin4(valA)})</b></span>
            <input type="range" min={0} max={15} value={valA} onChange={e => setValA(Number(e.target.value))} />
          </label>
          <label className="ml-control">
            <span>Operand B <b className="tabular-nums">{valB} ({bin4(valB)})</b></span>
            <input type="range" min={0} max={15} value={valB} onChange={e => setValB(Number(e.target.value))} />
          </label>
        </div>
      </div>
    );
  }

  if (mode === 'shift-rotate') {
    const bits8 = regVal.toString(2).padStart(8, '0').split('').map(Number);
    const applyOp = (op: 'shl' | 'shr' | 'rol' | 'ror') => {
      if (op === 'shl') { setRegVal((regVal << 1) & 0xff); setLastShiftOp('SHL (Multiply ×2, 0 enters right)'); }
      if (op === 'shr') { setRegVal(regVal >> 1); setLastShiftOp('SHR (Divide ÷2, 0 enters left)'); }
      if (op === 'rol') { setRegVal(((regVal << 1) | (regVal >> 7)) & 0xff); setLastShiftOp('ROL (MSB wraps cleanly to LSB)'); }
      if (op === 'ror') { setRegVal(((regVal >> 1) | ((regVal & 1) << 7)) & 0xff); setLastShiftOp('ROR (LSB wraps cleanly to MSB)'); }
    };
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-bit-row">
            {bits8.map((b, i) => (
              <div key={i} className={`gcl-bit-btn${b ? ' is-on' : ''}`}>
                <small>b{7 - i}</small>
                <strong>{b}</strong>
              </div>
            ))}
          </div>
          <div className="ml-result" role="status">
            <small>{lastShiftOp}</small>
            <strong className="tabular-nums">{bits8.join('')}₂ = {regVal}₁₀</strong>
          </div>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" onClick={() => applyOp('shl')}>Shift Left (SHL)</button>
            <button type="button" className="btn ghost" onClick={() => applyOp('shr')}>Shift Right (SHR)</button>
            <button type="button" className="btn ghost" onClick={() => applyOp('rol')}>Rotate Left (ROL)</button>
            <button type="button" className="btn ghost" onClick={() => applyOp('ror')}>Rotate Right (ROR)</button>
          </div>
          <button type="button" className="btn" onClick={() => { setRegVal(22); setLastShiftOp('Reset to 00010110 (22)'); }}>Reset register</button>
        </div>
      </div>
    );
  }

  if (mode === 'barcodes-qr') {
    const items = [
      { sku: '603-0194-22', name: 'SHS Computing Textbook', price: 'GHS 65.00', url: 'https://school.edu.gh/books/603' },
      { sku: '603-0411-08', name: 'Cocoa Powder 500 g', price: 'GHS 38.00', url: 'https://coop.gh/cocoa/411' },
      { sku: '603-0880-15', name: 'Student Exam Pass', price: 'Valid Term 2', url: 'https://portal.edu.gh/pass/880' }
    ];
    const item = items[productIdx];
    const stripes = item.sku.replace(/-/g, '').split('').map((ch, i) => 2 + ((ch.charCodeAt(0) + i) % 4));
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          {codeFormat === 'barcode' ? (
            <svg viewBox="0 0 260 80" role="img" aria-label={`Barcode for ${item.name}`}>
              <rect x="10" y="6" width="240" height="68" rx="6" fill="#fffaf0" stroke="var(--line)" />
              {stripes.map((w, idx) => (
                <rect key={idx} x={24 + idx * 22} y="14" width={w * 2.4} height="42" fill="#171b18" />
              ))}
              <text x="130" y="69" textAnchor="middle" fill="#171b18" fontSize="11" fontWeight="700">{item.sku}</text>
            </svg>
          ) : (
            <svg viewBox="0 0 120 120" style={{ maxHeight: 130 }} role="img" aria-label={`QR code for ${item.name}`}>
              <rect x="6" y="6" width="108" height="108" rx="6" fill="#fffaf0" stroke="var(--line)" />
              {Array.from({ length: 36 }, (_, idx) => {
                const r = Math.floor(idx / 6);
                const c = idx % 6;
                const on = ((idx + productIdx * 3) % 2 === 0) || (r < 2 && c < 2) || (r > 3 && c > 3);
                return on ? <rect key={idx} x={18 + c * 14} y={18 + r * 14} width="12" height="12" fill="#171b18" /> : null;
              })}
            </svg>
          )}
          <div className="ml-result" role="status">
            <small>{scanned ? 'Decoded scanner output' : 'Ready to scan'}</small>
            <strong>{scanned ? `${item.name} · ${codeFormat === 'barcode' ? item.price : item.url}` : 'Click Scan Code to decode pattern'}</strong>
          </div>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={codeFormat === 'barcode'} onClick={() => { setCodeFormat('barcode'); setScanned(false); }}>1D Barcode</button>
            <button type="button" className="btn ghost" aria-pressed={codeFormat === 'qr'} onClick={() => { setCodeFormat('qr'); setScanned(false); }}>2D QR Code</button>
          </div>
          <label className="ml-control">
            <span>Select item</span>
            <select value={productIdx} onChange={e => { setProductIdx(Number(e.target.value)); setScanned(false); }}>
              {items.map((it, idx) => <option key={it.sku} value={idx}>{it.name}</option>)}
            </select>
          </label>
          <button type="button" className="btn" onClick={() => setScanned(true)}>Scan Code</button>
        </div>
      </div>
    );
  }

  if (mode === 'data-structures') {
    const scores = [78, 84, 91, 69];
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          {dsKind === 'array' && (
            <div className="gcl-bit-row">
              {scores.map((s, idx) => (
                <button key={idx} type="button" className={`gcl-bit-btn${arrayIdx === idx ? ' is-on' : ''}`} onClick={() => setArrayIdx(idx)}>
                  <small>index [{idx}]</small>
                  <strong className="tabular-nums">{s}</strong>
                </button>
              ))}
            </div>
          )}
          {dsKind === 'stack' && (
            <div className="gcl-list">
              {stackItems.slice().reverse().map((item, idx) => (
                <div key={item} className={`gcl-list-item${idx === 0 ? ' is-active' : ''}`}>
                  <strong>{idx === 0 ? `TOP → ${item}` : item}</strong>
                </div>
              ))}
            </div>
          )}
          {dsKind === 'queue' && (
            <div className="gcl-bit-row">
              {queueItems.map((person, idx) => (
                <div key={person} className={`gcl-bit-btn${idx === 0 ? ' is-on' : ''}`}>
                  <small>{idx === 0 ? 'FRONT' : idx === queueItems.length - 1 ? 'REAR' : `#${idx + 1}`}</small>
                  <strong>{person}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={dsKind === 'array'} onClick={() => setDsKind('array')}>Array (Indexed)</button>
            <button type="button" className="btn ghost" aria-pressed={dsKind === 'stack'} onClick={() => setDsKind('stack')}>Stack (LIFO)</button>
            <button type="button" className="btn ghost" aria-pressed={dsKind === 'queue'} onClick={() => setDsKind('queue')}>Queue (FIFO)</button>
          </div>
          {dsKind === 'stack' && (
            <div className="gcl-btn-row">
              <button type="button" className="btn" onClick={() => { if (stackItems.length < 5) { setStackItems([...stackItems, `Action #${nextItemId}`]); setNextItemId(n => n + 1); } }}>Push</button>
              <button type="button" className="btn ghost" onClick={() => setStackItems(s => s.slice(0, -1))}>Pop (Undo)</button>
            </div>
          )}
          {dsKind === 'queue' && (
            <div className="gcl-btn-row">
              <button type="button" className="btn" onClick={() => { if (queueItems.length < 5) { setQueueItems([...queueItems, `Learner ${nextItemId}`]); setNextItemId(n => n + 1); } }}>Enqueue</button>
              <button type="button" className="btn ghost" onClick={() => setQueueItems(q => q.slice(1))}>Dequeue Front</button>
            </div>
          )}
          <div className="ml-result" role="status">
            <small>{focus === 'apps' ? 'Real-life application' : 'Active structure readout'}</small>
            <strong>
              {dsKind === 'array' && `Direct O(1) lookup: scores[${arrayIdx}] = ${scores[arrayIdx]}`}
              {dsKind === 'stack' && (stackItems.length ? `Top of undo stack: ${stackItems[stackItems.length - 1]}` : 'Stack empty')}
              {dsKind === 'queue' && (queueItems.length ? `Next served at front: ${queueItems[0]}` : 'Queue empty')}
            </strong>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'algorithms-flow') {
    const cycle = [
      '1. Problem Analysis: Identify inputs (score) and desired pass/fail rule.',
      '2. Algorithm Design: Write clear finite steps with flowchart or pseudocode.',
      '3. Coding: Translate pseudocode into Python syntax with proper indentation.',
      '4. Testing & Debugging: Test boundary inputs (49, 50, 100) to fix logic errors.',
      '5. Documentation & Maintenance: Add comments and update for new term rules.'
    ];
    if (focus === 'devcycle') {
      return (
        <div className="ml-grid">
          <div className="ml-stage">
            <div className="gcl-list">
              {cycle.map((step, i) => (
                <button key={step} type="button" className={`gcl-list-item${devPhase === i ? ' is-active' : ''}`} onClick={() => setDevPhase(i)}>
                  <strong>{step}</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="ml-controls">
            <button type="button" className="btn" onClick={() => setDevPhase((devPhase + 1) % cycle.length)}>Next cycle stage →</button>
            <div className="ml-result" role="status">
              <small>Stage {devPhase + 1} of 5</small>
              <strong>{cycle[devPhase]}</strong>
            </div>
          </div>
        </div>
      );
    }

    const passed = examScore >= 50;
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <pre className="gcl-code">{`IF score >= 50:\n    output "Pass"\nELSE:\n    output "Review"`}</pre>
          <div className="ml-result" role="status">
            <small>Decision diamond: {examScore} &gt;= 50 is {passed ? 'TRUE' : 'FALSE'}</small>
            <strong>Output → {passed ? 'Pass' : 'Review'}</strong>
          </div>
        </div>
        <div className="ml-controls">
          <label className="ml-control">
            <span>Input test score <b className="tabular-nums">{examScore}</b></span>
            <input type="range" min={0} max={100} value={examScore} onChange={e => setExamScore(Number(e.target.value))} />
          </label>
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" onClick={() => setExamScore(49)}>Test boundary 49</button>
            <button type="button" className="btn ghost" onClick={() => setExamScore(50)}>Test boundary 50</button>
          </div>
        </div>
      </div>
    );
  }

  // python-calc
  const divZero = pyOp === '/' && pyB === 0;
  const result = divZero
    ? 'ZeroDivisionError prevented!'
    : pyOp === '+' ? String(pyA + pyB) : pyOp === '-' ? String(pyA - pyB) : pyOp === '*' ? String(pyA * pyB) : (pyA / pyB).toFixed(2);
  return (
    <div className="ml-grid">
      <div className="ml-stage">
        <pre className="gcl-code">{`a, b = ${pyA}, ${pyB}\nop = "${pyOp}"\nif op == "/" and b == 0:\n    print("Cannot divide by zero")\nelse:\n    print(${divZero ? '"Blocked"' : `${pyA} ${pyOp} ${pyB} = ${result}`})`}</pre>
      </div>
      <div className="ml-controls">
        <div className="gcl-btn-row">
          {(['+', '-', '*', '/'] as const).map(op => (
            <button key={op} type="button" className="btn ghost" aria-pressed={pyOp === op} onClick={() => setPyOp(op)}>{op}</button>
          ))}
        </div>
        <label className="ml-control">
          <span>a <b className="tabular-nums">{pyA}</b></span>
          <input type="range" min={0} max={24} value={pyA} onChange={e => setPyA(Number(e.target.value))} />
        </label>
        <label className="ml-control">
          <span>b <b className="tabular-nums">{pyB}</b></span>
          <input type="range" min={0} max={12} value={pyB} onChange={e => setPyB(Number(e.target.value))} />
        </label>
        <div className="ml-result" role="status">
          <small>Calculator execution output</small>
          <strong>{result}</strong>
        </div>
      </div>
    </div>
  );
};
