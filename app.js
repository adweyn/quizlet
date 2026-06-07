/* C:\Users\User\.gemini\antigravity\scratch\physics-mindmap-quizlet\app.js */

// Global State
let allFormulas = [];
let currentCategory = 'all';
let flashcardIndex = 0;
let flashcardDeck = [];
let masteredCardIds = new Set();
let reviewCardIds = new Set();

// Matching Game State
let gameCards = [];
let selectedCards = [];
let matchedCount = 0;
let gameTimerInterval = null;
let gameStartTime = null;
let gameElapsedTime = 0;
let bestGameTime = localStorage.getItem('physics_best_time') ? parseInt(localStorage.getItem('physics_best_time')) : null;

// Explorer State
let currentSelectedFormulaId = null;

// Load Formulas from data.js
function initializeFormulas() {
  allFormulas = [];
  for (const [topicKey, topicData] of Object.entries(physicsData.topics)) {
    for (const [subtopicKey, subtopicData] of Object.entries(topicData.subtopics)) {
      subtopicData.formulas.forEach(formula => {
        allFormulas.push({
          ...formula,
          topicKey: topicKey,
          topicName: topicData.name,
          topicColor: topicData.color,
          subtopicKey: subtopicKey,
          subtopicName: subtopicData.name
        });
      });
    }
  }
}

// Helper: Math renderer with fallback
function renderMath(element, latexString, isDisplayMode = false) {
  if (window.katex) {
    try {
      window.katex.render(latexString, element, {
        displayMode: isDisplayMode,
        throwOnError: false
      });
      return;
    } catch (e) {
      console.warn("KaTeX failed to render, using fallback.", e);
    }
  }
  
  // Robust fallback logic converting LaTeX to clean unicode math
  let s = latexString;
  
  // 1. Convert vectors \vec{x} -> x⃗ (using unicode combining right arrow \u20D7)
  s = s.replace(/\\vec\{(\w+)\}/g, '$1⃗');
  
  // 2. Convert subscripts: _{sub} or _sub -> <sub>sub</sub>
  s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
  s = s.replace(/_(\w)/g, '<sub>$1</sub>');
  
  // 3. Convert superscripts: ^{sup} or ^sup -> <sup>sup</sup>
  s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
  s = s.replace(/\^(\w)/g, '<sup>$1</sup>');
  
  // 4. Convert fractions \frac{A}{B} -> (A) / (B)
  s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1) / ($2)');
  
  // 5. Remove text blocks \text{...} -> ...
  s = s.replace(/\\text\{([^{}]+)\}/g, '$1');

  // 6. Replace Greek letters and math symbols
  const symbols = {
    '\\Delta': 'Δ',
    '\\cdot': '·',
    '\\pm': '±',
    '\\quad': ' ',
    '\\omega': 'ω',
    '\\nu': 'ν',
    '\\pi': 'π',
    '\\rho': 'ρ',
    '\\alpha': 'α',
    '\\sigma': 'σ',
    '\\theta': 'θ',
    '\\varepsilon': 'ε',
    '\\mu': 'μ',
    '\\eta': 'η',
    '\\lambda': 'λ',
    '\\varphi': 'φ',
    '\\sum': 'Σ',
    '\\approx': '≈',
    '\\sim': '~',
    '\\sqrt': '√',
    '\\leq': '≤',
    '\\geq': '≥',
    '\\neq': '≠',
    '\\Rightarrow': '⇒',
    '\\circ': '°',
    '\\infty': '∞',
    '\\\\': '<br>'
  };

  for (const [latex, unicode] of Object.entries(symbols)) {
    const escaped = latex.replace(/\\/g, '\\\\');
    s = s.replace(new RegExp(escaped, 'g'), unicode);
  }

  // 7. Clean up remaining backslashes and braces
  s = s.replace(/[\{\}]/g, '');
  s = s.replace(/\\/g, '');

  element.innerHTML = `<span style="font-family: var(--font-mono); font-weight: 500; font-size: ${isDisplayMode ? '0.8em' : '0.95em'};">${s}</span>`;
}

// Auto-renders inline math in a container element
function autoRenderMath(container) {
  if (!container) return;
  if (window.katex && window.renderMathInElement) {
    try {
      window.renderMathInElement(container, {
        delimiters: [
          {left: '$$', right: '$$', display: true},
          {left: '$', right: '$', display: false}
        ],
        throwOnError: false,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
      });
      return;
    } catch (e) {
      console.warn("KaTeX auto-render failed, using fallback.", e);
    }
  }

  // Fallback: search text nodes inside container for $...$ blocks and parse them
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
  let node;
  const nodesToReplace = [];

  while (node = walker.nextNode()) {
    if (node.nodeValue && node.nodeValue.includes('$')) {
      nodesToReplace.push(node);
    }
  }

  nodesToReplace.forEach(textNode => {
    const parent = textNode.parentNode;
    if (!parent) return;
    const tagName = parent.tagName.toUpperCase();
    if (tagName === 'SCRIPT' || tagName === 'STYLE' || tagName === 'CODE' || tagName === 'PRE') return;
    if (parent.classList.contains('variable-symbol')) return;

    const text = textNode.nodeValue;
    // Use regex to properly match $...$ pairs
    const parts = text.split(/(?<!\\)\$/g);

    if (parts.length > 2) {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < parts.length; i++) {
        if (i % 2 === 0) {
          fragment.appendChild(document.createTextNode(parts[i]));
        } else {
          const span = document.createElement('span');
          span.style.fontFamily = 'var(--font-sans)';
          span.style.fontWeight = '500';
          renderMath(span, parts[i]);
          fragment.appendChild(span);
        }
      }
      parent.replaceChild(fragment, textNode);
    }
  });
}

// Render math in specific container (not whole body)
function renderMathInContainer(container) {
  if (!container) return;
  autoRenderMath(container);
}

// Navigation Controller
function setupNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.view-section');

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      
      // Toggle active states
      navButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      sections.forEach(sec => {
        if (sec.id === targetId) {
          sec.classList.add('active');
        } else {
          sec.classList.remove('active');
        }
      });

      // Tab specific initializations
      if (targetId === 'mindmap-section') {
        renderMindmap();
      } else if (targetId === 'flashcard-section') {
        initializeFlashcardDeck(currentCategory);
      } else if (targetId === 'game-section') {
        // Stop timer if leaving game, though moving here restarts it
      } else if (targetId === 'explorer-section') {
        initializeExplorer();
      }
    });
  });

  // Logo Click
  document.getElementById('logo-refresh').addEventListener('click', () => {
    document.getElementById('nav-mindmap').click();
  });
}

// ==========================================================================
// MINDMAP CONTROLLER
// ==========================================================================
let mindmapExpandedTopic = null;

function renderMindmap() {
  const container = document.getElementById('mindmap-container');
  const svg = document.getElementById('mindmap-svg');
  
  // Clear previous nodes (excluding instructions/SVG)
  const existingNodes = container.querySelectorAll('.mindmap-node');
  existingNodes.forEach(node => node.remove());
  svg.innerHTML = '';

  const w = container.clientWidth;
  const h = container.clientHeight;
  const centerX = w / 2;
  const centerY = h / 2;

  // 1. Create central core node
  const coreNode = document.createElement('div');
  coreNode.className = 'mindmap-node node-core';
  coreNode.style.left = `${centerX - 60}px`;
  coreNode.style.top = `${centerY - 60}px`;
  coreNode.innerHTML = `<span>Фізика</span>НМТ`;
  container.appendChild(coreNode);

  // Topic branches metadata (5 topics, evenly spread around circle)
  const topics = [
    { key: 'mechanics', name: 'Механіка', angle: -126, color: 'var(--color-mech)' },
    { key: 'thermodynamics', name: 'МКТ & Термо', angle: -54, color: 'var(--color-therm)' },
    { key: 'electrodynamics', name: 'Електродинаміка', angle: 18, color: 'var(--color-elec)' },
    { key: 'oscillations_waves', name: 'Коливання & Хвилі', angle: 90, color: 'var(--color-waves)' },
    { key: 'quantum_nuclear', name: 'Квантова фізика', angle: 162, color: 'var(--color-quantum)' }
  ];

  const branchRadius = 170;
  const branchCoords = {};

  // 2. Render topic branches
  topics.forEach(topic => {
    const angleRad = (topic.angle * Math.PI) / 180;
    const branchX = centerX + branchRadius * Math.cos(angleRad);
    const branchY = centerY + branchRadius * Math.sin(angleRad);
    branchCoords[topic.key] = { x: branchX, y: branchY };

    const branch = document.createElement('div');
    branch.className = `mindmap-node node-branch ${topic.key}`;
    branch.innerText = topic.name;
    
    // Position absolute center offsets
    container.appendChild(branch);
    const offsetW = branch.clientWidth / 2;
    const offsetH = branch.clientHeight / 2;
    branch.style.left = `${branchX - offsetW}px`;
    branch.style.top = `${branchY - offsetH}px`;

    // Connect core to branch
    drawConnector(centerX, centerY, branchX, branchY, topic.color, true);

    // Event handler: expand topic subtopics
    branch.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mindmapExpandedTopic === topic.key) {
        mindmapExpandedTopic = null;
      } else {
        mindmapExpandedTopic = topic.key;
      }
      renderMindmap();
    });
  });

  // 3. Render subtopic leaf nodes for expanded topic
  if (mindmapExpandedTopic) {
    const activeTopicData = physicsData.topics[mindmapExpandedTopic];
    const subtopicKeys = Object.keys(activeTopicData.subtopics);
    const subtopicCount = subtopicKeys.length;
    
    const baseCoords = branchCoords[mindmapExpandedTopic];
    const activeColor = topics.find(t => t.key === mindmapExpandedTopic).color;

    // Place subtopics around the topic branch
    // Spread angle depends on the parent angle
    const parentTopic = topics.find(t => t.key === mindmapExpandedTopic);
    const baseAngle = parentTopic.angle;
    const spread = 120; // total spread angle in degrees
    const step = subtopicCount > 1 ? spread / (subtopicCount - 1) : 0;
    const leafRadius = 135;

    subtopicKeys.forEach((subKey, idx) => {
      const offsetAngle = baseAngle - (spread / 2) + (idx * step);
      const angleRad = (offsetAngle * Math.PI) / 180;
      const leafX = baseCoords.x + leafRadius * Math.cos(angleRad);
      const leafY = baseCoords.y + leafRadius * Math.sin(angleRad);

      const leaf = document.createElement('div');
      leaf.className = 'mindmap-node node-leaf';
      leaf.innerText = activeTopicData.subtopics[subKey].name;

      container.appendChild(leaf);
      const offsetW = leaf.clientWidth / 2;
      const offsetH = leaf.clientHeight / 2;
      leaf.style.left = `${leafX - offsetW}px`;
      leaf.style.top = `${leafY - offsetH}px`;

      // Connect topic branch to subtopic leaf
      drawConnector(baseCoords.x, baseCoords.y, leafX, leafY, activeColor, false);

      // Event handler: Go to Formula Explorer filtered by this subtopic
      leaf.addEventListener('click', (e) => {
        e.stopPropagation();
        goToExplorerSubtopic(subKey);
      });
    });
  }
}

// Dynamic SVG curve generator
function drawConnector(x1, y1, x2, y2, strokeColor, isCoreToBranch) {
  const svg = document.getElementById('mindmap-svg');

  // Draw a smooth cubic bezier curve instead of straight line
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  
  // Control points: pull towards core center slightly for organic look
  const cx1 = x1 + (x2 - x1) * 0.25;
  const cy1 = y1 + (y2 - y1) * 0.25;
  const cx2 = x1 + (x2 - x1) * 0.75;
  const cy2 = y1 + (y2 - y1) * 0.75;

  const d = `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;

  path.setAttribute('d', d);
  path.setAttribute('class', 'mindmap-path');
  path.setAttribute('stroke', strokeColor);
  path.style.opacity = isCoreToBranch ? '0.4' : '0.7';

  // Add animated flow pulses to active connections
  if (!isCoreToBranch) {
    const pulsePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pulsePath.setAttribute('d', d);
    pulsePath.setAttribute('class', 'mindmap-path path-pulse');
    pulsePath.setAttribute('stroke', strokeColor);
    pulsePath.style.opacity = '0.35';
    svg.appendChild(pulsePath);
  }

  svg.appendChild(path);
}

// Redirect and filter in Explorer view
function goToExplorerSubtopic(subtopicKey) {
  document.getElementById('nav-explorer').click();
  const searchInput = document.getElementById('explorer-search');
  searchInput.value = ''; // clear search
  
  // Find first formula of this subtopic and select it
  const firstSubFormula = allFormulas.find(f => f.subtopicKey === subtopicKey);
  if (firstSubFormula) {
    selectFormula(firstSubFormula.id);
  }
}

// ==========================================================================
// FLASHCARDS CONTROLLER
// ==========================================================================
function initializeFlashcardDeck(topicFilter = 'all') {
  currentCategory = topicFilter;
  
  // Filter formulas
  if (topicFilter === 'all') {
    flashcardDeck = [...allFormulas];
  } else {
    flashcardDeck = allFormulas.filter(f => f.topicKey === topicFilter);
  }

  flashcardIndex = 0;
  
  // Render deck pills active states
  const pills = document.querySelectorAll('#card-topic-selectors .pill-btn');
  pills.forEach(pill => {
    if (pill.getAttribute('data-topic') === topicFilter) {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });

  updateFlashcardUI();
}

function updateFlashcardUI() {
  const deckContainer = document.getElementById('card-deck');
  deckContainer.innerHTML = '';

  const detailsPanel = document.getElementById('card-details-panel');
  const detailsVars = document.getElementById('card-details-variables');
  const detailsPitfalls = document.getElementById('card-details-pitfalls');
  const detailsExample = document.getElementById('card-details-example');

  if (flashcardDeck.length === 0) {
    deckContainer.innerHTML = '<div class="no-selection-display"><div class="no-selection-icon">📭</div>Немає карток в даній категорії.</div>';
    document.getElementById('card-counter').innerText = '0 / 0';
    document.getElementById('card-progress-bar').style.width = '0%';
    detailsPanel.style.display = 'none';
    return;
  }

  // Set card counter
  document.getElementById('card-counter').innerText = `${flashcardIndex + 1} / ${flashcardDeck.length}`;
  
  // Update progress bar
  const progressPercent = ((flashcardIndex + 1) / flashcardDeck.length) * 100;
  document.getElementById('card-progress-bar').style.width = `${progressPercent}%`;

  const formula = flashcardDeck[flashcardIndex];

  // Render card structure (clean front and back)
  const card = document.createElement('div');
  card.className = 'flashcard';
  card.id = `card-${formula.id}`;

  card.innerHTML = `
    <!-- Front: Formula Name & Topic -->
    <div class="card-face card-face-front">
      <div class="card-header">
        <div class="card-topic-tag" style="color: ${formula.topicColor}">
          <span class="formula-item-icon" style="--item-theme: ${formula.topicColor}"></span>
          ${formula.topicName} • ${formula.subtopicName}
        </div>
        <div>Натисніть для перегляду формули</div>
      </div>
      <div class="card-body">
        <h3 class="card-title">${formula.name}</h3>
      </div>
      <div class="card-footer-tip">
        ${reviewCardIds.has(formula.id) ? '⚠️ Потребує повторення' : masteredCardIds.has(formula.id) ? '✅ Вивчено' : '❔ Нова картка'}
      </div>
    </div>

    <!-- Back: KaTeX Formula only (clean, large, Quizlet style) -->
    <div class="card-face card-face-back">
      <div class="card-header">
        <div style="color: ${formula.topicColor}; font-weight: 600;">${formula.name}</div>
        <div>Натисніть для перегляду назви</div>
      </div>
      <div class="card-body">
        <div class="card-formula-display" id="card-math-render-${formula.id}"></div>
      </div>
      <div class="card-footer-tip">
        💡 Натисніть кнопку «Деталі» нижче, щоб переглянути величини та приклади
      </div>
    </div>
  `;

  deckContainer.appendChild(card);

  // Render LaTeX Formula
  const mathElem = document.getElementById(`card-math-render-${formula.id}`);
  renderMath(mathElem, formula.formula, true);

  // Populate Collapsible Details Panel beneath card
  detailsVars.innerHTML = formula.variables.map(v => `
    <div class="variable-item">
      <span class="variable-symbol" data-latex="${v.symbol}">${v.symbol}</span>
      <span class="variable-desc">${v.name}</span>
      <span class="variable-unit">${v.unit}</span>
    </div>
  `).join('');

  // Render LaTeX in variable symbols inside details
  detailsVars.querySelectorAll('.variable-symbol').forEach(el => {
    renderMath(el, el.getAttribute('data-latex'));
  });

  // Pitfalls detail
  if (formula.pitfalls) {
    detailsPitfalls.style.display = 'block';
    detailsPitfalls.innerHTML = `<strong>⚠️ Пастка на НМТ:</strong> ${formula.pitfalls}`;
  } else {
    detailsPitfalls.style.display = 'none';
  }

  // Solved task detail
  if (formula.example) {
    detailsExample.style.display = 'block';
    detailsExample.innerHTML = `
      <div class="example-question"><strong>📝 Задача:</strong> ${formula.example.question}</div>
      <div class="example-solution" id="card-details-solution">${formula.example.solution}</div>
    `;
    // Auto render math inside details
    autoRenderMath(detailsExample);
  } else {
    detailsExample.style.display = 'none';
  }

  // Flip Toggle
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
}

function handleSwipe(direction) {
  const card = document.querySelector('.flashcard');
  if (!card) return;

  const currentFormula = flashcardDeck[flashcardIndex];

  if (direction === 'left') {
    card.classList.add('swipe-left');
    reviewCardIds.add(currentFormula.id);
    masteredCardIds.delete(currentFormula.id);
  } else {
    card.classList.add('swipe-right');
    masteredCardIds.add(currentFormula.id);
    reviewCardIds.delete(currentFormula.id);
  }

  // Move to next card after animation ends
  setTimeout(() => {
    if (flashcardDeck.length > 0) {
      flashcardIndex = (flashcardIndex + 1) % flashcardDeck.length;
      updateFlashcardUI();
    }
  }, 250);
}

// Setup Event Listeners for Flashcards
function setupFlashcardEvents() {
  document.getElementById('btn-prev').addEventListener('click', () => {
    if (flashcardDeck.length > 0) {
      flashcardIndex = (flashcardIndex - 1 + flashcardDeck.length) % flashcardDeck.length;
      updateFlashcardUI();
    }
  });

  document.getElementById('btn-next').addEventListener('click', () => {
    if (flashcardDeck.length > 0) {
      flashcardIndex = (flashcardIndex + 1) % flashcardDeck.length;
      updateFlashcardUI();
    }
  });

  document.getElementById('btn-shuffle').addEventListener('click', () => {
    if (flashcardDeck.length > 1) {
      // Fisher-Yates Shuffle
      for (let i = flashcardDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcardDeck[i], flashcardDeck[j]] = [flashcardDeck[j], flashcardDeck[i]];
      }
      flashcardIndex = 0;
      updateFlashcardUI();
    }
  });

  document.getElementById('btn-mark-wrong').addEventListener('click', () => {
    handleSwipe('left');
  });

  document.getElementById('btn-mark-correct').addEventListener('click', () => {
    handleSwipe('right');
  });

  // Topic filters Click
  const selectors = document.querySelectorAll('#card-topic-selectors .pill-btn');
  selectors.forEach(sel => {
    sel.addEventListener('click', () => {
      const topic = sel.getAttribute('data-topic');
      initializeFlashcardDeck(topic);
    });
  });

  // Toggle Details click handler
  document.getElementById('btn-toggle-details').addEventListener('click', () => {
    const detailsPanel = document.getElementById('card-details-panel');
    if (detailsPanel.style.display === 'none') {
      detailsPanel.style.display = 'block';
      detailsPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      detailsPanel.style.display = 'none';
    }
  });
}


// ==========================================================================
// MATCHING GAME CONTROLLER
// ==========================================================================
function startMatchingGame() {
  // Clear any existing timer
  clearInterval(gameTimerInterval);
  document.getElementById('game-victory').style.display = 'none';
  document.getElementById('game-grid').style.display = 'grid';
  
  // Format high score display
  updateHighScoreDisplay();

  // Reset counters
  selectedCards = [];
  matchedCount = 0;
  gameElapsedTime = 0;
  document.getElementById('game-timer').innerText = '00:00';

  // 1. Select 6 random formulas
  const shuffledFormulas = [...allFormulas].sort(() => 0.5 - Math.random());
  const selectedFormulas = shuffledFormulas.slice(0, 6);

  // 2. Create 12 cards (6 texts, 6 formulas)
  gameCards = [];
  selectedFormulas.forEach(formula => {
    // Text Card
    gameCards.push({
      id: formula.id,
      type: 'text',
      content: formula.name
    });
    // Formula Card (rendered LaTeX)
    gameCards.push({
      id: formula.id,
      type: 'math',
      content: formula.formula
    });
  });

  // 3. Shuffle cards
  gameCards.sort(() => 0.5 - Math.random());

  // 4. Render Grid
  const grid = document.getElementById('game-grid');
  grid.innerHTML = '';

  gameCards.forEach((cardData, idx) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'game-card';
    cardEl.setAttribute('data-id', cardData.id);
    cardEl.setAttribute('data-type', cardData.type);
    cardEl.setAttribute('data-index', idx);

    if (cardData.type === 'math') {
      cardEl.classList.add('game-card-math');
      // Create element inside so we can target KaTeX
      const mathInner = document.createElement('div');
      cardEl.appendChild(mathInner);
      renderMath(mathInner, cardData.content);
    } else {
      cardEl.innerText = cardData.content;
    }

    cardEl.addEventListener('click', () => handleCardClick(cardEl, cardData));
    grid.appendChild(cardEl);
  });

  // Start Timer
  gameStartTime = Date.now();
  gameTimerInterval = setInterval(() => {
    gameElapsedTime = Math.floor((Date.now() - gameStartTime) / 1000);
    document.getElementById('game-timer').innerText = formatTime(gameElapsedTime);
  }, 1000);
}

function handleCardClick(cardEl, cardData) {
  // Prevent double clicking same card or clicked matched
  if (cardEl.classList.contains('selected') || cardEl.classList.contains('matched') || selectedCards.length >= 2) {
    return;
  }

  // Select card
  cardEl.classList.add('selected');
  selectedCards.push({ element: cardEl, data: cardData });

  if (selectedCards.length === 2) {
    checkGameMatch();
  }
}

function checkGameMatch() {
  const card1 = selectedCards[0];
  const card2 = selectedCards[1];

  // Match condition: same formula ID, different types (one formula, one description)
  if (card1.data.id === card2.data.id && card1.data.type !== card2.data.type) {
    // Correct Match
    setTimeout(() => {
      card1.element.classList.remove('selected');
      card2.element.classList.remove('selected');
      card1.element.classList.add('matched');
      card2.element.classList.add('matched');
      
      selectedCards = [];
      matchedCount += 2;

      // Victory Condition check
      if (matchedCount === 12) {
        endMatchingGame(true);
      }
    }, 300);
  } else {
    // Incorrect Match
    setTimeout(() => {
      card1.element.classList.add('incorrect');
      card2.element.classList.add('incorrect');

      setTimeout(() => {
        card1.element.classList.remove('selected', 'incorrect');
        card2.element.classList.remove('selected', 'incorrect');
        selectedCards = [];
      }, 500);
    }, 300);
  }
}

function endMatchingGame(isVictory) {
  clearInterval(gameTimerInterval);

  if (isVictory) {
    // Save high score
    if (bestGameTime === null || gameElapsedTime < bestGameTime) {
      bestGameTime = gameElapsedTime;
      localStorage.setItem('physics_best_time', bestGameTime);
      updateHighScoreDisplay();
    }

    // Victory screen
    document.getElementById('game-grid').style.display = 'none';
    const victoryScreen = document.getElementById('game-victory');
    victoryScreen.style.display = 'block';
    document.getElementById('victory-score').innerText = formatTime(gameElapsedTime);
  }
}

function updateHighScoreDisplay() {
  const highscoreVal = bestGameTime !== null ? formatTime(bestGameTime) : '--:--';
  document.getElementById('game-best-time').innerText = highscoreVal;
}

// Helper formatting utilities
function formatTime(totalSecs) {
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function setupGameEvents() {
  document.getElementById('btn-game-restart').addEventListener('click', startMatchingGame);
  document.getElementById('btn-victory-restart').addEventListener('click', startMatchingGame);
  
  // When switching to game tab, auto-start game
  document.getElementById('nav-game').addEventListener('click', startMatchingGame);
}


// ==========================================================================
// FORMULA EXPLORER CONTROLLER
// ==========================================================================
function initializeExplorer() {
  renderExplorerList('');
  
  // Load first item automatically if nothing selected
  if (currentSelectedFormulaId === null && allFormulas.length > 0) {
    selectFormula(allFormulas[0].id);
  } else if (currentSelectedFormulaId !== null) {
    selectFormula(currentSelectedFormulaId);
  }
}

function renderExplorerList(searchQuery) {
  const container = document.getElementById('explorer-formula-list');
  container.innerHTML = '';

  const query = searchQuery.trim().toLowerCase();

  // Group formulas by topic for listing (dynamically from data)
  const groups = {};
  for (const [key, topicData] of Object.entries(physicsData.topics)) {
    groups[key] = { name: topicData.name, formulas: [], color: topicData.color };
  }

  // Filter formulas
  allFormulas.forEach(formula => {
    const matchesSearch = formula.name.toLowerCase().includes(query) || 
                          formula.subtopicName.toLowerCase().includes(query) ||
                          formula.formulaText.toLowerCase().includes(query);
    if (matchesSearch && groups[formula.topicKey]) {
      groups[formula.topicKey].formulas.push(formula);
    }
  });

  // Render category groups
  for (const [key, group] of Object.entries(groups)) {
    if (group.formulas.length === 0) continue;

    const groupDiv = document.createElement('div');
    groupDiv.className = 'explorer-category';
    groupDiv.innerHTML = `<div class="category-title">${group.name}</div>`;

    group.formulas.forEach(formula => {
      const item = document.createElement('button');
      item.className = 'formula-list-item';
      if (formula.id === currentSelectedFormulaId) {
        item.classList.add('active');
      }

      item.innerHTML = `
        <span>${formula.name}</span>
        <span class="formula-item-icon" style="--item-theme: ${group.color}"></span>
      `;

      item.addEventListener('click', () => selectFormula(formula.id));
      groupDiv.appendChild(item);
    });

    container.appendChild(groupDiv);
  }

  if (container.children.length === 0) {
    container.innerHTML = '<div class="no-selection-display" style="height: auto; padding: 2rem;"><div class="no-selection-icon">🔍</div>Нічого не знайдено.</div>';
  }
}

function selectFormula(id) {
  currentSelectedFormulaId = id;
  
  // Highlight active sidebar item
  const items = document.querySelectorAll('.formula-list-item');
  items.forEach(item => item.classList.remove('active'));
  
  // Render sidebar active states
  initializeExplorerUIActiveState(id);

  const formula = allFormulas.find(f => f.id === id);
  if (!formula) return;

  const displayPane = document.getElementById('explorer-display-pane');
  
  const variableItemsHTML = formula.variables.map(v => `
    <div class="variable-item">
      <span class="variable-symbol">${v.symbol}</span>
      <span class="variable-desc">${v.name}</span>
      <span class="variable-unit">${v.unit}</span>
    </div>
  `).join('');

  displayPane.innerHTML = `
    <article class="detail-card" style="--detail-theme: ${formula.topicColor}">
      
      <div class="detail-header">
        <div class="detail-meta">
          <span class="detail-meta-topic" style="--detail-theme: ${formula.topicColor}">${formula.topicName}</span>
          <span>•</span>
          <span>${formula.subtopicName}</span>
        </div>
        <h2 class="detail-title">${formula.name}</h2>
      </div>

      <div class="detail-formula-box" id="detail-math-render"></div>

      <div class="detail-section">
        <h4 class="detail-section-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.3rem;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
          Опис та фізичний зміст
        </h4>
        <p class="detail-desc">${formula.description}</p>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.3rem;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          Розшифровка величин
        </h4>
        <div class="variables-breakdown" style="max-width: 100%;">
          ${variableItemsHTML}
        </div>
      </div>

      ${formula.pitfalls ? `
      <div class="detail-section">
        <h4 class="detail-section-title" style="color: var(--color-therm);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.3rem;"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          Типова пастка на НМТ / Важлива порада
        </h4>
        <div class="pitfall-box">
          ${formula.pitfalls}
        </div>
      </div>
      ` : ''}

      ${formula.example ? `
      <div class="detail-section">
        <h4 class="detail-section-title" style="color: var(--color-mech);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 0.3rem;"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
          Розв'язана задача-приклад
        </h4>
        <div class="example-box">
          <div class="example-question">${formula.example.question}</div>
          <div class="example-solution" id="detail-example-solution"></div>
        </div>
      </div>
      ` : ''}

    </article>
  `;

  // Render Math equations
  renderMath(document.getElementById('detail-math-render'), formula.formula, true);
  
  // Render sub variables Math
  const symbols = displayPane.querySelectorAll('.variable-symbol');
  symbols.forEach((el, index) => {
    renderMath(el, formula.variables[index].symbol);
  });

  if (formula.example) {
    const solEl = document.getElementById('detail-example-solution');
    solEl.innerHTML = formula.example.solution;
    // Render math in the example solution and pitfall boxes
    autoRenderMath(displayPane);
  }
}

function initializeExplorerUIActiveState(id) {
  const items = document.querySelectorAll('.formula-list-item');
  items.forEach(item => {
    const itemText = item.querySelector('span').innerText;
    const formulaObj = allFormulas.find(f => f.id === id);
    if (formulaObj && formulaObj.name === itemText) {
      item.classList.add('active');
    }
  });
}

function setupExplorerEvents() {
  const searchInput = document.getElementById('explorer-search');
  searchInput.addEventListener('input', (e) => {
    renderExplorerList(e.target.value);
  });
}

function setupTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'dark';

  // Apply saved theme on load
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggle.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
    `; // Moon icon
  } else {
    themeToggle.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
    `; // Sun icon
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
      localStorage.setItem('theme', 'light');
      themeToggle.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
      `; // Moon icon
    } else {
      localStorage.setItem('theme', 'dark');
      themeToggle.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
      `; // Sun icon
    }
    
    // Redraw mindmap on theme change
    const activeBtn = document.querySelector('.nav-btn.active');
    if (activeBtn && activeBtn.getAttribute('data-target') === 'mindmap-section') {
      renderMindmap();
    }
  });
}


// ==========================================================================
// INITIALIZER
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Prepare data structure
  initializeFormulas();

  // 2. Setup modules
  setupTheme();
  setupNavigation();
  setupFlashcardEvents();
  setupGameEvents();
  setupExplorerEvents();

  // 3. Render initial view
  renderMindmap();

  // Attach window resizing triggers to redraw SVGs on window scale
  window.addEventListener('resize', () => {
    const activeBtn = document.querySelector('.nav-btn.active');
    if (activeBtn && activeBtn.getAttribute('data-target') === 'mindmap-section') {
      renderMindmap();
    }
  });

  // Wait for KaTeX to fully load, then render any initial math
  const waitForKaTeX = setInterval(() => {
    if (window.katex && window.renderMathInElement) {
      clearInterval(waitForKaTeX);
      console.log('KaTeX loaded successfully with auto-render extension.');
    }
  }, 200);
});

// ==========================================================================
// HISTORY MODULE
// ==========================================================================

// ---- History Table ----
function initHistoryTable() {
  // Build filter pills
  const filterBar = document.getElementById('history-filter-bar');
  if (!filterBar) return;
  filterBar.innerHTML = `<button class="pill-btn active" data-part="all" style="--active-bg: #6366f1; --active-glow: rgba(99,102,241,0.3)">Усі теми</button>`;
  historyData.parts.forEach(part => {
    const btn = document.createElement('button');
    btn.className = 'pill-btn';
    btn.dataset.part = part.id;
    btn.style.cssText = `--active-bg: ${part.color}; --active-glow: ${part.colorGlow}`;
    btn.textContent = `${part.emoji} ${part.themes}`;
    filterBar.appendChild(btn);
  });

  filterBar.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterBar.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderHistoryTable(btn.dataset.part);
    });
  });

  renderHistoryTable('all');
}

function renderHistoryTable(filterPartId) {
  const container = document.getElementById('history-table-container');
  if (!container) return;
  container.innerHTML = '';

  const parts = filterPartId === 'all' ? historyData.parts : historyData.parts.filter(p => p.id === filterPartId);

  parts.forEach(part => {
    const partDiv = document.createElement('div');
    partDiv.className = 'history-part';
    partDiv.dataset.partId = part.id;

    const rowsHTML = part.events.map(ev => `
      <tr>
        <td class="history-date-cell">${ev.date}</td>
        <td class="history-event-cell">${ev.event}</td>
        <td class="history-marker-cell">${ev.marker}</td>
      </tr>
    `).join('');

    partDiv.innerHTML = `
      <div class="history-part-header">
        <span class="history-part-emoji">${part.emoji}</span>
        <span class="history-part-title">${part.name}</span>
        <span class="history-part-themes-badge" style="color: ${part.color}">${part.themes}</span>
        <span class="history-part-toggle">▼</span>
      </div>
      <div class="history-part-body">
        <table class="history-table">
          <thead>
            <tr>
              <th>Дата / Період</th>
              <th>Подія</th>
              <th>Асоціація-маркер</th>
            </tr>
          </thead>
          <tbody>${rowsHTML}</tbody>
        </table>
      </div>
    `;

    const header = partDiv.querySelector('.history-part-header');
    const body = partDiv.querySelector('.history-part-body');
    const toggle = partDiv.querySelector('.history-part-toggle');

    header.addEventListener('click', () => {
      const collapsed = partDiv.classList.toggle('collapsed');
      body.style.display = collapsed ? 'none' : '';
      toggle.textContent = collapsed ? '▶' : '▼';
    });

    container.appendChild(partDiv);
  });
}

// ---- History Mindmap ----
function initHistoryMindmap() {
  const container = document.getElementById('history-mindmap-container');
  if (!container) return;
  container.innerHTML = '';

  historyData.parts.forEach(part => {
    const card = document.createElement('div');
    card.className = 'history-epoch-card';
    card.style.boxShadow = `0 0 0 1px ${part.color}22, 0 8px 32px ${part.colorGlow}`;

    const eventsHTML = part.events.map(ev => `
      <div class="history-epoch-event-item" data-part-id="${part.id}" data-event-date="${encodeURIComponent(ev.date)}" data-event-name="${encodeURIComponent(ev.event)}" data-event-marker="${encodeURIComponent(ev.marker)}">
        <div class="history-event-dot" style="background: ${part.color}"></div>
        <div class="history-event-info">
          <div class="history-event-date-small">${ev.date}</div>
          <div class="history-event-name">${ev.event}</div>
        </div>
      </div>
    `).join('');

    card.innerHTML = `
      <div class="history-epoch-header" style="border-bottom: 1px solid ${part.color}33; background: ${part.colorGlow}">
        <div class="history-epoch-emoji-circle" style="background: ${part.color}22">${part.emoji}</div>
        <div class="history-epoch-info">
          <div class="history-epoch-name">${part.name}</div>
          <div class="history-epoch-themes">${part.themes}</div>
        </div>
        <div class="history-epoch-count">${part.events.length} подій</div>
      </div>
      <div class="history-epoch-events">${eventsHTML}</div>
    `;

    card.querySelectorAll('.history-epoch-event-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        showHistoryEventModal({
          date: decodeURIComponent(item.dataset.eventDate),
          event: decodeURIComponent(item.dataset.eventName),
          marker: decodeURIComponent(item.dataset.eventMarker),
          color: part.color
        });
      });
    });

    container.appendChild(card);
  });
}

function showHistoryEventModal(data) {
  // Remove any existing modal
  const existing = document.getElementById('history-modal-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'history-event-modal-overlay';
  overlay.id = 'history-modal-overlay';

  overlay.innerHTML = `
    <div class="history-event-modal">
      <button class="history-event-modal-close" id="history-modal-close">✕</button>
      <div class="history-event-modal-date">${data.date}</div>
      <div class="history-event-modal-title">${data.event}</div>
      <div class="history-event-modal-marker-label">🔑 Асоціація-маркер для тесту</div>
      <div class="history-event-modal-marker" style="border-color: ${data.color}44; background: ${data.color}12">
        ${data.marker}
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('#history-modal-close').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });

  // Close on Escape
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
}

// ---- Hook into navigation ----
// Patch setupNavigation to handle history tabs
document.addEventListener('DOMContentLoaded', () => {
  // History tab activation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      if (target === 'history-mindmap-section') {
        initHistoryMindmap();
      } else if (target === 'history-table-section') {
        initHistoryTable();
      }
    });
  });
});
