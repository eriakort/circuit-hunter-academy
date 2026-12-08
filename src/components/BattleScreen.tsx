import React, { useState, useEffect, useMemo } from 'react';
import { useGame } from '../context/GameContext';
import { QuizQuestion, Mission } from '../types';
import { MISSIONS } from '../data/gameData';
import { L, Lv, demonSVG, HEART, shuffle, U, T } from '../helpers';
import { speakItalian, startListening, isSpeechRecognitionAvailable, scorePronunciation } from '../speech/speechEngine';

export const BattleScreen: React.FC = () => {
  const {
    state,
    curriculumProfile,
    currentMission,
    battleContext,
    clearMission,
    goToView,
    openMission,
    currentMissionIndex,
    allCleared
  } = useGame();

  const { lang, cleared } = state;
  const isGhana = curriculumProfile.activeCurriculumId === 'ghana-nacca';
  const isDojo = battleContext?.isDojo || false;

  // Keep the synthetic Dojo mission stable across battle-state renders.
  // Recreating this object on every render retriggered the battle initializer
  // effect after every answer, immediately resetting answered/feedback state.
  const activeMission: Mission = useMemo(
    () => isDojo
      ? ({
          id: 'dojo',
          arc: 0,
          sec: '',
          pages: '',
          hue: 220,
          horns: 1,
          eyes: 1,
          title: ['Training Hall', "Sala d'allenamento"],
          topic: ['Mixed review', 'Ripasso misto'],
          demon: ['Training Dummy', "Manichino d'allenamento"],
          tech: ['Training', 'Allenamento'],
          scenes: [],
          quiz: battleContext?.customQuestions || []
        } as unknown as Mission)
      : currentMission,
    [isDojo, battleContext?.customQuestions, currentMission]
  );

  // Battle state
  const [queue, setQueue] = useState<QuizQuestion[]>([]);
  const [hp, setHp] = useState(0);
  const [maxHp, setMaxHp] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [currentQ, setCurrentQ] = useState<QuizQuestion | null>(null);
  const [options, setOptions] = useState<number[]>([]);
  const [answered, setAnswered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [correctIndex, setCorrectIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean; correctAnswerIndex: number } | null>(null);
  const [shout, setShout] = useState<{ combo: number; lvl: number } | null>(null);
  const [demonHit, setDemonHit] = useState(false);
  const [arenaOuch, setArenaOuch] = useState(false);
  const [battleFinished, setBattleFinished] = useState<'win' | 'lose' | null>(null);
  // Captured before clearMission() runs, so the victory screen still knows this was the first clear.
  const [firstClear, setFirstClear] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [speechStopFn, setSpeechStopFn] = useState<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (speechStopFn) speechStopFn();
    };
  }, [speechStopFn]);

  const handleVoiceCast = () => {
    if (answered || !currentQ) return;
    if (!isSpeechRecognitionAvailable()) {
      alert(L(['Speech recognition is not supported in this browser.', 'Il riconoscimento vocale non è supportato in questo browser.'], lang));
      return;
    }

    if (isListening && speechStopFn) {
      speechStopFn();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setVoiceTranscript('');

    const stop = startListening({
      lang: 'it-IT',
      onResult: (transcript, isFinal) => {
        setVoiceTranscript(transcript);
        if (isFinal) {
          setIsListening(false);
          let bestMatchIdx = -1;
          let bestScore = 0;
          options.forEach((optIdx, displayIdx) => {
            const rawOpt = currentQ.a[optIdx];
            const optItalian = L(rawOpt, 'it');
            const res = scorePronunciation(transcript, optItalian);
            if (res.score > bestScore) {
              bestScore = res.score;
              bestMatchIdx = displayIdx;
            }
          });

          if (bestMatchIdx >= 0 && bestScore >= 50) {
            handleSelectOption(bestMatchIdx);
          }
        }
      },
      onError: () => setIsListening(false),
      onEnd: () => setIsListening(false)
    });

    setSpeechStopFn(() => stop);
  };

  // Initialize battle queue
  useEffect(() => {
    const rawQuestions = isDojo
      ? battleContext?.customQuestions || []
      : activeMission.quiz || [];
    const shuffled = shuffle(rawQuestions.slice());
    const initialQueue = isDojo ? shuffled.slice(0, 8) : shuffled;

    setQueue(initialQueue);
    setHp(initialQueue.length);
    setMaxHp(initialQueue.length);
    setHearts(3);
    setCombo(0);
    setBestCombo(0);
    setBattleFinished(null);

    if (initialQueue.length > 0) {
      loadQuestion(initialQueue[0]);
    }
  }, [activeMission, isDojo, battleContext]);

  const loadQuestion = (q: QuizQuestion) => {
    setCurrentQ(q);
    setAnswered(false);
    setSelectedIndex(null);
    setCorrectIndex(null);
    setFeedback(null);
    setShout(null);
    setDemonHit(false);
    setArenaOuch(false);

    // Shuffle options: the correct answer is always index 0 in q.a
    // Keep shuffled answer indexes, not translated strings, so a language switch
    // immediately re-renders every choice in the newly selected language.
    const shuffledIndexes = shuffle(q.a.map((_, index) => index));
    setOptions(shuffledIndexes);
    setCorrectIndex(shuffledIndexes.indexOf(0));
  };

  const handleSelectOption = (idx: number) => {
    if (answered || !currentQ) return;
    setAnswered(true);
    setSelectedIndex(idx);

    const isCorrect = idx === correctIndex;
    const correctAnswerIndex = options[correctIndex!];

    if (isCorrect) {
      const newCombo = combo + 1;
      const newBest = Math.max(bestCombo, newCombo);
      setCombo(newCombo);
      setBestCombo(newBest);
      setHp(h => Math.max(0, h - 1));
      setDemonHit(true);
      const lvl = newCombo >= 5 ? 3 : newCombo >= 3 ? 2 : 1;
      setShout({ combo: newCombo, lvl });
      setFeedback({ correct: true, correctAnswerIndex });
    } else {
      setCombo(0);
      setHearts(h => Math.max(0, h - 1));
      setArenaOuch(true);

      // Move missed question to back of queue.
      setQueue(prev => {
        const nextQ = [...prev];
        const missed = nextQ.shift();
        if (missed) nextQ.push(missed);
        return nextQ;
      });
      setFeedback({ correct: false, correctAnswerIndex });
    }
  };

  const handleNextStep = () => {
    if (!currentQ) return;

    if (selectedIndex === correctIndex) {
      const nextHp = hp; // Already decremented
      if (nextHp === 0) {
        handleWin();
        return;
      }

      // Remove current question from queue and load next
      const nextQueue = queue.slice(1);
      setQueue(nextQueue);
      if (nextQueue.length > 0) {
        loadQuestion(nextQueue[0]);
      }
    } else {
      if (hearts === 0) {
        handleLose();
        return;
      }
      // Load top question in updated queue
      if (queue.length > 0) {
        loadQuestion(queue[0]);
      }
    }
  };

  const handleWin = () => {
    setBattleFinished('win');
    if (isDojo) return;

    setFirstClear(!cleared[activeMission.id]);
    const flawless = hearts === 3;
    const gained = 50 + (flawless ? 25 : 0);
    clearMission(activeMission.id, flawless, gained);
  };

  const handleLose = () => {
    setBattleFinished('lose');
  };

  // Render Defeat View
  if (battleFinished === 'lose') {
    return (
      <div className="card result">
        <div style={{ width: 'min(180px, 50%)', margin: '0 auto' }}>
          <div
            dangerouslySetInnerHTML={{
              __html: demonSVG(activeMission.hue, activeMission.horns, activeMission.eyes, 'dia')
            }}
          />
        </div>
        <h2>{isGhana ? 'Challenge incomplete' : L(['The demon escaped', 'Il demone è fuggito'], lang)}</h2>
        <p className="muted" style={{ maxWidth: '52ch', margin: '0 auto' }}>
          {isGhana
            ? 'Your focus ran out, and every question you missed was explained so you are ready now. Try again, or review the lesson first.'
            : L(
                [
                  "Your spirit ran out. Every hunter retreats sometimes, and every question you missed was explained, so you're stronger now. Try again, or review the lesson first.",
                  'Il tuo spirito si è esaurito. Ogni cacciatrice a volte si ritira, e ogni domanda sbagliata è stata spiegata: ora sei più forte. Riprova, oppure ripassa prima la lezione.'
                ],
                lang
              )}
        </p>
        <div className="row" style={{ justifyContent: 'center', marginTop: '16px' }}>
          <button
            className="btn"
            id="again"
            onClick={() => {
              if (isDojo) {
                // Restart dojo
                const shuffled = shuffle(activeMission.quiz.slice()).slice(0, 8);
                setQueue(shuffled);
                setHp(shuffled.length);
                setMaxHp(shuffled.length);
                setHearts(3);
                setCombo(0);
                setBattleFinished(null);
                loadQuestion(shuffled[0]);
              } else {
                // Restart mission battle
                const raw = activeMission.quiz.slice();
                setQueue(raw);
                setHp(raw.length);
                setMaxHp(raw.length);
                setHearts(3);
                setCombo(0);
                setBattleFinished(null);
                loadQuestion(raw[0]);
              }
            }}
          >
            {L(['Fight again', 'Combatti ancora'], lang)}
          </button>
          {!isDojo && (
            <button className="btn ghost" id="rev" onClick={() => goToView('scene')}>
              {L(['Review the lesson', 'Ripassa la lezione'], lang)}
            </button>
          )}
          <button className="btn ghost" id="map" onClick={() => goToView('map')}>
            {L(U.missions, lang)}
          </button>
        </div>
      </div>
    );
  }

  // Render Victory View
  if (battleFinished === 'win') {
    if (isDojo) {
      return (
        <div className="card result">
          <h2>{L(['Training complete', 'Allenamento completato'], lang)}</h2>
          <p>
            {L(
              [
                'Short, regular practice is how techniques stick.',
                'Allenarsi poco ma spesso è il modo per fissare le tecniche.'
              ],
              lang
            )}
          </p>
          <div className="row" style={{ justifyContent: 'center', marginTop: '16px' }}>
            <button
              className="btn"
              id="again"
              onClick={() => {
                const shuffled = shuffle(activeMission.quiz.slice()).slice(0, 8);
                setQueue(shuffled);
                setHp(shuffled.length);
                setMaxHp(shuffled.length);
                setHearts(3);
                setCombo(0);
                setBattleFinished(null);
                loadQuestion(shuffled[0]);
              }}
            >
              {L(['Train again', 'Allenati ancora'], lang)}
            </button>
            <button className="btn ghost" id="map" onClick={() => goToView('map')}>
              {L(U.missions, lang)}
            </button>
          </div>
        </div>
      );
    }

    const first = firstClear;
    const flawless = hearts === 3;
    const gained = 50 + (flawless ? 25 : 0);
    const ni = currentMissionIndex + 1;
    const nextMission = MISSIONS[ni];

    return (
      <div className="card result">
        <div className="eyebrow">{isGhana ? 'Challenge completed' : L(['Demon defeated', 'Demone sconfitto'], lang)}</div>
        <h2>
          {isGhana ? 'Knowledge quest complete!' : <>{L(activeMission.demon, lang)} {L(['is sealed!', 'è sigillato!'], lang)}</>}
        </h2>

        {flawless && (
          <div className="awaken">
            ⟐ {L(['AWAKENING', 'RISVEGLIO'], lang)} ·{' '}
            {L(['flawless chain of', 'catena perfetta di'], lang)} {bestCombo}
          </div>
        )}

        <p>{isGhana ? 'Discovery unlocked' : L(['Technique learned', 'Tecnica appresa'], lang)}</p>
        <div className="tech">{L(activeMission.tech, lang)}</div>

        <p className="muted">
          {first
            ? `+${gained} ${isGhana ? 'Wisdom points' : 'XP'}${
                flawless
                  ? L([' (including +25 flawless bonus)', ' (compreso il bonus perfezione +25)'], lang)
                  : ''
              }`
            : isGhana
              ? L(
                  [
                    'Replay complete. Wisdom points are only awarded the first time.',
                    'Replay completato. I punti Saggezza si ottengono solo la prima volta.'
                  ],
                  lang
                )
              : L(
                  [
                    'Replay complete. XP is only awarded the first time.',
                    'Replay completato. I punti XP si ottengono solo la prima volta.'
                  ],
                  lang
                )}
        </p>

        <div className="row" style={{ justifyContent: 'center', marginTop: '16px' }}>
          {allCleared() && first ? (
            <button className="btn" onClick={() => goToView('ending')}>
              {L(['See certificate', 'Vedi il diploma'], lang)}
            </button>
          ) : (
            <>
              <button className="btn" id="nx" onClick={() => openMission(ni)}>
                {L(['Next', 'Avanti'], lang)}: {L((nextMission || activeMission).title, lang)}
              </button>
              <button className="btn ghost" id="map" onClick={() => goToView('map')}>
                {L(U.missions, lang)}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // Active Battle Arena
  return (
    <div id="arena" className={`arena ${arenaOuch ? 'ouch' : ''}`}>
      <div className="foe-band">
        <div className="who-foe">
          <b>{isGhana ? L(activeMission.title, lang) : L(activeMission.demon, lang)}</b>
          <small className="muted">
            {isGhana ? 'Sankofa Challenge' : L(['Glitch Demon', 'Demone Glitch'], lang)} · {hp}/{maxHp}
          </small>
        </div>

        <div
          id="foe"
          className={`foe ${demonHit ? 'hit' : ''}`}
          dangerouslySetInnerHTML={{
            __html: demonSVG(activeMission.hue, activeMission.horns, activeMission.eyes, 'dia')
          }}
        />

        <div className="hpbar" aria-label={L(['Demon health', 'Salute del demone'], lang)}>
          {Array.from({ length: maxHp }).map((_, i) => (
            <i key={i} className={i < hp ? 'live' : ''} />
          ))}
        </div>
      </div>

      <div className="player-band">
        <div className="hearts" aria-label={L(['Player spirit', 'Spirito del giocatore'], lang)}>
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="heart"
              dangerouslySetInnerHTML={{ __html: HEART(i < hearts) }}
            />
          ))}
        </div>

        {combo >= 2 && (
          <div className="combo">
            ×{combo} {L(['CHAIN', 'CATENA'], lang)}
          </div>
        )}
      </div>

      {shout && (() => {
        const fullTech = L(activeMission.tech, lang);
        const techParts = fullTech.split('·').map(s => s.trim());
        const formName = techParts.length > 1 ? techParts[0] : '';
        const techName = techParts.length > 1 ? techParts.slice(1).join(' · ') : fullTech;
        return (
          <div className={`shout show lvl${shout.lvl}`}>
            {formName && <span className="sform">{formName}</span>}
            <span className="stech">{techName}!</span>
            {shout.combo >= 2 && (
              <span className="scombo">×{shout.combo} {L(['CHAIN', 'CATENA'], lang)}</span>
            )}
            <span className="sr-only">{L(
              shout.combo >= 5 ? ['Technique unleashed!', 'Tecnica scatenata!'] : shout.combo >= 3 ? ['Breathing in rhythm!', 'Respiro in ritmo!'] : ['Direct hit!', 'Colpo a segno!'],
              lang
            )}</span>
          </div>
        );
      })()}

      {currentQ && (
        <div className="qbox">
          <div className="qtxt" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            {/* Italian missions: the question is part of the practice, so show
                it in Italian with the learner's language beneath as support. */}
            {currentMission.id.startsWith('it_') ? (
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span>{L(currentQ.q, 'it')}</span>
                {lang !== 'it' && <span className="muted" style={{ fontSize: 13.5, fontWeight: 400 }}>{L(currentQ.q, lang)}</span>}
              </span>
            ) : (
              <span>{L(currentQ.q, lang)}</span>
            )}
            {currentMission.id.startsWith('it_') && (
              <button
                type="button"
                className="btn sm"
                onClick={() => {
                  const itText = L(currentQ.q, 'it');
                  speakItalian(itText, { rate: 0.88 });
                }}
                style={{ flexShrink: 0, padding: '4px 10px', fontSize: '13px' }}
                title={T(lang, 'Listen to question', 'Ascolta domanda')}
              >
                🔊
              </button>
            )}
          </div>

          {(currentMission.id.startsWith('it_') || state.subject === 'italian') && !answered && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(255, 209, 102, 0.08)',
              border: '1px dashed rgba(255, 209, 102, 0.3)',
              borderRadius: 10,
              padding: '8px 14px',
              margin: '10px 0'
            }}>
              <span style={{ fontSize: 13, color: '#ffd166' }}>
                🎤 {L(['Voice Cast: Speak the answer to strike!', 'Colpo Vocale: Pronuncia la risposta ad alta voce!'], lang)}
              </span>
              <button
                type="button"
                className={`btn sm ${isListening ? 'bad' : 'ghost'}`}
                onClick={handleVoiceCast}
                style={{ padding: '4px 10px', fontSize: 12 }}
              >
                {isListening ? L(['Listening... Speak now!', 'Ascolto... Parla ora!'], lang) : L(['Voice Attack', 'Attacco Vocale'], lang)}
              </button>
            </div>
          )}

          {voiceTranscript && !answered && (
            <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>
              {L(['Heard: ', 'Ascoltato: '], lang)} <i>"{voiceTranscript}"</i>
            </div>
          )}

          <div className="opts">
            {options.map((optionIndex, idx) => {
              let optClass = 'btn ghost opt';
              if (answered) {
                if (idx === correctIndex) optClass = 'btn right opt';
                else if (idx === selectedIndex) optClass = 'btn wrong opt';
              }
              const isItalianMission = currentMission.id.startsWith('it_') || state.subject === 'italian';
              return (
                <div key={idx} style={{ display: 'flex', gap: 6, alignItems: 'stretch' }}>
                  <button
                    className={optClass}
                    style={{ flex: 1 }}
                    disabled={answered}
                    onClick={() => handleSelectOption(idx)}
                  >
                    {L(currentQ.a[optionIndex], lang)}
                  </button>
                  {isItalianMission && (
                    <button
                      type="button"
                      className="btn ghost sm"
                      style={{ padding: '0 10px', fontSize: 13 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        const rawOpt = currentQ.a[optionIndex];
                        const itText = L(rawOpt, 'it');
                        speakItalian(itText, { rate: 0.9 });
                      }}
                      title={L(['Listen', 'Ascolta'], lang)}
                    >
                      🔊
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {answered && (
            <div id="qfb" className="qfb">
              {feedback && currentQ && (
                <div className="why">
                  {feedback.correct ? (
                    <>
                      <b>⟐ {L(activeMission.tech, lang)} — {L(
                        combo >= 5 ? ['Technique unleashed!', 'Tecnica scatenata!'] : combo >= 3 ? ['Breathing in rhythm!', 'Respiro in ritmo!'] : ['Direct hit!', 'Colpo a segno!'],
                        lang
                      )}</b> {L(currentQ.why, lang)}
                    </>
                  ) : (
                    <>
                      <b>{isGhana ? 'Not quite right!' : L(['The demon strikes back!', 'Il demone contrattacca!'], lang)}</b> {L(
                        ['Your focus breaks and the chain resets.', 'La concentrazione si spezza e la catena si azzera.'], lang
                      )} {L(['The answer is', 'La risposta è'], lang)} "{L(currentQ.a[feedback.correctAnswerIndex], lang)}". {L(currentQ.why, lang)}
                      <br /><span className="muted">{L(
                        ['This question will come back later in the fight.', 'Questa domanda tornerà più avanti nello scontro.'], lang
                      )}</span>
                    </>
                  )}
                </div>
              )}
              <button
                className="btn"
                style={{ marginTop: '12px' }}
                onClick={handleNextStep}
                autoFocus
              >
                {hp === 0
                  ? L(['Final strike!', 'Colpo finale!'], lang)
                  : hearts === 0
                  ? '…'
                  : L(['Next strike', 'Prossimo colpo'], lang)}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
