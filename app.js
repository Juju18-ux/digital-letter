(() => {
  'use strict';

  const STORAGE_KEY = 'scrapbook_digital_letter_v4';

  const DEFAULT_DATA = {
    board: 'cork',
    paper: 'blush-crumple',
    font: 'google-sans',
    showHearts: true,
    recipient: 'Someone Special',
    heading: 'Dearest,',
    body:
      'I wanted to put together something unhurried for you—a small keepsake full of memories, a note from the heart, and a song that always makes me think of you.',
    showQuestion: true,
    question: 'Will you be my Valentines?',
    yesLabel: 'Yes',
    noLabel: 'No',
    playfulNo: true,
    yesReply: 'You just made my whole week.',
    signoff: 'Always yours,\nJulian',
    tapeLabel: 'THIS SONG REMINDS ME OF YOU ♡',
    spotifyUrl: '',
    photos: ['', '', ''],
    captions: ['', '', '']
  };

  const STARTERS = {
    valentine: {
      board: 'cork',
      paper: 'blush-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'My Valentine',
      heading: 'Dearest Valentine,',
      body:
        'Every favorite memory of mine somehow has you in the background.\n\n' +
        'Thank you for making ordinary days feel softer, funnier, and worth slowing down for.',
      showQuestion: true,
      question: 'Will you be my Valentines?',
      yesLabel: 'Yes',
      noLabel: 'No',
      playfulNo: true,
      yesReply: 'Best answer ever ♡',
      signoff: 'Always yours,\nYour Person',
      tapeLabel: 'THIS SONG REMINDS ME OF YOU ♡'
    },
    anniversary: {
      board: 'walnut',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'My Love',
      heading: 'Happy Anniversary,',
      body:
        'Another year of inside jokes, late-night talks, and choosing each other in all the quiet little ways.\n\n' +
        'I would choose you all over again, every single time.',
      showQuestion: true,
      question: 'Ready for another year together?',
      yesLabel: 'Always',
      noLabel: 'Maybe',
      playfulNo: true,
      yesReply: 'Here is to us ♡',
      signoff: 'With all my heart,\nMe',
      tapeLabel: 'OUR SONG ON REPEAT ♡'
    },
    graduation: {
      board: 'kraft',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: false,
      recipient: 'Graduate',
      heading: 'Congratulations, Graduate!',
      body:
        'Years of late nights, hard work, and quiet determination brought you right here.\n\n' +
        'So proud of everything you accomplished—and even more excited to watch what you build next.',
      showQuestion: true,
      question: 'Celebration dinner on me this week?',
      yesLabel: 'Count me in',
      noLabel: 'Too busy',
      playfulNo: true,
      yesReply: 'Name the place & time!',
      signoff: 'Proudly cheering you on,\nYour Biggest Fan',
      tapeLabel: 'THIS CALLS FOR A CELEBRATION'
    },
    promotion: {
      board: 'linen',
      paper: 'grid-note',
      font: 'google-sans',
      showHearts: false,
      recipient: 'Star Achiever',
      heading: 'Congratulations on Your Promotion!',
      body:
        'Nobody deserves this milestone more than you do. Your steady craft, kindness, and leadership finally got the spotlight they earned.\n\n' +
        'Take a moment to soak it in—this is huge.',
      showQuestion: true,
      question: 'Toast to the new chapter this weekend?',
      yesLabel: 'Yes, let’s toast',
      noLabel: 'Raincheck',
      playfulNo: false,
      yesReply: 'Cheers to your next big win!',
      signoff: 'Warmest congrats,\nSam',
      tapeLabel: 'VICTORY SOUNDTRACK'
    },
    childbirth: {
      board: 'linen',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'New Parents & Baby',
      heading: 'Welcome to the World, Little One',
      body:
        'My heart is so full knowing your baby has arrived safely. Wishing your growing family gentle nights, tiny fingers to hold, and endless wonder in these early days.\n\n' +
        'You are already doing wonderfully.',
      showQuestion: true,
      question: 'Can we drop off dinner & coffee for you soon?',
      yesLabel: 'Yes please',
      noLabel: 'Later on',
      playfulNo: false,
      yesReply: 'We will leave it quietly at the door!',
      signoff: 'With so much love,\nMaya & Family',
      tapeLabel: 'A GENTLE LULLABY FOR BABY ♡'
    },
    birthday: {
      board: 'cork',
      paper: 'blush-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'Birthday Star',
      heading: 'Happy Birthday!',
      body:
        'May this new year bring you slow mornings, bold adventures, unexpected laughter, and every small joy you have been hoping for.\n\n' +
        'Thank you for bringing so much light into our lives.',
      showQuestion: true,
      question: 'Ready to celebrate properly?',
      yesLabel: 'Yes!',
      noLabel: 'Shy',
      playfulNo: true,
      yesReply: 'Make a huge wish!',
      signoff: 'Warmest birthday hugs,\nYour Crew',
      tapeLabel: 'BIRTHDAY ANTHEM'
    },
    condolences: {
      board: 'linen',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: false,
      recipient: 'Dear Friend',
      heading: 'Holding You Close in Thought',
      body:
        'Words feel small right now, and I know nothing can soften a loss like this.\n\n' +
        'Please know I am thinking of you, remembering the warmth and light they shared, and standing quietly beside you whenever you need company or simply space to rest.',
      showQuestion: false,
      question: '',
      yesLabel: 'Yes',
      noLabel: 'No',
      playfulNo: false,
      yesReply: '',
      signoff: 'With deepest sympathy,\nAlways here for you',
      tapeLabel: 'A QUIET PIECE FOR PEACE'
    },
    gratitude: {
      board: 'kraft',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'A Wonderful Friend',
      heading: 'Thank You So Much,',
      body:
        'A quick text never felt big enough for how grateful I am for your kindness.\n\n' +
        'Thank you for showing up with generosity and care when it mattered most.',
      showQuestion: true,
      question: 'Let me treat you to coffee soon?',
      yesLabel: 'Deal',
      noLabel: 'No need',
      playfulNo: true,
      yesReply: 'It’s a date!',
      signoff: 'Gratefully yours,\nAlex',
      tapeLabel: 'GRATITUDE ON VINYL'
    },
    wedding: {
      board: 'linen',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'The Happy Couple',
      heading: 'Congratulations on Your Wedding!',
      body:
        'Wishing you a lifetime of slow Sunday mornings, unshakeable patience, shared adventures, and the quiet comfort of always being home with each other.\n\n' +
        'So honored to celebrate the start of your forever.',
      showQuestion: true,
      question: 'Saved a dance for us at the reception?',
      yesLabel: 'Of course',
      noLabel: 'Maybe later',
      playfulNo: true,
      yesReply: 'See you on the dance floor!',
      signoff: 'With love and joy,\nJordan',
      tapeLabel: 'YOUR FIRST DANCE SOUNDTRACK ♡'
    },
    housewarming: {
      board: 'kraft',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: false,
      recipient: 'New Homeowners',
      heading: 'Welcome to Your New Home!',
      body:
        'May every room fill quickly with good meals, warm conversations, sunlight through the windows, and memories worth framing.\n\n' +
        'So excited for this next chapter under your new roof.',
      showQuestion: true,
      question: 'Housewarming dinner & tour soon?',
      yesLabel: 'Yes, come over',
      noLabel: 'Still unpacking',
      playfulNo: false,
      yesReply: 'We will bring dessert!',
      signoff: 'Warmest wishes,\nTaylor',
      tapeLabel: 'NEW HOME VIBES'
    },
    retirement: {
      board: 'walnut',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: false,
      recipient: 'Retiree',
      heading: 'Happy Retirement!',
      body:
        'After years of dedication, early mornings, and mentoring everyone lucky enough to work alongside you, it is finally time for your calendar to belong completely to you.\n\n' +
        'Wishing you restful mornings and every adventure on your list.',
      showQuestion: true,
      question: 'Booked your first big trip yet?',
      yesLabel: 'Already planned',
      noLabel: 'Just relaxing',
      playfulNo: false,
      yesReply: 'Enjoy every single minute!',
      signoff: 'With deep admiration,\nYour Team',
      tapeLabel: 'NO MORE MONDAYS'
    },
    encouragement: {
      board: 'cork',
      paper: 'grid-note',
      font: 'google-sans',
      showHearts: false,
      recipient: 'You',
      heading: 'You Have Got This!',
      body:
        'Take a deep breath—you have put in the quiet work, prepared with heart, and grown through every challenge that led to this moment.\n\n' +
        'No matter what, I am rooting for you loudly from the sidelines.',
      showQuestion: true,
      question: 'Celebratory treat once it is done?',
      yesLabel: 'Yes please',
      noLabel: 'Nap first',
      playfulNo: false,
      yesReply: 'Proud of you already!',
      signoff: 'Always in your corner,\nRiley',
      tapeLabel: 'CONFIDENCE BOOST TRACK'
    },
    parents: {
      board: 'linen',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'Mom & Dad',
      heading: 'For Everything You Do,',
      body:
        'I do not say it nearly enough, but thank you for every quiet sacrifice, steady piece of advice, and warm meal that carried me further than you know.\n\n' +
        'Everything good in me started with your care.',
      showQuestion: true,
      question: 'Lunch on me this Sunday?',
      yesLabel: 'Yes, love that',
      noLabel: 'You save it',
      playfulNo: true,
      yesReply: 'Sunday is ours!',
      signoff: 'With endless love,\nYour Kid',
      tapeLabel: 'THIS ONE IS FOR YOU ♡'
    },
    missyou: {
      board: 'walnut',
      paper: 'blush-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'Across the Miles',
      heading: 'Missing You Lately,',
      body:
        'Distance has a strange way of stretching out the calendar while keeping the best memories right within reach.\n\n' +
        'Saw something today that reminded me of you and realized how overdue a proper note was. Counting down until we catch up.',
      showQuestion: true,
      question: 'Long catch-up call this week?',
      yesLabel: 'Count me in',
      noLabel: 'Busy week',
      playfulNo: true,
      yesReply: 'Texting you times now ♡',
      signoff: 'Thinking of you,\nHana',
      tapeLabel: 'MILES AWAY, CLOSE IN THOUGHT ♡'
    },
    farewell: {
      board: 'kraft',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: false,
      recipient: 'Traveler',
      heading: 'Bon Voyage & Good Luck!',
      body:
        'Saying goodbye for now is bittersweet, even when we know how bright the road ahead of you is going to be.\n\n' +
        'Thank you for every memory here. Go make the new city feel like home—and never become a stranger.',
      showQuestion: true,
      question: 'Promise to send updates & photos?',
      yesLabel: 'Promise',
      noLabel: 'Bad at texting',
      playfulNo: true,
      yesReply: 'Holding you to it!',
      signoff: 'Until next time,\nYour Friends',
      tapeLabel: 'FOR THE ROAD AHEAD'
    },
    apology: {
      board: 'linen',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: false,
      recipient: 'Dear Friend',
      heading: 'I Am Truly Sorry,',
      body:
        'I have been reflecting on what happened, and I wanted to say clearly and without excuses that I am sorry for letting you down.\n\n' +
        'Your feelings and trust matter deeply to me, and I want to do better moving forward.',
      showQuestion: true,
      question: 'Can we talk when you feel ready?',
      yesLabel: 'Yes, let’s talk',
      noLabel: 'Need more time',
      playfulNo: false,
      yesReply: 'Thank you for giving me the chance to listen.',
      signoff: 'Sincerely,\nCasey',
      tapeLabel: 'A QUIET PEACE OFFERING'
    },
    getwell: {
      board: 'linen',
      paper: 'cream-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'Dear Friend',
      heading: 'Wishing You a Gentle Recovery',
      body:
        'Sending you warm tea, quiet afternoons, and zero pressure to reply while you rest and heal.\n\n' +
        'Take all the time your body needs—we are thinking of you every day.',
      showQuestion: true,
      question: 'Can I drop off soup or groceries this week?',
      yesLabel: 'Yes please',
      noLabel: 'All set for now',
      playfulNo: false,
      yesReply: 'I will leave it gently by the door!',
      signoff: 'Sending healing warmth,\nMorgan',
      tapeLabel: 'SOFT TUNES FOR RESTING'
    },
    blank: {
      board: 'cork',
      paper: 'blush-crumple',
      font: 'google-sans',
      showHearts: true,
      recipient: 'Someone Special',
      heading: '',
      body: '',
      showQuestion: true,
      question: 'Will you be my Valentines?',
      yesLabel: 'Yes',
      noLabel: 'No',
      playfulNo: true,
      yesReply: 'You just made my whole week.',
      signoff: '',
      tapeLabel: 'THIS SONG REMINDS ME OF YOU ♡',
      spotifyUrl: '',
      photos: ['', '', ''],
      captions: ['', '', '']
    }
  };

  function encodeState(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeState(token) {
    if (!token || typeof token !== 'string') return null;
    const base64 = token.replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4 ? '='.repeat(4 - (base64.length % 4)) : '';
    const bin = atob(base64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    return parsed && typeof parsed === 'object' ? parsed : null;
  }

  function parseSpotifyEmbedUrl(raw) {
    if (!raw || typeof raw !== 'string') return '';
    const match = raw
      .trim()
      .match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode|show)\/([a-zA-Z0-9]+)/);
    if (!match) return '';
    return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator`;
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image'));
        img.onload = () => {
          const maxDim = 340;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  const el = {
    envelopeGate: document.getElementById('envelope-gate'),
    envelopeObject: document.getElementById('envelope-object'),
    envRecipientName: document.getElementById('env-recipient-name'),
    peekOccasion: document.getElementById('peek-occasion'),
    peekPreview: document.getElementById('peek-preview'),
    waxSealBtn: document.getElementById('wax-seal-btn'),
    skipToEditBtn: document.getElementById('skip-to-edit-btn'),

    scrapbookBoard: document.getElementById('scrapbook-board'),
    celebrationLayer: document.getElementById('celebration-layer'),

    inlineHeadingInput: document.getElementById('inline-heading-input'),
    renderedHeading: document.getElementById('rendered-heading'),
    inlineLetterInput: document.getElementById('inline-letter-input'),
    renderedLetterBody: document.getElementById('rendered-letter-body'),
    questionBlock: document.getElementById('question-block'),
    inlineQuestionInput: document.getElementById('inline-question-input'),
    renderedQuestion: document.getElementById('rendered-question'),
    choiceYesBtn: document.getElementById('choice-yes-btn'),
    choiceNoBtn: document.getElementById('choice-no-btn'),
    labelYes: document.getElementById('label-yes'),
    labelNo: document.getElementById('label-no'),
    answerFeedback: document.getElementById('answer-feedback'),
    inlineSignoffInput: document.getElementById('inline-signoff-input'),
    renderedSignoff: document.getElementById('rendered-signoff'),

    inlineTapeInput: document.getElementById('inline-tape-input'),
    renderedTapeLabel: document.getElementById('rendered-tape-label'),
    spotifyEmpty: document.getElementById('spotify-empty'),
    inlineSpotifyInput: document.getElementById('inline-spotify-input'),
    applySpotifyBtn: document.getElementById('apply-spotify-btn'),
    spotifyEmbedWrap: document.getElementById('spotify-embed-wrap'),
    spotifyIframe: document.getElementById('spotify-iframe'),
    clearSpotifyBtn: document.getElementById('clear-spotify-btn'),

    floatingControls: document.getElementById('floating-controls'),
    resealBtn: document.getElementById('reseal-btn'),
    menuFab: document.getElementById('menu-fab'),
    studioDrawer: document.getElementById('studio-drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    closeDrawerBtn: document.getElementById('close-drawer-btn'),
    optShowQuestion: document.getElementById('opt-show-question'),
    optPlayfulNo: document.getElementById('opt-playful-no'),
    optShowHearts: document.getElementById('opt-show-hearts'),
    drawerRecipient: document.getElementById('drawer-recipient'),
    drawerSpotify: document.getElementById('drawer-spotify'),
    drawerYesLabel: document.getElementById('drawer-yes-label'),
    drawerNoLabel: document.getElementById('drawer-no-label'),
    drawerYesReply: document.getElementById('drawer-yes-reply'),
    previewEnvelopeBtn: document.getElementById('preview-envelope-btn'),
    copyShareLinkBtn: document.getElementById('copy-share-link-btn'),
    downloadHtmlBtn: document.getElementById('download-html-btn'),
    shareBox: document.getElementById('share-box'),
    shareLinkOutput: document.getElementById('share-link-output'),
    shareNote: document.getElementById('share-note'),
    toast: document.getElementById('toast')
  };

  let state = structuredClone(DEFAULT_DATA);
  let mode = 'edit';
  let sharedMode = false;
  let answerState = null;
  let toastTimer = null;

  function loadInitialState() {
    if (window.__EMBEDDED_LETTER__) {
      state = { ...structuredClone(DEFAULT_DATA), ...window.__EMBEDDED_LETTER__ };
      sharedMode = true;
      mode = 'view';
      return;
    }

    const hashMatch = window.location.hash.match(/#l=([^&]+)/);
    const queryToken = new URLSearchParams(window.location.search).get('l');
    const token = hashMatch ? decodeURIComponent(hashMatch[1]) : queryToken;

    if (token) {
      try {
        const decoded = decodeState(token);
        if (decoded) {
          state = { ...structuredClone(DEFAULT_DATA), ...decoded };
          sharedMode = true;
          mode = 'view';
          return;
        }
      } catch {
        // Ignore invalid tokens
      }
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          state = { ...structuredClone(DEFAULT_DATA), ...parsed };
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }

  function persistDraft() {
    if (sharedMode) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  function renderPolaroids() {
    for (let i = 0; i < 3; i++) {
      const img = document.getElementById(`polaroid-img-${i}`);
      const ph = document.getElementById(`polaroid-ph-${i}`);
      const cap = document.getElementById(`polaroid-cap-${i}`);
      const removeBtn = document.querySelector(`[data-remove-slot="${i}"]`);
      const src = (state.photos && state.photos[i]) || '';

      if (src) {
        img.src = src;
        img.hidden = false;
        ph.hidden = true;
        removeBtn.hidden = mode !== 'edit';
      } else {
        img.removeAttribute('src');
        img.hidden = true;
        ph.hidden = false;
        removeBtn.hidden = true;
      }
      cap.value = (state.captions && state.captions[i]) || '';
    }
  }

  function renderLetterBody() {
    el.inlineHeadingInput.value = state.heading || '';
    el.renderedHeading.textContent = state.heading || '';
    el.renderedHeading.hidden = !state.heading;

    el.inlineLetterInput.value = state.body || '';
    el.renderedLetterBody.textContent = '';

    const text = (state.body || '').trim();
    if (!text) {
      const p = document.createElement('p');
      p.textContent = 'A heartfelt note written just for you.';
      el.renderedLetterBody.appendChild(p);
      return;
    }

    text.split(/\n{2,}/).forEach((para) => {
      const p = document.createElement('p');
      const lines = para.split('\n');
      lines.forEach((line, idx) => {
        p.appendChild(document.createTextNode(line));
        if (idx < lines.length - 1) p.appendChild(document.createElement('br'));
      });
      el.renderedLetterBody.appendChild(p);
    });
  }

  function renderSpotify() {
    const embedUrl = parseSpotifyEmbedUrl(state.spotifyUrl);
    el.inlineSpotifyInput.value = state.spotifyUrl || '';
    el.drawerSpotify.value = state.spotifyUrl || '';

    if (embedUrl) {
      if (el.spotifyIframe.src !== embedUrl) {
        el.spotifyIframe.src = embedUrl;
      }
      el.spotifyEmpty.hidden = true;
      el.spotifyEmbedWrap.hidden = false;
    } else {
      el.spotifyIframe.removeAttribute('src');
      el.spotifyEmpty.hidden = false;
      el.spotifyEmbedWrap.hidden = true;
    }
  }

  function render() {
    if (state.font !== 'google-sans' && state.font !== 'sf') {
      state.font = 'google-sans';
    }
    document.body.dataset.board = state.board || 'cork';
    document.body.dataset.paper = state.paper || 'blush-crumple';
    document.body.dataset.font = state.font;
    document.body.dataset.hearts = state.showHearts ? 'on' : 'off';
    document.body.dataset.mode = mode;

    el.envRecipientName.textContent = state.recipient || 'Someone Special';
    el.peekOccasion.textContent = state.heading || 'A Keepsake Note';
    el.peekPreview.textContent = (state.body || '').replace(/\s+/g, ' ').trim();
    el.skipToEditBtn.hidden = sharedMode;

    renderPolaroids();
    renderLetterBody();

    el.questionBlock.hidden = !state.showQuestion;
    el.inlineQuestionInput.value = state.question || '';
    el.renderedQuestion.textContent = state.question || '';
    el.labelYes.textContent = state.yesLabel || 'Yes';
    el.labelNo.textContent = state.noLabel || 'No';

    el.choiceYesBtn.setAttribute('aria-pressed', String(answerState === 'yes'));
    el.choiceNoBtn.setAttribute('aria-pressed', String(answerState === 'no'));

    el.inlineSignoffInput.value = state.signoff || '';
    el.renderedSignoff.textContent = state.signoff || 'With love';

    el.inlineTapeInput.value = state.tapeLabel || 'THIS SONG REMINDS ME OF YOU ♡';
    el.renderedTapeLabel.textContent = state.tapeLabel || 'THIS SONG REMINDS ME OF YOU ♡';

    renderSpotify();

    document.querySelectorAll('[data-set-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.setMode === mode);
    });
    document.querySelectorAll('[data-font-pick]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.fontPick === state.font);
    });
    document.querySelectorAll('[data-board-pick]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.boardPick === state.board);
    });
    document.querySelectorAll('[data-paper-pick]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.paperPick === state.paper);
    });

    el.optShowQuestion.checked = Boolean(state.showQuestion);
    el.optPlayfulNo.checked = Boolean(state.playfulNo);
    el.optShowHearts.checked = Boolean(state.showHearts);
    el.drawerRecipient.value = state.recipient || '';
    el.drawerYesLabel.value = state.yesLabel || '';
    el.drawerNoLabel.value = state.noLabel || '';
    el.drawerYesReply.value = state.yesReply || '';
  }

  /* =========================================================
     ENVELOPE OPENING & RE-SEALING CHOREOGRAPHY
     ========================================================= */
  function revealSpread() {
    el.envelopeGate.hidden = true;
    el.envelopeGate.classList.remove('is-fading-out');
    el.envelopeObject.classList.remove('is-opening', 'is-flap-open', 'is-peeking', 'is-zooming-in');
    el.scrapbookBoard.setAttribute('aria-hidden', 'false');
    el.floatingControls.hidden = false;
    document.body.dataset.stage = 'spread';
  }

  function closeToEnvelope() {
    closeDrawer();
    document.body.dataset.stage = 'envelope';
    el.scrapbookBoard.setAttribute('aria-hidden', 'true');
    el.floatingControls.hidden = true;
    el.envelopeObject.classList.remove('is-opening', 'is-flap-open', 'is-peeking', 'is-zooming-in');
    el.envelopeGate.classList.remove('is-fading-out');
    el.envelopeGate.hidden = false;
  }

  function burstCelebration(originEl) {
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 14; i++) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 32 30');
      svg.classList.add('burst-heart');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M16 27.5S3 19.3 3 9.8A7 7 0 0 1 16 5.6a7 7 0 0 1 13 4.2c0 9.5-13 17.7-13 17.7Z');
      svg.appendChild(path);

      const dx = `${(Math.random() - 0.5) * 220}px`;
      const dy = `${-80 - Math.random() * 140}px`;
      const rot = `${(Math.random() - 0.5) * 90}deg`;
      svg.style.left = `${cx}px`;
      svg.style.top = `${cy}px`;
      svg.style.setProperty('--dx', dx);
      svg.style.setProperty('--dy', dy);
      svg.style.setProperty('--rot', rot);

      el.celebrationLayer.appendChild(svg);
      window.setTimeout(() => svg.remove(), 1850);
    }
  }

  function openDrawer() {
    el.studioDrawer.classList.add('is-open');
    el.studioDrawer.setAttribute('aria-hidden', 'false');
    el.menuFab.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    el.studioDrawer.classList.remove('is-open');
    el.studioDrawer.setAttribute('aria-hidden', 'true');
    el.menuFab.setAttribute('aria-expanded', 'false');
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.toast.classList.remove('is-visible');
    }, 2600);
  }

  async function handlePhotoFile(slot, file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please choose an image file.');
      return;
    }
    try {
      const dataUrl = await compressImageFile(file);
      state.photos[slot] = dataUrl;
      persistDraft();
      renderPolaroids();
      showToast('Photo added to Polaroid!');
    } catch {
      showToast('Could not load that image.');
    }
  }

  function buildShareUrl() {
    const base = window.location.href.split('#')[0].split('?')[0];
    return `${base}#l=${encodeURIComponent(encodeState(state))}`;
  }

  async function copyShareLink() {
    const url = buildShareUrl();
    el.shareLinkOutput.value = url;
    el.shareBox.hidden = false;

    el.shareNote.textContent =
      url.length > 24000
        ? 'Your uploaded photos make this URL very long—if your messaging app trims it, use "Download Keepsake (.html)" below.'
        : 'Send this link—your recipient will open the wax-sealed envelope into Recipient View.';

    try {
      await navigator.clipboard.writeText(url);
      showToast('Shareable link copied!');
    } catch {
      el.shareLinkOutput.focus();
      el.shareLinkOutput.select();
      showToast('Link generated — press Ctrl+C to copy.');
    }
  }

  async function downloadStandaloneHtml() {
    try {
      const cssText = await fetch('styles.css').then((r) => r.text());
      const jsText = await fetch('app.js').then((r) => r.text());
      const docClone = document.documentElement.cloneNode(true);
      const cloneBody = docClone.querySelector('body');
      if (cloneBody) {
        cloneBody.setAttribute('data-mode', 'view');
        cloneBody.setAttribute('data-stage', 'envelope');
      }
      const cloneDrawer = docClone.querySelector('#studio-drawer');
      if (cloneDrawer) {
        cloneDrawer.classList.remove('is-open');
        cloneDrawer.setAttribute('aria-hidden', 'true');
      }

      const styleTag = document.createElement('style');
      styleTag.textContent = cssText;
      const cssLink = docClone.querySelector('link[href="styles.css"]');
      if (cssLink) cssLink.replaceWith(styleTag);

      const embedScript = document.createElement('script');
      embedScript.textContent = `window.__EMBEDDED_LETTER__ = ${JSON.stringify(state).replace(/<\//g, '<\\/')};`;
      const appScript = document.createElement('script');
      appScript.textContent = jsText;

      const oldScript = docClone.querySelector('script[src="app.js"]');
      if (oldScript) {
        oldScript.parentNode.insertBefore(embedScript, oldScript);
        oldScript.replaceWith(appScript);
      }

      const blob = new Blob(['<!DOCTYPE html>\n' + docClone.outerHTML], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'digital-letter-keepsake.html';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded self-contained keepsake HTML!');
    } catch {
      showToast('Standalone export requires serving over http/https; use Copy Shareable Link instead.');
    }
  }

  /* =========================================================
     EVENT BINDINGS
     ========================================================= */
  el.waxSealBtn.addEventListener('click', revealSpread);
  el.skipToEditBtn.addEventListener('click', revealSpread);
  el.resealBtn.addEventListener('click', closeToEnvelope);

  document.querySelectorAll('.polaroid-card').forEach((card) => {
    const slot = Number(card.dataset.slot);
    const frame = card.querySelector('.polaroid-frame');
    const fileInput = card.querySelector(`[data-file-slot="${slot}"]`);
    const removeBtn = card.querySelector(`[data-remove-slot="${slot}"]`);
    const captionInput = document.getElementById(`polaroid-cap-${slot}`);

    frame.addEventListener('click', (e) => {
      if (mode !== 'edit' || e.target === removeBtn) return;
      fileInput.click();
    });

    frame.addEventListener('keydown', (e) => {
      if (mode !== 'edit') return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
      }
    });

    frame.addEventListener('dragover', (e) => {
      if (mode !== 'edit') return;
      e.preventDefault();
      frame.classList.add('is-dragover');
    });

    frame.addEventListener('dragleave', () => frame.classList.remove('is-dragover'));

    frame.addEventListener('drop', (e) => {
      if (mode !== 'edit') return;
      e.preventDefault();
      frame.classList.remove('is-dragover');
      const file = e.dataTransfer?.files?.[0];
      if (file) handlePhotoFile(slot, file);
    });

    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (file) handlePhotoFile(slot, file);
      fileInput.value = '';
    });

    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.photos[slot] = '';
      persistDraft();
      renderPolaroids();
    });

    captionInput.addEventListener('input', () => {
      sharedMode = false;
      state.captions[slot] = captionInput.value;
      persistDraft();
    });
  });

  el.inlineHeadingInput.addEventListener('input', () => {
    sharedMode = false;
    state.heading = el.inlineHeadingInput.value;
    el.renderedHeading.textContent = state.heading;
    el.peekOccasion.textContent = state.heading || 'A Keepsake Note';
    persistDraft();
  });

  el.inlineLetterInput.addEventListener('input', () => {
    sharedMode = false;
    state.body = el.inlineLetterInput.value;
    el.peekPreview.textContent = (state.body || '').replace(/\s+/g, ' ').trim();
    persistDraft();
    renderLetterBody();
  });

  el.inlineQuestionInput.addEventListener('input', () => {
    sharedMode = false;
    state.question = el.inlineQuestionInput.value;
    el.renderedQuestion.textContent = state.question;
    persistDraft();
  });

  el.inlineSignoffInput.addEventListener('input', () => {
    sharedMode = false;
    state.signoff = el.inlineSignoffInput.value;
    el.renderedSignoff.textContent = state.signoff;
    persistDraft();
  });

  el.inlineTapeInput.addEventListener('input', () => {
    sharedMode = false;
    state.tapeLabel = el.inlineTapeInput.value;
    el.renderedTapeLabel.textContent = state.tapeLabel;
    persistDraft();
  });

  el.choiceYesBtn.addEventListener('click', () => {
    answerState = 'yes';
    el.choiceYesBtn.setAttribute('aria-pressed', 'true');
    el.choiceNoBtn.setAttribute('aria-pressed', 'false');
    el.answerFeedback.textContent = state.yesReply || 'You just made my whole week.';
    if (state.showHearts) burstCelebration(el.choiceYesBtn);
  });

  el.choiceNoBtn.addEventListener('click', () => {
    if (state.playfulNo) {
      el.choiceNoBtn.classList.remove('is-dodging');
      void el.choiceNoBtn.offsetWidth;
      el.choiceNoBtn.classList.add('is-dodging');
      el.answerFeedback.textContent = 'Hmm, try the other box?';
      return;
    }
    answerState = 'no';
    el.choiceYesBtn.setAttribute('aria-pressed', 'false');
    el.choiceNoBtn.setAttribute('aria-pressed', 'true');
    el.answerFeedback.textContent = 'Thank you for reading.';
  });

  function applySpotifyUrl(raw) {
    const embed = parseSpotifyEmbedUrl(raw);
    if (!embed && raw.trim() !== '') {
      showToast('Paste a valid open.spotify.com track, album, or playlist link.');
      return;
    }
    sharedMode = false;
    state.spotifyUrl = raw.trim();
    persistDraft();
    renderSpotify();
  }

  el.applySpotifyBtn.addEventListener('click', () => applySpotifyUrl(el.inlineSpotifyInput.value));
  el.inlineSpotifyInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applySpotifyUrl(el.inlineSpotifyInput.value);
    }
  });
  el.clearSpotifyBtn.addEventListener('click', () => {
    sharedMode = false;
    state.spotifyUrl = '';
    persistDraft();
    renderSpotify();
  });

  el.menuFab.addEventListener('click', openDrawer);
  el.closeDrawerBtn.addEventListener('click', closeDrawer);
  el.drawerBackdrop.addEventListener('click', closeDrawer);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.studioDrawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  document.querySelectorAll('[data-set-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.setMode;
      render();
    });
  });

  document.querySelectorAll('[data-font-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sharedMode = false;
      state.font = btn.dataset.fontPick;
      persistDraft();
      render();
    });
  });

  document.querySelectorAll('[data-board-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sharedMode = false;
      state.board = btn.dataset.boardPick;
      persistDraft();
      render();
    });
  });

  document.querySelectorAll('[data-paper-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sharedMode = false;
      state.paper = btn.dataset.paperPick;
      persistDraft();
      render();
    });
  });

  el.optShowQuestion.addEventListener('change', () => {
    sharedMode = false;
    state.showQuestion = el.optShowQuestion.checked;
    persistDraft();
    render();
  });

  el.optPlayfulNo.addEventListener('change', () => {
    sharedMode = false;
    state.playfulNo = el.optPlayfulNo.checked;
    persistDraft();
  });

  el.optShowHearts.addEventListener('change', () => {
    sharedMode = false;
    state.showHearts = el.optShowHearts.checked;
    persistDraft();
    render();
  });

  el.drawerRecipient.addEventListener('input', () => {
    sharedMode = false;
    state.recipient = el.drawerRecipient.value;
    persistDraft();
    el.envRecipientName.textContent = state.recipient || 'Someone Special';
  });

  el.drawerSpotify.addEventListener('change', () => applySpotifyUrl(el.drawerSpotify.value));

  el.drawerYesLabel.addEventListener('input', () => {
    sharedMode = false;
    state.yesLabel = el.drawerYesLabel.value;
    persistDraft();
    el.labelYes.textContent = state.yesLabel || 'Yes';
  });

  el.drawerNoLabel.addEventListener('input', () => {
    sharedMode = false;
    state.noLabel = el.drawerNoLabel.value;
    persistDraft();
    el.labelNo.textContent = state.noLabel || 'No';
  });

  el.drawerYesReply.addEventListener('input', () => {
    sharedMode = false;
    state.yesReply = el.drawerYesReply.value;
    persistDraft();
  });

  document.querySelectorAll('[data-starter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.starter;
      if (!STARTERS[key]) return;
      sharedMode = false;
      const keepPhotos = key === 'blank' ? ['', '', ''] : state.photos;
      const keepCaptions = key === 'blank' ? ['', '', ''] : state.captions;
      state = {
        ...structuredClone(DEFAULT_DATA),
        ...STARTERS[key],
        photos: keepPhotos,
        captions: keepCaptions
      };
      answerState = null;
      el.answerFeedback.textContent = '';
      persistDraft();
      render();
      showToast(`Loaded "${btn.textContent.trim()}" template`);
    });
  });

  el.previewEnvelopeBtn.addEventListener('click', closeToEnvelope);
  el.copyShareLinkBtn.addEventListener('click', copyShareLink);
  el.downloadHtmlBtn.addEventListener('click', downloadStandaloneHtml);

  // Boot: always start at the animated wax-sealed envelope!
  loadInitialState();
  render();
})();
