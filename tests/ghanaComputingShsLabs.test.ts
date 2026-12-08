import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ARCS, MISSIONS } from '../src/data/gameData';
import { GhanaShsComputingLab } from '../src/components/GhanaShsComputingLab';
import { ALL_GHANA_SHS_COMPUTING_LAB_IDS } from '../src/components/ghanaComputingLabs/ghanaShsComputingConfig';

const COMPUTING_SUBJECTS = new Set(['ghcomputing', 'ghcomputing2', 'ghcomputing3']);
const ITALIAN_OR_BANNED = /\b(della|delle|degli|sono|questo|questa|numeri|perch[eé]|anche|risposta|quindi|uguale|demon|glitch)\b/i;

const shsComputingMissions = MISSIONS.filter(mission =>
  COMPUTING_SUBJECTS.has(String(ARCS[mission.arc]?.subject))
);

assert.equal(shsComputingMissions.length, 52, 'Expected 52 Ghana SHS 1-3 Computing missions (15 + 15 + 22)');
assert.equal(ALL_GHANA_SHS_COMPUTING_LAB_IDS.length, 52, 'Expected 52 Ghana SHS Computing lab specs');

const missionIds = new Set(shsComputingMissions.map(m => m.id));
for (const id of ALL_GHANA_SHS_COMPUTING_LAB_IDS) {
  assert.ok(missionIds.has(id), `Config ID ${id} corresponds to a registered SHS Computing mission`);
}

for (const mission of shsComputingMissions) {
  assert.ok(mission.scenes.length >= 2, `${mission.id} has scene 1 for interactive lab`);
  assert.ok(!mission.scenes[1].type, `${mission.id} scene 1 does not conflict with a mini-game type`);

  const html = renderToStaticMarkup(React.createElement(GhanaShsComputingLab, { missionId: mission.id }));
  assert.ok(
    html.includes('data-testid="ghana-shs-computing-lab"'),
    `${mission.id} renders GhanaShsComputingLab`
  );
  assert.ok(!/\b(undefined|NaN)\b/.test(html), `${mission.id} lab renders without undefined or NaN`);

  const plainText = html.replace(/<[^>]+>/g, ' ');
  assert.ok(
    !ITALIAN_OR_BANNED.test(plainText),
    `${mission.id} lab uses English-only Sankofa-safe wording: ${plainText.slice(0, 160)}`
  );
}

console.log(`ghanaComputingShsLabs.test.ts ok! Verified all ${shsComputingMissions.length} Ghana SHS Computing interactive labs.`);
