import React, { useState } from 'react';
import type { GhanaShsComputingMode } from './ghanaShsComputingConfig';

export const GhanaNetCyberLab: React.FC<{ mode: GhanaShsComputingMode; focus?: string }> = ({ mode, focus }) => {
  // networks-scope
  const [netScope, setNetScope] = useState<'LAN' | 'CAN' | 'MAN' | 'WAN'>('LAN');
  const [packetHop, setPacketHop] = useState(0);

  // topologies
  const [topology, setTopology] = useState<'star' | 'bus' | 'ring' | 'mesh'>('star');
  const [faultKind, setFaultKind] = useState<'none' | 'one-spoke' | 'hub-core'>('none');

  // media-config
  const [medium, setMedium] = useState<'cat6' | 'coax' | 'fibre' | 'wifi'>('fibre');
  const [fileMb, setFileMb] = useState(500);
  const [dhcpOn, setDhcpOn] = useState(true);
  const [wpa3On, setWpa3On] = useState(true);

  // databases
  const [selectedStudentId, setSelectedStudentId] = useState('ST-101');
  const [fkAttempt, setFkAttempt] = useState<'valid' | 'orphan'>('valid');

  // cyber-security
  const [use2FA, setUse2FA] = useState(true);
  const [useHttps, setUseHttps] = useState(true);
  const [useUpdates, setUseUpdates] = useState(false);
  const [useBackup, setUseBackup] = useState(true);
  const [ciaGoal, setCiaGoal] = useState<'confidentiality' | 'integrity' | 'availability' | 'aaa'>('confidentiality');

  // phishing
  const [emailChoice, setEmailChoice] = useState<'inspect' | 'click' | 'report'>('inspect');

  if (mode === 'networks-scope') {
    const scopeInfo = {
      LAN: { reach: 'Single classroom / ICT lab', owner: 'Local school', speed: '1 Gbps Ethernet / Wi-Fi' },
      CAN: { reach: 'Multiple buildings across one campus', owner: 'School or university', speed: '1–10 Gbps fibre backbone' },
      MAN: { reach: 'Town or metropolitan district', owner: 'City ISP / telecom', speed: 'Metro fibre links' },
      WAN: { reach: 'Across regions & countries (Internet)', owner: 'Global telecom carriers', speed: 'Subsea & satellite links' }
    }[netScope];
    const hops = ['Source PC', 'Switch', 'Router Gateway', 'ISP / Destination'];

    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-btn-row">
            {(['LAN', 'CAN', 'MAN', 'WAN'] as const).map(s => (
              <button key={s} type="button" className="btn ghost" aria-pressed={netScope === s} onClick={() => setNetScope(s)}>
                {s}
              </button>
            ))}
          </div>
          <div className="gcl-step-strip">
            {hops.map((h, i) => (
              <div key={h} className={`gcl-step-card${packetHop === i ? ' is-active' : ''}`}>
                <strong>{h}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="ml-controls">
          <button type="button" className="btn" onClick={() => setPacketHop((packetHop + 1) % hops.length)}>
            Trace packet hop →
          </button>
          <div className="ml-result" role="status">
            <small>{scopeInfo.reach} · {scopeInfo.speed}</small>
            <strong>{netScope} · Packet at {hops[packetHop]}</strong>
          </div>
          <p>{focus === 'compare-two' ? 'Compare local LAN switches against scalable multi-campus WAN gateways.' : `Managed by: ${scopeInfo.owner}`}</p>
        </div>
      </div>
    );
  }

  if (mode === 'topologies') {
    const info = {
      star: {
        cables: '4 cables to central switch',
        oneSpoke: '1 PC offline; all other computers keep communicating.',
        hubCore: 'Central switch failed → entire LAN down until replaced.'
      },
      bus: {
        cables: '1 shared backbone cable',
        oneSpoke: 'Dropping 1 tap keeps neighbours online if terminators hold.',
        hubCore: 'Backbone break → signal reflection halts the entire bus!'
      },
      ring: {
        cables: '4 unidirectional ring links',
        oneSpoke: 'One broken cable breaks the single ring loop!',
        hubCore: 'Token stops circulating until ring loop heals.'
      },
      mesh: {
        cables: '6 full point-to-point links',
        oneSpoke: 'Alternative path routes traffic around the broken cable!',
        hubCore: 'Even multiple failures route around surviving links (highest cost).'
      }
    }[topology];

    const statusMsg = faultKind === 'none'
      ? `Healthy ${topology.toUpperCase()} (${info.cables})`
      : faultKind === 'one-spoke'
        ? info.oneSpoke
        : info.hubCore;

    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-btn-row">
            {(['star', 'bus', 'ring', 'mesh'] as const).map(t => (
              <button key={t} type="button" className="btn ghost" aria-pressed={topology === t} onClick={() => setTopology(t)}>
                {t[0].toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div className="ml-result" role="status">
            <small>{faultKind === 'none' ? 'Normal operation' : 'Fault simulation active'}</small>
            <strong>{statusMsg}</strong>
          </div>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={faultKind === 'none'} onClick={() => setFaultKind('none')}>Healthy Network</button>
            <button type="button" className="btn ghost" aria-pressed={faultKind === 'one-spoke'} onClick={() => setFaultKind('one-spoke')}>Break Single Link</button>
            <button type="button" className="btn ghost" aria-pressed={faultKind === 'hub-core'} onClick={() => setFaultKind('hub-core')}>Core / Backbone Fault</button>
          </div>
          <p>{focus === 'faults' ? 'Compare resilience against cable cost across topologies.' : 'Switch topologies to inspect redundancy and cabling complexity.'}</p>
        </div>
      </div>
    );
  }

  if (mode === 'media-config') {
    const mediaSpec = {
      fibre: { label: 'Fibre Optic', mbps: 1000, range: 'Several km · Immune to EMI' },
      cat6: { label: 'Cat6 Twisted Pair', mbps: 500, range: '100 m · Copper Ethernet' },
      wifi: { label: 'Wi-Fi 6 Wireless', mbps: 250, range: '30–60 m · Shared radio waves' },
      coax: { label: 'Coaxial Cable', mbps: 100, range: '500 m · Shielded copper' }
    }[medium];
    const seconds = ((fileMb * 8) / mediaSpec.mbps).toFixed(1);
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-btn-row">
            {(['fibre', 'cat6', 'wifi', 'coax'] as const).map(m => (
              <button key={m} type="button" className="btn ghost" aria-pressed={medium === m} onClick={() => setMedium(m)}>
                {m === 'cat6' ? 'Cat6 Copper' : m === 'wifi' ? 'Wi-Fi' : m === 'coax' ? 'Coaxial' : 'Fibre Optic'}
              </button>
            ))}
          </div>
          <div className="ml-result" role="status">
            <small>{mediaSpec.range} · {mediaSpec.mbps} Mbps</small>
            <strong>Transfer {fileMb} MB in {seconds} s</strong>
          </div>
        </div>
        <div className="ml-controls">
          <label className="ml-control">
            <span>File size <b className="tabular-nums">{fileMb} MB</b></span>
            <input type="range" min={50} max={2000} step={50} value={fileMb} onChange={e => setFileMb(Number(e.target.value))} />
          </label>
          <label className="ml-check">
            <input type="checkbox" checked={dhcpOn} onChange={e => setDhcpOn(e.target.checked)} />
            <span>Router DHCP auto-assigns IP, Gateway &amp; DNS</span>
          </label>
          <label className="ml-check">
            <input type="checkbox" checked={wpa3On} onChange={e => setWpa3On(e.target.checked)} />
            <span>WPA3 Wi-Fi encryption active</span>
          </label>
          <p>{dhcpOn ? 'Gateway 192.168.1.1 + DNS 1.1.1.1 assigned automatically.' : 'Static IP required manually on each workstation.'}</p>
        </div>
      </div>
    );
  }

  if (mode === 'databases') {
    const students = [
      { id: 'ST-101', name: 'Abena Mensah', form: 'SHS 2 Science' },
      { id: 'ST-102', name: 'Kwaku Boateng', form: 'SHS 2 Arts' },
      { id: 'ST-103', name: 'Efua Osei', form: 'SHS 2 Computing' }
    ];
    const loans = [
      { loanId: 'LN-1', studentId: 'ST-101', book: 'Algorithms Intro' },
      { loanId: 'LN-2', studentId: 'ST-103', book: 'SQL Foundations' },
      { loanId: 'LN-3', studentId: 'ST-101', book: 'Python Practice' }
    ].filter(l => l.studentId === selectedStudentId);

    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <table className="gcl-table" aria-label="Students relational table">
            <thead>
              <tr><th>StudentID (PK)</th><th>Name</th><th>Class</th></tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id} className={s.id === selectedStudentId ? 'is-active' : ''}>
                  <td><button type="button" className="btn ghost" onClick={() => setSelectedStudentId(s.id)}>{s.id}</button></td>
                  <td>{s.name}</td>
                  <td>{s.form}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="ml-result" role="status">
            <small>JOIN Loans ON Students.StudentID = Loans.StudentID</small>
            <strong>
              {loans.length ? loans.map(l => `${l.loanId}: ${l.book}`).join(' · ') : `No current loans for ${selectedStudentId}`}
            </strong>
          </div>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={fkAttempt === 'valid'} onClick={() => setFkAttempt('valid')}>
              Insert FK: ST-102 (Exists)
            </button>
            <button type="button" className="btn ghost" aria-pressed={fkAttempt === 'orphan'} onClick={() => setFkAttempt('orphan')}>
              Insert FK: ST-999 (Missing)
            </button>
          </div>
          <div className="ml-result">
            <small>Referential Integrity Check</small>
            <strong>
              {fkAttempt === 'valid'
                ? 'ACCEPTED: ST-102 exists in Students Primary Key column.'
                : 'REJECTED: ST-999 violates Foreign Key constraint!'}
            </strong>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'phishing') {
    const feedback = {
      inspect: 'Clue: Sender is "alerts@acc0unt-verify.example" using urgency ("Account closes in 2 hours!").',
      click: 'High Risk! Clicking look-alike links exposes your password and session cookies.',
      report: 'Safe Action! Verify directly via the official school portal and report the phishing mail.'
    }[emailChoice];
    return (
      <div className="ml-grid">
        <div className="ml-stage">
          <div className="gcl-mail-card">
            <small>From: alerts@acc0unt-verify.example</small>
            <strong>Subject: URGENT: Confirm Portal Password Within 2 Hours</strong>
            <p>Dear Learner, click http://school-portal-login.example/verify or lose access.</p>
          </div>
        </div>
        <div className="ml-controls">
          <div className="gcl-btn-row">
            <button type="button" className="btn ghost" aria-pressed={emailChoice === 'inspect'} onClick={() => setEmailChoice('inspect')}>Inspect Clues</button>
            <button type="button" className="btn ghost" aria-pressed={emailChoice === 'click'} onClick={() => setEmailChoice('click')}>Click Link</button>
            <button type="button" className="btn" aria-pressed={emailChoice === 'report'} onClick={() => setEmailChoice('report')}>Report &amp; Verify Safely</button>
          </div>
          <div className="ml-result" role="status">
            <small>Security assessment</small>
            <strong>{feedback}</strong>
          </div>
        </div>
      </div>
    );
  }

  // cyber-security
  const protections = [use2FA, useHttps, useUpdates, useBackup].filter(Boolean).length;
  const ciaText = {
    confidentiality: 'Confidentiality keeps secrets encrypted so unauthorized users cannot read them.',
    integrity: 'Integrity uses hashes and signatures so records cannot be silently altered.',
    availability: 'Availability keeps systems online using backups and DoS mitigation.',
    aaa: 'Authentication proves identity · Authorization grants permissions · Auditing logs actions.'
  }[ciaGoal];

  return (
    <div className="ml-grid">
      <div className="ml-stage">
        <div className="gcl-btn-row">
          <button type="button" className="btn ghost" aria-pressed={ciaGoal === 'confidentiality'} onClick={() => setCiaGoal('confidentiality')}>Confidentiality</button>
          <button type="button" className="btn ghost" aria-pressed={ciaGoal === 'integrity'} onClick={() => setCiaGoal('integrity')}>Integrity</button>
          <button type="button" className="btn ghost" aria-pressed={ciaGoal === 'availability'} onClick={() => setCiaGoal('availability')}>Availability</button>
          <button type="button" className="btn ghost" aria-pressed={ciaGoal === 'aaa'} onClick={() => setCiaGoal('aaa')}>AAA Controls</button>
        </div>
        <p>{ciaText}</p>
        <div className="ml-result" role="status">
          <small>Defence readiness score</small>
          <strong>{protections} / 4 safeguards enabled ({protections >= 3 ? 'Strong Posture' : 'Needs Hardening'})</strong>
        </div>
      </div>
      <div className="ml-controls">
        <label className="ml-check"><input type="checkbox" checked={use2FA} onChange={e => setUse2FA(e.target.checked)} /><span>Two-Factor Authentication (2FA)</span></label>
        <label className="ml-check"><input type="checkbox" checked={useHttps} onChange={e => setUseHttps(e.target.checked)} /><span>HTTPS / TLS Encryption</span></label>
        <label className="ml-check"><input type="checkbox" checked={useUpdates} onChange={e => setUseUpdates(e.target.checked)} /><span>OS &amp; Anti-malware Updates</span></label>
        <label className="ml-check"><input type="checkbox" checked={useBackup} onChange={e => setUseBackup(e.target.checked)} /><span>Encrypted Offline Backup</span></label>
      </div>
    </div>
  );
};
