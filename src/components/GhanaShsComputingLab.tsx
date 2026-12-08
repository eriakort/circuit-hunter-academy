import React from 'react';
import { getGhanaShsComputingSpec } from './ghanaComputingLabs/ghanaShsComputingConfig';
import { GhanaArchMemoryLab } from './ghanaComputingLabs/GhanaArchMemoryLab';
import { GhanaLogicCodeLab } from './ghanaComputingLabs/GhanaLogicCodeLab';
import { GhanaNetCyberLab } from './ghanaComputingLabs/GhanaNetCyberLab';
import { GhanaWebAiLab } from './ghanaComputingLabs/GhanaWebAiLab';

export const GhanaShsComputingLab: React.FC<{ missionId: string }> = ({ missionId }) => {
  const spec = getGhanaShsComputingSpec(missionId);
  if (!spec) return null;

  return (
    <section
      className="math-lab"
      data-testid="ghana-shs-computing-lab"
      aria-label={spec.title}
    >
      <header className="ml-heading">
        <span className="ml-kicker">GHANA COMPUTING LAB · INTERACTIVE EXPLORER</span>
        <h3>{spec.title}</h3>
        <p>{spec.subtitle}</p>
      </header>

      {spec.family === 'arch' && <GhanaArchMemoryLab mode={spec.mode} focus={spec.focus} />}
      {spec.family === 'logic' && <GhanaLogicCodeLab mode={spec.mode} focus={spec.focus} />}
      {spec.family === 'network' && <GhanaNetCyberLab mode={spec.mode} focus={spec.focus} />}
      {spec.family === 'webai' && <GhanaWebAiLab mode={spec.mode} focus={spec.focus} />}

      <p className="ml-footnote">{spec.note}</p>
    </section>
  );
};
