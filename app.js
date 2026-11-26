/* ===== Starożytna Grecja — interakcje ===== */
(function () {
  'use strict';

  var PAGE_KEY = document.body.getAttribute('data-page') || 'grecja';

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1160) {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- progress bar ---------- */
  var progress = document.getElementById('progress');
  function updateProgress() {
    if (!progress) return;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop || document.body.scrollTop) / max * 100 : 0;
    progress.style.width = Math.min(100, Math.max(0, pct)) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- active nav link ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var targets = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    targets.forEach(function (t) { spy.observe(t); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.section-head, .panel, .card, .note, .table-wrap, .term, .flashcard, .checklist label');
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- glossary search ---------- */
  var search = document.getElementById('glossarySearch');
  var terms = Array.prototype.slice.call(document.querySelectorAll('#glossary .term'));
  var empty = document.getElementById('glossaryEmpty');
  if (search) {
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      var visible = 0;
      terms.forEach(function (term) {
        var hit = term.textContent.toLowerCase().indexOf(q) !== -1;
        term.hidden = !hit;
        if (hit) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  }

  /* ---------- flashcards ---------- */
  document.querySelectorAll('.flashcard').forEach(function (card) {
    card.setAttribute('aria-pressed', 'false');
    card.addEventListener('click', function () {
      var flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    });
  });

  /* ---------- quiz ---------- */
  var questions = window.QUIZ_DATA || [
    {
      q: 'Czym było greckie polis?',
      a: ['Niezależnym miastem-państwem', 'Dzielnicą Aten', 'Świątynią na akropolu', 'Rodzajem greckiego statku'],
      c: 0, topic: 'ateny', topicLabel: 'Demokratyczne Ateny',
      why: 'Polis to niezależne miasto-państwo, które miało własne prawa, armię i bogów opiekunów.'
    },
    {
      q: 'Kto w Atenach miał pełne prawa polityczne?',
      a: ['Wszyscy mieszkańcy Aten', 'Dorośli mężczyźni urodzeni w Atenach', 'Kobiety i niewolnicy', 'Tylko najbogatsi kupcy'],
      c: 1, topic: 'ateny', topicLabel: 'Demokratyczne Ateny',
      why: 'Obywatelami byli dorośli mężczyźni urodzeni w Atenach. Kobiety, niewolnicy i metojkowie nie mieli praw politycznych.'
    },
    {
      q: 'Gdzie obradowało ateńskie Zgromadzenie Ludowe?',
      a: ['Na agorze', 'Na akropolu', 'Na wzgórzu Pnyks', 'W Delfach'],
      c: 2, topic: 'ateny', topicLabel: 'Demokratyczne Ateny',
      why: 'Zgromadzenie Ludowe zbierało się na wzgórzu Pnyks, gdzie obywatele głosowali nad prawami i decyzjami państwa.'
    },
    {
      q: 'Czym był ostracyzm?',
      a: ['Skazaniem obywatela na 10 lat wygnania', 'Podatkiem od handlu', 'Losowaniem urzędników', 'Spartańskim wychowaniem chłopców'],
      c: 0, topic: 'ateny', topicLabel: 'Demokratyczne Ateny',
      why: 'Ostracyzm polegał na wygnaniu na 10 lat obywatela, który zagrażał demokracji. Imiona zapisywano na skorupkach.'
    },
    {
      q: 'Który ateński strateg doprowadził miasto do „złotego wieku”?',
      a: ['Leonidas', 'Miltiades', 'Perykles', 'Temistokles'],
      c: 2, topic: 'ateny', topicLabel: 'Demokratyczne Ateny',
      why: 'Perykles rządził Atenami w V w. p.n.e. i doprowadził je do rozkwitu politycznego oraz kulturalnego.'
    },
    {
      q: 'Ilu królów stało na czele Sparty?',
      a: ['Jednego', 'Dwóch', 'Trzech', 'Pięciu'],
      c: 1, topic: 'sparta', topicLabel: 'Sparta i wojny z Persami',
      why: 'W Sparcie panowało równocześnie dwóch królów, a władzę ograniczały Rada Starszych (Geruzja) i eforzy.'
    },
    {
      q: 'Kim byli heloci w Sparcie?',
      a: ['Najlepszymi wojownikami', 'Niewolnikami państwowymi', 'Kapłanami Zeusa', 'Cudzoziemskimi kupcami'],
      c: 1, topic: 'sparta', topicLabel: 'Sparta i wojny z Persami',
      why: 'Heloci byli niewolnikami państwowymi, którzy uprawiali ziemię, dzięki czemu Spartanie mogli zajmować się wojskiem.'
    },
    {
      q: 'Czym była falanga?',
      a: ['Świątynią bogini Ateny', 'Zwartym szykiem hoplitów', 'Łodzią wojenną', 'Rodzajem igrzysk'],
      c: 1, topic: 'sparta', topicLabel: 'Sparta i wojny z Persami',
      why: 'Falanga to zwarty szyk ciężkozbrojnych piechurów (hoplitów) z długimi włóczniami i tarczami.'
    },
    {
      q: 'Kto dowodził Ateńczykami w bitwie pod Maratonem w 490 r. p.n.e.?',
      a: ['Miltiades', 'Leonidas', 'Perykles', 'Aleksander'],
      c: 0, topic: 'sparta', topicLabel: 'Sparta i wojny z Persami',
      why: 'Pod Maratonem wojskami ateńskimi dowodził Miltiades. Grecy pokonali liczniejszą armię perską.'
    },
    {
      q: 'Kto dowodził Spartanami pod Termopilami w 480 r. p.n.e.?',
      a: ['Temistokles', 'Leonidas', 'Filip II', 'Pauzaniasz'],
      c: 1, topic: 'sparta', topicLabel: 'Sparta i wojny z Persami',
      why: 'Król Leonidas i jego 300 Spartan bronili wąskiego przejścia pod Termopilami.'
    },
    {
      q: 'Która bitwa morska z 480 r. p.n.e. zakończyła się zwycięstwem Greków?',
      a: ['Maraton', 'Plateje', 'Salamina', 'Issos'],
      c: 2, topic: 'sparta', topicLabel: 'Sparta i wojny z Persami',
      why: 'Pod Salaminą Temistokles rozbił flotę perską. W tym samym roku Grecy przegrali pod Termopilami.'
    },
    {
      q: 'Który bóg był najwyższym bogiem greckiego Olimpu?',
      a: ['Posejdon', 'Hades', 'Zeus', 'Apollo'],
      c: 2, topic: 'bogowie', topicLabel: 'Bogowie i mity',
      why: 'Zeus był władcą nieba i piorunów, najwyższym z bogów mieszkających na Olimpie.'
    },
    {
      q: 'Kto był greckim bogiem mórz?',
      a: ['Posejdon', 'Hermes', 'Ares', 'Hefajstos'],
      c: 0, topic: 'bogowie', topicLabel: 'Bogowie i mity',
      why: 'Posejdon władał morzami i trzęsieniami ziemi. Hermes był posłańcem bogów, Ares bogiem wojny, a Hefajstos bogiem ognia.'
    },
    {
      q: 'Czym była wyrocznia delficka?',
      a: ['Świątynią Zeusa w Olimpii', 'Miejscem wróżb Apollina w Delfach', 'Teatrem w Atenach', 'Radą starszych w Sparcie'],
      c: 1, topic: 'bogowie', topicLabel: 'Bogowie i mity',
      why: 'W Delfach kapłanka Pytia przekazywała ludziom odpowiedzi boga Apollina. Wróżby były często dwuznaczne.'
    },
    {
      q: 'Kto jest nazywany „ojcem historii”?',
      a: ['Sokrates', 'Herodot', 'Homer', 'Arystoteles'],
      c: 1, topic: 'kultura', topicLabel: 'Kultura starożytnej Grecji',
      why: 'Herodot opisał dzieje wojen perskich i dlatego nazywamy go „ojcem historii”.'
    },
    {
      q: 'Kiedy odbyły się pierwsze igrzyska olimpijskie?',
      a: ['776 p.n.e.', '490 p.n.e.', '431 p.n.e.', '323 p.n.e.'],
      c: 0, topic: 'kultura', topicLabel: 'Kultura starożytnej Grecji',
      why: 'Pierwsze igrzyska odbyły się w 776 r. p.n.e. w Olimpii ku czci Zeusa. Rozgrywano je co 4 lata.'
    },
    {
      q: 'Jak nazywa się najważniejsza świątynia na ateńskim akropolu?',
      a: ['Partenon', 'Panteon', 'Amfiteatr', 'Agora'],
      c: 0, topic: 'kultura', topicLabel: 'Kultura starożytnej Grecji',
      why: 'Partenon to świątynia Ateny Partenos na akropolu ateńskim, symbol greckiej architektury.'
    },
    {
      q: 'Który grecki filozof był nauczycielem Aleksandra Wielkiego?',
      a: ['Sokrates', 'Platon', 'Arystoteles', 'Pitagoras'],
      c: 2, topic: 'aleksander', topicLabel: 'Imperium Aleksandra Wielkiego',
      why: 'Arystoteles uczył młodego Aleksandra. Sokrates i Platon żyli wcześniej, a Pitagoras był matematykiem.'
    },
    {
      q: 'Kto był ojcem Aleksandra Wielkiego?',
      a: ['Filip II', 'Perykles', 'Leonidas', 'Dariusz III'],
      c: 0, topic: 'aleksander', topicLabel: 'Imperium Aleksandra Wielkiego',
      why: 'Filip II wzmocnił Macedonię i w 338 r. p.n.e. pokonał Greków pod Cheroneją.'
    },
    {
      q: 'Do jakiej rzeki dotarł Aleksander Wielki w Indiach?',
      a: ['Nilu', 'Eufratu', 'Indusu', 'Dunaju'],
      c: 2, topic: 'aleksander', topicLabel: 'Imperium Aleksandra Wielkiego',
      why: 'Aleksander dotarł aż nad rzekę Indus. Zmarł w 323 r. p.n.e. w Babilonie.'
    },
    {
      q: 'Czym jest hellenizm?',
      a: ['Kulturą łączącą wzorce greckie i wschodnie', 'Ustrojdem Sparty', 'Zbiorem mitów o Heraklesie', 'Systemem wychowania wojskowego'],
      c: 0, topic: 'aleksander', topicLabel: 'Imperium Aleksandra Wielkiego',
      why: 'Hellenizm to kultura powstała po podbojach Aleksandra z połączenia tradycji greckich i wschodnich.'
    },
    {
      q: 'Gdzie stała latarnia morska uznawana za jeden z siedmiu cudów świata?',
      a: ['W Olimpii', 'W Aleksandrii, na wyspie Faros', 'W Atenach, na akropolu', 'W Babilonie'],
      c: 1, topic: 'aleksander', topicLabel: 'Imperium Aleksandra Wielkiego',
      why: 'Latarnia na Faros w Aleksandrii miała ok. 100 m wysokości i wskazywała statkom drogę do portu.'
    }
  ];

  window.QUIZ_DATA = questions;

  var quiz = document.getElementById('quiz');
  var qText = document.getElementById('qText');
  var answersBox = document.getElementById('answers');
  var feedback = document.getElementById('feedback');
  var nextBtn = document.getElementById('nextBtn');
  var restartBtn = document.getElementById('restartBtn');
  var quizTop = document.querySelector('.quiz-top');
  var quizBody = document.querySelector('.quiz-body');
  var quizResult = document.getElementById('quizResult');
  var qCounter = document.getElementById('qCounter');
  var qScore = document.getElementById('qScore');
  var quizBar = document.getElementById('quizBar');
  var resultScore = document.getElementById('resultScore');
  var resultTotal = document.getElementById('resultTotal');
  var resultText = document.getElementById('resultText');
  var againBtn = document.getElementById('againBtn');

  /* losowa kolejność odpowiedzi */
  questions.forEach(function (item) {
    var opts = item.a.map(function (text, i) { return { text: text, ok: i === item.c }; });
    for (var i = opts.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp;
    }
    item.a = opts.map(function (o) { return o.text; });
    for (var k = 0; k < opts.length; k++) { if (opts[k].ok) { item.c = k; break; } }
  });

  if (quiz && qText && answersBox) {
    var current = 0;
    var score = 0;
    var answered = false;
    var missed = [];

    if (resultTotal) resultTotal.textContent = questions.length;
    if (qScore) qScore.textContent = 'Punkty: 0';

    function renderQuestion() {
      answered = false;
      var item = questions[current];
      qCounter.textContent = 'Pytanie ' + (current + 1) + ' z ' + questions.length;
      quizBar.style.width = (current / questions.length * 100) + '%';
      qText.textContent = item.q;
      feedback.textContent = '';
      feedback.className = 'feedback';
      nextBtn.disabled = true;
      nextBtn.textContent = current === questions.length - 1 ? 'Zobacz wynik' : 'Następne pytanie';
      answersBox.innerHTML = '';

      item.a.forEach(function (text, i) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'answer';
        var letter = document.createElement('span');
        letter.className = 'letter';
        letter.textContent = 'ABCD'[i];
        var label = document.createElement('span');
        label.textContent = text;
        btn.appendChild(letter);
        btn.appendChild(label);
        btn.addEventListener('click', function () { choose(i, btn); });
        answersBox.appendChild(btn);
      });
    }

    function choose(i, btn) {
      if (answered) return;
      answered = true;
      var item = questions[current];
      var buttons = answersBox.querySelectorAll('.answer');
      buttons.forEach(function (b) { b.disabled = true; });

      if (i === item.c) {
        btn.classList.add('correct');
        score++;
        qScore.textContent = 'Punkty: ' + score;
        feedback.textContent = 'Dobrze! ' + item.why;
        feedback.className = 'feedback ok';
      } else {
        btn.classList.add('wrong');
        buttons[item.c].classList.add('correct');
        feedback.textContent = 'Niestety nie. ' + item.why;
        feedback.className = 'feedback no';
        missed.push(item);
      }
      nextBtn.disabled = false;
    }

    function next() {
      if (current < questions.length - 1) {
        current++;
        renderQuestion();
      } else {
        showResult();
      }
    }

    function showResult() {
      quizBar.style.width = '100%';
      quizTop.hidden = true;
      quizBody.hidden = true;
      quizResult.hidden = false;
      resultScore.textContent = score;
      var pct = score / questions.length;

      var msg;
      if (pct >= 0.9) {
        msg = 'Świetnie! Jesteś gotowy na sprawdzian. Możesz jeszcze raz przejrzeć daty dla pewności.';
      } else if (pct >= 0.7) {
        msg = 'Dobry wynik! Wróć do tematów, w których popełniłeś błędy, i spróbuj ponownie.';
      } else if (pct >= 0.5) {
        msg = 'Podstawy masz, ale warto powtórzyć notatki i fiszki, a potem rozwiązać test jeszcze raz.';
      } else {
        msg = 'Zacznij od przeczytania notatek dział po dziale i przejrzenia fiszek, a potem wróć do testu.';
      }

      var unique = [];
      missed.forEach(function (m) {
        if (!unique.some(function (u) { return u.topic === m.topic; })) unique.push(m);
      });
      if (unique.length) {
        msg += ' Do powtórki: ' + unique.map(function (u) { return u.topicLabel; }).join(', ') + '.';
      }
      resultText.textContent = msg;
      try {
        var best = Number(localStorage.getItem(PAGE_KEY + '-best') || 0);
        if (score > best) localStorage.setItem(PAGE_KEY + '-best', String(score));
      } catch (e) { /* brak dostępu do localStorage */ }
    }

    function restart() {
      current = 0;
      score = 0;
      missed = [];
      quizTop.hidden = false;
      quizBody.hidden = false;
      quizResult.hidden = true;
      qScore.textContent = 'Punkty: 0';
      renderQuestion();
      quiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    nextBtn.addEventListener('click', next);
    restartBtn.addEventListener('click', restart);
    againBtn.addEventListener('click', restart);
    renderQuestion();
  }

  /* ---------- checklist ---------- */
  var checks = Array.prototype.slice.call(document.querySelectorAll('#checklistList input[type="checkbox"]'));
  var checkProgress = document.getElementById('checkProgress');
  if (checks.length && checkProgress) {
    var saved = [];
    try { saved = JSON.parse(localStorage.getItem(PAGE_KEY + '-checklist') || '[]'); } catch (e) { saved = []; }
    checks.forEach(function (c, i) { c.checked = saved.indexOf(i) !== -1; });

    function updateChecks() {
      var done = checks.filter(function (c) { return c.checked; }).length;
      checkProgress.textContent = done + ' z ' + checks.length + ' tematów opanowanych';
      try {
        localStorage.setItem(PAGE_KEY + '-checklist', JSON.stringify(
          checks.map(function (c, i) { return c.checked ? i : -1; }).filter(function (i) { return i !== -1; })
        ));
      } catch (e) { /* ignorujemy */ }
    }
    checks.forEach(function (c) { c.addEventListener('change', updateChecks); });
    updateChecks();
  }
})();
