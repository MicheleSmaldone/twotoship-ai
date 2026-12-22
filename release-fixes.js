// Local preview interaction only. No service credentials or live mutations are used.
const fixPlans = [{
 id:'payment-review', rule:'payment-review', project:'Online store', tool:'GitHub', owner:'Maya Patel',
 effect:'The restore waits for Elliot’s approval before it can change the live payment page. The person starting it cannot approve their own run.',
 changes:[
  {setting:'payment-approval',label:'Required reviewer',current:'No reviewer',proposed:'Elliot Reed'},
  {setting:'payment-self-approval',label:'Prevent self-approval',current:'Off',proposed:'On'}
 ]
}];
const fixReceiptKey='twotoship-fix-preview-receipts-v1';
let fixReceipts={};
try { fixReceipts=JSON.parse(sessionStorage.getItem(fixReceiptKey)||'{}')||{}; } catch { /* The preview also works without storage. */ }
let receiptSaved=true;
function saveFixReceipts(){
 try {sessionStorage.setItem(fixReceiptKey,JSON.stringify(fixReceipts));receiptSaved=true;}
 catch {receiptSaved=false;}
}
function refreshFixActions(){
 document.querySelectorAll('[data-review-fix]').forEach(button=>{
  button.innerHTML=aiMark+(fixReceipts[button.dataset.reviewFix]?' View applied fix':' Review AI fix');
 });
 document.querySelectorAll('[data-fix-feedback]').forEach(node=>{
  node.textContent=fixReceipts[node.dataset.fixFeedback]?'Simulation complete · Live settings unchanged.':'';
 });
}
const fixDialog=document.createElement('dialog');
fixDialog.id='ai-fix-preview';fixDialog.setAttribute('aria-labelledby','fix-preview-title');
document.body.append(fixDialog);
let currentFix=null,fixOpener=null,applyingFix=false;
function renderFixPreview(){
 const plan=currentFix,rule=releaseRules.find(rule=>rule.id===plan.rule),receipt=fixReceipts[plan.id];
 fixDialog.innerHTML='<div class="dialog-top"><h2 id="fix-preview-title">'+aiMark+(receipt?' Simulation complete':'Review AI fix')+'</h2><form method="dialog"><button aria-label="Close fix preview">×</button></form></div>'+
  '<p class="fix-agreement"><span>Agreement</span>'+rule.expected+'</p>'+
  '<div class="fix-scope"><strong>'+plan.project+'</strong><span><img src="logos/github.svg" width="18" height="18" alt="">'+plan.tool+'</span></div>'+
  '<div class="fix-change-table"><div class="fix-change-head"><span>Setting</span><span>Current</span><span>Proposed</span></div>'+plan.changes.map(change=>{
   const setting=settingDetails.find(setting=>setting.id===change.setting);
   return '<div class="fix-change"><div><strong>'+change.label+'</strong><code>'+setting.key+'</code></div><span>'+change.current+'</span><strong>'+change.proposed+'</strong></div>';
  }).join('')+'</div><p class="fix-effect">'+plan.effect+'</p>'+
  '<p class="fix-simulation-note" id="fix-simulation-note">Prototype simulation. No connected tool settings will be changed.</p>'+
  (receipt?'<div class="fix-receipt" role="status"><strong>Both proposed changes were simulated.</strong><p>'+timestamp(receipt.at)+'. Live settings remain unchanged.</p>'+(!receiptSaved?'<p>This result is available on this page only.</p>':'')+'</div>':'')+
  '<div class="fix-preview-footer"><span class="owner-tag">Owner '+personTag(plan.owner)+'</span><div>'+(receipt?'<button class="text-button" data-reset-fix>Reset simulation</button><button class="fix-primary" data-close-fix>Done</button>':'<button class="fix-secondary" data-close-fix autofocus>Cancel</button><button class="fix-primary" id="confirm-ai-fix" aria-describedby="fix-simulation-note">Apply changes</button>')+'</div></div>';
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-review-fix]');if(!button)return;
 currentFix=fixPlans.find(plan=>plan.id===button.dataset.reviewFix);if(!currentFix)return;
 fixOpener=button.closest('dialog')?[...document.querySelectorAll('[data-review-fix]')].find(el=>!el.closest('dialog')&&el.getClientRects().length)||document.querySelector('.workspace-nav [aria-current]'):button;
 button.closest('dialog')?.close();renderFixPreview();fixDialog.showModal();
});
fixDialog.addEventListener('cancel',event=>{if(applyingFix)event.preventDefault();});
fixDialog.addEventListener('close',()=>{if(fixOpener?.isConnected)fixOpener.focus({preventScroll:true});});
fixDialog.addEventListener('click',async event=>{
 if(applyingFix)return;
 if(event.target.closest('[data-close-fix]')){fixDialog.close();return;}
 if(event.target.closest('[data-reset-fix]')){
  delete fixReceipts[currentFix.id];saveFixReceipts();refreshFixActions();renderFixPreview();
  fixDialog.querySelector('[data-close-fix]').focus();return;
 }
 const apply=event.target.closest('#confirm-ai-fix');if(!apply)return;
 applyingFix=true;
 fixDialog.querySelectorAll('button').forEach(button=>button.disabled=true);
 apply.textContent='Simulating…';fixDialog.setAttribute('aria-busy','true');
 await new Promise(resolve=>setTimeout(resolve,500));
 fixReceipts[currentFix.id]={at:new Date().toISOString()};saveFixReceipts();
 applyingFix=false;fixDialog.removeAttribute('aria-busy');
 refreshFixActions();renderFixPreview();fixDialog.querySelector('[data-close-fix]').focus();
});
refreshFixActions();
