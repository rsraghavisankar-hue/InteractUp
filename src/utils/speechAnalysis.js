export const BOOTH_TOPICS = [
  'Why pineapple on pizza is a masterclass in corporate casing strategy',
  'How to explain LinkedIn personal branding to your traditional grandmother',
  'Should standard university degrees be replaced by startup casing chapter matches?',
  'Why making friends at a wellness lounge beats transactional professional networking',
  'How impromptu public speaking conquered my stage fear in less than 3 days',
  'The operations strategy behind running a viral virtual Gen-Z community hub',
  'Why soft skills and emotional wellness are the ultimate modern hard skills',
  'If you had to launch a startup with the peer sitting next to you, what would you co-create?',
  'Why students across every branch should dump transactional card-swapping for authentic wellness chapter circles',
  'How modern theatre and script-reading help builders overcome speaking anxiety',
];

const STOP_WORDS_SET = new Set([
  'why', 'how', 'should', 'the', 'and', 'for', 'with', 'than', 'this', 'that', 'you', 'your',
  'what', 'less', 'more', 'into', 'next', 'under', 'been', 'from', 'most', 'over', 'are',
  'can', 'our', 'all', 'is', 'a', 'an', 'in', 'to', 'of', 'on', 'by', 'at', 'my', 'his', 'her',
  'their', 'its', 'it', 'we', 'they', 'i', 'me', 'us', 'them', 'he', 'she', 'was', 'were',
  'be', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'but', 'so', 'if', 'or', 'as',
  'because', 'very', 'just', 'now', 'then', 'there', 'here', 'also', 'too', 'any', 'some',
  'would', 'could', 'will', 'shall', 'about', 'above', 'below', 'between', 'both', 'each', 'few',
]);

const UNIVERSAL_COMMUNICATION_CONCEPTS = [
  'speak', 'speaking', 'speech', 'talk', 'talking', 'express', 'expression', 'expressing',
  'communicate', 'communication', 'communicating', 'interpersonal', 'confidence', 'confident',
  'fear', 'anxiety', 'nervous', 'nervousness', 'articulate', 'articulation', 'voice', 'vocal',
  'message', 'audience', 'conversation', 'conversations', 'practice', 'practicing', 'skill', 'skills',
  'learn', 'learning', 'improve', 'improving', 'improvement', 'art', 'heart', 'mindset', 'connect',
  'connection', 'relationship', 'relationships', 'impact', 'perspective', 'perspectives', 'idea', 'ideas',
  'share', 'sharing', 'presentation', 'presenting', 'pitch', 'pitching', 'influence', 'presence',
];

const TOPIC_KNOWLEDGE = {
  pizza: {
    domainTerms: [
      'customer', 'market', 'product', 'taste', 'flavor', 'sweet', 'savory', 'topping', 'decision',
      'polarizing', 'risk', 'bold', 'choice', 'divide', 'brand', 'controversial', 'consumer', 'opinion',
      'stand', 'differentiate', 'segment', 'loyalty', 'preference', 'pineapple', 'crust', 'strategy',
      'casing', 'consulting', 'marketing', 'audience', 'debate', 'positioning', 'target',
    ],
    alienKeywords: ['cricket', 'football', 'gym', 'workout', 'hospital', 'doctor'],
  },
  grandmother: {
    domainTerms: [
      'explain', 'family', 'elder', 'social media', 'internet', 'profile', 'post', 'posts', 'career',
      'job', 'opportunity', 'reputation', 'community', 'resume', 'company', 'recruit', 'network',
      'networking', 'modern', 'workplace', 'story', 'trust', 'generation', 'grandma', 'relatives',
      'values', 'word of mouth', 'digital', 'platform', 'online', 'professional',
    ],
    alienKeywords: ['cooking', 'cook', 'recipe', 'kitchen', 'bake', 'baking', 'eat', 'eating', 'delicious', 'tasty', 'resort', 'hotel'],
    allowedAnalogyPhrases: ['like', 'metaphor', 'analogy', 'as if', 'recipe for success', 'secret sauce'],
  },
  university: {
    domainTerms: [
      'practical', 'skills', 'real world', 'job', 'career', 'learning', 'theory', 'knowledge',
      'employment', 'industry', 'experience', 'replace', 'curriculum', 'traditional', 'value',
      'worth', 'waste', 'future', 'degree', 'degrees', 'college', 'portfolio', 'showcase', 'hire',
      'hiring', 'talent', 'proof of work', 'projects', 'practicality',
    ],
    alienKeywords: ['cooking', 'recipe', 'kitchen', 'fashion', 'makeup'],
  },
  'wellness lounge': {
    domainTerms: [
      'authentic', 'people', 'bonds', 'mental', 'support', 'vulnerable', 'genuine', 'friend',
      'friendship', 'relationship', 'talk', 'community', 'human', 'heart', 'safe', 'pressure',
      'judgment', 'conversations', 'networking', 'transactional', 'business cards', 'burnout',
      'stress', 'empathy', 'wellbeing', 'listen', 'listening', 'unwind', 'belonging',
    ],
    alienKeywords: ['cryptocurrency', 'blockchain', 'bitcoin', 'trading', 'stocks'],
  },
  'stage fear': {
    domainTerms: [
      'audience', 'voice', 'hands', 'shaking', 'nervous', 'anxiety', 'butterflies', 'mic',
      'breathe', 'breathing', 'words', 'confidence', 'fluent', 'practice', 'overcome', 'scared',
      'terrified', 'shyness', 'courage', 'mind', 'adrenaline', 'stage', 'freeze', 'freezing',
      'panic', 'preparation', 'exposure', 'comfort zone', 'spotlight',
    ],
    alienKeywords: ['cooking', 'recipe', 'crypto', 'coding', 'software'],
  },
  viral: {
    domainTerms: [
      'growth', 'members', 'engagement', 'algorithm', 'content', 'reach', 'platform', 'online',
      'retention', 'scale', 'community', 'moderation', 'events', 'discord', 'whatsapp', 'culture',
      'gen-z', 'student', 'campus', 'ambassador', 'word of mouth', 'hype', 'network effect', 'funnel',
    ],
    alienKeywords: ['hospital', 'surgery', 'medicine', 'doctor'],
  },
  'soft skills': {
    domainTerms: [
      'empathy', 'communication', 'listening', 'leadership', 'eq', 'interpersonal', 'teamwork',
      'feelings', 'human', 'negotiation', 'collaboration', 'workplace', 'career', 'success',
      'future', 'artificial intelligence', 'ai', 'moat', 'automation', 'robots', 'uniquely human',
      'adaptability', 'critical thinking', 'persuasion',
    ],
    alienKeywords: ['cooking', 'football', 'cricket', 'gaming'],
  },
  'co-create': {
    domainTerms: [
      'founder', 'company', 'problem', 'solution', 'product', 'market', 'customer', 'build',
      'money', 'revenue', 'partner', 'team', 'app', 'service', 'solve', 'venture', 'industry',
      'prototype', 'mvp', 'ideation', 'startup', 'brainstorm', 'complimentary', 'execution', 'pitch',
    ],
    alienKeywords: ['cooking', 'cricket', 'astrology', 'horoscope'],
  },
  'card-swapping': {
    domainTerms: [
      'corporate', 'career', 'human', 'authentic', 'connections', 'network', 'friend', 'support',
      'pressure', 'exams', 'placement', 'internship', 'business cards', 'mental', 'wellness',
      'peers', 'engineering', 'medical', 'law', 'management', 'hustle', 'burnout', 'rat race', 'sanity', 'circle', 'balance',
    ],
    alienKeywords: ['cooking', 'cricket', 'football', 'gaming'],
  },
  theatre: {
    domainTerms: [
      'acting', 'drama', 'voice', 'projection', 'role', 'character', 'rehearse', 'rehearsal',
      'stage', 'presence', 'body language', 'expression', 'express', 'script', 'fear', 'vocal',
      'performer', 'speak', 'speaking', 'speech', 'talk', 'interpersonal', 'skills', 'skill',
      'anxiety', 'builder', 'builders', 'confidence', 'art', 'heart', 'dialogue', 'improv',
      'impromptu', 'audience', 'inculcate', 'empathy', 'storytelling', 'overcome',
    ],
    alienKeywords: ['crypto', 'coding', 'finance', 'accounting'],
  },
};

const ABSURD_PATTERNS = [
  { pattern: /\beat\s+(linkedin|software|internet|crypto|ai|algorithm|cloud|corporate|pitch|branding|website|network)\b/i },
  { pattern: /\b(eat|eating|ate|chew|chewing)\s+(linkedin|technology|facebook|twitter|instagram|reddit|google)\b/i },
  { pattern: /\b(i\s+love\s+you|marry\s+me|kiss\s+me|love\s+you)\b/i },
  { pattern: /\b(sauce\s+is\s+masterclass|masterclass\s+is\s+sauce|pizza\s+is\s+corporate)\b/i },
  { pattern: /\b(bla\s+bla|blah\s+blah|yada\s+yada|gibberish|nonsense)\b/i },
];

const FILLER_REGEX = /\b(um|uh|uhm|er|like|you know|actually|basically|literally|sort of|kind of|i mean|so|right|you see)\b/gi;

function analyzeTopicCoherence(speechText, activeTopic) {
  const lowerSpeech = speechText.toLowerCase();
  const cleanSpeech = lowerSpeech.replace(/[^\w\s]/g, ' ');
  const speechWords = cleanSpeech.split(/\s+/).filter((w) => w.length > 0);
  const wordCount = speechWords.length;

  let knowledge = null;
  for (const [key, data] of Object.entries(TOPIC_KNOWLEDGE)) {
    if (activeTopic.toLowerCase().includes(key)) {
      knowledge = data;
      break;
    }
  }

  const titleContentWords = activeTopic
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS_SET.has(w));

  let titleMatches = 0;
  const nonTitleContentWords = [];
  speechWords.forEach((w) => {
    if (titleContentWords.includes(w)) {
      titleMatches += 1;
    } else if (!STOP_WORDS_SET.has(w) && w.length > 2) {
      nonTitleContentWords.push(w);
    }
  });
  const parrotRatio = wordCount > 0 ? titleMatches / wordCount : 0;
  const uniqueNonTitle = new Set(nonTitleContentWords).size;

  for (const item of ABSURD_PATTERNS) {
    if (item.pattern.test(lowerSpeech)) {
      const matched = lowerSpeech.match(item.pattern)[0];
      return {
        isCoherent: false,
        reason: 'Illogical Statement',
        detail: `Your speech contained an illogical juxtaposition ('${matched}'). Present realistic reasoning and examples tied to the prompt.`,
        score: 0,
      };
    }
  }

  const universalDisconnect = [
    'not related', 'no sense', 'unrelated', 'nothing to do', 'dont know', "don't know",
    'is not related', 'are not related', 'makes no sense',
  ];
  for (const phrase of universalDisconnect) {
    if (lowerSpeech.includes(phrase)) {
      return {
        isCoherent: false,
        reason: 'Disconnect Expressed',
        detail: `You stated that the concepts are '${phrase}' instead of building a persuasive bridge between the prompt ideas.`,
        score: 0,
      };
    }
  }

  if (parrotRatio > 0.45 && uniqueNonTitle < 3) {
    return {
      isCoherent: false,
      reason: 'Surface Parroting',
      detail: 'You repeated prompt keywords without adding substantive reasoning, examples, or arguments.',
      score: 0,
    };
  }

  const matchedDomain = new Set();
  const matchedCommunication = new Set();
  const matchedTitle = new Set();

  titleContentWords.forEach((tw) => {
    if (speechWords.includes(tw)) matchedTitle.add(tw);
  });

  if (knowledge?.domainTerms) {
    knowledge.domainTerms.forEach((term) => {
      if (term.includes(' ') && lowerSpeech.includes(term)) {
        matchedDomain.add(term);
        return;
      }
      const found = speechWords.some((w) => {
        if (w === term) return true;
        if (w.length >= 4 && term.length >= 4) {
          const root = term.substring(0, 4);
          return w.startsWith(root) || term.startsWith(w.substring(0, 4));
        }
        return false;
      });
      if (found) matchedDomain.add(term);
    });
  }

  UNIVERSAL_COMMUNICATION_CONCEPTS.forEach((term) => {
    if (speechWords.includes(term)) matchedCommunication.add(term);
  });

  const totalSubstantiveMatches = new Set([...matchedDomain, ...matchedCommunication]);
  const substantiveCount = totalSubstantiveMatches.size;

  if (knowledge?.alienKeywords) {
    const foundAlien = knowledge.alienKeywords.filter((k) => lowerSpeech.includes(k));
    const allowedAnalogy = (knowledge.allowedAnalogyPhrases || []).some((p) =>
      lowerSpeech.includes(p)
    );
    if (foundAlien.length >= 2 && !allowedAnalogy) {
      return {
        isCoherent: false,
        reason: 'Off-Domain Intrusion',
        detail: `Your speech drifted into unrelated concepts (${foundAlien.slice(0, 3).join(', ')}) without connecting back to the topic.`,
        score: 0,
      };
    }
  }

  const contentWords = speechWords.filter((w) => !STOP_WORDS_SET.has(w) && w.length > 2);
  if (contentWords.length >= 8) {
    const mid = Math.floor(contentWords.length / 2);
    const firstHalf = contentWords.slice(0, mid);
    const secondHalf = contentWords.slice(mid);
    const isWordRelevant = (w) =>
      totalSubstantiveMatches.has(w) ||
      Array.from(totalSubstantiveMatches).some(
        (m) => m.length >= 4 && (w.startsWith(m.substring(0, 4)) || m.startsWith(w.substring(0, 4)))
      );
    const firstHits = firstHalf.filter(isWordRelevant).length;
    const secondHits = secondHalf.filter(isWordRelevant).length;
    if (firstHits >= 2 && secondHits === 0 && secondHalf.length >= 4) {
      return {
        isCoherent: false,
        reason: 'Second-Half Drift',
        detail: 'You opened on-topic, then drifted into unrelated territory in the second half. Sustain your main point through your conclusion.',
        score: 0,
      };
    }
  }

  let circularRepeats = 0;
  for (let i = 0; i < speechWords.length - 2; i += 1) {
    const trigram = `${speechWords[i]} ${speechWords[i + 1]} ${speechWords[i + 2]}`;
    const rest = speechWords.slice(i + 3).join(' ');
    if (rest.includes(trigram)) circularRepeats += 1;
  }
  if (circularRepeats >= 2 && substantiveCount < 2) {
    return {
      isCoherent: false,
      reason: 'Repetitive Loops',
      detail: 'Your speech repeated circular phrases without progressing the argument.',
      score: 0,
    };
  }

  const hasTopicAnchor = matchedDomain.size >= 1 || matchedTitle.size >= 1;
  const hasSufficientSubstance =
    (hasTopicAnchor && (matchedCommunication.size >= 1 || matchedDomain.size >= 2)) ||
    substantiveCount >= 3;

  if (!hasSufficientSubstance) {
    return {
      isCoherent: false,
      reason: 'Off-Topic',
      detail: `Your captured speech did not include enough concepts related to "${activeTopic}".`,
      score: 0,
    };
  }

  const coherenceScore = Math.min(100, Math.round(65 + substantiveCount * 5));
  const sampleTerms = Array.from(totalSubstantiveMatches).slice(0, 5).join(', ');
  return {
    isCoherent: true,
    reason: 'On-Topic',
    detail: `Addressed the prompt with ${substantiveCount} relevant concept(s): ${sampleTerms}.`,
    score: coherenceScore,
  };
}

export function evaluateTranscript({
  transcript,
  topic,
  elapsedSec,
  audibleFrames,
  totalFrames,
  speechApiSupported,
}) {
  const cleanTranscript = (transcript || '').trim();
  const words = cleanTranscript.length > 0 ? cleanTranscript.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const safeElapsed = Math.max(2, elapsedSec);
  const voiceRatio = totalFrames > 0 ? audibleFrames / totalFrames : 0;

  // No speech captured (silence or unsupported speech-to-text)
  if (wordCount === 0) {
    if (!speechApiSupported && voiceRatio >= 0.06) {
      return {
        fluency: 'N/A',
        relevance: 'N/A',
        pace: 'N/A',
        fillers: 'N/A',
        statusTone: 'warning',
        transcriptDisplay: '(Browser Web Speech API unavailable — audio energy was detected on your mic, but live transcription requires Chrome or Edge.)',
        tips: [
          {
            icon: 'info',
            tone: 'text-warning',
            text: 'No score was awarded because browser speech-to-text could not capture a transcript here. Open this page in Chrome or Edge to run full transcript diagnostics.',
          },
        ],
      };
    }

    return {
      fluency: '0 / 100',
      relevance: '0% (No Speech)',
      pace: '0 WPM',
      fillers: '0',
      statusTone: 'error',
      transcriptDisplay: '(No audible speech captured. Microphone remained quiet or muted.)',
      tips: [
        {
          icon: 'mic_off',
          tone: 'text-error',
          text: 'No speech was captured, so 0 points were awarded. Check that your microphone is unmuted and speak clearly for at least 10–30 seconds.',
        },
      ],
    };
  }

  const wpm = Math.round((wordCount / safeElapsed) * 60);
  const fillerMatches = cleanTranscript.match(FILLER_REGEX) || [];
  const fillerCount = fillerMatches.length;
  const fillerCountsMap = {};
  fillerMatches.forEach((f) => {
    const key = f.toLowerCase();
    fillerCountsMap[key] = (fillerCountsMap[key] || 0) + 1;
  });
  const fillerSummary = Object.entries(fillerCountsMap)
    .map(([k, v]) => `"${k}" (${v}x)`)
    .join(', ');

  if (wordCount < 5) {
    return {
      fluency: '0 / 100',
      relevance: 'Incomplete (<5 words)',
      pace: `${wpm} WPM`,
      fillers: String(fillerCount),
      statusTone: 'warning',
      transcriptDisplay: `"${cleanTranscript}"`,
      tips: [
        {
          icon: 'warning',
          tone: 'text-warning',
          text: `Only ${wordCount} word(s) captured in ${safeElapsed}s. A 30-second impromptu take needs at least 25–40 words to measure fluency and topic development.`,
        },
        {
          icon: 'tips_and_updates',
          tone: 'text-primary',
          text: 'Try framing one clear claim, one concrete example, and a 1-sentence takeaway before pressing Finish.',
        },
      ],
    };
  }

  const coherence = analyzeTopicCoherence(cleanTranscript, topic);

  if (!coherence.isCoherent) {
    return {
      fluency: '0 / 100',
      relevance: `0% (${coherence.reason})`,
      pace: `${wpm} WPM`,
      fillers: String(fillerCount),
      statusTone: 'error',
      transcriptDisplay: `"${cleanTranscript}"`,
      tips: [
        {
          icon: 'error',
          tone: 'text-error',
          text: `${coherence.reason}: ${coherence.detail}`,
        },
        {
          icon: 'tips_and_updates',
          tone: 'text-warning',
          text: `Measured ${wordCount} words at ${wpm} WPM${fillerCount > 0 ? ` with ${fillerCount} filler(s): ${fillerSummary}` : ''}. Anchor your points directly to the prompt to earn marks.`,
        },
      ],
    };
  }

  // Honest measurable fluency score strictly derived from pace, volume, and fillers
  let baseScore = 75;
  if (wpm >= 115 && wpm <= 155) baseScore += 18;
  else if ((wpm >= 95 && wpm < 115) || (wpm > 155 && wpm <= 175)) baseScore += 8;
  else if (wpm < 80 || wpm > 180) baseScore -= 14;

  if (wordCount >= 30) baseScore += 7;
  else if (wordCount < 12) baseScore -= 12;

  if (fillerCount === 0) baseScore += 5;
  else if (fillerCount <= 2) baseScore -= 4;
  else if (fillerCount <= 4) baseScore -= 10;
  else baseScore -= Math.min(22, fillerCount * 3);

  const finalFluency = Math.min(98, Math.max(25, baseScore));

  const tips = [
    {
      icon: 'check_circle',
      tone: 'text-primary',
      text: `${coherence.detail}`,
    },
  ];

  if (wpm >= 115 && wpm <= 155) {
    tips.push({
      icon: 'speed',
      tone: 'text-primary',
      text: `Pace measured at ${wpm} WPM across ${wordCount} words in ${safeElapsed}s—inside the steady conversational range (115–155 WPM).`,
    });
  } else if (wpm > 155) {
    tips.push({
      icon: 'speed',
      tone: 'text-warning',
      text: `Pace measured at ${wpm} WPM (${wordCount} words in ${safeElapsed}s), which is slightly rushed. Slow down around key claims so listeners retain them.`,
    });
  } else {
    tips.push({
      icon: 'speed',
      tone: 'text-warning',
      text: `Pace measured at ${wpm} WPM (${wordCount} words in ${safeElapsed}s). Aim for smoother continuous phrasing with fewer long pauses.`,
    });
  }

  tips.push({
    icon: fillerCount === 0 ? 'verified' : 'tips_and_updates',
    tone: fillerCount === 0 ? 'text-primary' : 'text-warning',
    text:
      fillerCount === 0
        ? 'Zero common filler words detected in your captured transcript.'
        : `Detected ${fillerCount} filler word(s) (${fillerSummary}). Replace mid-sentence fillers with a brief silent pause.`,
  });

  return {
    fluency: `${finalFluency} / 100`,
    relevance: `${coherence.score}% (On-Topic)`,
    pace: `${wpm} WPM`,
    fillers: String(fillerCount),
    statusTone: 'success',
    transcriptDisplay: `"${cleanTranscript}"`,
    tips,
  };
}
