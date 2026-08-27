/**
 * app.js
 * Master interactive controller with 14 Spacious, 1-Topic-Per-Slide Screens
 * All interactive modules (Matrix, Industry, C2 Concepts, Scatter, Sequence,
 * C3 Slider, C4 Drift, 5 Lenses, Zano 2-Step, 4-Role Simulator, C6 Sorting, Trajectory, 4-Session Matrix, 4 Stages)
 * Powered by GSAP & ScrollToPlugin.
 */

(function () {
  'use strict';
  const gsap = (typeof window !== 'undefined' && window.gsap) ? window.gsap : null;

  // Application State
  const state = {
    lang: 'en', // 'en' | 'zh-Hant'
    currentIndustryKey: 'semiconductor',
    c2State: 'idle',
    c2UserPick: null,
    c2Concepts: [],
    c2ClusterDots: [],
    pulseTween: null,
    // C3 Slider State
    c3AiCount: 0,
    // C4 Iteration State
    c4Round: 0,
    // Zano C5 state
    c5Q1Answer: null,
    c5Q2Answer: null,
    // Role Simulator State
    currentRoleIndex: 0,
    // Author Matrix State
    currentAuthorSession: 1,
    // C6 Sorting State
    c6Placements: {},
    // Slide Navigation State
    currentSlideIndex: 0,
    isNavigating: false
  };

  const SLIDE_TITLES = [
    { en: '0 · Introduction', zh: '0 · 引言主頁' },
    { en: '1 · Cost Matrix', zh: '1 · 成本矩陣' },
    { en: '2 · Step 1: Industry', zh: '2 · 步驟一：選擇產業' },
    { en: '3 · 01 Beat 1: Three Concepts', zh: '3 · 01 第一拍：概念選擇' },
    { en: '4 · 01 Beat 2: Ask 10 More', zh: '4 · 01 第二拍：散點收斂' },
    { en: '5 · 01 Sequence: Search Budget', zh: '5 · 01 探索順序' },
    { en: '6 · 02 Collective Cost (Slider)', zh: '6 · 02 集體代價（滑桿）' },
    { en: '7 · 03 Iteration Drift (Drift Meter)', zh: '7 · 03 迭代漂移（相似度計）' },
    { en: '8 · 03 Five Search Lenses', zh: '8 · 03 介入搜尋的 5 個支點' },
    { en: '9 · 04 Zano Dilemma (Decisions)', zh: '9 · 04 Zano 案例：兩次抉擇' },
    { en: '10 · 04 False Consensus (Role Lab)', zh: '10 · 04 虛假共識模擬實驗室' },
    { en: '11 · 05 Who Judges What (Sorting)', zh: '11 · 05 誰來判斷什麼（分類）' },
    { en: '12 · 06 Author Trajectory & 4 Sessions', zh: '12 · 06 作者親歷實錄與四堂課' },
    { en: '13 · 07 Framework & Conclusion', zh: '13 · 07 4 階段總結與引用' }
  ];

  // Pre-computed C4 Iteration Drift text steps
  const C4_STEPS = [
    {
      sim: 38,
      en: '“B2B on-demand fabric sampling for local fashion designers. Rapid prototyping with regional mills.”',
      zh: '「為在地獨立服裝設計師提供 B2B 隨選布料打樣平台，與區域織布廠即時連線。」'
    },
    {
      sim: 55,
      en: '“AI-driven digital apparel sampling hub connecting independent designers with audited European textile manufacturers to reduce waste.”',
      zh: '「AI 驅動的數位打樣中心，媒合獨立設計師與通過認證的歐洲紡織廠以減少打樣浪費。」'
    },
    {
      sim: 72,
      en: '“Comprehensive enterprise SaaS platform for fashion supply-chain agile procurement, cutting return rates via 3D virtual fitting simulations.”',
      zh: '「面向時尚供應鏈的敏捷採購企業級 SaaS 平台，藉由 3D 虛擬試穿模擬降低 40% 退貨率。」'
    },
    {
      sim: 89,
      en: '“Full-stack sustainable fashion intelligence infrastructure offering subscription-plus-commission analytics for tier-1 retail brands.”',
      zh: '「全方位永續時尚智慧基礎設施，為第一線零售品牌提供訂閱加抽成的供應鏈數據分析服務。」'
    },
    {
      sim: 96,
      en: '“AI-powered end-to-end circular fashion ecosystem optimizing lifecycle margins through predictive replenishment and automated B2B clearinghouse.”',
      zh: '「AI 驅動之端到端循環時尚生態系，透過預測性補貨與自動化 B2B 清算平台最大化生命週期毛利。」'
    }
  ];

  // 5 Lenses descriptions
  const LENSES_DATA = {
    1: {
      title: { en: '01 · Problem Framing', zh: '01 · 題目框架 (Problem Framing)' },
      desc: {
        en: 'Changes how the innovation problem is represented. Instead of asking “how to optimize existing operations”, specify unsolved edge scenarios and unserved customer pains.',
        zh: '改變創新問題或機會空間的表述方式。不要問「如何用 AI 優化既有業務」，而是定義未被滿足的邊緣場景與痛點。'
      }
    },
    2: {
      title: { en: '02 · Knowledge Entering', zh: '02 · 輸入知識 (Knowledge Entering)' },
      desc: {
        en: 'Injects non-obvious cross-industry data, rare patents, or extreme behavioral heuristics into the prompt to push the model beyond standard corpus clusters.',
        zh: '刻意向 Prompt 注入跨產業對照案例、冷門技術專利或極端使用者行為數據，迫使模型跳脫常態分佈。'
      }
    },
    3: {
      title: { en: '03 · Producing Alternatives', zh: '03 · 替代方案產出 (Producing Alternatives)' },
      desc: {
        en: 'Forces the model to generate parallel options across 5 orthogonal lenses (economic, behavioral, tech, regulatory, supply-chain) instead of 100 variations of the same idea.',
        zh: '強制模型沿著 5 個相互正交的維度（經濟、行為、技術、法規、供應鏈）平行產出，而非在同一個點上生出 100 個同義詞。'
      }
    },
    4: {
      title: { en: '04 · Feedback and Redirection', zh: '04 · 反饋轉向 (Feedback & Redirection)' },
      desc: {
        en: 'Requires a human to inspect intermediate drafts, identify missing critical assumptions, and deliberately steer the search into uncomfortable territories.',
        zh: '由人類在中間產出指出「最顯而易見的漏洞」，並強制指令將搜尋方向導向截然不同的探索路徑。'
      }
    },
    5: {
      title: { en: '05 · Organizing Search', zh: '05 · 跨團隊組織架構 (Organizing Search)' },
      desc: {
        en: 'Structures multiple teams and independent model instances with distinct roles and constraints to ensure collective portfolio diversity.',
        zh: '在組織層級指派不同團隊使用不同模型、不同約束條件與獨立視角，避免全公司陷入單一預設陷阱。'
      }
    }
  };

  // 4 Roles Simulation Data for Slide 10 (Clean Minimalist Structure)
  const ROLE_SIM_DATA = [
    {
      name: { en: '1 · AI Model (LLM Scorer)', zh: '1 · AI 模型 (LLM Scorer)' },
      verdict: { en: 'Verdict: YES (Plausible)', zh: '回答：好 (YES / 概念合理)' },
      context: {
        en: 'Context: Scans the pitch text, evaluating semantic coherence, pitch completeness, and novelty.',
        zh: '情境：讀取提案文字，計算語意流暢度、格式完整性與概念新穎度。'
      },
      question: {
        en: '“Simulated Question: Is this proposal structured convincingly, and does it represent a distinctive direction worth investigating?”',
        zh: '「模擬問題：這份提案結構是否完整？文字是否具說服力且值得進一步調查？」'
      },
      blindspot: {
        en: '<b>Fatal Blind Spot:</b> The model only evaluates text representation. It cannot physically verify whether obstacle-avoidance chips and factory tooling actually exist.',
        zh: '<b>致命盲點：</b>模型只看文本（表述），完全無法驗證硬體工廠與真實物理世界的避障可行性。'
      }
    },
    {
      name: { en: '2 · 12,000 Backers (Kickstarter)', zh: '2 · 12,000 支持者 (Kickstarter)' },
      verdict: { en: 'Verdict: YES (£2.3m Pledged)', zh: '回答：好 (YES / 投入 £2.3m)' },
      context: {
        en: 'Context: Watched a sleek marketing video showing a mini-drone following a jogger in 1080p.',
        zh: '情境：在 Kickstarter 上看到炫目的 YouTube 概念宣傳影片，小型無人機跟隨跑步。'
      },
      question: {
        en: '“Simulated Question: If priced at only €200, do you personally desire this product delivered to your doorstep in 6 months?”',
        zh: '「模擬問題：如果只要 €200，你個人想不想要在 6 個月後擁有一台？」'
      },
      blindspot: {
        en: '<b>Fatal Blind Spot:</b> Backers only voted on <b>Consumer Desire</b>. None of them inspected component bills of materials or manufacturing yields.',
        zh: '<b>致命盲點：</b>支持者表達的是「購買慾望（Desire）」，根本沒有人去審查工廠生產線與零件清單。'
      }
    },
    {
      name: { en: '3 · Investors & Managers', zh: '3 · 投資人與經理 (VCs)' },
      verdict: { en: 'Verdict: YES (High Traction)', zh: '回答：好 (YES / 市場超熱)' },
      context: {
        en: 'Context: Observed €2.3m raised (20× above target) with viral media buzz across tech outlets.',
        zh: '情境：看到募資金額超標 20 倍，媒體鋪天蓋地報導，市場熱度空前。'
      },
      question: {
        en: '“Simulated Question: Is consumer traction strong enough to justify expanding operations and partnering?”',
        zh: '「模擬問題：市場牽引力是否足夠強大？募資超標是否代表產品前景光明？」'
      },
      blindspot: {
        en: '<b>Fatal Blind Spot:</b> Investors mistook <b>crowdfunding hype</b> for <b>technical execution capability</b>.',
        zh: '<b>致命盲點：</b>投資人誤把「支持者的購買熱度」當成了「技術可行性與交付能力」的替代品。'
      }
    },
    {
      name: { en: '4 · You (Governance & Decision Maker)', zh: '4 · 你（最終治理決策者）' },
      verdict: { en: 'Verdict: YES (Capital Released)', zh: '回答：好 (YES / 撥款量產)' },
      context: {
        en: 'Context: Pressured by widespread optimism, you must sign off on releasing £2.3m for tooling and inventory, bearing liquidation liability.',
        zh: '情境：面對各方一片叫好，你必須簽字放行 £2.3m 模具與物料採購資金，承擔清算風險。'
      },
      question: {
        en: '“Simulated Question: What is your threshold for capital commitment? Have you witnessed an unedited live flight demonstration?”',
        zh: '「模擬問題：你的放行門檻是什麼？你有親眼看過未剪輯的連續避障飛行展示了嗎？」'
      },
      blindspot: {
        en: '<b>Fatal Blind Spot:</b> You assumed everyone before you had already done the rigorous engineering verification — creating the fatal False Consensus.',
        zh: '<b>致命盲點：</b>決策者以為前面三者都已經嚴謹審查過，於是在未見實體驗證前就放行了不可逆的巨額資本！'
      }
    }
  ];

  // Author 4-Session Matrix Data
  const AUTHOR_SESSIONS_DATA = {
    1: {
      title: { en: 'Session 1 · Personal Styling Consultant', zh: '第 1 堂課 · 個人穿搭顧問' },
      detail: {
        en: '<b>Looks like:</b> AI made the concept stronger ➔ <b>In reality:</b> I couldn’t stand behind it ➔ <b>Confused:</b> Reading smoothly ≠ Standing up to scrutiny.<br><span style="color:var(--ink-72);">“The direction was mine, but not a single piece of evidence was mine. The pitch looked stronger, but my confidence fell.”</span>',
        zh: '<b>看起來是：</b>AI 讓概念變強了 ➔ <b>其實是：</b>我反而不敢背書 ➔ <b>搞混了：</b>讀起來順 ≠ 站得住。<br><span style="color:var(--ink-72);">「方向是我的，證據一個都不是我的。文字明顯變強了，但我對它的信心反而更低。」</span>'
      }
    },
    2: {
      title: { en: 'Session 2 · Medical Knee Brace', zh: '第 2 堂課 · 智慧復健護膝' },
      detail: {
        en: '<b>Looks like:</b> We nominated our most distinct idea ➔ <b>In reality:</b> It was the most typical AI idea ➔ <b>Confused:</b> Easiest to defend ≠ Truly novel.<br><span style="color:var(--ink-72);">“All 4 reporting student groups made the exact same mistake: we mistook the easiest-to-defend idea for the most innovative one.”</span>',
        zh: '<b>看起來是：</b>我們提名的最有差異 ➔ <b>其實是：</b>它是最像 AI 的那個 ➔ <b>搞混了：</b>最好辯護 ≠ 最不一樣（可行 ≠ 原創）。<br><span style="color:var(--ink-72);">「四個回報的組別全部判斷錯，而且錯的方向一致：我們都把最好辯護的，當成了最特別的。」</span>'
      }
    },
    3: {
      title: { en: 'Session 3 · Cross-Industry Analogy', zh: '第 3 堂課 · 跨產業類比' },
      detail: {
        en: '<b>Looks like:</b> Borrowing analogies made it novel ➔ <b>In reality:</b> Target audience, product, and monetization stayed identical ➔ <b>Confused:</b> Rephrasing ≠ Changing the bet.<br><span style="color:var(--ink-72);">“Analogies made judges rate novelty higher, but utility and willingness to invest did not move at all.”</span>',
        zh: '<b>看起來是：</b>換個類比就變新穎了 ➔ <b>其實是：</b>客群、產品、收費方式全沒變 ➔ <b>搞混了：</b>換講法 ≠ 換賭注。<br><span style="color:var(--ink-72);">「借用另一個產業的類比讓評審覺得更新穎，但實用性和投資意願完全沒動——換講法不等於換賭注。」</span>'
      }
    },
    4: {
      title: { en: 'Session 4 · Zano Drone Crisis', zh: '第 4 堂課 · Zano 無人機清算' },
      detail: {
        en: '<b>Looks like:</b> Sounds reasonable, 12,000 backers funded it ➔ <b>In reality:</b> Not a single claim was verified ➔ <b>Confused:</b> Sounds right ≠ Actually true.<br><span style="color:var(--ink-72);">“Agreement on ‘YES’ concealed that nobody answered whether the team could physically deliver.”</span>',
        zh: '<b>看起來是：</b>聽起來合理，一萬二千人掏錢 ➔ <b>其實是：</b>沒有一句話被驗證過 ➔ <b>搞混了：</b>聽來對 ≠ 是真的。<br><span style="color:var(--ink-72);">「對『好』的一致，掩蓋了四個完全不同的問題。把話說得好當成東西真的好，最終走向清算破產。」</span>'
      }
    }
  };

  function isReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function safeRun(label, fn) {
    try {
      fn();
    } catch (err) {
      console.error('[init] ' + label + ' failed, continuing without it:', err);
    }
  }

  function init() {
    safeRun('gsap plugin registration', function () {
      if (window.gsap) {
        if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
        if (window.ScrollToPlugin) gsap.registerPlugin(ScrollToPlugin);
      }
    });

    // Each step runs in isolation: a failure in one interactive module
    // (e.g. an unsupported API on a particular browser) must never prevent
    // basic slide navigation and button clicks from working.
    safeRun('bindDomElements', bindDomElements);
    safeRun('initSlideSnapNavigation', initSlideSnapNavigation);
    safeRun('initLanguage', initLanguage);
    safeRun('renderIndustryChips', renderIndustryChips);
    safeRun('renderC2Initial', renderC2Initial);
    safeRun('initC3Slider', initC3Slider);
    safeRun('initC4Iteration', initC4Iteration);
    safeRun('goToSlide(0)', function () { goToSlide(0); });
  }

  function initLanguage() {
    const savedLang = AppStorage.getLocal('pref_lang');
    if (savedLang && (savedLang === 'en' || savedLang === 'zh-Hant')) {
      state.lang = savedLang;
    } else {
      state.lang = 'en'; // Default to English first as requested
    }
    applyLanguage(state.lang);
  }

  function applyLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    state.lang = lang;
    AppStorage.setLocal('pref_lang', lang);
    updateDynamicTexts();
  }

  function toggleLanguage() {
    const nextLang = state.lang === 'zh-Hant' ? 'en' : 'zh-Hant';
    applyLanguage(nextLang);
  }

  function bindDomElements() {
    const industryInput = document.getElementById('industryInput');
    if (industryInput) {
      industryInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleIndustrySubmit();
        }
      });
    }

    bindZanoButtons();
  }

  /* ==========================================================================
     Slide Deck Navigation Controller (14 Spacious Slides)
     ========================================================================== */
  function renderSideNavDots() {
    const slides = Array.from(document.querySelectorAll('.slide-screen'));
    const sideNav = document.getElementById('sideNavDots');
    if (!slides.length || !sideNav) return;

    const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

    sideNav.innerHTML = slides.map((sec, idx) => {
      const title = SLIDE_TITLES[idx] ? SLIDE_TITLES[idx][langKey] : `Slide ${idx}`;
      return `
        <button type="button" class="nav-dot ${idx === state.currentSlideIndex ? 'active' : ''}" data-index="${idx}" aria-label="${title}">
          <span class="nav-dot-tooltip">${title}</span>
        </button>
      `;
    }).join('');

    const dots = sideNav.querySelectorAll('.nav-dot');
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.getAttribute('data-index'), 10);
        goToSlide(idx);
      });
    });
  }

  let navEventsBound = false;
  function initSlideSnapNavigation() {
    renderSideNavDots();
    if (navEventsBound) return;
    navEventsBound = true;

    const wrapper = document.getElementById('slidesWrapper');
    const slides = Array.from(document.querySelectorAll('.slide-screen'));
    if (!slides.length || !wrapper) return;

    let lastNavTime = 0;

    // Smooth Mouse Wheel Slide Navigation with throttling
    window.addEventListener('wheel', (e) => {
      if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
        return;
      }

      const now = Date.now();
      if (now - lastNavTime < 380) {
        return;
      }

      if (Math.abs(e.deltaY) > 20) {
        if (e.deltaY > 0) {
          if (state.currentSlideIndex < slides.length - 1) {
            lastNavTime = now;
            goToSlide(state.currentSlideIndex + 1);
          }
        } else {
          if (state.currentSlideIndex > 0) {
            lastNavTime = now;
            goToSlide(state.currentSlideIndex - 1);
          }
        }
      }
    }, { passive: true });

    // Keyboard Navigation (Arrow Keys / Spacebar / PageDown / PageUp)
    window.addEventListener('keydown', (e) => {
      if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
        AppNav.goToNext();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        AppNav.goToPrev();
      }
    });

    // Update active dot on wrapper scroll
    wrapper.addEventListener('scroll', () => {
      const scrollY = wrapper.scrollTop;
      const slideHeight = window.innerHeight || 600;
      const activeIdx = Math.round(scrollY / slideHeight);
      if (activeIdx !== state.currentSlideIndex && activeIdx >= 0 && activeIdx < slides.length) {
        state.currentSlideIndex = activeIdx;
        updateActiveDot(activeIdx);
      }
    }, { passive: true });
  }

  function updateActiveDot(idx) {
    state.currentSlideIndex = idx;
    const dots = document.querySelectorAll('.nav-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === idx);
    });

    const slides = document.querySelectorAll('.slide-screen');
    const currentSlide = slides[idx];
    if (currentSlide && window.gsap && !isReducedMotion()) {
      try {
        const animTargets = currentSlide.querySelectorAll('.chapter-badge, h1, .slide-title, .lead-text, .interactive-box, .author-experience-box, .fig-container');
        if (animTargets && animTargets.length > 0) {
          if (gsap && !isReducedMotion()) { gsap.fromTo(animTargets, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.02, ease: 'power2.out', clearProps: 'all' }); }
        }
      } catch (err) {
        console.warn('Animation error:', err);
      }
    }

    if (idx === 12 && typeof triggerFig2Animation === 'function') {
      triggerFig2Animation();
    }
  }

  function goToSlide(idx) {
    const slides = Array.from(document.querySelectorAll('.slide-screen'));
    if (!slides.length || !slides[idx]) return;

    if (idx < 0) idx = 0;
    if (idx >= slides.length) idx = slides.length - 1;

    state.currentSlideIndex = idx;
    updateActiveDot(idx);

    const targetSlide = slides[idx];
    const isReduced = isReducedMotion();

    try {
      if (typeof targetSlide.scrollIntoView === 'function') {
        targetSlide.scrollIntoView({
          behavior: isReduced ? 'auto' : 'smooth',
          block: 'start'
        });
      } else {
        const wrapper = document.getElementById('slidesWrapper');
        if (wrapper) wrapper.scrollTop = targetSlide.offsetTop;
      }
    } catch (e) {
      const wrapper = document.getElementById('slidesWrapper');
      if (wrapper) wrapper.scrollTop = targetSlide.offsetTop;
    }
  }

  window.AppNav = {
    goToNext: () => {
      const slides = document.querySelectorAll('.slide-screen');
      if (state.currentSlideIndex < slides.length - 1) {
        goToSlide(state.currentSlideIndex + 1);
      }
    },
    goToPrev: () => {
      if (state.currentSlideIndex > 0) {
        goToSlide(state.currentSlideIndex - 1);
      }
    },
    goTo: (idx) => goToSlide(idx),
    toggleLanguage: () => toggleLanguage(),
    selectIndustry: (key) => selectIndustry(key),
    handleGenerate: () => handleIndustrySubmit(),
    handleC2More: () => handleC2More(),
    handleZanoQ1: (choice) => handleZanoQ1(choice),
    handleZanoQ2: (choice) => handleZanoQ2(choice),
    selectConcept: (idx) => handleC2CardSelect(idx),
    updateC3: (val) => {
      const slider = document.getElementById('c3Slider');
      if (slider) {
        slider.value = val;
        updateC3Stats(parseInt(val, 10));
      }
    }
  };

  /* ==========================================================================
     Slide 1: Matrix Mode Engine
     ========================================================================== */
  window.MatrixEngine = {
    showMode: (mode) => {
      const btnAll = document.getElementById('btnMatrixAll');
      const btnFree = document.getElementById('btnMatrixFree');
      const btnUnchanged = document.getElementById('btnMatrixUnchanged');

      [btnAll, btnFree, btnUnchanged].forEach(b => { if (b) b.classList.remove('active'); });

      if (mode === 'all') {
        if (btnAll) btnAll.classList.add('active');
        if (gsap && !isReducedMotion()) {
          if (gsap && !isReducedMotion()) { gsap.to('.top-box', { autoAlpha: 1, scale: 1, duration: 0.3 }); }
          if (gsap && !isReducedMotion()) { gsap.to('.bot-box', { autoAlpha: 1, scale: 1, duration: 0.3 }); }
        }
      } else if (mode === 'free') {
        if (btnFree) btnFree.classList.add('active');
        if (gsap && !isReducedMotion()) {
          if (gsap && !isReducedMotion()) { gsap.to('.top-box', { autoAlpha: 1, scale: 1.02, duration: 0.3 }); }
          if (gsap && !isReducedMotion()) { gsap.to('.bot-box', { autoAlpha: 0.25, scale: 0.98, duration: 0.3 }); }
        }
      } else if (mode === 'unchanged') {
        if (btnUnchanged) btnUnchanged.classList.add('active');
        if (gsap && !isReducedMotion()) {
          if (gsap && !isReducedMotion()) { gsap.to('.top-box', { autoAlpha: 0.25, scale: 0.98, duration: 0.3 }); }
          if (gsap && !isReducedMotion()) { gsap.to('.bot-box', { autoAlpha: 1, scale: 1.02, duration: 0.3 }); }
        }
      }
    }
  };

  /* ==========================================================================
     Slide 2: Industry Selector (C1)
     ========================================================================== */
  function renderIndustryChips() {
    const container = document.getElementById('industryChips');
    if (!container) return;
    const industries = FallbackData.getAllIndustries();

    container.innerHTML = `
      <span class="chips-label">
        <span class="en">Quick sectors:</span>
        <span class="zh">快速切換：</span>
      </span>
      ${industries.map(ind => `
        <button type="button" class="chip-btn ${ind.key === state.currentIndustryKey ? 'active' : ''}" data-key="${ind.key}">
          <span class="en">${ind.label.en}</span>
          <span class="zh">${ind.label.zh}</span>
        </button>
      `).join('')}
    `;

    const chipBtns = container.querySelectorAll('.chip-btn');
    chipBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        selectIndustry(key);
      });
    });
  }

  function selectIndustry(key) {
    state.currentIndustryKey = key;
    const data = FallbackData.getIndustryData(key);
    const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';
    const input = document.getElementById('industryInput');
    if (input) {
      input.value = data.label[langKey];
    }
    renderIndustryChips();
    startC2Generation();
  }

  function handleIndustrySubmit() {
    const input = document.getElementById('industryInput');
    if (!input) return;
    const val = input.value.trim();
    state.currentIndustryKey = FallbackData.findClosestIndustry(val);
    renderIndustryChips();
    startC2Generation();
  }

  /* ==========================================================================
     Slide 3 & 4: C2 Concepts & 2D Scatter Simulation
     ========================================================================== */
  function startC2Generation() {
    state.c2State = 'generating';
    state.c2UserPick = null;
    if (state.pulseTween) {
      state.pulseTween.kill();
      state.pulseTween = null;
    }
    renderC2Skeleton();

    goToSlide(3);

    setTimeout(() => {
      const data = FallbackData.getIndustryData(state.currentIndustryKey);
      state.c2Concepts = data.initialConcepts;
      state.c2State = 'choosing';
      renderC2Cards(true);

      const afterAnimationBox = document.getElementById('c2AfterMoreReveal');
      const clusterDisplay = document.getElementById('c2ClusterDisplay');
      const c2MoreBtn = document.getElementById('c2MoreBtn');
      const statPill = document.getElementById('c2CardChosenStat');
      const btnToScatter = document.getElementById('btnToScatterSlide');

      if (afterAnimationBox) afterAnimationBox.style.display = 'none';
      if (clusterDisplay) clusterDisplay.innerHTML = '';
      if (c2MoreBtn) c2MoreBtn.disabled = false;
      if (statPill) statPill.style.display = 'none';
      if (btnToScatter) btnToScatter.style.display = 'none';
    }, 300);
  }

  function renderC2Skeleton() {
    const container = document.getElementById('c2CardsContainer');
    if (!container) return;
    container.innerHTML = `
      <div class="cards-grid">
        ${[1, 2, 3].map(i => `
          <div class="concept-card skeleton-card">
            <div class="card-badge">${i}</div>
            <div class="skeleton skeleton-title"></div>
            <div class="skeleton skeleton-text"></div>
            <div class="skeleton skeleton-text"></div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderC2Initial() {
    const data = FallbackData.getIndustryData(state.currentIndustryKey);
    state.c2Concepts = data.initialConcepts;
    state.c2State = 'choosing';
    renderC2Cards(false);
  }

  function renderC2Cards(shouldAnimate = false) {
    const container = document.getElementById('c2CardsContainer');
    if (!container) return;
    const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

    container.innerHTML = `
      <div class="cards-grid">
        ${state.c2Concepts.map((item, idx) => {
          const content = item[langKey];
          const isSelected = state.c2UserPick === idx;
          const isChosen = state.c2UserPick !== null;
          return `
            <div class="concept-card ${isSelected ? 'selected' : ''} ${isChosen && !isSelected ? 'disabled' : ''}" data-index="${idx}">
              <div class="card-badge">${idx + 1}</div>
              <div class="card-title">${content.title}</div>
              <div class="card-desc">${content.desc}</div>
              <button type="button" class="card-select-btn" data-index="${idx}" ${isChosen ? 'disabled' : ''}>
                <span class="en">Choose this</span>
                <span class="zh">選這個</span>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    if (shouldAnimate && window.gsap && !isReducedMotion()) {
      if (gsap && !isReducedMotion()) { gsap.fromTo('.concept-card', 
        { autoAlpha: 0, y: 14, scale: 0.98 }, 
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.06, ease: 'power2.out' }
      ); }
    }

    const cards = container.querySelectorAll('.concept-card');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        const idx = parseInt(card.getAttribute('data-index'), 10);
        handleC2CardSelect(idx);
      });
    });

    const buttons = container.querySelectorAll('.card-select-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        handleC2CardSelect(idx);
      });
    });
  }

  function handleC2CardSelect(idx) {
    if (state.c2UserPick !== null) return;
    state.c2UserPick = idx;
    state.c2State = 'revealed';

    const agreementPct = AppStorage.recordC2Pick(idx);
    renderC2Cards(false);

    const statPill = document.getElementById('c2CardChosenStat');
    const agreeSpan = document.getElementById('c2AgreeStat');
    const btnToScatter = document.getElementById('btnToScatterSlide');

    if (statPill && agreeSpan) {
      agreeSpan.textContent = agreementPct;
      statPill.style.display = 'block';
    }
    if (btnToScatter) {
      btnToScatter.style.display = 'flex';
    }
  }

  function handleC2More() {
    state.c2State = 'more_shown';
    const btn = document.getElementById('c2MoreBtn');
    if (btn) btn.disabled = true;

    const data = FallbackData.getIndustryData(state.currentIndustryKey);
    const dotsData = SimilarityEngine.computeClusterCoordinates(data.clusterConcepts, 200, 110, 85, 42);
    state.c2ClusterDots = dotsData;

    renderClusterSVG(dotsData);

    const afterAnimationBox = document.getElementById('c2AfterMoreReveal');
    if (afterAnimationBox) {
      afterAnimationBox.style.display = 'block';
    }
  }

  function renderClusterSVG(dots) {
    const container = document.getElementById('c2ClusterDisplay');
    if (!container) return;

    const userDotX = 195 + ((state.c2UserPick || 0) * 15 - 15);
    const userDotY = 105 + ((state.c2UserPick || 0) * 10 - 10);

    const dotsMarkup = dots.map((dot, i) => `
      <circle cx="${dot.x}" cy="${dot.y}" r="4.5" fill="#081F5C" class="cluster-dot dot-item-${i}" data-index="${i}">
        <title>${dot.title}</title>
      </circle>
    `).join('');

    container.innerHTML = `
      <svg viewBox="0 0 680 220" preserveAspectRatio="xMidYMid meet" class="cluster-svg" id="clusterSvgEl">
        <rect x="20" y="20" width="640" height="155" rx="12" fill="none" stroke="rgba(8,31,92,.30)" stroke-width="1.8" stroke-dasharray="7 6"/>
        <text x="20" y="14" font-size="11" font-weight="700" fill="#081F5C">
          <tspan class="en">every venture possible in this industry</tspan>
          <tspan class="zh">這個產業裡所有可能的事業空間</tspan>
        </text>

        <ellipse cx="200" cy="105" rx="95" ry="46" fill="#D0E3FF" class="cluster-ellipse"/>
        <text x="200" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#081F5C">
          <tspan class="en">where the model keeps searching</tspan>
          <tspan class="zh">AI 一直繞回去的預設收斂區域</tspan>
        </text>

        <text x="492" y="46" text-anchor="middle" font-size="10.5" font-weight="600" fill="rgba(8,31,92,.82)">
          <tspan class="en">largely unvisited space</tspan>
          <tspan class="zh">廣闊但未被觸及的探索空間</tspan>
        </text>
        <circle cx="404" cy="78" r="4.5" fill="#7096D1"/><circle cx="524" cy="140" r="4.5" fill="#7096D1"/>
        <circle cx="592" cy="88" r="4.5" fill="#7096D1"/><circle cx="448" cy="148" r="4.5" fill="#7096D1"/>

        <g id="clusterDotsGroup">
          ${dotsMarkup}
        </g>

        <circle cx="${userDotX}" cy="${userDotY}" r="6.5" fill="#334EAC" stroke="#F7F2EB" stroke-width="2" class="user-pick-dot" id="userPickDot"/>
        <circle cx="${userDotX}" cy="${userDotY}" r="10" fill="none" stroke="#334EAC" stroke-width="1.8" class="user-pick-ring" id="userPickRing"/>
        <text x="${userDotX}" y="${userDotY - 13}" text-anchor="middle" font-size="10" font-weight="800" fill="#081F5C" class="user-pick-label">
          <tspan class="en">Your pick (#${(state.c2UserPick || 0) + 1})</tspan>
          <tspan class="zh">你的選擇（#${(state.c2UserPick || 0) + 1}）</tspan>
        </text>

        <text x="340" y="200" text-anchor="middle" font-size="12.5" font-weight="700" fill="#081F5C" class="cluster-punchline">
          <tspan class="en">They land in the same place. Yours did too.</tspan>
          <tspan class="zh">它們全部落在同一塊。你選的那個也在裡面。</tspan>
        </text>
      </svg>
    `;

    if (window.gsap && !isReducedMotion()) {
      if (!gsap || isReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo('.cluster-dot', 
        { scale: 0, autoAlpha: 0, transformOrigin: 'center center' }, 
        { scale: 1, autoAlpha: 0.88, stagger: { amount: 0.5, from: 'random' }, ease: 'back.out(1.8)', duration: 0.3 }
      );

      tl.fromTo('#userPickDot', 
        { scale: 0, transformOrigin: 'center center' }, 
        { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.4)' }, 
        '-=0.2'
      );

      tl.fromTo('#userPickRing',
        { scale: 0.5, autoAlpha: 0, transformOrigin: 'center center' },
        { scale: 1, autoAlpha: 1, duration: 0.3 },
        '-=0.2'
      );

      state.pulseTween = gsap.fromTo('#userPickRing', 
        { r: 8, strokeOpacity: 0.9 }, 
        { r: 13, strokeOpacity: 0.2, duration: 1.3, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );
    }
  }

  /* ==========================================================================
     Slide 5: Sequence Mode Engine
     ========================================================================== */
  window.SeqEngine = {
    showMode: (mode) => {
      const btnAi = document.getElementById('btnSeqAiFirst');
      const btnHuman = document.getElementById('btnSeqHumanFirst');
      if (btnAi) btnAi.classList.toggle('active', mode === 'ai-first');
      if (btnHuman) btnHuman.classList.toggle('active', mode === 'human-first');

      if (mode === 'ai-first') {
        if (gsap && !isReducedMotion()) { gsap.to('#seqAiGroup', { autoAlpha: 1, scale: 1.03, duration: 0.3 }); }
        if (gsap && !isReducedMotion()) { gsap.to('#seqHumanGroup', { autoAlpha: 0.25, scale: 0.97, duration: 0.3 }); }
      } else {
        if (gsap && !isReducedMotion()) { gsap.to('#seqAiGroup', { autoAlpha: 0.25, scale: 0.97, duration: 0.3 }); }
        if (gsap && !isReducedMotion()) { gsap.to('#seqHumanGroup', { autoAlpha: 1, scale: 1.03, duration: 0.3 }); }
      }
    }
  };

  /* ==========================================================================
     Slide 6: Five Business Units Slider (C3)
     ========================================================================== */
  const UNIT_BASE_DOTS = [
    { u: 0, x: 60, y: 35 }, { u: 0, x: 110, y: 70 }, { u: 0, x: 80, y: 105 },
    { u: 1, x: 190, y: 30 }, { u: 1, x: 230, y: 75 }, { u: 1, x: 170, y: 110 },
    { u: 2, x: 330, y: 35 }, { u: 2, x: 350, y: 70 }, { u: 2, x: 310, y: 105 },
    { u: 3, x: 460, y: 30 }, { u: 3, x: 500, y: 75 }, { u: 3, x: 440, y: 110 },
    { u: 4, x: 580, y: 35 }, { u: 4, x: 620, y: 70 }, { u: 4, x: 590, y: 105 }
  ];

  function initC3Slider() {
    const slider = document.getElementById('c3AiSlider');
    if (!slider) return;
    slider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      updateC3Display(val);
    });
    updateC3Display(0);
  }

  function updateC3Display(aiCount) {
    state.c3AiCount = aiCount;
    const directionsCounter = document.getElementById('c3DirectionsCounter');
    const directionsMap = [12, 10, 8, 6, 5, 4];
    if (directionsCounter) {
      directionsCounter.textContent = directionsMap[aiCount];
    }

    const group = document.getElementById('c3DotsGroup');
    if (!group) return;

    const centerX = 340;
    const centerY = 70;

    group.innerHTML = UNIT_BASE_DOTS.map((d, i) => {
      const isAi = d.u < aiCount;
      const targetX = isAi ? centerX + ((i % 5) * 22 - 44) : d.x;
      const targetY = isAi ? centerY + ((i % 3) * 20 - 20) : d.y;
      const fill = isAi ? '#081F5C' : '#334EAC';
      const r = isAi ? 5.5 : 4.5;
      return `
        <circle cx="${targetX}" cy="${targetY}" r="${r}" fill="${fill}" class="c3-dot">
          <title>Unit ${d.u + 1} Idea ${i % 3 + 1}</title>
        </circle>
      `;
    }).join('');

    if (window.gsap && !isReducedMotion()) {
      if (gsap && !isReducedMotion()) { gsap.fromTo('.c3-dot', { scale: 0.8 }, { scale: 1, duration: 0.25, stagger: 0.02 }); }
    }
  }

  /* ==========================================================================
     Slide 7: Iteration Drift (C4)
     ========================================================================== */
  function initC4Iteration() {
    const btn = document.getElementById('c4ImproveBtn');
    if (!btn) return;
    btn.addEventListener('click', handleC4Advance);
  }

  function handleC4Advance() {
    if (state.c4Round < 4) {
      state.c4Round++;
    } else {
      state.c4Round = 0;
    }

    const step = C4_STEPS[state.c4Round];
    const roundSpan = document.getElementById('c4RoundNum');
    const simScoreSpan = document.getElementById('c4SimScore');
    const simFill = document.getElementById('c4SimFill');
    const textDisplay = document.getElementById('c4TextDisplay');

    if (roundSpan) roundSpan.textContent = state.c4Round;
    if (simScoreSpan) simScoreSpan.textContent = step.sim + '%';
    if (simFill) simFill.style.width = step.sim + '%';
    if (textDisplay) {
      const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';
      textDisplay.textContent = step[langKey];
      if (window.gsap && !isReducedMotion()) {
        if (gsap && !isReducedMotion()) { gsap.fromTo(textDisplay, { scale: 0.98, autoAlpha: 0.8 }, { scale: 1, autoAlpha: 1, duration: 0.3 }); }
      }
    }
  }

  /* ==========================================================================
     Slide 8: 5 Lenses Interactive Engine
     ========================================================================== */
  window.LensesEngine = {
    selectLens: (num) => {
      const cards = document.querySelectorAll('.lens-card');
      cards.forEach((c, idx) => {
        c.classList.toggle('active', idx === num - 1);
      });

      const titleEl = document.getElementById('lensDetailTitle');
      const descEl = document.getElementById('lensDetailDesc');
      const data = LENSES_DATA[num];
      const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

      if (titleEl && descEl && data) {
        titleEl.textContent = data.title[langKey];
        descEl.textContent = data.desc[langKey];
        if (window.gsap && !isReducedMotion()) {
          if (gsap && !isReducedMotion()) { gsap.fromTo('#lensDetailBox', { y: 6, autoAlpha: 0.8 }, { y: 0, autoAlpha: 1, duration: 0.25 }); }
        }
      }
    }
  };

  /* ==========================================================================
     Slide 9: Zano Dynamic Decision Branches (C5 Engine)
     ========================================================================== */
  const ZANO_BRANCHES = {
    trap: {
      tag: { en: 'Backer Trap · Slippery Slope', zh: '支持者陷阱 · 承諾滑坡' },
      tagClass: 'branch-trap',
      title: {
        en: 'Your path matches the 12,000 backers exactly!',
        zh: '你的決策路徑，與當年 12,000 位支持者完全一致！'
      },
      body: {
        en: 'Persuaded by clean, fluent articulation, you used an initial “worth investigating” verdict to slide directly into releasing massive production capital without testing factory readiness. 12,000+ backers pledged £2.3m, the drone never shipped, and the venture collapsed into liquidation.',
        zh: '你被「流暢無比的商業表述」說服，用一個原本只為「查證看看」的微小承諾，一路滑坡做出了放行大筆量產資金的巨大決定。12,000+ 支持者投入 £2.3m，無人機最終無法交付，公司宣告破產。'
      }
    },
    judgment: {
      tag: { en: 'Judgment in Action · Guarding Capital', zh: '判斷力發揮 · 守住承諾防線' },
      tagClass: 'branch-judgment',
      title: {
        en: 'Your hesitation is exactly where Judgment lives!',
        zh: '你的猶豫，正是「判斷力（Judgment）」發揮作用的關鍵時刻！'
      },
      body: {
        en: 'You recognized that “worth investigating” is a completely different commitment from “releasing £2.3m for manufacturing”. In 2014, the backers skipped this second hurdle. Your withholding of capital is what prevents organizational catastrophe.',
        zh: '你在問題一認為「值得查一下」，但到了問題二敏銳地意識到「放錢量產是完全不同等級的責任與承諾」。當年 12,000 位支持者與部分投資人正是跳過了第二步的猶豫，導致全盤皆輸。你的暫扣為組織守住了巨額損失！'
      }
    },
    skeptic: {
      tag: { en: 'Skeptic Path · High Scrutiny', zh: '懷疑派分支 · 敏銳直覺' },
      tagClass: 'branch-skeptic',
      title: {
        en: 'You spotted the engineering implausibility early!',
        zh: '你在一開始就避開了陷阱，但現實中全體掉入了深淵'
      },
      body: {
        en: 'You recognized that a €200 drone with obstacle avoidance and delivery in 6 months was technically suspicious. But in the real world, 79% of people and AI rated it highly, 12,000 backers jumped past diligence to fund it, and the company liquidated.',
        zh: '你看出了一款 €200 具備避障功能的無人機在工程上過於可疑，果斷選擇放棄。然而在現實世界中，79% 的人和 AI 都給予高度評價，12,000 位支持者甚至跳過盡職調查直接奉上了 £2.3m 資金，最終公司清算破產。'
      }
    }
  };

  function bindZanoButtons() {
    const btnAdvance = document.getElementById('btnZanoAdvance');
    const btnPass = document.getElementById('btnZanoPass');
    const btnCapYes = document.getElementById('btnZanoCapYes');
    const btnCapNo = document.getElementById('btnZanoCapNo');

    if (btnAdvance) btnAdvance.addEventListener('click', () => handleZanoQ1('advance'));
    if (btnPass) btnPass.addEventListener('click', () => handleZanoQ1('pass'));
    if (btnCapYes) btnCapYes.addEventListener('click', () => handleZanoQ2('yes'));
    if (btnCapNo) btnCapNo.addEventListener('click', () => handleZanoQ2('no'));
  }

  function handleZanoQ1(answer) {
    if (state.c5Q1Answer) return;
    state.c5Q1Answer = answer;
    const splitPct = AppStorage.recordC5Q1(answer);

    const q1Container = document.getElementById('zanoQ1Actions');
    const q1Stat = document.getElementById('zanoQ1Stat');
    const q1PctSpan = document.getElementById('zanoQ1Pct');
    const q2Block = document.getElementById('btnToZanoQ2Slide');

    if (q1Container) {
      const btns = q1Container.querySelectorAll('button');
      btns.forEach(b => {
        b.disabled = true;
        if ((answer === 'advance' && b.id === 'btnZanoAdvance') || (answer === 'pass' && b.id === 'btnZanoPass')) {
          b.style.boxShadow = '0 0 0 2px var(--ink)';
        } else {
          b.style.opacity = '0.45';
        }
      });
    }

    if (q1Stat && q1PctSpan) {
      q1PctSpan.textContent = splitPct;
      q1Stat.style.display = 'inline-block';
    }

    if (answer === 'advance') {
      if (q2Block) q2Block.style.display = 'block';
    } else {
      renderZanoBranch('skeptic');
    }
  }

  function handleZanoQ2(answer) {
    if (state.c5Q2Answer) return;
    state.c5Q2Answer = answer;
    AppStorage.recordC5Q2(answer);

    const q2Container = document.getElementById('zanoQ2Actions');
    if (q2Container) {
      const btns = q2Container.querySelectorAll('button');
      btns.forEach(b => {
        b.disabled = true;
        if ((answer === 'yes' && b.id === 'btnZanoCapYes') || (answer === 'no' && b.id === 'btnZanoCapNo')) {
          b.style.boxShadow = '0 0 0 2px var(--ink)';
        } else {
          b.style.opacity = '0.45';
        }
      });
    }

    if (answer === 'yes') {
      renderZanoBranch('trap');
    } else {
      renderZanoBranch('judgment');
    }
  }

  function renderZanoBranch(branchKey) {
    const data = ZANO_BRANCHES[branchKey];
    const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

    const branchBox = document.getElementById('zanoDynamicBranchBox');
    const branchTag = document.getElementById('branchTag');
    const branchTitle = document.getElementById('branchTitle');
    const branchBody = document.getElementById('branchBody');

    if (branchTag && branchTitle && branchBody && data) {
      branchTag.textContent = data.tag[langKey];
      branchTag.className = 'branch-tag ' + data.tagClass;
      branchTitle.textContent = data.title[langKey];
      branchBody.textContent = data.body[langKey];
    }

    if (branchBox) {
      branchBox.style.display = 'block';
      if (window.gsap && !isReducedMotion()) {
        if (!gsap || isReducedMotion()) return;

        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
        tl.fromTo(branchBox, { autoAlpha: 0, y: 15 }, { autoAlpha: 1, y: 0, duration: 0.4 });

        const counter1 = { val: 0 };
        const counter2 = { val: 0 };
        const counter3 = { val: 0 };

        tl.to(counter1, {
          val: 12000,
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: () => {
            const el = document.getElementById('numBackers');
            if (el) el.textContent = Math.floor(counter1.val).toLocaleString() + '+';
          }
        }, '-=0.2');

        tl.to(counter2, {
          val: 2.3,
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: () => {
            const el = document.getElementById('numPledged');
            if (el) el.textContent = '≈£' + counter2.val.toFixed(1) + 'm';
          }
        }, '<');

        tl.to(counter3, {
          val: 20,
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: () => {
            const el = document.getElementById('numTarget');
            if (el) el.textContent = '≈' + Math.floor(counter3.val) + '×';
          }
        }, '<');
      }
    }
  }

  /* ==========================================================================
     Slide 10: 4-Role Consensus Simulator Engine
     ========================================================================== */
  window.RoleSimEngine = {
    selectRole: (idx) => {
      state.currentRoleIndex = idx;
      const tabs = [document.getElementById('roleTab0'), document.getElementById('roleTab1'), document.getElementById('roleTab2'), document.getElementById('roleTab3')];
      tabs.forEach((tab, i) => {
        if (tab) tab.classList.toggle('active', i === idx);
      });

      const data = ROLE_SIM_DATA[idx];
      const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

      const titleEl = document.getElementById('roleSimTitle');
      const verdictEl = document.getElementById('roleSimVerdict');
      const contextEl = document.getElementById('roleSimContext');
      const qEl = document.getElementById('roleSimQuestion');
      const blindspotEl = document.getElementById('roleSimBlindspot');

      if (titleEl && verdictEl && contextEl && qEl && blindspotEl && data) {
        titleEl.textContent = data.name[langKey];
        verdictEl.textContent = data.verdict[langKey];
        contextEl.textContent = data.context[langKey];
        qEl.textContent = data.question[langKey];
        blindspotEl.innerHTML = data.blindspot[langKey];

        if (window.gsap && !isReducedMotion()) {
          if (gsap && !isReducedMotion()) { gsap.fromTo('#roleSimBox', { y: 6, autoAlpha: 0.8 }, { y: 0, autoAlpha: 1, duration: 0.25 }); }
        }
      }
    },
    toggleConsensusBreakdown: () => {
      const card = document.getElementById('consensusBreakdownCard');
      if (!card) return;
      const isHidden = card.style.display === 'none';
      card.style.display = isHidden ? 'block' : 'none';
      if (isHidden && window.gsap && !isReducedMotion()) {
        if (gsap && !isReducedMotion()) { gsap.fromTo(card, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.5)' }); }
      }
    }
  };

  /* ==========================================================================
     Slide 11: C6 Judgment Sorting Engine
     ========================================================================== */
  window.C6Engine = {
    handleChipClick: (id) => {
      if (!state.c6Placements[id]) {
        state.c6Placements[id] = (id === 'novelty') ? 'ai' : 'human';
      } else {
        delete state.c6Placements[id];
      }

      renderC6Bins();
    }
  };

  function renderC6Bins() {
    const aiList = document.getElementById('c6AiList');
    const humanList = document.getElementById('c6HumanList');
    const feedback = document.getElementById('c6Feedback');
    if (!aiList || !humanList) return;

    const names = {
      novelty: { en: '1 · Is it new? (Novelty)', zh: '1 · 新不新？（新穎度）' },
      usefulness: { en: '2 · Is it useful? (Utility)', zh: '2 · 有沒有用？（實用性）' },
      business: { en: '3 · Can it make money? (Viability)', zh: '3 · 賺不賺得到錢？（商業潛力）' },
      pursuit: { en: '4 · Should we spend a slot? (Pursuit)', zh: '4 · 要不要花名額？（策略抉擇）' }
    };

    const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

    const aiItems = Object.keys(state.c6Placements).filter(k => state.c6Placements[k] === 'ai');
    const humanItems = Object.keys(state.c6Placements).filter(k => state.c6Placements[k] === 'human');

    aiList.innerHTML = aiItems.map(k => `<div style="margin:2px 0;">• ${names[k][langKey]}</div>`).join('');
    humanList.innerHTML = humanItems.map(k => `<div style="margin:2px 0;">• ${names[k][langKey]}</div>`).join('');

    const chips = document.querySelectorAll('.c6-chip');
    chips.forEach(chip => {
      const id = chip.getAttribute('data-id');
      chip.classList.toggle('placed', !!state.c6Placements[id]);
    });

    if (Object.keys(state.c6Placements).length >= 4 && feedback) {
      feedback.style.display = 'block';
    }
  }

  /* ==========================================================================
     Slide 12: Trajectory Animation (Figure 2) & Author 4-Session Matrix
     ========================================================================== */
  window.triggerFig2Animation = function () {
    if (!window.gsap || isReducedMotion()) return;
    if (!gsap || isReducedMotion()) return;

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.fromTo('#trajStep1Dot', { scale: 0 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
    tl.fromTo('#trajMainLine', { strokeDasharray: 300, strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' });
    tl.fromTo('#trajArrowHead', { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.2 }, '-=0.1');
    tl.fromTo('#trajStep2Dot', { scale: 0 }, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)' }, '-=0.1');
    tl.fromTo('#trajSatellites circle, #trajSatellites line', { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, stagger: 0.08, duration: 0.3 }, '-=0.2');
  };

  window.AuthorMatrixEngine = {
    selectSession: (sessionNum) => {
      state.currentAuthorSession = sessionNum;
      const cards = document.querySelectorAll('.session-matrix-card');
      cards.forEach((c, idx) => {
        c.classList.toggle('active', idx === sessionNum - 1);
      });

      const detailEl = document.getElementById('sessionMatrixDetail');
      const data = AUTHOR_SESSIONS_DATA[sessionNum];
      const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

      if (detailEl && data) {
        detailEl.innerHTML = data.detail[langKey];
        if (window.gsap && !isReducedMotion()) {
          if (gsap && !isReducedMotion()) { gsap.fromTo(detailEl, { y: 4, autoAlpha: 0.8 }, { y: 0, autoAlpha: 1, duration: 0.25 }); }
        }
      }
    }
  };

  /* ==========================================================================
     Slide 13: 4-Stage Synthesis & 5 Action Rules Engines
     ========================================================================== */
  const STAGES_DATA = {
    1: {
      title: {
        en: 'Session 1 · Sequence: Exploration is a one-shot budget, spend it first-hand',
        zh: 'Session 1 · 順序：探索預算只有一次，花在第一手'
      },
      content: {
        en: '<b>The Core Trap:</b> An AI-first workflow locks teams into the model’s default high-probability basin from step zero.<br><b>Managerial Solution:</b> Adopt <b>Human-first</b>. Humans place the initial bet in unexplored outer space; AI is reserved for local polishing afterwards.<br><span style="color:var(--data-2); font-weight:700;">Literature: Haefner et al. (2021)</span>',
        zh: '<b>核心陷阱：</b>AI-first 流程在第零步就將團隊死鎖在模型預設的高機率字詞收斂區。<br><b>管理處方：</b>採用 <b>Human-first</b>。由人類依據直覺在無人探索的外圍落子，AI 僅負責後續落地整理。<br><span style="color:var(--data-2); font-weight:700;">理論支撐：Haefner et al. (2021) 局部搜尋限制</span>'
      }
    },
    2: {
      title: {
        en: 'Session 2 · Diagnose: Individual Quality Boost vs Collective Collapse',
        zh: 'Session 2 · 診斷：個人品質提升 vs 集體多樣性塌陷'
      },
      content: {
        en: '<b>The Core Trap:</b> Every individual writes a 10× better proposal, yet the entire organizational portfolio collapses onto identical points.<br><b>Managerial Solution:</b> Audit portfolio-level distinctiveness metrics. Watch out for “easily defensible” crowding out “truly novel”.<br><span style="color:var(--data-2); font-weight:700;">Literature: BCG Field Study (+40% quality, −41% diversity); Doshi & Hauser (2024)</span>',
        zh: '<b>核心陷阱：</b>每個人都寫出更強的提案，但整個組織的點子組合卻重疊塌陷至同一點。<br><b>管理處方：</b>定期診斷整體創新組合的多樣性分佈，警惕團隊把「最好辯護」誤當成「最具原創性」。<br><span style="color:var(--data-2); font-weight:700;">理論支撐：BCG 實地研究（表現 +40%，差異度 −41%）；Doshi & Hauser (2024)</span>'
      }
    },
    3: {
      title: {
        en: 'Session 3 · Design: Diversity comes from structure, not volume',
        zh: 'Session 3 · 設計：多樣性來自結構，不來自產量'
      },
      content: {
        en: '<b>The Core Trap:</b> Asking for 100 ideas under one generic prompt yields 100 synonyms in the exact same location.<br><b>Managerial Solution:</b> Intervene at 5 structural levers (Framing, Knowledge, Alternatives, Redirection, Organizing) to force multi-dimensional search.<br><span style="color:var(--data-2); font-weight:700;">Literature: Meincke et al. (2025)</span>',
        zh: '<b>核心陷阱：</b>在單一提示詞下要 100 個點子，只會得到同一個位置上的 100 個同義詞。<br><b>管理處方：</b>從 5 個結構支點（題目框架、輸入知識、替代產出、反饋轉向、組織分工）強制展開多維度搜尋。<br><span style="color:var(--data-2); font-weight:700;">理論支撐：Meincke et al. (2025)</span>'
      }
    },
    4: {
      title: {
        en: 'Session 4 · Commit: Divide by evidence needs; judgment is bearing the bet',
        zh: 'Session 4 · 承諾：依證據需求下賭注，敢不敢負責才是決策'
      },
      content: {
        en: '<b>The Core Trap:</b> Mistaking fluent, zero-cost articulation for physical and market validation, leading to disastrous false consensus.<br><b>Managerial Solution:</b> Delegate only Novelty comparison to AI. Keep Utility, Viability, and Pursuit Judgments for accountable humans.<br><span style="color:var(--data-2); font-weight:700;">Literature: Zano Diligence Case; Csaszar et al.; Vaccaro et al.; Marcoccia et al.</span>',
        zh: '<b>核心陷阱：</b>把零成本的流暢表述當成實體驗證，在未見真實證據前盲目放行巨額資本（Zano £2.3m 清算）。<br><b>管理處方：</b>照證據需求分工（新穎度交 AI，實用/商業/名額由人把關）。管理者必須親自承擔不可逆決策責任。<br><span style="color:var(--data-2); font-weight:700;">理論支撐：Zano 案例；Csaszar et al.；Vaccaro et al.；Marcoccia et al.</span>'
      }
    }
  };

  const RULES_DATA = {
    1: {
      text: {
        en: '<b>Rule 1 · Sequence over Tool:</b> True exploration is a one-shot budget. Spend it deliberately on the first step. Never let AI choose where your search begins.',
        zh: '<b>準則 1 · 選順序，不只選工具：</b>真正的探索只有第一次機會，刻意地用掉它。不要讓 AI 替你決定第一步探索落在何處。'
      }
    },
    2: {
      text: {
        en: '<b>Rule 2 · Deconstruct Dimensions:</b> Don’t ask “is this novel enough?” Ask: “Are we changing the audience, product, channel, or monetization?”',
        zh: '<b>準則 2 · 講清楚要在哪一塊做出不同：</b>不問「這夠不夠新」，而問「我們要動的是客群、產品、通路，還是收錢的方式」。'
      }
    },
    3: {
      text: {
        en: '<b>Rule 3 · Ask for Gaps, not Verdicts:</b> A list of gaps is actionable; a verdict is useless. Asking AI to draft a harsh investor rejection letter is the cheapest way to spot missing evidence.',
        zh: '<b>準則 3 · 問缺什麼，不要問該怎麼辦：</b>缺口清單可以拿去做事，一個結論不行。叫 AI 寫一封「投資人會寄來的拒絕信」，是最便宜的找盲點方法。'
      }
    },
    4: {
      text: {
        en: '<b>Rule 4 · Anchor Your Stance Before Opening AI:</b> Write your judgment first. Not because humans are infallible, but so you can distinguish between “being convinced” and “being overwritten”.',
        zh: '<b>準則 4 · 打開 AI 之前先寫下自己的判斷：</b>不是因為人比較準，而是只有先有立場，事後你才分得出「我是被說服了」還是「我只是被蓋過去了」。'
      }
    },
    5: {
      text: {
        en: '<b>Rule 5 · Build a Sanctuary for Half-Baked Ideas:</b> If corporate templates filter out unarticulated instincts, provide a safe space to preserve them until market conditions evolve.',
        zh: '<b>準則 5 · 留一個放半成形想法的地方：</b>如果格式會把還說不清楚的非共識直覺篩掉，就得有地方接住它們——而且要定期回頭看，因為情況會變。'
      }
    }
  };

  window.StagesEngine = {
    selectStage: (stageNum) => {
      state.currentStage = stageNum;
      for (let i = 1; i <= 4; i++) {
        const card = document.getElementById(`stageCard${i}`);
        if (card) card.classList.toggle('active', i === stageNum);
      }

      const titleEl = document.getElementById('stageDetailTitle');
      const contentEl = document.getElementById('stageDetailContent');
      const data = STAGES_DATA[stageNum];
      const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

      if (titleEl && contentEl && data) {
        titleEl.textContent = data.title[langKey];
        contentEl.innerHTML = data.content[langKey];
        if (window.gsap && !isReducedMotion()) {
          if (gsap && !isReducedMotion()) { gsap.fromTo('#stageDetailBox', { y: 4, autoAlpha: 0.8 }, { y: 0, autoAlpha: 1, duration: 0.25 }); }
        }
      }
    }
  };

  window.RulesEngine = {
    selectRule: (ruleNum) => {
      state.currentRule = ruleNum;
      for (let i = 1; i <= 5; i++) {
        const btn = document.getElementById(`ruleBtn${i}`);
        if (btn) btn.classList.toggle('active', i === ruleNum);
      }

      const cardEl = document.getElementById('ruleDetailCard');
      const data = RULES_DATA[ruleNum];
      const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';

      if (cardEl && data) {
        cardEl.innerHTML = data.text[langKey];
        if (window.gsap && !isReducedMotion()) {
          if (gsap && !isReducedMotion()) { gsap.fromTo(cardEl, { y: 4, autoAlpha: 0.8 }, { y: 0, autoAlpha: 1, duration: 0.25 }); }
        }
      }
    }
  };

  function updateDynamicTexts() {
    renderIndustryChips();
    renderSideNavDots();
    const input = document.getElementById('industryInput');
    if (input) {
      const data = FallbackData.getIndustryData(state.currentIndustryKey);
      const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';
      if (data) {
        input.value = data.label[langKey];
      }
      input.placeholder = state.lang === 'zh-Hant' 
        ? '例如：半導體供應鏈 / semiconductor supply chain' 
        : 'e.g. Semiconductor Supply Chain / semiconductor';
    }
    if (state.c2State === 'choosing' || state.c2State === 'revealed' || state.c2State === 'more_shown') {
      renderC2Cards(false);
    }
    const c4Text = document.getElementById('c4TextDisplay');
    if (c4Text && C4_STEPS[state.c4Round]) {
      const langKey = state.lang === 'zh-Hant' ? 'zh' : 'en';
      c4Text.textContent = C4_STEPS[state.c4Round][langKey];
    }
    if (window.LensesEngine && window.LensesEngine.selectLens) {
      window.LensesEngine.selectLens(state.currentLens || 1);
    }
    renderC6Bins();
    if (state.c5Q1Answer || state.c5Q2Answer) {
      if (state.c5Q1Answer === 'pass') renderZanoBranch('skeptic');
      else if (state.c5Q2Answer === 'yes') renderZanoBranch('trap');
      else if (state.c5Q2Answer === 'no') renderZanoBranch('judgment');
    }
    if (window.RoleSimEngine && window.RoleSimEngine.selectRole) {
      window.RoleSimEngine.selectRole(state.currentRoleIndex || 0);
    }
    if (window.AuthorMatrixEngine && window.AuthorMatrixEngine.selectSession) {
      window.AuthorMatrixEngine.selectSession(state.currentAuthorSession || 1);
    }
    if (window.StagesEngine && window.StagesEngine.selectStage) {
      window.StagesEngine.selectStage(state.currentStage || 1);
    }
    if (window.RulesEngine && window.RulesEngine.selectRule) {
      window.RulesEngine.selectRule(state.currentRule || 1);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
