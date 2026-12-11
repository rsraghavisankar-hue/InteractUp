import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS, ROUTE_PATHS } from '../data/interactupData';
import { BOOTH_TOPICS, evaluateTranscript } from '../utils/speechAnalysis';

const BAR_COUNT = 15;
const IDLE_BARS = [20, 38, 62, 32, 55, 76, 46, 28, 62, 42, 68, 24, 54, 36, 22];

export default function SpeakingCoach() {
  const [topicIndex, setTopicIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [remaining, setRemaining] = useState(30);
  const [statusText, setStatusText] = useState('Ready — click Start 30s Challenge');
  const [micError, setMicError] = useState('');
  const [speechNotice, setSpeechNotice] = useState('');
  const [bars, setBars] = useState(IDLE_BARS);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [diagnostic, setDiagnostic] = useState(null);

  const timerRef = useRef(null);
  const secondsLeftRef = useRef(30);
  const rafRef = useRef(null);
  const recognitionRef = useRef(null);
  const streamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);

  const finalTranscriptRef = useRef('');
  const interimTranscriptRef = useRef('');
  const audibleFramesRef = useRef(0);
  const totalFramesRef = useRef(0);
  const startTimeRef = useRef(0);
  const activeTopicRef = useRef(BOOTH_TOPICS[0]);
  const speechApiSupportedRef = useRef(false);

  const cleanupAudioAndSpeech = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = null;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if recognition already ended
      }
      recognitionRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    dataArrayRef.current = null;
  };

  useEffect(() => {
    return () => cleanupAudioAndSpeech();
  }, []);

  const stopRecording = () => {
    const elapsedSec = startTimeRef.current
      ? Math.max(2, Math.round((Date.now() - startTimeRef.current) / 1000))
      : 30;
    const captured = `${finalTranscriptRef.current} ${interimTranscriptRef.current}`.trim();
    const audibleFrames = audibleFramesRef.current;
    const totalFrames = totalFramesRef.current;

    cleanupAudioAndSpeech();
    setIsRecording(false);
    setRemaining(30);
    setBars(IDLE_BARS);
    setStatusText('Transcript analysis complete');

    const result = evaluateTranscript({
      transcript: captured,
      topic: activeTopicRef.current,
      elapsedSec,
      audibleFrames,
      totalFrames,
      speechApiSupported: speechApiSupportedRef.current,
    });
    setDiagnostic(result);
  };

  const sampleAudioLoop = () => {
    const analyser = analyserRef.current;
    const dataArray = dataArrayRef.current;
    if (!analyser || !dataArray) return;

    analyser.getByteTimeDomainData(dataArray);
    let sumSquares = 0;
    for (let i = 0; i < dataArray.length; i += 1) {
      const norm = (dataArray[i] - 128) / 128;
      sumSquares += norm * norm;
    }
    const rms = Math.sqrt(sumSquares / dataArray.length);
    totalFramesRef.current += 1;
    if (rms > 0.03) {
      audibleFramesRef.current += 1;
    }

    const nextBars = Array.from({ length: BAR_COUNT }, (_, idx) => {
      const sampleIdx = Math.min(dataArray.length - 1, Math.floor((idx / BAR_COUNT) * dataArray.length));
      const dev = Math.abs((dataArray[sampleIdx] - 128) / 128);
      return Math.min(96, Math.max(12, Math.round(14 + dev * 180 + rms * 140)));
    });
    setBars(nextBars);

    rafRef.current = requestAnimationFrame(sampleAudioLoop);
  };

  const startRecording = async (forcedTopicIndex) => {
    if (isRecording) return;

    setMicError('');
    setSpeechNotice('');
    setDiagnostic(null);
    setLiveTranscript('');
    finalTranscriptRef.current = '';
    interimTranscriptRef.current = '';
    audibleFramesRef.current = 0;
    totalFramesRef.current = 0;

    // Generate a fresh topic when starting a challenge
    const nextTopicIdx =
      typeof forcedTopicIndex === 'number'
        ? forcedTopicIndex
        : (topicIndex + 1) % BOOTH_TOPICS.length;
    setTopicIndex(nextTopicIdx);
    activeTopicRef.current = BOOTH_TOPICS[nextTopicIdx];

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError(
        'Microphone recording is not supported in this browser or context (requires HTTPS or localhost with MediaDevices support).'
      );
      setStatusText('Microphone unavailable');
      return;
    }

    setStatusText('Requesting microphone access...');

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setMicError(
          'Microphone permission was denied. Please allow microphone access in your browser settings and try again.'
        );
      } else if (err?.name === 'NotFoundError') {
        setMicError('No microphone device was detected. Connect a microphone and try again.');
      } else {
        setMicError(`Could not access microphone (${err?.message || 'Unknown error'}).`);
      }
      setStatusText('Microphone access blocked');
      return;
    }

    streamRef.current = stream;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      audioCtxRef.current = audioCtx;
      analyserRef.current = analyser;
      dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      analyserRef.current = null;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition || null;
    speechApiSupportedRef.current = Boolean(SpeechRecognition);

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i += 1) {
            if (event.results[i].isFinal) {
              finalTranscriptRef.current += `${event.results[i][0].transcript} `;
            } else {
              interim += event.results[i][0].transcript;
            }
          }
          interimTranscriptRef.current = interim;
          setLiveTranscript(
            `${finalTranscriptRef.current} ${interimTranscriptRef.current}`.trim()
          );
        };

        recognition.onerror = (event) => {
          if (event.error === 'not-allowed') {
            setSpeechNotice('Speech recognition permission was blocked by the browser.');
          } else if (event.error === 'no-speech') {
            setSpeechNotice('No speech detected yet—speak clearly closer to your microphone.');
          } else {
            setSpeechNotice(`Speech recognition warning: ${event.error}`);
          }
        };

        recognition.start();
        recognitionRef.current = recognition;
      } catch {
        setSpeechNotice(
          'Could not initialize browser speech transcription. Microphone level is still being monitored.'
        );
      }
    } else {
      setSpeechNotice(
        'Live speech transcription (Web Speech API) is not supported in this browser. Use Chrome or Edge for full transcript diagnostics.'
      );
    }

    startTimeRef.current = Date.now();
    secondsLeftRef.current = 30;
    setIsRecording(true);
    setRemaining(30);
    setStatusText('Recording live — speak naturally on your topic');

    if (analyserRef.current) {
      rafRef.current = requestAnimationFrame(sampleAudioLoop);
    }

    timerRef.current = setInterval(() => {
      secondsLeftRef.current -= 1;
      if (secondsLeftRef.current <= 0) {
        stopRecording();
      } else {
        setRemaining(secondsLeftRef.current);
      }
    }, 1000);
  };

  const cycleTopic = () => {
    if (isRecording) return;
    const next = (topicIndex + 1) % BOOTH_TOPICS.length;
    setTopicIndex(next);
    activeTopicRef.current = BOOTH_TOPICS[next];
  };

  return (
    <main id="speaker-booth" className="flex-1">
      {/* Editorial Page Header */}
      <section className="border-b border-outline bg-surface-card py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-on-surface-variant">
              <Link to={ROUTE_PATHS.home} className="font-label text-label-md hover:text-primary">
                Home
              </Link>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                chevron_right
              </span>
              <span className="font-label text-label-md text-primary">AI Speaking Coach</span>
            </nav>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              The 30-Second Speaker Booth
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Ditch the speech jitters in a distraction-free studio. Generate a spontaneous topic, grant microphone access, speak for 30 seconds, and review real transcript-based diagnostics.
            </p>
          </div>

          <span className="shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container border border-outline font-label text-label-md">
            <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
              mic
            </span>
            <span>{isRecording ? 'Live Microphone Active' : 'Microphone Ready'}</span>
          </span>
        </div>
      </section>

      {/* Speaker Booth & Scorecard Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Distraction-Free Recording Booth */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <article className="bg-surface-card border border-outline rounded-md p-6 lg:p-8 shadow-sm flex flex-col gap-6">
              {/* Topic Generator Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-outline">
                <div>
                  <span className="font-label text-label-md text-primary uppercase tracking-wider">
                    Spontaneous Prompt
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface mt-1">
                    &ldquo;{BOOTH_TOPICS[topicIndex]}&rdquo;
                  </h2>
                </div>
                <button
                  type="button"
                  disabled={isRecording}
                  onClick={cycleTopic}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-surface-muted text-on-surface border border-outline hover:border-primary disabled:opacity-50 font-label text-label-md transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    shuffle
                  </span>
                  <span>New Topic</span>
                </button>
              </div>

              {/* Minimal Editorial Soundwave Visualizer & Timer */}
              <div className="bg-surface-muted border border-outline rounded-md p-6 flex flex-col items-center gap-5">
                <div className="w-full flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {statusText}
                  </span>
                  <span className="font-mono text-headline-md text-primary tabular-nums">
                    00:{String(remaining).padStart(2, '0')}
                  </span>
                </div>

                {/* Live Audio-Reactive Soundwave Bars */}
                <div
                  id="waveform-bars"
                  className="w-full h-24 flex items-center justify-center gap-1.5"
                  aria-hidden="true"
                >
                  {bars.map((pct, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${pct}%` }}
                      className={`w-2 rounded-full transition-all duration-75 ${
                        isRecording
                          ? idx % 4 === 0
                            ? 'bg-secondary'
                            : 'bg-primary'
                          : 'bg-primary/50'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={isRecording}
                    onClick={() => startRecording()}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95 disabled:opacity-75 transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      mic
                    </span>
                    <span>{isRecording ? 'Recording in Progress' : 'Start 30s Challenge'}</span>
                  </button>
                  {isRecording && (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded bg-surface-card text-on-surface border border-outline-strong hover:bg-surface font-label text-label-lg transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        stop_circle
                      </span>
                      <span>Finish &amp; Score</span>
                    </button>
                  )}
                </div>

                {micError && (
                  <div
                    role="alert"
                    className="w-full p-3.5 rounded bg-error/10 border border-error text-error font-body text-body-sm"
                  >
                    {micError}
                  </div>
                )}

                {speechNotice && (
                  <div
                    role="status"
                    className="w-full p-3.5 rounded bg-secondary-container text-on-secondary-container border border-outline font-body text-body-sm"
                  >
                    {speechNotice}
                  </div>
                )}
              </div>

              {/* Live Speech Transcription */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface-variant uppercase tracking-wider">
                  Captured Speech Transcript
                </span>
                <div className="p-4 rounded bg-surface border border-outline min-h-24">
                  <p className="font-body text-body-md text-on-surface">
                    {isRecording
                      ? liveTranscript || 'Listening for your voice... Speak clearly into your microphone.'
                      : diagnostic
                      ? diagnostic.transcriptDisplay
                      : 'Press "Start 30s Challenge" and speak to capture your real transcript here.'}
                  </p>
                </div>
              </div>
            </article>

            {/* Reference Progress Chart (Clearly Labeled as Sample Reference) */}
            <article className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="font-label text-label-md text-primary uppercase tracking-wider">
                    Sample Reference Curve (Demo)
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Fluency &amp; Confidence Progress History
                  </h2>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full bg-surface-muted border border-outline text-on-surface-variant font-label text-label-md">
                  Sample Benchmark
                </span>
              </div>

              <div className="w-full bg-surface border border-outline rounded p-4">
                <svg
                  viewBox="0 0 600 180"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Sample benchmark fluency progression from 64 to 88 across 6 sessions"
                >
                  <g stroke="#E4E4E7" strokeWidth="1">
                    <line x1="40" y1="30" x2="570" y2="30" />
                    <line x1="40" y1="80" x2="570" y2="80" />
                    <line x1="40" y1="130" x2="570" y2="130" />
                  </g>
                  <text x="10" y="34" fill="#52525B" fontFamily="Spline Sans Mono, monospace" fontSize="11">
                    100
                  </text>
                  <text x="16" y="84" fill="#52525B" fontFamily="Spline Sans Mono, monospace" fontSize="11">
                    75
                  </text>
                  <text x="16" y="134" fill="#52525B" fontFamily="Spline Sans Mono, monospace" fontSize="11">
                    50
                  </text>

                  <polyline
                    fill="none"
                    stroke="#527FA8"
                    strokeWidth="2.5"
                    points="80,102 172,90 264,78 356,68 448,58 540,48"
                  />

                  <g>
                    <circle cx="80" cy="102" r="5" fill="#FFFFFF" stroke="#527FA8" strokeWidth="2.5" />
                    <text x="80" y="156" textAnchor="middle" fill="#52525B" fontFamily="Inter, sans-serif" fontSize="11">
                      S1 (64)
                    </text>

                    <circle cx="172" cy="90" r="5" fill="#FFFFFF" stroke="#527FA8" strokeWidth="2.5" />
                    <text x="172" y="156" textAnchor="middle" fill="#52525B" fontFamily="Inter, sans-serif" fontSize="11">
                      S2 (70)
                    </text>

                    <circle cx="264" cy="78" r="5" fill="#FFFFFF" stroke="#527FA8" strokeWidth="2.5" />
                    <text x="264" y="156" textAnchor="middle" fill="#52525B" fontFamily="Inter, sans-serif" fontSize="11">
                      S3 (76)
                    </text>

                    <circle cx="356" cy="68" r="5" fill="#FFFFFF" stroke="#527FA8" strokeWidth="2.5" />
                    <text x="356" y="156" textAnchor="middle" fill="#52525B" fontFamily="Inter, sans-serif" fontSize="11">
                      S4 (81)
                    </text>

                    <circle cx="448" cy="58" r="5" fill="#FFFFFF" stroke="#527FA8" strokeWidth="2.5" />
                    <text x="448" y="156" textAnchor="middle" fill="#52525B" fontFamily="Inter, sans-serif" fontSize="11">
                      S5 (84)
                    </text>

                    <circle cx="540" cy="48" r="6" fill="#C59B27" stroke="#527FA8" strokeWidth="2.5" />
                    <text
                      x="540"
                      y="156"
                      textAnchor="middle"
                      fill="#18181B"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      fontWeight="600"
                    >
                      S6 (88)
                    </text>
                  </g>
                </svg>
              </div>
            </article>
          </div>

          {/* Right 5 Columns: Measured Transcript Scorecard */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <article className="bg-surface-card border border-outline rounded-md p-6 shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-label text-label-md text-primary uppercase tracking-wider">
                    Transcript-Based Diagnostic
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Speaking Scorecard
                  </h2>
                </div>
                <span className="shrink-0 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md">
                  {diagnostic ? 'Measured Take' : 'Awaiting Take'}
                </span>
              </div>

              {/* 4 Diagnostic Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded bg-surface border border-outline flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Fluency Score
                  </span>
                  <span className="font-headline text-headline-md text-primary tabular-nums">
                    {diagnostic ? diagnostic.fluency : '--'}
                  </span>
                </div>
                <div className="p-4 rounded bg-surface border border-outline flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Topic Relevance
                  </span>
                  <span className="font-headline text-title-md text-on-surface tabular-nums">
                    {diagnostic ? diagnostic.relevance : '--'}
                  </span>
                </div>
                <div className="p-4 rounded bg-surface border border-outline flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Pace (WPM)
                  </span>
                  <span className="font-mono text-headline-md text-on-surface tabular-nums">
                    {diagnostic ? diagnostic.pace : '--'}
                  </span>
                </div>
                <div className="p-4 rounded bg-surface border border-outline flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Filler Words
                  </span>
                  <span className="font-mono text-headline-md text-primary tabular-nums">
                    {diagnostic ? diagnostic.fillers : '--'}
                  </span>
                </div>
              </div>

              {/* Actionable Speaking Feedback */}
              <div className="flex flex-col gap-3">
                <h3 className="font-title text-title-md text-on-surface">
                  Actionable Feedback
                </h3>
                {diagnostic ? (
                  <ul className="flex flex-col gap-2.5">
                    {diagnostic.tips.map((tip, idx) => (
                      <li
                        key={idx}
                        className="p-3.5 rounded bg-surface-muted border border-outline flex items-start gap-2.5"
                      >
                        <span
                          className={`material-symbols-outlined text-title-md ${tip.tone} shrink-0 mt-0.5`}
                          aria-hidden="true"
                        >
                          {tip.icon}
                        </span>
                        <span className="font-body text-body-sm text-on-surface">
                          {tip.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 rounded bg-surface-muted border border-outline font-body text-body-sm text-on-surface-variant">
                    Record a 30-second take to inspect your real WPM pace, filler word count, topic alignment, and transcript feedback.
                  </div>
                )}

                <p className="font-body text-body-sm text-on-surface-variant">
                  Note: Evaluation uses browser Web Speech API transcription and local transcript heuristics (not an external AI LLM API).
                </p>
              </div>

              {/* Scorecard Actions */}
              <div className="pt-4 border-t border-outline flex flex-wrap items-center gap-3">
                <a
                  href={EXTERNAL_LINKS.speakingShareWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    share
                  </span>
                  <span>Share on WhatsApp</span>
                </a>
                <button
                  type="button"
                  disabled={isRecording}
                  onClick={() => startRecording()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-card text-on-surface border border-outline-strong hover:bg-surface-muted disabled:opacity-50 font-label text-label-lg"
                >
                  <span>Try Again</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
