import React, { useState } from 'react';
import type { GhanaShsComputingMode } from './ghanaShsComputingConfig';

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

export const GhanaArchMemoryLab: React.FC<{ mode: GhanaShsComputingMode; focus?: string }> = ({ mode, focus }) => {
  // bits-ascii
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]); // 'A' = 65

  // cache-memory
  const [cacheEnabled, setCacheEnabled] = useState(true);
  const [workload, setWorkload] = useState<'browser' | 'video' | 'compile'>('browser');

  // cpu-buses
  const [cycleStep, setCycleStep] = useState(0);
  const [archKind, setArchKind] = useState<'von-neumann' | 'harvard' | 'embedded'>('von-neumann');

  // hardware-roles
  const [hwRole, setHwRole] = useState<'input' | 'processing' | 'output' | 'storage' | 'comm'>('input');

  // software-os
  const [layer, setLayer] = useState<'app' | 'prog' | 'system' | 'hw'>('system');
  const [utilityTask, setUtilityTask] = useState<'antivirus' | 'cleanup' | 'compress' | 'backup'>('antivirus');
  const [installStep, setInstallStep] = useState(0);
  const [osPatchOn, setOsPatchOn] = useState(true);
  const [adminMode, setAdminMode] = useState<'standard' | 'admin'>('standard');

  // main-memory
  const [powerOn, setPowerOn] = useState(true);
  const [ramOpenApps, setRamOpenApps] = useState(3);

  // mass-storage
  const [storageKind, setStorageKind] = useState<'hdd' | 'ssd' | 'optical'>('ssd');
  const [storageNeed, setStorageNeed] = useState<'portable' | 'archive' | 'fast'>('fast');

  if (mode === 'bits-ascii') {
    const decimal = bits.reduce((acc, b, idx) => acc + b * BIT_WEIGHTS[idx], 0);
    const asciiChar = decimal >= 32 && decimal <= 126 ? String.fromCharCode(decimal) : decimal === 10 ? 'LF (newline)' : 'Control char';
    const applyCode = (code: number) => {
      setBits(BIT_WEIGHTS.map(w => ((code & w) > 0 ? 1 : 0)));
    };
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-bit-row" role="group" aria-label="Toggle 8 binary bits">
            {bits.map((b, i) => (
              <button
                key={BIT_WEIGHTS[i]}
                type="button"
                className={`gcl-bit-btn${b ? ' is-on' : ''}`}
                aria-pressed={b === 1}
                onClick={() => setBits(prev => prev.map((v, idx) => (idx === i ? 1 - v : v)))}
              >
                <small>{BIT_WEIGHTS[i]}</small>
                <strong>{b}</strong>
              </button>
            ))}
          </div>
          <div className="ml-operation">
            <span className="tabular-nums">{bits.join('')}</span>
            <b>=</b>
            <strong className="tabular-nums">{decimal}</strong>
            <b>→</b>
            <span>{asciiChar}</span>
          </div>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" onClick={() => applyCode(65)}>Letter A (65)</button>
            <button type="button" className="btn ghost" onClick={() => applyCode(71)}>Letter G (71)</button>
            <button type="button" className="btn ghost" onClick={() => applyCode(48)}>Digit 0 (48)</button>
            <button type="button" className="btn ghost" onClick={() => applyCode(33)}>Symbol ! (33)</button>
          </div>
          <div className="ml-result" role="status">
            <small>8-bit pattern breakdown</small>
            <strong>
              {BIT_WEIGHTS.filter((_, i) => bits[i] === 1).join(' + ') || '0'} = {decimal} (ASCII: {asciiChar})
            </strong>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'cache-memory') {
    const tasks = {
      browser: { label: 'Open school portal tab', hitNs: 4, missNs: 85, ramHit: 75 },
      video: { label: 'Decode educational video', hitNs: 6, missNs: 110, ramHit: 95 },
      compile: { label: 'Build Python script', hitNs: 3, missNs: 70, ramHit: 68 }
    }[workload];
    const activeLatency = cacheEnabled ? tasks.hitNs : tasks.missNs;
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="ml-bars">
            <div className="ml-bar-row">
              <span>CPU Cache Hit</span>
              <i style={{ width: `${Math.min(100, tasks.hitNs * 3)}%` }} />
            </div>
            <div className="ml-bar-row">
              <span>Main RAM</span>
              <i style={{ width: `${Math.min(100, tasks.ramHit)}%` }} />
            </div>
            <div className="ml-bar-row">
              <span>Active Path</span>
              <i style={{ width: `${Math.min(100, activeLatency)}%` }} />
            </div>
          </div>
          <p>{cacheEnabled ? 'Frequent code stays in SRAM cache beside the CPU cores.' : 'Cache disabled: every lookup stalls waiting for slower RAM or SSD.'}</p>
        </div>
        <div className="ml-controls">
          <label className="ml-control">
            <span>Task workload</span>
            <select value={workload} onChange={e => setWorkload(e.target.value as typeof workload)}>
              <option value="browser">Open web browser tabs</option>
              <option value="video">Stream classroom video</option>
              <option value="compile">Compile student program</option>
            </select>
          </label>
          <label className="ml-check">
            <input type="checkbox" checked={cacheEnabled} onChange={e => setCacheEnabled(e.target.checked)} />
            <span>Enable L1/L2 CPU cache</span>
          </label>
          <div className="ml-result" role="status">
            <small>{tasks.label}</small>
            <strong>{activeLatency} ns lookup · {cacheEnabled ? 'Cache Hit (Fast)' : 'Cache Miss (Slow)'}</strong>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'cpu-buses') {
    const phases = [
      { title: '1. Fetch', bus: 'Address Bus → RAM → Data Bus', detail: 'CU places PC address on Address Bus and loads instruction into IR.' },
      { title: '2. Decode', bus: 'Control Unit (CU)', detail: 'CU interprets the opcode and prepares operands and control signals.' },
      { title: '3. Execute', bus: 'ALU + Registers', detail: 'ALU computes arithmetic/logic on register values (e.g. ACC ← 4 + 5).' },
      { title: '4. Store', bus: 'Data Bus → Registers / RAM', detail: 'Result writes back to accumulator register or main memory.' }
    ];
    const archInfo = {
      'von-neumann': 'Shared memory & single data/instruction bus (flexible; possible bus bottleneck).',
      harvard: 'Separate instruction & data memories with dual buses (simultaneous fetch + data read).',
      embedded: 'Dedicated microcontroller inside traffic lights, ATMs or smart irrigation controllers.'
    }[archKind];

    if (focus === 'arch') {
      return (
        <div className="ml-grid">
          <div className="ml-stage">
            <svg viewBox="0 0 360 150" role="img" aria-label="CPU bus and architecture diagram">
              <rect x="20" y="42" width="90" height="66" rx="10" fill="var(--panel2)" stroke="var(--ember)" strokeWidth="2.5" />
              <text x="65" y="79" textAnchor="middle" fill="var(--ember)" fontSize="15" fontWeight="800">CPU</text>
              {archKind === 'harvard' ? (
                <>
                  <rect x="210" y="20" width="130" height="44" rx="8" fill="var(--panel2)" stroke="var(--gold)" strokeWidth="2" />
                  <text x="275" y="47" textAnchor="middle" fill="var(--gold)" fontSize="13" fontWeight="700">Program ROM</text>
                  <rect x="210" y="86" width="130" height="44" rx="8" fill="var(--panel2)" stroke="var(--data)" strokeWidth="2" />
                  <text x="275" y="113" textAnchor="middle" fill="var(--data)" fontSize="13" fontWeight="700">Data RAM</text>
                  <line x1="110" y1="58" x2="210" y2="42" stroke="var(--gold)" strokeWidth="4" />
                  <line x1="110" y1="92" x2="210" y2="108" stroke="var(--data)" strokeWidth="4" />
                </>
              ) : (
                <>
                  <rect x="210" y="42" width="130" height="66" rx="10" fill="var(--panel2)" stroke="var(--data)" strokeWidth="2.5" />
                  <text x="275" y="72" textAnchor="middle" fill="var(--data)" fontSize="13" fontWeight="700">
                    {archKind === 'embedded' ? 'Controller Mem' : 'Shared RAM'}
                  </text>
                  <text x="275" y="92" textAnchor="middle" fill="var(--muted)" fontSize="11">Code + Data</text>
                  <line x1="110" y1="54" x2="210" y2="54" stroke="var(--gold)" strokeWidth="3" />
                  <line x1="110" y1="75" x2="210" y2="75" stroke="var(--ember)" strokeWidth="3" />
                  <line x1="110" y1="96" x2="210" y2="96" stroke="var(--good)" strokeWidth="3" />
                </>
              )}
            </svg>
          </div>
          <div className="ml-controls">
            <div className="gcl-btn-row">
              <button type="button" className="btn ghost" aria-pressed={archKind === 'von-neumann'} onClick={() => setArchKind('von-neumann')}>Von Neumann</button>
              <button type="button" className="btn ghost" aria-pressed={archKind === 'harvard'} onClick={() => setArchKind('harvard')}>Harvard</button>
              <button type="button" className="btn ghost" aria-pressed={archKind === 'embedded'} onClick={() => setArchKind('embedded')}>Embedded</button>
            </div>
            <div className="ml-result" role="status">
              <small>Selected architecture</small>
              <strong>{archKind.replace('-', ' ').toUpperCase()}</strong>
            </div>
            <p>{archInfo}</p>
          </div>
        </div>
      );
    }

    const active = phases[cycleStep];
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-step-strip">
            {phases.map((p, i) => (
              <button
                key={p.title}
                type="button"
                className={`gcl-step-card${cycleStep === i ? ' is-active' : ''}`}
                aria-pressed={cycleStep === i}
                onClick={() => setCycleStep(i)}
              >
                <strong>{p.title}</strong>
                <small>{p.bus}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="ml-controls">
          <button type="button" className="btn" onClick={() => setCycleStep((cycleStep + 1) % phases.length)}>
            Advance clock tick →
          </button>
          <div className="ml-result" role="status">
            <small>{active.bus}</small>
            <strong>{active.title}</strong>
          </div>
          <p>{active.detail}</p>
        </div>
      </div>
    );
  }

  if (mode === 'hardware-roles') {
    const details = {
      input: { role: 'Input Devices', examples: 'Keyboard, mouse, scanner, microphone', action: 'Converts human/physical actions into binary signals.' },
      processing: { role: 'Processing Devices', examples: 'CPU (CU + ALU), GPU', action: 'Executes instructions and transforms input data into results.' },
      output: { role: 'Output Devices', examples: 'Monitor, printer, speakers, projector', action: 'Presents processed results in human-readable form.' },
      storage: { role: 'Storage Devices', examples: 'SSD, HDD, USB flash drive', action: 'Retains files and software non-volatilely after shutdown.' },
      comm: { role: 'Communication Devices', examples: 'NIC, Wi-Fi adapter, router, modem', action: 'Transmits and receives packets across networks.' }
    }[hwRole];
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-btn-row">
            {(['input', 'processing', 'output', 'storage', 'comm'] as const).map(k => (
              <button key={k} type="button" className="btn ghost" aria-pressed={hwRole === k} onClick={() => setHwRole(k)}>
                {k === 'comm' ? 'Communication' : k[0].toUpperCase() + k.slice(1)}
              </button>
            ))}
          </div>
          <div className="ml-result" role="status">
            <small>{details.examples}</small>
            <strong>{details.role}</strong>
          </div>
        </div>
        <div className="ml-controls">
          <p>{details.action}</p>
          <p>{focus === 'components' ? 'Data travels from Input → Bus → CPU ↔ RAM/Storage → Output.' : 'Classifying devices helps troubleshoot lab setups quickly.'}</p>
        </div>
      </div>
    );
  }

  if (mode === 'software-os') {
    if (focus === 'install') {
      const steps = [
        '1. Check minimum CPU, RAM and free disk space requirements',
        '2. Back up personal files before creating or formatting partitions',
        '3. Copy core OS kernel and system files onto the target drive',
        '4. Install device drivers for display, audio and network cards',
        '5. Create user accounts, enable updates and test peripherals'
      ];
      return (
        <div className="ml-grid">
          <div className="ml-stage">
            <div className="gcl-list">
              {steps.map((s, idx) => (
                <div key={s} className={`gcl-list-item${idx === installStep ? ' is-active' : ''}`}>
                  <strong>{s}</strong>
                </div>
              ))}
            </div>
          </div>
          <div className="ml-controls">
            <div className="gcl-btn-row">
              <button type="button" className="btn" onClick={() => setInstallStep((installStep + 1) % steps.length)}>Next setup phase</button>
              <button type="button" className="btn ghost" onClick={() => setInstallStep(0)}>Restart</button>
            </div>
            <div className="ml-result" role="status">
              <small>Phase {installStep + 1} of {steps.length}</small>
              <strong>{steps[installStep]}</strong>
            </div>
          </div>
        </div>
      );
    }

    if (focus === 'utilities') {
      const utilInfo = {
        antivirus: 'Scans memory and downloads to quarantine malicious signatures.',
        cleanup: 'Clears temporary caches and junk logs to reclaim free disk space.',
        compress: 'Shrinks folders (ZIP) so coursework uploads faster with less bandwidth.',
        backup: 'Creates an external/cloud copy to recover files after drive failure.'
      }[utilityTask];
      return (
        <div className="ml-grid">
          <div className="ml-stage">
            <div className="gcl-btn-row">
              <button type="button" className="btn ghost" aria-pressed={utilityTask === 'antivirus'} onClick={() => setUtilityTask('antivirus')}>Antivirus</button>
              <button type="button" className="btn ghost" aria-pressed={utilityTask === 'cleanup'} onClick={() => setUtilityTask('cleanup')}>Disk Cleanup</button>
              <button type="button" className="btn ghost" aria-pressed={utilityTask === 'compress'} onClick={() => setUtilityTask('compress')}>File Compression</button>
              <button type="button" className="btn ghost" aria-pressed={utilityTask === 'backup'} onClick={() => setUtilityTask('backup')}>Backup Tool</button>
            </div>
          </div>
          <div className="ml-controls">
            <div className="ml-result" role="status">
              <small>Utility software action</small>
              <strong>{utilityTask.toUpperCase()}</strong>
            </div>
            <p>{utilInfo}</p>
          </div>
        </div>
      );
    }

    if (focus === 'manage') {
      return (
        <div className="ml-grid">
          <div className="ml-stage">
            <div className="ml-result" role="status">
              <small>Active OS posture</small>
              <strong>
                {adminMode === 'standard' ? 'Standard Account (Least Privilege)' : 'Administrator Account (Elevated)'} ·{' '}
                {osPatchOn ? 'Security Patches Current' : 'Updates Deferred (At Risk)'}
              </strong>
            </div>
          </div>
          <div className="ml-controls">
            <div className="gcl-btn-row">
              <button type="button" className="btn ghost" aria-pressed={adminMode === 'standard'} onClick={() => setAdminMode('standard')}>Standard User</button>
              <button type="button" className="btn ghost" aria-pressed={adminMode === 'admin'} onClick={() => setAdminMode('admin')}>Administrator</button>
            </div>
            <label className="ml-check">
              <input type="checkbox" checked={osPatchOn} onChange={e => setOsPatchOn(e.target.checked)} />
              <span>Automatic OS security updates enabled</span>
            </label>
          </div>
        </div>
      );
    }

    const layerInfo = {
      app: { title: 'Application Software', ex: 'Word processor, browser, spreadsheet, educational apps', role: 'Helps end users finish specific everyday tasks.' },
      prog: { title: 'Programming Software', ex: 'Python IDLE, VS Code, compilers, debuggers', role: 'Helps developers write, translate and debug code.' },
      system: { title: 'System Software (OS + Utilities)', ex: 'Linux, Windows, macOS, device drivers', role: 'Controls hardware, allocates RAM and enforces security.' },
      hw: { title: 'Physical Hardware', ex: 'CPU, RAM, SSD, keyboard, screen', role: 'Electronic components executing binary machine instructions.' }
    }[layer];
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-list">
            {(['app', 'prog', 'system', 'hw'] as const).map(k => (
              <button key={k} type="button" className={`gcl-list-item${layer === k ? ' is-active' : ''}`} onClick={() => setLayer(k)}>
                <strong>{k === 'app' ? 'Application Software' : k === 'prog' ? 'Programming Software' : k === 'system' ? 'System Software (OS)' : 'Hardware'}</strong>
              </button>
            ))}
          </div>
        </div>
        <div className="ml-controls">
          <div className="ml-result" role="status">
            <small>{layerInfo.ex}</small>
            <strong>{layerInfo.title}</strong>
          </div>
          <p>{layerInfo.role}</p>
        </div>
      </div>
    );
  }

  if (mode === 'main-memory') {
    const usedGb = ramOpenApps * 2;
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="ml-factor-grid">
            <div>
              <b>{powerOn ? `${usedGb} GB active` : '0 GB (Wiped!)'}</b>
              <span>RAM (Volatile · R/W)</span>
            </div>
            <div>
              <b>BIOS / Boot Firmware</b>
              <span>ROM (Non-volatile · Read-Only)</span>
            </div>
          </div>
        </div>
        <div className="ml-controls">
          <label className="ml-control">
            <span>Open applications</span>
            <b className="tabular-nums">{ramOpenApps} apps ({usedGb} GB)</b>
            <input type="range" min={1} max={6} value={ramOpenApps} onChange={e => setRamOpenApps(Number(e.target.value))} />
          </label>
          <button type="button" className="btn ghost" onClick={() => setPowerOn(p => !p)}>
            {powerOn ? 'Simulate power cut' : 'Restore power'}
          </button>
          <div className="ml-result" role="status">
            <small>Memory state</small>
            <strong>{powerOn ? 'Power ON: RAM holds running apps; ROM ready for boot.' : 'Power OFF: Unsaved RAM data cleared; ROM firmware intact.'}</strong>
          </div>
        </div>
      </div>
    );
  }

  // mass-storage
  const media = {
    hdd: { label: 'Magnetic HDD', speed: '120 MB/s', cap: '1 TB – 12 TB', note: 'Spinning magnetic platters; affordable archival capacity, sensitive to drops.' },
    ssd: { label: 'Solid-State Drive (SSD)', speed: '3 500 MB/s', cap: '256 GB – 4 TB', note: 'NAND flash chips; silent, shock-resistant and ultra-fast boot/load times.' },
    optical: { label: 'Optical Disc (DVD/Blu-ray)', speed: '15 MB/s', cap: '4.7 GB – 50 GB', note: 'Laser pits on polycarbonate disc; useful for read-only software distribution.' }
  }[storageKind];
  const recommended = storageNeed === 'fast' ? 'SSD' : storageNeed === 'archive' ? 'HDD / Cloud backup' : 'USB Flash / Portable SSD';
  return (
    <div className="ml-grid">
      <div className="ml-stage">
        <div className="gcl-btn-row">
          <button type="button" className="btn ghost" aria-pressed={storageKind === 'hdd'} onClick={() => setStorageKind('hdd')}>Magnetic HDD</button>
          <button type="button" className="btn ghost" aria-pressed={storageKind === 'ssd'} onClick={() => setStorageKind('ssd')}>Flash SSD</button>
          <button type="button" className="btn ghost" aria-pressed={storageKind === 'optical'} onClick={() => setStorageKind('optical')}>Optical Disc</button>
        </div>
        <div className="ml-result" role="status">
          <small>{media.cap} · ~{media.speed}</small>
          <strong>{media.label}</strong>
        </div>
        <p>{media.note}</p>
      </div>
      <div className="ml-controls">
        <label className="ml-control">
          <span>Match a school workload</span>
          <select value={storageNeed} onChange={e => setStorageNeed(e.target.value as typeof storageNeed)}>
            <option value="fast">Fast OS boot & video editing</option>
            <option value="archive">Low-cost multi-terabyte school archive</option>
            <option value="portable">Carry project files between labs</option>
          </select>
        </label>
        <div className="ml-result">
          <small>Recommended medium</small>
          <strong>{recommended}</strong>
        </div>
      </div>
    </div>
  );
};
