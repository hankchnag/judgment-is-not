const fs = require('fs');

// Create mock browser environment
global.window = global;
global.window.addEventListener = () => {};
global.document = {
  readyState: 'complete',
  documentElement: {
    setAttribute: (k, v) => {},
    scrollTop: 0
  },
  body: { scrollTop: 0 },
  getElementById: (id) => ({
    id: id,
    style: {},
    classList: { add: () => {}, remove: () => {}, toggle: () => {} },
    addEventListener: () => {},
    querySelectorAll: () => [],
    querySelector: () => null,
    setAttribute: () => {},
    getAttribute: () => null,
    value: '',
    disabled: false,
    innerHTML: '',
    textContent: '',
    offsetTop: 500,
    scrollIntoView: () => { console.log(`  -> scrollIntoView called on #${id}`); }
  }),
  querySelectorAll: (sel) => {
    return Array(14).fill(0).map((_, i) => ({
      id: `slide-${i}`,
      style: {},
      classList: { add: () => {}, remove: () => {}, toggle: () => {} },
      offsetTop: i * 800,
      getBoundingClientRect: () => ({ top: i * 800 }),
      querySelectorAll: () => [],
      querySelector: () => null,
      getAttribute: (k) => 'novelty',
      setAttribute: () => {},
      scrollIntoView: () => { console.log(`  -> scrollIntoView called on slide-${i}`); }
    }));
  },
  createElement: () => ({ style: {}, classList: { add: () => {} } })
};
global.navigator = { language: 'zh-TW' };
global.localStorage = {
  getItem: () => null,
  setItem: () => {}
};
global.innerWidth = 1200;
global.innerHeight = 800;
global.scrollTo = (opts) => { console.log('  -> window.scrollTo called with', opts); };

// Load modules
require('./js/storage.js');
require('./js/similarity.js');
require('./js/fallback-data.js');
require('./js/app.js');

console.log("Testing interactive triggers:");

console.log("\n1. Testing AppNav.goToNext():");
AppNav.goToNext();

console.log("\n2. Testing AppNav.toggleLanguage():");
AppNav.toggleLanguage();

console.log("\n3. Testing MatrixEngine.showMode('free'):");
MatrixEngine.showMode('free');

console.log("\n4. Testing SeqEngine.showMode('human-first'):");
SeqEngine.showMode('human-first');

console.log("\n5. Testing AppNav.selectIndustry('semiconductor'):");
AppNav.selectIndustry('semiconductor');

console.log("\n6. Testing AppNav.handleGenerate():");
AppNav.handleGenerate();

console.log("\n7. Testing AppNav.handleC2More():");
AppNav.handleC2More();

console.log("\n8. Testing AppNav.handleZanoQ1('advance'):");
AppNav.handleZanoQ1('advance');

console.log("\n9. Testing LensesEngine.selectLens(2):");
LensesEngine.selectLens(2);

console.log("\n10. Testing RoleSimEngine.selectRole(1):");
RoleSimEngine.selectRole(1);

console.log("\n11. Testing AuthorMatrixEngine.selectSession(2):");
AuthorMatrixEngine.selectSession(2);

console.log("\n12. Testing StagesEngine.selectStage(3):");
StagesEngine.selectStage(3);

console.log("\n13. Testing RulesEngine.selectRule(4):");
RulesEngine.selectRule(4);

console.log("\n✅ ALL 13 TEST SUITES EXECUTED WITHOUT ANY ERRORS!");
