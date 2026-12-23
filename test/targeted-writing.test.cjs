const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const src=fs.readFileSync('src/App.tsx','utf8');
const home=fs.readFileSync('src/MarketingHome.tsx','utf8');
test('le parcours ciblé contourne les problématiques après validation explicite du prix',()=>{
  const analyze=src.slice(src.indexOf('async function analyzeProject()'),src.indexOf('async function generateFreePreview('));
  assert.match(analyze,/setEstimate\(analyzedEstimate\);\s*setProject\(analyzedProject\);\s*setView\("estimate"\)/);
  assert.doesNotMatch(analyze,/await (startTargetedWriting|generatePublicProblematics)\(/);
  const accept=src.slice(src.indexOf('async function acceptProjectEstimate()'),src.indexOf('async function analyzeProject()'));
  assert.match(accept,/!estimate \|\| !project\.pricingQuoteToken/);
  assert.match(accept,/project\.writingMode !== "targeted_writing".*await generatePublicProblematics\(\)/);
  assert.match(accept,/await startTargetedWriting\(project\)/);
  assert.match(src,/selectPremiumPlan\(scope,plan\)/);
  assert.match(src,/if \(plan\.targetedWriting\) \{/);
  assert.match(src,/onClick=\{\(\) => void acceptProjectEstimate\(\)\}/);
});
test('simulation publique sans rédaction ni création de projet',()=>{
  assert.match(home,/new URLSearchParams\(\{typeDoc,niveau,pages:String\(choice\.pages\)\}\)/);
  assert.match(home,/fetch\(base\+"\/api\/estimate-project\?"/);
  assert.match(home,/onContinue\(choice\)/);
  const start=src.slice(src.indexOf('async function startNewClientProject()'),src.indexOf('startProjectRef.current = startNewClientProject'));
  assert.ok(start.indexOf('if (!session?.token || !session?.userId)') < start.indexOf('readPendingSimulation()'));
  assert.ok(start.indexOf('await registerOwnedProject') < start.indexOf('setProject(next)'));
});
