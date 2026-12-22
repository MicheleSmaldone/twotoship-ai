// Illustrative release snapshots and agreements for the interactive prototype.
const releaseRules = [
 {id:'payment-review',project:'Online store',title:'Review every restore',expected:'A second engineer approves before an earlier version goes live.',why:'An emergency restore still changes the page customers use to pay.',owner:'Elliot Reed',version:'2 · 4 Dec 2026'},
 {id:'payment-target',project:'Online store',title:'Use the dedicated restore workflow',expected:'Restore the live payment page through the emergency workflow.',why:'Keep the restore path and the version being changed identifiable.',owner:'Maya Patel',version:'1 · 1 Dec 2026'},
 {id:'marketing-review',project:'Company website',title:'Review website updates',expected:'A teammate reviews changes before publication.',why:'Give another person a chance to catch incorrect public content.',owner:'Miles Brooks',version:'1 · 26 Nov 2026'},
 {id:'marketing-checks',project:'Company website',title:'Pass page checks before publishing',expected:'Page tests and the link check must pass before a change reaches main.',why:'Prevent broken pages and links from reaching visitors.',owner:'Clara Hayes',version:'2 · 3 Dec 2026'},
 {id:'marketing-publish',project:'Company website',title:'Publish the reviewed branch',expected:'Publish the website from main.',why:'Use the branch where the team reviews and checks updates.',owner:'Theo Park',version:'1 · 26 Nov 2026'},
 {id:'marketing-monitor',project:'Company website',title:'Watch for errors after release',expected:'Send production errors to the on-call queue.',why:'Make new customer-facing problems visible to the responsible engineer.',owner:'Nora Lin',version:'1 · 3 Dec 2026'},
 {id:'portal-approve',project:'Customer portal',title:'Get the client release owner’s approval',expected:'The client release owner approves before publication.',why:'Let the person responsible for the client decide when the update goes live.',owner:'Maya Patel',version:'2 · 2 Dec 2026'},
 {id:'portal-code',project:'Customer portal',title:'Propose code changes for review',expected:'Prepare portal updates through a pull request.',why:'Keep each proposed update visible before it enters the release process.',owner:'Ines Costa',version:'1 · 25 Nov 2026'},
 {id:'portal-target',project:'Customer portal',title:'Publish to the production portal',expected:'The approved build is deployed to the production portal.',why:'Keep the client’s approved update tied to the right environment.',owner:'Luca Moretti',version:'1 · 25 Nov 2026'},
 {id:'portal-monitor',project:'Customer portal',title:'Route service alerts to support',expected:'Support receives production health alerts.',why:'Give the support team a clear route to respond after a release.',owner:'June Ellis',version:'1 · 2 Dec 2026'}
];
// Technical values are sample data, not fetched from connected services.
const settingDetails = [
 {id:'payment-approval',project:'Online store',tool:'GitHub',title:'Emergency approval',rule:'payment-review',location:'Online store repository / Environments / emergency',key:'required_reviewers',value:'[] — no reviewer',before:'[] — no reviewer',state:'Gap',meaning:'The restore job does not wait for a second engineer.',note:'The review was already missing. The new AWS permission makes that gap affect the live page.'},
 {id:'payment-self-approval',project:'Online store',tool:'GitHub',title:'Independent approval',rule:'payment-review',location:'Online store repository / Environments / emergency',key:'prevent_self_review',value:'false',before:'false',state:'Gap',meaning:'The person starting the restore is not prevented from approving it.',note:'A required reviewer must be different from the person who starts the workflow.'},
 {id:'payment-workflow',project:'Online store',tool:'GitHub Actions',title:'Rollback workflow',rule:'payment-target',location:'Online store repository / rollback.yml / restore job',key:'environment',value:'emergency',before:'emergency',state:'Matches',meaning:'The restore job uses the emergency environment.',note:'This connects the workflow to the GitHub approval setting.'},
 {id:'payment-restore',project:'Online store',tool:'AWS Lambda',title:'Live payment page',rule:'payment-review',location:'Restore job role / Payment page live alias',key:'lambda:UpdateAlias',value:'Allowed',before:'Denied',state:'Gap',meaning:'The job can now put an earlier version of the payment page live.',note:'This permission alone does not provide a review step. Combined with GitHub’s missing reviewer, one engineer can restore the page.'},
 {id:'marketing-link',project:'Company website',tool:'GitHub',title:'Required check',rule:'marketing-checks',location:'Company website repository / main / Ruleset / Required status checks',key:'required_status_checks',value:'page-tests, link-check',before:'page-tests',state:'Matches',meaning:'A failed link check now blocks the change from merging.',note:'Vercel publishes from main, so this check protects the publication path.'},
 {id:'marketing-review',project:'Company website',tool:'GitHub',title:'Content review',rule:'marketing-review',location:'Company website repository / main / Pull request review',key:'required_approving_review_count',value:'1',before:'1',state:'Matches',meaning:'One teammate must review the update.',note:'Miles owns the review step.'},
 {id:'marketing-tests',project:'Company website',tool:'GitHub Actions',title:'Page tests',rule:'marketing-checks',location:'Company website repository / page-checks.yml',key:'jobs',value:'page-tests, link-check',before:'page-tests, link-check',state:'Matches',meaning:'The workflow runs page and link checks.',note:'GitHub’s branch rules determine which results are required before merging.'},
 {id:'marketing-branch',project:'Company website',tool:'Vercel',title:'Production branch',rule:'marketing-publish',location:'Company website / Git / Production branch',key:'production_branch',value:'main',before:'main',state:'Matches',meaning:'Changes on main are used for production publication.',note:'The review and test requirements are managed in GitHub.'},
 {id:'marketing-errors',project:'Company website',tool:'Sentry',title:'Production errors',rule:'marketing-monitor',location:'Company website / Alerts / Production errors',key:'notification_route',value:'On-call queue',before:'On-call queue',state:'Matches',meaning:'Production errors are routed to the on-call engineer.',note:'Nora owns the response to new website errors.'},
 {id:'portal-code',project:'Customer portal',tool:'Azure Repos',title:'Code review',rule:'portal-code',location:'Customer portal repository / main / Contribution workflow',key:'change_path',value:'Pull request',before:'Pull request',state:'Matches',meaning:'Portal updates are proposed through a pull request.',note:'This shows the contribution path; it does not prove all branch bypass permissions are blocked.'},
 {id:'portal-approval',project:'Customer portal',tool:'Azure Pipelines',title:'Production approval',rule:'portal-approve',location:'portal-production / Approvals and checks',key:'approver_group',value:'Client release owners',before:'Account team',state:'Matches',meaning:'The client release owner receives the approval request.',note:'Maya is the release owner in this example.'},
 {id:'portal-deploy',project:'Customer portal',tool:'Azure App Service',title:'Deployment target',rule:'portal-target',location:'Customer portal / Deployment configuration',key:'target',value:'Production portal',before:'Production portal',state:'Matches',meaning:'The approved build goes to the production portal.',note:'Approval happens upstream in Azure Pipelines.'},
 {id:'portal-alerts',project:'Customer portal',tool:'Azure Monitor',title:'Service alerts',rule:'portal-monitor',location:'Customer portal / Alerts / Action group',key:'action_group',value:'Support team',before:'Support team',state:'Matches',meaning:'Portal health alerts go to support.',note:'June owns service alerts; Luca can read application logs.'}
];
// Provenance for the demo agreements. Team requirements are distinct from observed settings.
const agreementDiscovery = {
 'payment-review': {sources:['payment-workflow'], explanation:'Maya added the approval requirement. AI linked it to the emergency restore in rollback.yml.'},
 'payment-target': {sources:['payment-workflow'], explanation:'rollback.yml sends the restore job to the emergency environment.'},
 'marketing-review': {sources:['marketing-review'], explanation:'The main branch requires one approving review.'},
 'marketing-checks': {sources:['marketing-tests','marketing-link'], explanation:'The workflow runs the checks; the branch rules require them to pass.'},
 'marketing-publish': {sources:['marketing-branch'], explanation:'Vercel publishes from main.'},
 'marketing-monitor': {sources:['marketing-errors'], explanation:'Sentry routes production errors to the on-call queue.'},
 'portal-approve': {sources:['portal-approval'], explanation:'Maya specified release-owner approval; the production environment names that approver group.'},
 'portal-code': {sources:['portal-code'], explanation:'The contribution workflow uses pull requests. This does not establish whether bypasses are blocked.'},
 'portal-target': {sources:['portal-deploy'], explanation:'The deployment target is the production portal. Approval is a separate requirement.'},
 'portal-monitor': {sources:['portal-alerts'], explanation:'The production alert group notifies the support team.'}
};
// Exact excerpts from the mocked demo configuration, not connected customer files.
const agreementSourceFiles = {
 'payment-workflow': {name:'rollback.yml', path:'online-store / rollback.yml', lines:['name: Restore the live payment page','on: workflow_dispatch','jobs:','  restore:','    environment: emergency'], highlight:[4,5]},
 'marketing-tests': {name:'page-checks.yml', path:'company-website / page-checks.yml', lines:['name: Page checks','on: pull_request','jobs:','  page-tests:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@v4','      - run: npm ci','      - run: npm run test:pages','  link-check:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@v4','      - run: npm ci','      - run: npm run test:links'], highlight:[4,9,10,15]}
};
function escapeSource(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function agreementSource(id){
 const setting=settingDetails.find(item=>item.id===id),file=agreementSourceFiles[id];
 const label=file?file.name:setting.title;
 const body=file?'<p class="source-caption">Example file excerpt · '+escapeSource(file.path)+'</p><ol class="source-code" aria-label="File excerpt with supporting lines highlighted">'+file.lines.map((line,index)=>'<li'+(file.highlight.includes(index+1)?' class="source-match"':'')+'><span class="source-line-number" aria-hidden="true">'+(index+1)+'</span><code>'+escapeSource(line)+'</code></li>').join('')+'</ol>':'<p class="source-caption">Example setting · '+escapeSource(setting.project)+'</p><div class="source-setting-context">'+escapeSource(setting.title)+'</div><dl class="source-setting source-match"><dt>'+escapeSource(setting.key)+'</dt><dd>'+escapeSource(setting.value)+'</dd></dl>';
 return '<article class="agreement-source"><div class="source-heading">'+toolLogo(setting.tool)+'<span>'+escapeSource(setting.tool)+'<strong>'+escapeSource(label)+'</strong></span></div><div class="source-content">'+body+'</div></article>';
}
const releaseReviews = [
 {id:'portal-027', project:'Customer portal', at:'2026-12-09T13:00:00+01:00',
  title:'Waiting for production approval', rule:'portal-approve', settings:['portal-approval'], owner:'Maya Patel',
  result:'Waiting for approval', before:'The build and tests passed. Azure Pipelines requested production approval.',
  after:'The request is still pending. All other pre-deployment checks have passed.',
  approval:{requestedAt:'2026-12-07T13:00:00+01:00', eligible:['Maya Patel','Clara Hayes']}},
 {id:'pay-042',project:'Online store',at:'2026-12-08T09:40:00+01:00',result:'Gap found',title:'A restore can skip approval.',rule:'payment-review',settings:['payment-restore','payment-approval'],before:'AWS blocked the restore job. GitHub required no reviewer.',after:'AWS allows the restore job. GitHub still requires no reviewer.',impact:'Nora can restore the live page without Elliot’s approval.',owner:'Maya Patel'},
 {id:'web-018',project:'Company website',at:'2026-12-07T15:20:00+01:00',result:'Aligned',title:'The link check is now required.',rule:'marketing-checks',settings:['marketing-link'],before:'A failed link check did not block merging.',after:'The link check must pass before the change can merge.',impact:'Broken links now block the update before it reaches visitors.',owner:'Clara Hayes'},
 {id:'portal-026',project:'Customer portal',at:'2026-12-07T11:10:00+01:00',result:'Aligned',title:'Approval now goes to the client release owner.',rule:'portal-approve',settings:['portal-approval'],before:'Approval went to the Account team.',after:'Approval goes to Client release owners.',impact:'Maya receives the release approval request.',owner:'Maya Patel'},
 {id:'pay-041',project:'Online store',at:'2026-12-05T10:15:00+01:00',result:'Gap found',title:'The emergency workflow has no reviewer.',rule:'payment-review',settings:['payment-approval'],before:'The team added the second-reviewer agreement.',after:'GitHub still had no required reviewer; AWS blocked the restore.',impact:'The approval requirement was missing, even though the job could not yet change the live page.',owner:'Elliot Reed'},
 {id:'web-017',project:'Company website',at:'2026-12-04T14:30:00+01:00',result:'Gap found',title:'The link check can be skipped.',rule:'marketing-checks',settings:['marketing-link'],before:'The team agreed that page checks must pass.',after:'The link check ran but was not required before merging.',impact:'A change with broken links could still be published.',owner:'Clara Hayes'},
 {id:'portal-025',project:'Customer portal',at:'2026-12-03T09:00:00+01:00',result:'Gap found',title:'Approval still goes to the account team.',rule:'portal-approve',settings:['portal-approval'],before:'The team assigned approval to the client release owner.',after:'The pipeline still requested Account team approval.',impact:'The intended client release owner did not receive the approval request.',owner:'Luca Moretti'}
];
// Example artifact and deployment receipts for this mocked workspace.
// Deployment state is independent of the agreement assessment.
const releaseArtifacts = {
 'portal-027': {version:'customer-portal:3.4.1',source:'Azure Container Registry',reference:'example.azurecr.io/customer-portal:3.4.1',commit:'af720db',state:'pending',deployedAt:null},
 'pay-042': {version:'online-store:2.8.2',source:'GitHub Packages',reference:'ghcr.io/example/online-store:2.8.2',commit:'7c9e2a1',state:'pending',deployedAt:null},
 'pay-041': {version:'online-store:2.8.1',source:'GitHub Packages',reference:'ghcr.io/example/online-store:2.8.1',commit:'4ab8d62',state:'live',deployedAt:'2026-12-05T11:00:00+01:00'},
 'web-018': {version:'company-website v1.6.0',source:'GitHub tag · Vercel',reference:'company-website / refs/tags/v1.6.0',commit:'c84d2f1',state:'live',deployedAt:'2026-12-07T15:45:00+01:00'},
 'web-017': {version:'company-website v1.5.0',source:'GitHub tag · Vercel',reference:'company-website / refs/tags/v1.5.0',commit:'a19b7e3',state:'previous',deployedAt:'2026-12-04T15:00:00+01:00'},
 'portal-026': {version:'customer-portal:3.4.0',source:'Azure Container Registry',reference:'example.azurecr.io/customer-portal:3.4.0',commit:'f3a91b6',state:'live',deployedAt:'2026-12-07T11:45:00+01:00'},
 'portal-025': {version:'customer-portal:3.3.0',source:'Azure Container Registry',reference:'example.azurecr.io/customer-portal:3.3.0',commit:'d72e0c5',state:'previous',deployedAt:'2026-12-03T09:30:00+01:00'}
};
const conflictLifecycle = {
 'payment-review': {openedAt:'2026-12-05T10:15:00+01:00',resolvedAt:null,resolvedIn:null},
 'marketing-checks': {openedAt:'2026-12-04T14:30:00+01:00',resolvedAt:'2026-12-07T15:20:00+01:00',resolvedIn:'web-018'},
 'portal-approve': {openedAt:'2026-12-03T09:00:00+01:00',resolvedAt:'2026-12-07T11:10:00+01:00',resolvedIn:'portal-026'}
};
releaseReviews.forEach(review=>{review.release=releaseArtifacts[review.id].version;});
function releaseStateLabel(review){return {pending:'Not deployed',live:'In production',previous:'Previously deployed'}[releaseArtifacts[review.id].state];}
function conflictClass(review){
 if(review.approval)return 'release-waiting';
 return conflictLifecycle[review.rule].resolvedAt?'release-resolved':'release-conflict';}
function releaseIdentity(review,details=false){
 const artifact=releaseArtifacts[review.id];
 return '<div class="release-identity"><div class="release-version-line"><strong>'+escapeSource(review.release)+'</strong><div class="release-statuses"><span class="deployment-state" data-state="'+artifact.state+'">'+releaseStateLabel(review)+'</span>'+(details?'':conflictStatus(review))+'</div></div>'+(details?'<p class="artifact-source">'+escapeSource(artifact.source)+'</p><div class="release-dates">'+(artifact.deployedAt?'<span>Deployed '+timestamp(artifact.deployedAt)+'</span>':'<span>No production deployment yet</span>')+'<span>Reviewed '+timestamp(review.at)+'</span></div><div class="artifact-evidence"><small>Example artifact</small><code>'+escapeSource(artifact.reference)+'</code><span>Git commit <code>'+artifact.commit+'</code></span></div>':'')+'</div>';
}
function conflictStatus(review,details=false){
 if(review.approval){
  const badge='<span class="conflict-state" data-state="waiting">Awaiting approval</span>';
  if(!details)return badge;
  return '<div class="conflict-lifecycle">'+badge+'<span>Requested '+timestamp(review.approval.requestedAt)+'</span><span>Still pending '+timestamp(review.at)+'</span></div>';
 }
 const issue=conflictLifecycle[review.rule],resolved=!!issue.resolvedAt;
 const badge='<span class="conflict-state" data-state="'+(resolved?'resolved':'open')+'">'+(resolved?'Resolved':'Open conflict')+'</span>';
 return details?'<div class="conflict-lifecycle">'+badge+'<span>First found '+timestamp(issue.openedAt)+'</span>'+(resolved?'<span>Resolved '+timestamp(issue.resolvedAt)+'</span>':'')+(resolved&&issue.resolvedIn!==review.id?'<span>Resolved in '+escapeSource(releaseArtifacts[issue.resolvedIn].version)+'</span>':'')+'</div>':badge;
}
function reviewObservation(review){
 if(review.approval)return '<p class="review-observation">Azure Pipelines · Production approval request · Client release owners · One approval required</p>';
 return '<p class="review-observation">At this review: '+(review.result==='Gap found'?'conflict found':'agreement matched')+'</p>';}
const pageView = ['tools','tool','agreements','reviews'].includes(params.get('view')) ? params.get('view') : 'dashboard';
document.body.dataset.view=pageView;
function route(view, options={}) {
 const url=new URL(location.href);url.search='';url.hash='';
 url.searchParams.set('app',options.project || (allProjects?'All projects':app.name));
 if(view!=='dashboard')url.searchParams.set('view',view);
 for(const [key,value] of Object.entries(options)) if(key!=='project' && value) url.searchParams.set(key,value);
 if(options.setting)url.hash='setting-'+options.setting;
 return url.href;
}
function evidenceLink(id) {
 const setting=settingDetails.find(item=>item.id===id);
 return toolLink(setting.tool,{project:setting.project,setting:setting.id,title:'View current '+setting.title.toLowerCase()+' setting · '+setting.project});
}
// Tool tags live in the sentence; they go to the exact supporting setting.
const agreementSentences={
 'payment-review':'A second engineer approves in {payment-approval} before an earlier version goes live on {payment-restore}.',
 'payment-target':'Restore the live payment page through the emergency workflow in {payment-workflow}.',
 'marketing-review':'A teammate reviews changes in {marketing-review} before publication.',
 'marketing-checks':'Page tests and link checks in {marketing-tests} must pass before {marketing-link} allows a merge.',
 'marketing-publish':'{marketing-branch} publishes the website from main.',
 'marketing-monitor':'{marketing-errors} sends production errors to the on-call queue.',
 'portal-approve':'The client release owner approves in {portal-approval} before publication.',
 'portal-code':'Prepare portal updates through a pull request in {portal-code}.',
 'portal-target':'{portal-deploy} runs the approved build in production.',
 'portal-monitor':'{portal-alerts} sends production health alerts to support.'
};
function agreementSentence(rule){return (agreementSentences[rule.id]||rule.expected).replace(/\{([^}]+)\}/g,(_,id)=>evidenceLink(id));}
const reviewImpacts={
 'pay-042':'Nora can restore the payment page on {payment-restore} without Elliot’s approval in {payment-approval}.',
 'pay-041':'The emergency workflow in {payment-approval} had no required reviewer, although AWS still blocked the restore.',
 'web-018':'{marketing-link} now blocks changes with broken links before they reach visitors.',
 'web-017':'The link check ran, but {marketing-link} did not require it before merging.',
 'portal-026':'{portal-approval} now sends the release approval request to Maya.',
 'portal-025':'{portal-approval} requested Account team approval instead of the client release owner’s approval.'
};
function reviewImpact(review){
 if(review.approval){
  const hours=(Date.parse(review.at)-Date.parse(review.approval.requestedAt))/3600000;
  const reviewers=review.approval.eligible.map(personTag).join(' or ');
  return 'Production has been waiting <strong>'+hours+' hours</strong> for '+evidenceLink('portal-approval')+'. '+reviewers+' can approve this release.';
 }
 return namedText(reviewImpacts[review.id]||review.impact).replace(/\{([^}]+)\}/g,(_,id)=>evidenceLink(id));}
function ruleLink(id,label) { const rule=releaseRules.find(r=>r.id===id);return '<a href="'+route('agreements',{project:rule.project})+'#rule-'+id+'">'+(label||rule.expected)+'</a>'; }
const scopedRules=releaseRules.filter(rule=>inScope(rule.project));
const scopedDetails=settingDetails.filter(setting=>inScope(setting.project));
const scopedReviews=releaseReviews.filter(review=>inScope(review.project));
const visibleProjects=applications.filter(project=>inScope(project.name));
// Preserve the requirement recorded at each release independently of the current rule text.
const reviewSnapshots = {
 'portal-027':{change:'Waiting for production approval',agreed:'A client release owner approves before publication.',version:2},
 'pay-042':{change:'AWS restore permission: Denied → Allowed',agreed:'A second engineer approves before an earlier version goes live.',version:2},
 'pay-041':{change:'Required reviewer: none · Restore blocked by AWS',agreed:'A second engineer approves before an earlier version goes live.',version:2},
 'web-018':{change:'Link check: optional → required',agreed:'Page tests and the link check must pass before a change reaches main.',version:2},
 'web-017':{change:'Link check: optional',agreed:'Page tests and the link check must pass before a change reaches main.',version:2},
 'portal-026':{change:'Approver: Account team → Client release owners',agreed:'The client release owner approves before publication.',version:2},
 'portal-025':{change:'Approver: Account team',agreed:'The client release owner approves before publication.',version:2}
};
const settingContext = {
 'payment-self-approval':'This applies when required reviewers are configured.',
 'payment-approval':'AWS now permits the restore, so the missing review can affect the live page.',
 'payment-workflow':'Reviewers are configured in GitHub’s emergency environment.',
 'payment-restore':'GitHub still has no required reviewer. Together, these settings allow a restore without approval.',
 'marketing-tests':'GitHub’s branch rules decide whether these results must pass.',
 'portal-code':'This records the pull-request path, not whether bypass permissions exist.'
};
const pageNav=document.createElement('nav');pageNav.className='workspace-nav';pageNav.setAttribute('aria-label','Workspace pages');
pageNav.innerHTML=[['dashboard','Dashboard'],['agreements','Agreements'],['reviews','Release conflicts'],['tools','Tools']].map(([view,title])=>'<a href="'+route(view)+'"'+(pageView===view||(view==='tools'&&pageView==='tool')?' aria-current="page"':'')+'>'+title+'</a>').join('');
document.querySelector('header .bar').append(pageNav);
const selectedTool=toolNames.includes(params.get('tool'))?params.get('tool'):toolNames[0];
if(pageView==='tools'||pageView==='tool') {
 const toolBar=document.createElement('div');toolBar.className='tool-nav-bar';
 toolBar.innerHTML='<nav class="tool-segments" aria-label="Release tools"><a class="tool-segment" href="'+route('tools')+'"'+(pageView==='tools'?' aria-current="page"':'')+'>All tools</a>'+toolNames.map(tool=>'<a class="tool-segment" href="'+route('tool',{tool})+'"'+(pageView==='tool'&&tool===selectedTool?' aria-current="page"':'')+'>'+toolLogo(tool)+tool+'</a>').join('')+'</nav>';
 document.querySelector('header').append(toolBar);
}

// Keep the shared navigation visible and account for its responsive height.
const workspaceHeader=document.querySelector('body > header');
const updateHeaderHeight=()=>document.documentElement.style.setProperty('--header-height',workspaceHeader.getBoundingClientRect().height+'px');
new ResizeObserver(updateHeaderHeight).observe(workspaceHeader);
updateHeaderHeight();
const updateHeaderShadow=()=>workspaceHeader.classList.toggle('is-scrolled',window.scrollY>4);
window.addEventListener('scroll',updateHeaderShadow,{passive:true});updateHeaderShadow();
requestAnimationFrame(()=>{
 updateHeaderHeight();
 for(const nav of document.querySelectorAll('#projects,.tool-segments,.workspace-nav')){
  const selected=nav.querySelector('[aria-current="page"]');
  if(selected&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=selected.offsetLeft-nav.offsetLeft-(nav.clientWidth-selected.offsetWidth)/2;
 }
});

document.querySelectorAll('#projects a').forEach(link=>{
 const project=new URL(link.href).searchParams.get('app'),tool=pageView==='tool'?selectedTool:undefined;
 const available=project==='All projects'||(stackSettings[tool]||[]).some(([scope])=>scope===project);
 link.href=route(pageView==='tool'&&!available?'tools':pageView,{project,tool:available?tool:undefined});
});
function agreementCard(rule) {
 return '<article class="rule-card" data-agreement-card="'+rule.id+'" id="rule-'+rule.id+'"><h3>'+agreementSentence(rule)+'</h3><div class="rule-card-owner"><span class="owner-tag">Owner '+personTag(rule.owner)+'</span></div></article>';
}
function dashboardAgreements() {
 const card=document.querySelector('#dashboard-agreements');
 card.innerHTML='<div class="agreement-list-heading"><h2 id="agreements-title">Release agreements <small>'+scopedRules.length+'</small></h2><div class="agreement-list-actions">'+(!allProjects?'<button class="editors-button" data-editors="'+app.key+'" aria-haspopup="dialog">Who can edit?</button>':'')+'</div></div><div id="agreement-preview-list">'+visibleProjects.map(project=>{
  const rules=scopedRules.filter(rule=>rule.project===project.name);
  return '<div class="dashboard-agreement-group">'+(allProjects?'<div class="agreement-project-heading"><h3>'+project.name+'</h3><button class="editors-button" data-editors="'+project.key+'" aria-haspopup="dialog">Who can edit?</button></div>':'')+rules.map(rule=>'<div class="agreement-row" data-agreement-card="'+rule.id+'"><p class="agreement-requirement">'+agreementSentence(rule)+'</p><span class="owner-tag">Owner '+personTag(rule.owner)+'</span></div>').join('')+'</div>';
 }).join('')+'</div>'+(scopedRules.length>3?'<button type="button" class="agreements-expand" aria-expanded="false" aria-controls="agreement-preview-list">Show '+(scopedRules.length-3)+' more</button>':'');
 const rows=[...card.querySelectorAll('.agreement-row')],toggle=card.querySelector('.agreements-expand');
 const setExpanded=expanded=>{
  rows.forEach((row,index)=>row.hidden=!expanded&&index>=3);
  card.querySelectorAll('.dashboard-agreement-group').forEach(group=>group.hidden=![...group.querySelectorAll('.agreement-row')].some(row=>!row.hidden));
  if(toggle){toggle.setAttribute('aria-expanded',String(expanded));toggle.textContent=expanded?'Show fewer':'Show '+(scopedRules.length-3)+' more';}
 };
 setExpanded(false);
 if(toggle)toggle.onclick=()=>setExpanded(toggle.getAttribute('aria-expanded')!=='true');
}
if(pageView==='dashboard')dashboardAgreements();

// Each tool appears once. Edges express project membership, not release order.
function projectToolsDiagram({compact=false}={}){
 const tools=[...new Set(scopedDetails.map(setting=>setting.tool))];
 const colors=['#3d7da8','#39846f','#8363ae'];
 return '<section class="project-tools-map'+(compact?' mini-tool-map':'')+'" aria-labelledby="'+(compact?'portfolio-tools-title':'project-tools-title')+'">'+(compact?'':'<h2 id="project-tools-title">Projects and tools</h2><p class="compact-explanation">Select a tool for its settings. Shared tools connect to more than one project.</p>')+'<div class="tool-network"><svg class="network-lines" aria-hidden="true"></svg><div class="network-projects">'+visibleProjects.map(project=>{
 const indexes=tools.map((tool,index)=>scopedDetails.some(s=>s.project===project.name&&s.tool===tool)?index:-1).filter(index=>index>=0);
 const row=Math.round(indexes.reduce((sum,index)=>sum+index,0)/indexes.length)+1;
 return '<a class="network-project" data-network-project="'+project.key+'" style="--node-color:'+colors[applications.indexOf(project)]+';grid-row:'+row+'" href="'+route('tools',{project:project.name})+'"><span class="project-dot" aria-hidden="true"></span>'+project.name+'</a>';
 }).join('')+'</div><ul class="network-tools">'+tools.map((tool,index)=>{
 const projects=visibleProjects.filter(project=>scopedDetails.some(s=>s.project===project.name&&s.tool===tool));
 return '<li><a class="network-tool" data-network-tool="'+index+'" data-projects="'+projects.map(p=>p.key).join(' ')+'" aria-label="'+tool+' settings for '+projects.map(p=>p.name).join(' and ')+'" title="'+tool+'" href="'+route('tool',{tool})+'">'+toolLogo(tool)+(compact?'':'<span>'+tool+(projects.length>1?'<small>Shared · '+projects.length+' projects</small>':'')+'</span><span aria-hidden="true" class="network-open">›</span>')+'</a></li>';
 }).join('')+'</ul></div></section>';
}
function mountToolNetwork(){
 const network=document.querySelector('.tool-network');if(!network)return;
 const svg=network.querySelector('svg');
 const draw=()=>{
  const bounds=network.getBoundingClientRect();svg.setAttribute('viewBox','0 0 '+bounds.width+' '+bounds.height);
  svg.innerHTML=[...network.querySelectorAll('[data-network-tool]')].flatMap(tool=>tool.dataset.projects.split(' ').map(key=>{
   const project=network.querySelector('[data-network-project="'+key+'"]');
   const from=project.getBoundingClientRect(),to=tool.getBoundingClientRect();
   const x1=from.right-bounds.left,y1=from.top+from.height/2-bounds.top,x2=to.left-bounds.left,y2=to.top+to.height/2-bounds.top,mid=(x1+x2)/2;
   return '<path data-project="'+key+'" data-tool="'+tool.dataset.networkTool+'" d="M '+x1+' '+y1+' C '+mid+' '+y1+', '+mid+' '+y2+', '+x2+' '+y2+'" stroke="'+getComputedStyle(project).getPropertyValue('--node-color').trim()+'" />';
  })).join('');
 };
 const highlight=target=>{
  const node=target?.closest('[data-network-project],[data-network-tool]');
  network.querySelectorAll('path').forEach(path=>path.classList.toggle('edge-muted',!!node&&(node.dataset.networkProject?path.dataset.project!==node.dataset.networkProject:path.dataset.tool!==node.dataset.networkTool)));
 };
 network.addEventListener('pointerover',event=>highlight(event.target));network.addEventListener('pointerleave',()=>highlight(null));
 network.addEventListener('focusin',event=>highlight(event.target));network.addEventListener('focusout',()=>highlight(null));
 const observer=new ResizeObserver(draw);observer.observe(network);network.querySelectorAll('a').forEach(node=>observer.observe(node));
 requestAnimationFrame(draw);document.fonts.ready.then(draw);
}
function compactSharedProcedures(){
 const visible=procedures.filter(procedure=>allProjects||procedure.projects.includes(app.name));
 return '<section id="procedures" class="shared-procedure-list"><h2>Shared procedures</h2><p class="compact-explanation">A common requirement across projects, with settings configured separately in each tool.</p>'+visible.map(procedure=>'<article><div><h3>'+procedure.title+'</h3><p>'+procedure.text+'</p><div class="shared-projects">'+procedure.projects.map(project=>'<a href="'+route('agreements',{project})+'">'+project+'</a>').join('')+'</div></div></article>').join('')+(!visible.length?'<p class="compact-explanation">No shared procedures assigned to this project.</p>':'')+'</section>';
}
const currentSettingMeaning={
 'payment-restore':'The restore job can put an earlier payment-page version live.',
 'marketing-link':'Page tests and the link check must pass before a change can merge.'
};
function settingCard(s) {
 const rule=releaseRules.find(r=>r.id===s.rule),selected=params.get('setting')===s.id;
 return '<article class="deep-setting" data-agreement-card="'+rule.id+'" id="setting-'+s.id+'" tabindex="-1"><div class="detail-heading"><h3>'+s.title+'</h3><span class="owner-tag">Rule owner '+personTag(rule.owner)+'</span></div><p class="setting-meaning">'+(currentSettingMeaning[s.id]||s.meaning)+'</p><div class="exact-setting"><code>'+s.key+'</code><strong'+(selected?' class="setting-highlight"':'')+'>'+s.value+'</strong></div></article>';
}

function reviewEntry(r) {
 const snapshot=reviewSnapshots[r.id],hasFix=r.id==='pay-042';
 return '<article class="review-entry'+(' '+conflictClass(r))+'" data-review-card="'+r.id+'" id="review-'+r.id+'"><div class="ai-finding-card"><div class="detail-heading"><h3>'+snapshot.change+'</h3></div><p class="release-impact">'+reviewImpact(r)+'</p><p class="review-agreed" data-agreement-card="'+r.rule+'"><strong>Agreed</strong> '+snapshot.agreed+'</p></div><div class="ai-fix-row">'+(hasFix?'<span class="ai-fix-branch" aria-hidden="true"></span><button type="button" class="review-fix-button" data-review-fix="payment-review" aria-haspopup="dialog">'+aiMark+' Review AI fix</button><p>Require a separate reviewer before a restore.</p>':'')+'<span class="ai-owner">Owner '+personTag(r.owner)+'</span></div>'+(hasFix?'<div class="fix-feedback" data-fix-feedback="payment-review" role="status"></div>':'')+'</article>';
}
function groupReviews(reviews) {
 const groups=new Map();
 for(const review of reviews){const key=review.project+'|'+review.release;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(review);}
 return Array.from(groups.values());
}
function releaseGroup(group) {
 const first=group[0];
 return '<section class="release-group" data-release="'+first.id+'"><div class="release-heading" data-review-card="'+first.id+'">'+(allProjects?'<h2>'+first.project+'</h2>':'')+releaseIdentity(first)+'</div>'+group.map(reviewEntry).join('')+'</section>';
}
// Responsibility labels come from recorded roles and agreement-editing rights.
function personResponsibilityBadges(person, projectName) {
 const roles=Object.entries(person.roles).filter(([project])=>!projectName||project===projectName);
 const badges=[];
 const ownerRoles=roles.filter(([,role])=>/owner/i.test(role));
 if(ownerRoles.length){
  const onlyBackup=ownerRoles.every(([,role])=>/backup/i.test(role));
  const label=onlyBackup?'Backup owner':ownerRoles.some(([,role])=>/release owner/i.test(role))?'Release owner':'Site owner';
  badges.push('<span class="person-role-badge" data-role="owner" title="'+escapeSource(ownerRoles.map(([project,role])=>project+': '+role).join('; '))+'">'+label+'</span>');
 }
 const editable=applications.filter(project=>(!projectName||project.name===projectName)&&project.editors.includes(person.name));
 if(editable.length)badges.push('<span class="person-role-badge" data-role="editor" title="Can edit agreements: '+escapeSource(editable.map(project=>project.name).join(', '))+'">Agreement editor</span>');
 if(/engineer/i.test(person.title))badges.push('<span class="person-role-badge" data-role="engineer">Engineer</span>');
 return badges.join('');
}
function portfolioPersonRow(person) {
 return '<button type="button" class="person portfolio-person-row" data-person="'+team.indexOf(person)+'" aria-controls="access" aria-pressed="false">'+avatar(person)+
  '<span class="portfolio-person-identity"><b>'+person.name+'</b><small>'+person.title+'</small></span><span class="person-role-badges">'+personResponsibilityBadges(person)+'</span><span class="open-map" aria-hidden="true">→</span></button>';
}
function showPersonCapabilityMap(person) {
 const projects=applications.filter(project=>person.roles[project.name]||person.grants.some(([name])=>name===project.name)||project.editors.includes(person.name));
 document.querySelector('#profile').insertAdjacentHTML('beforeend','<div class="person-role-badges">'+personResponsibilityBadges(person)+'</div>');
 document.querySelector('#paths').innerHTML='<div class="person-capability-map" aria-label="Projects, responsibilities and tool access"><h3>What '+person.name.split(' ')[0]+' can do</h3><div class="capability-projects">'+projects.map(project=>{
  const grants=person.grants.filter(([name])=>name===project.name),tools=[...new Set(grants.map(([,tool])=>tool))];
  return '<section class="capability-project" data-project="'+project.key+'" aria-label="'+project.name+' access"><div class="capability-project-node"><a href="'+route('dashboard',{project:project.name})+'">'+project.name+'</a><p>'+escapeSource(person.roles[project.name]||'Team member')+'</p><div class="person-role-badges">'+personResponsibilityBadges(person,project.name)+'</div>'+
   '</div>'+
   '<ul class="capability-tools">'+tools.map(tool=>'<li class="capability-tool">'+toolLink(tool,{project:project.name})+'<ul>'+grants.filter(([,name])=>name===tool).map(([,,resource,permission])=>'<li><strong>'+escapeSource(permission)+'</strong><span>'+escapeSource(resource)+'</span></li>').join('')+'</ul></li>').join('')+
   (!tools.length?'<li class="capability-tool">No tool access recorded.</li>':'')+'</ul></section>';
 }).join('')+'</div><p class="capability-note">Owner roles and agreement editing are responsibilities. Tool access is shown separately for each project.</p></div>';
}
// Latest reviewed release per project; historical findings are not new work.
function portfolioState(review) {
 if(!review)return 'unknown';
 if(review.approval)return 'waiting';
 if(review.result==='Gap found'&&!conflictLifecycle[review.rule]?.resolvedAt)return 'gap';
 return 'clear';
}
function portfolioCard(project, review, {singleProject=false}={}) {
 const state=portfolioState(review),attention=['waiting','gap'].includes(state);
 if(!review)return '<article class="portfolio-card" data-attention="unknown"><h3>'+project.name+'</h3><p>No release review yet.</p><a href="'+route('dashboard',{project:project.name})+'">Open project →</a></article>';
 const waiting=state==='waiting',gap=state==='gap';
 const hours=waiting?Math.max(0,Math.floor((Date.parse(review.at)-Date.parse(review.approval.requestedAt))/3600000)):0;
 const status=waiting?'Waiting for approval':gap?'Approval gap':'No open issue';
 const issue=waiting?'Production approval is still pending. Build and tests have passed.':gap?'The restore can reach production without the agreed second approval.':'The missing link check is now required. This review’s conflict is resolved.';
 const next=waiting?'Review and approve the pending release.':gap?'Review the fix to require a separate approver.':'No action needed from this review.';
 const alternative=waiting?review.approval.eligible.filter(name=>name!==review.owner):[];
 return '<article class="portfolio-card" data-state="'+state+'" data-attention="'+attention+'" aria-labelledby="portfolio-'+project.key+'">'+
  '<div class="portfolio-card-top"><span class="portfolio-status">'+status+'</span><span class="portfolio-stage">'+releaseStateLabel(review)+'</span></div>'+
  '<h3 id="portfolio-'+project.key+'">'+(singleProject?'Latest release':'<a href="'+route('dashboard',{project:project.name})+'">'+project.name+'</a>')+'</h3><p class="portfolio-version">'+escapeSource(review.release)+'</p>'+
  '<div class="portfolio-issue"><h4>'+(waiting?'What’s blocking it':gap?'What needs attention':'Latest outcome')+'</h4><p>'+issue+'</p><span class="portfolio-context">'+(waiting?hours+'h waiting at last review':gap?'Missing gate · deployment is not blocked':'Link check restored')+'</span></div>'+
  '<div class="portfolio-next"><h4>Next step</h4><p>'+next+'</p><div class="portfolio-owner"><span>'+(attention?'Next to act':'Release owner')+'</span>'+personTag(review.owner)+'</div>'+
  (alternative.length?'<div class="portfolio-alternate"><span>Can also approve</span>'+alternative.map(personTag).join('')+'</div>':'')+'</div>'+
  '<div class="portfolio-card-footer">'+(gap?'<button type="button" class="portfolio-primary" data-review-fix="payment-review" aria-haspopup="dialog">Review AI fix</button>':'<button type="button" class="portfolio-primary" data-portfolio-review="'+review.id+'" aria-haspopup="dialog">'+(waiting?'Review approval':'View review')+'</button>')+
  '<a href="'+route(singleProject?'reviews':'dashboard',{project:project.name})+'">'+(singleProject?'Release history →':'Open project →')+'</a></div>'+
  '<p class="portfolio-updated">Reviewed '+timestamp(review.at)+'</p></article>';
}
if(!allProjects && pageView==='dashboard') {
 const review=[...scopedReviews].sort((a,b)=>Date.parse(b.at)-Date.parse(a.at))[0];
 document.querySelector('#project-intro').hidden=true;
 const sections=document.querySelector('#sections');
 sections.classList.add('single-project-dashboard');
 sections.insertAdjacentHTML('afterbegin','<div class="portfolio-heading single-project-heading"><div><h2>'+app.name+' Overview</h2><span class="project-repository">'+toolLogo(app.repository.provider)+escapeSource(app.repository.name)+'</span></div></div>');
 const release=document.querySelector('#changes');
 release.className='single-project-release';release.setAttribute('aria-label','Latest release');
 release.innerHTML=portfolioCard(app,review,{singleProject:true});
 const releaseLayout=document.createElement('div');releaseLayout.className='single-project-release-grid';
 release.before(releaseLayout);releaseLayout.append(release,document.querySelector('#workflow'));
}
if(allProjects && pageView==='dashboard') {
 const latest=applications.map(project=>({project,review:releaseReviews.filter(review=>review.project===project.name).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at))[0]}));
 const rank={waiting:0,gap:1,unknown:2,clear:3};
 latest.sort((a,b)=>rank[portfolioState(a.review)]-rank[portfolioState(b.review)]);
 const count=state=>latest.filter(item=>portfolioState(item.review)===state).length;
 const attention=count('waiting')+count('gap');
 document.querySelector('#project-intro').hidden=true;
 document.querySelector('#dashboard-agreements').hidden=true;
 document.querySelector('#sections').insertAdjacentHTML('afterbegin',
  '<section class="portfolio-dashboard" id="changes" aria-labelledby="portfolio-title"><div class="portfolio-heading"><h2 id="portfolio-title">All Projects Overview</h2></div>'+
  '<div class="portfolio-metrics" aria-label="Latest release summary">'+[
   [attention,'Need attention','Across '+latest.length+' projects','attention'],
   [count('waiting'),'Waiting for approval','A person needs to approve','waiting'],
   [count('gap'),'Approval gaps','An agreed gate is missing','gap'],
   [count('clear'),'No open issue','In the latest review','clear']
  ].map(([value,label,detail,state])=>'<button type="button" class="portfolio-metric" data-state="'+state+'" aria-pressed="false" aria-controls="portfolio-project-grid"><span>'+label+'</span><strong>'+value+'</strong><small>'+detail+'</small></button>').join('')+'</div>'+
  '<p class="portfolio-highlight-result" role="status" aria-live="polite"></p><div class="portfolio-grid" id="portfolio-project-grid">'+latest.map(({project,review})=>portfolioCard(project,review)).join('')+'</div></section>');
 const summaryButtons=[...document.querySelectorAll('.portfolio-metric')];
 const projectCards=[...document.querySelectorAll('.portfolio-card')];
 const projectGrid=document.querySelector('.portfolio-grid');
 const clearHighlights=()=>{
  summaryButtons.forEach(button=>button.setAttribute('aria-pressed','false'));
  projectCards.forEach(card=>card.classList.remove('portfolio-highlighted'));
  delete projectGrid.dataset.highlight;
 };
 summaryButtons.forEach(button=>button.addEventListener('click',()=>{
  const wasSelected=button.getAttribute('aria-pressed')==='true';
  clearHighlights();
  if(wasSelected){
   document.querySelector('.portfolio-highlight-result').textContent='Highlight cleared. All projects shown.';
   return;
  }
  const state=button.dataset.state;
  const matches=projectCards.filter(card=>state==='attention'?card.dataset.attention==='true':card.dataset.state===state);
  button.setAttribute('aria-pressed','true');projectGrid.dataset.highlight=state;
  matches.forEach(card=>card.classList.add('portfolio-highlighted'));
  document.querySelector('.portfolio-highlight-result').textContent='Highlighted: '+(matches.map(card=>card.querySelector('h3').textContent).join(', ')||'no matching projects')+'.';
  const first=matches[0];
  if(first){
   const bounds=first.getBoundingClientRect();
   if(bounds.top<0||bounds.top>innerHeight-120)first.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
 }));
}
if(pageView==='dashboard') {
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-portfolio-review]');
  if(button)showReview(button.dataset.portfolioReview);
 });
 // Shared procedures stay visible; project tags use their own project colors.
 document.querySelectorAll('.procedure-projects a').forEach(link=>{
  const project=applications.find(project=>project.name===new URL(link.href).searchParams.get('app'));
  if(project)link.dataset.project=project.key;
 });
 // A shared resources column sits beside the always-open procedures.
 const proceduresPanel=document.querySelector('#procedures');
 const resourcesLayout=document.createElement('div');resourcesLayout.className='portfolio-resources';
 proceduresPanel.before(resourcesLayout);
 if(allProjects)resourcesLayout.append(proceduresPanel);
 else {
  const projectDetails=document.createElement('div');projectDetails.className='project-details-stack';
  projectDetails.append(document.querySelector('#dashboard-agreements'),proceduresPanel);
  resourcesLayout.append(projectDetails);
 }
 resourcesLayout.insertAdjacentHTML('beforeend','<aside class="portfolio-directory" aria-label="Tools and people">'+
  '<section class="panel" aria-labelledby="portfolio-tools-title"><div class="panel-head"><h2 id="portfolio-tools-title">Tools <small>'+toolNames.length+'</small></h2></div>'+(allProjects?projectToolsDiagram({compact:true}):'<ul class="portfolio-tool-list">'+toolNames.map(tool=>'<li>'+toolLink(tool)+'</li>').join('')+'</ul>')+'</section>'+
  '<section class="panel" aria-labelledby="portfolio-people-title"><div class="panel-head"><h2 id="portfolio-people-title">People <small>'+people.length+'</small></h2></div><ul class="portfolio-people-list'+(allProjects?' portfolio-people-expanded':'')+'">'+people.map(person=>'<li>'+(allProjects?portfolioPersonRow(person):personButton(person,person.title))+'</li>').join('')+'</ul></section></aside>');
 if(allProjects){
  const peoplePanel=document.querySelector('#portfolio-people-title').closest('.panel');
  peoplePanel.classList.add('portfolio-people-wide');
  resourcesLayout.append(peoplePanel);
  const toolsHeading=document.querySelector('#portfolio-tools-title');
  toolsHeading.closest('.panel').classList.add('portfolio-tools-card');
  toolsHeading.innerHTML='<a class="portfolio-tools-open" href="'+route('tools')+'" aria-label="Open all project tools">'+toolsHeading.innerHTML+'</a>';
  mountToolNetwork();
 }
 // The overview keeps the access map open beside the people list.
 const access=document.querySelector('#access');
 const peopleDialog=allProjects?null:document.createElement('dialog');
 const selectDashboardPerson=index=>{
  selectPerson(index);
  if(allProjects){
   showPersonCapabilityMap(team[index]);
   document.querySelectorAll('.portfolio-person-row').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.person)===index)));
   document.querySelector('.person-selection-status').textContent='Showing access for '+team[index].name;
  } else {
   const branches=[...access.querySelectorAll('#paths .branch')];
   branches.forEach(branch=>branch.hidden=branch.querySelector('h3').textContent!==app.name);
   if(!branches.some(branch=>!branch.hidden))access.querySelector('#paths').insertAdjacentHTML('beforeend','<p>No access recorded for this person in '+app.name+'.</p>');
  }
 };
 if(allProjects){
  const panel=document.querySelector('.portfolio-people-wide'),columns=document.createElement('div');
  columns.className='portfolio-people-columns';panel.append(columns);
  access.classList.add('people-inline-access');
  columns.append(panel.querySelector('.portfolio-people-list'),access);
  panel.insertAdjacentHTML('beforeend','<p class="person-selection-status" role="status" aria-live="polite"></p>');
  selectDashboardPerson(team.indexOf(people[0]));
 } else {
  peopleDialog.id='portfolio-person';peopleDialog.setAttribute('aria-labelledby','person-name');
  peopleDialog.innerHTML='<form method="dialog"><button class="portfolio-person-close" aria-label="Close person access">×</button></form>';
  peopleDialog.append(access);document.body.append(peopleDialog);
  peopleDialog.querySelector('.access-heading small').textContent=app.name;
 }
 document.querySelector('#users').hidden=true;
 let personOpener=null;
 document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-person]');if(!button)return;
  event.preventDefault();event.stopImmediatePropagation();personOpener=button;
  button.closest('dialog')?.close();
  selectDashboardPerson(Number(button.dataset.person));
  if(peopleDialog)peopleDialog.showModal();
  else if(!button.classList.contains('portfolio-person-row')){
   access.focus({preventScroll:true});access.scrollIntoView({block:'nearest'});
  } else if(matchMedia('(max-width:850px)').matches)access.scrollIntoView({block:'start'});
 },true);
 if(peopleDialog)peopleDialog.addEventListener('close',()=>{
  const target=personOpener?.closest('dialog')?document.querySelector('.workspace-nav [aria-current]'):personOpener;
  target?.focus({preventScroll:true});
 });
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button[data-tool]');if(!button)return;
 event.preventDefault();event.stopImmediatePropagation();location.href=route('tool',{tool:button.dataset.tool});
},true);
document.querySelectorAll('.source-grid article').forEach(article=>{
 const tool=article.querySelector('[data-tool]')?.dataset.tool;
 article.querySelectorAll('.setting-summary').forEach(summary=>{
  const project=summary.querySelector('small').textContent,title=summary.querySelector('h3').textContent;
  const s=settingDetails.find(s=>s.tool===tool&&s.project===project&&s.title===title);
  if(s)summary.querySelector('h3').innerHTML='<a class="setting-title-link" href="'+route('tool',{project:s.project,tool:s.tool,setting:s.id})+'">'+s.title+'</a>';
 });
});
// History and editing rights are available on demand, without adding closed sections to the pages.
const ruleDialog=document.createElement('dialog');ruleDialog.id='rule-record';ruleDialog.setAttribute('aria-labelledby','rule-record-title');document.body.append(ruleDialog);
function openRuleDialog(title,body) {
 ruleDialog.innerHTML='<div class="dialog-top"><h2 id="rule-record-title">'+title+'</h2><form method="dialog"><button aria-label="Close" autofocus>×</button></form></div>'+body;
 if(!ruleDialog.open)ruleDialog.showModal();
 else ruleDialog.querySelector('[aria-label="Close"]').focus();
}
function discoveryDetails(rule) {
 const discovery=agreementDiscovery[rule.id];
 if(!discovery)return '';
 return '<section class="agreement-discovery"><h3>'+aiMark+' How AI found it</h3><p class="source-inference">'+namedText(discovery.explanation)+'</p><div class="agreement-sources">'+discovery.sources.map(agreementSource).join('')+'</div></section>';
}
function agreementDetails(rule) {
 const project=applications.find(project=>project.name===rule.project);
 const primary=['payment-review','marketing-checks','portal-approve'].includes(rule.id);
 const revisions=primary?project.history:[{author:rule.owner,at:null,wording:rule.expected}];
 return '<div class="agreement-detail-copy"><p class="dialog-context">'+rule.project+'</p><div class="rule-record-heading"><h3>'+agreementSentence(rule)+'</h3><span class="owner-tag">Owner '+personTag(rule.owner)+'</span></div>'+discoveryDetails(rule)+'<p class="rule-reason"><strong>Why</strong> '+rule.why+'</p><section class="rule-history"><h3>History</h3><ol>'+revisions.map(revision=>'<li><div class="revision-meta"><span>'+escapeSource(revision.author)+'</span><small>'+(revision.at?timestamp(revision.at):rule.version)+'</small></div><p>'+escapeSource(revision.wording)+'</p></li>').join('')+'</ol></section></div>';
}
function showAgreement(id){
 const rule=releaseRules.find(rule=>rule.id===id);
 openRuleDialog('Release rule',agreementDetails(rule));
}
function showReview(id){
 const selected=releaseReviews.find(review=>review.id===id);
 const related=releaseReviews.filter(review=>review.project===selected.project&&review.rule===selected.rule&&Boolean(review.approval)===Boolean(selected.approval));
 openRuleDialog(selected.approval?'Release approval':'Release conflicts','<p class="dialog-context">'+selected.project+'</p>'+related.map(review=>'<article class="review-history-card'+(' '+conflictClass(review))+(review.id===id?' selected-review':'')+'"><div class="review-record-heading">'+releaseIdentity(review,true)+'</div>'+conflictStatus(review,true)+reviewObservation(review)+'<p class="release-impact">'+reviewImpact(review)+'</p><dl class="review-comparison"><dt>Before</dt><dd>'+review.before+'</dd><dt>After</dt><dd>'+review.after+'</dd></dl><p class="review-agreed"><strong>Agreed</strong> '+reviewSnapshots[review.id].agreed+'</p><div class="review-record-footer"><span class="owner-tag">Owner '+personTag(review.owner)+'</span>'+(review.id==='pay-042'?'<button class="review-fix-button" data-review-fix="payment-review" aria-haspopup="dialog">'+aiMark+' Review AI fix</button>':'')+'</div></article>').join(''));
 if(typeof refreshFixActions==='function')refreshFixActions();
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest('.card-open'),editors=event.target.closest('[data-editors]');
 if(trigger){
  if(trigger.dataset.openAgreement)showAgreement(trigger.dataset.openAgreement);
  else if(trigger.dataset.openReview)showReview(trigger.dataset.openReview);
  else openRuleDialog('Release agreements',scopedRules.map(rule=>'<section class="agreement-record-group">'+agreementDetails(rule)+'</section>').join(''));
 }
 if(editors){
  const project=applications.find(project=>project.key===editors.dataset.editors);
  openRuleDialog('Who can edit?','<p class="dialog-context">'+project.name+' agreements</p><div class="editor-list">'+project.editors.map(name=>personButton(team.find(person=>person.name===name),team.find(person=>person.name===name).title)).join('')+'</div>');
 }
});
// Page-specific illustrations of the proposed agent; no live tool calls.
function agentInvestigationOverview(view) {
 const agreements=view==='agreements';
 const copy=agreements ? {
  title:'How the agent helps define agreements',
  explanation:'The agent reads deployment files and tool settings to understand your release process. It combines that context with your team’s requirements to draft rules for you to confirm.',
  environment:'<code>emergency</code> · Current approval setup',
  role:'Restores the live payment page',
  steps:['Trace how the restore reaches production.','Ask which steps your team expects.','Draft a rule with its scope and sources.'],
  inputLabel:'Your team’s requirement',
  input:'A restore should be reviewed by another engineer.',
  output:'Suggested agreement',
  result:'A second engineer approves before a restore goes live.',
  reason:'The workflow changes the live payment page. Your team wants an independent review.',
  actionLabel:'Your team decides',
  action:'Confirm or edit the rule and choose its owner.'
 } : {
  title:'How the agent finds a conflict',
  explanation:'The agent checks the release path against agreements your team has already confirmed. It connects evidence across tools to show which rule is not enforced, what changed and who is affected.',
  environment:'<code>emergency</code> · No required reviewer',
  role:'Live restore permission: <strong>Denied → Allowed</strong>',
  steps:['Follow the workflow and referenced scripts.','Read the environment and role settings.','Check the combined path against the agreement.'],
  inputLabel:'Team-confirmed agreement',
  input:'A second engineer approves before a restore goes live.',
  output:'Conflict found',
  result:'Nora can restore without a second engineer’s approval.',
  reason:'GitHub requires no reviewer. AWS now allows the live restore.',
  actionLabel:'Proposed action',
  action:'Add the agreed independent approval gate.'
 };
 return `<section class="agent-explainer" data-purpose="${agreements?'agreements':'conflicts'}" aria-labelledby="agent-explainer-title">
  <div class="agent-explainer-heading"><div><h2 id="agent-explainer-title">${copy.title}</h2></div><span class="agent-proposed">Proposed agent workflow</span></div>
  <p class="agent-explainer-copy">${copy.explanation}</p>
  <div class="agent-diagram">
   <ul class="agent-evidence" aria-label="Evidence the agent reads through its tools">
    <li><span class="agent-source-name">${toolLogo('GitHub')} GitHub repository</span><p><code>rollback.yml</code> → restore script</p></li>
    <li><span class="agent-source-name">${toolLogo('GitHub')} GitHub environment</span><p>${copy.environment}</p></li>
    <li><span class="agent-source-name">${toolLogo('AWS Lambda')} AWS deployment role</span><p>${copy.role}</p></li>
   </ul>
   <div class="agent-connector" aria-hidden="true"><span>⇄</span><small>Reads &amp; results</small></div>
   <div class="agent-investigator">
    <h3>${aiMark} TwoToShip agent</h3>
    <ol>${copy.steps.map(step=>'<li>'+step+'</li>').join('')}</ol>
    <div class="agent-agreement"><span>${copy.inputLabel}</span><p>${copy.input}</p></div>
   </div>
   <div class="agent-connector agent-output-connector" aria-hidden="true"><span>→</span><small>${agreements?'Draft for review':'Finding + evidence'}</small></div>
   <div class="agent-example-finding"><span class="agent-finding-label">${copy.output}</span><h3>${copy.result}</h3><p>${copy.reason}</p><p class="agent-next-step"><strong>${copy.actionLabel}</strong> ${copy.action}</p></div>
  </div>
 </section>`;
}
if(pageView!=='dashboard') {
 document.querySelector('.agreement-card').hidden=true;
 document.querySelector('#sections').hidden=true;
 document.querySelector('#project-intro').hidden=true;
 const layout=document.createElement('div');layout.className='detail-layout';
 const root=document.createElement('div');root.id='detail-root';layout.append(root);document.querySelector('main').append(layout);
 if(pageView==='agreements') {
  document.querySelector('#app-name').textContent='What we agreed';
  const intro=document.createElement('p');intro.className='ai-page-intro';
  intro.innerHTML='<a class="tool-tag ai-inline-tag" href="'+route('reviews')+'">'+aiMark+' TwoToShip AI</a> suggests release rules from your tool settings for your team to confirm. Open a rule for its reason, sources and history. Changes and problems appear in Release conflicts.';
  layout.before(intro);
  layout.insertAdjacentHTML('beforebegin',agentInvestigationOverview('agreements'));
  root.innerHTML=visibleProjects.map(project=>'<section class="agreement-group"><div class="agreement-group-head">'+(allProjects?'<h2>'+project.name+'</h2>':'<span></span>')+'<button class="editors-button" data-editors="'+project.key+'" aria-haspopup="dialog">Who can edit?</button></div><div class="rule-list">'+scopedRules.filter(rule=>rule.project===project.name).map(agreementCard).join('')+'</div></section>').join('');
 } else if(pageView==='tools') {
  document.querySelector('#app-name').textContent='Tools';
  const intro=document.createElement('p');intro.className='ai-page-intro';
  intro.innerHTML='<span class="ai-inline-tag">'+aiMark+' TwoToShip AI</span> reads your tool settings in read-only mode. Select a project to focus on its setup.';
  layout.before(intro);
  document.querySelector('#procedures')?.remove();
  root.innerHTML=projectToolsDiagram()+compactSharedProcedures();
  mountToolNetwork();
 } else if(pageView==='tool') {
  const name=selectedTool;
  const rows=scopedDetails.filter(s=>s.tool===name);
  document.querySelector('#app-name').textContent=name;
  const intro=document.createElement('p');intro.className='ai-page-intro';
  intro.innerHTML='Current settings in '+name+'. Select a card to see the team’s release rule and its source.';
  layout.before(intro);
  root.innerHTML=visibleProjects.filter(project=>rows.some(s=>s.project===project.name)).map(project=>'<section class="tool-setting-group">'+(allProjects?'<h2 class="project-group-title">'+project.name+'</h2>':'')+'<div class="settings-sheet">'+rows.filter(s=>s.project===project.name).map(settingCard).join('')+'</div></section>').join('')+'<section class="tool-permissions"><h2>Who has access</h2>'+team.flatMap(person=>{const grants=person.grants.filter(([project,tool])=>inScope(project)&&tool===name);return grants.length?['<div class="tool-person-row">'+personTag(person.name)+'<div>'+grants.map(([project,,resource,permission])=>'<p><strong>'+permission+'</strong> · '+resource+(allProjects?'<small>'+project+'</small>':'')+'</p>').join('')+'</div></div>']:[]}).join('')+'</section>';
  const related=scopedReviews.filter(r=>r.settings.some(id=>rows.some(s=>s.id===id)));
  if(related.length)root.insertAdjacentHTML('beforeend','<section class="related-reviews"><h2>Release history</h2>'+related.map(r=>'<a class="tool-review-link" href="'+route('reviews')+'#review-'+r.id+'"><span>'+(allProjects?r.project+' · ':'')+r.release+'</span><strong>'+r.title+'</strong>'+timestamp(r.at)+'<span aria-hidden="true">↗</span></a>').join('')+'</section>');
 } else {
  document.querySelector('#app-name').textContent='Release conflicts';document.querySelector('#app-name').classList.add('review-page-title');
  const intro=document.createElement('p');intro.className='ai-page-intro';
  intro.innerHTML='<span class="ai-inline-tag">'+aiMark+' TwoToShip AI</span> compares each release with your agreements. See the artifact version, whether it has been deployed, and whether each conflict is open or resolved. Select a card for its source and history.';
  layout.before(intro);
  layout.insertAdjacentHTML('beforebegin',agentInvestigationOverview('reviews'));
  const groups=groupReviews(scopedReviews);
  root.innerHTML='<div class="detail-toolbar" id="release-picker-root"></div><div id="review-history">'+groups.map(releaseGroup).join('')+'</div>';
 }
 // A non-modal access panel only appears when a person is selected; no duplicate directory.
 const aside=document.createElement('aside');aside.className='person-inspector';aside.hidden=true;aside.setAttribute('aria-label','Person access');
 aside.innerHTML='<button class="inspector-close text-button" type="button" aria-label="Close person access">Close ×</button>';
 aside.append(document.querySelector('#access'));layout.append(aside);
 let personOpener=null;
 document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-person]');if(!button)return;
  event.preventDefault();event.stopImmediatePropagation();personOpener=button;
  const dialog=button.closest('dialog');if(dialog)dialog.close();
  selectPerson(Number(button.dataset.person));aside.hidden=false;layout.classList.add('with-person');
  document.querySelector('#access').focus({preventScroll:true});
  if(matchMedia('(max-width:800px)').matches)aside.scrollIntoView({block:'start'});
 },true);
 const closeInspector=()=>{aside.hidden=true;layout.classList.remove('with-person');if(personOpener&&!personOpener.closest('dialog'))personOpener.focus({preventScroll:true});else document.querySelector('#detail-root button, .workspace-nav a').focus({preventScroll:true});};
 aside.querySelector('.inspector-close').onclick=closeInspector;
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!document.querySelector('dialog[open]')&&!aside.hidden)closeInspector();});
 document.title=document.querySelector('#app-name').textContent+' · TwoToShip AI';
 const targetId=params.get('setting')?'setting-'+params.get('setting'):location.hash.slice(1),target=document.getElementById(targetId);
 if(target)requestAnimationFrame(()=>{target.scrollIntoView({block:'center'});if(target.hasAttribute('tabindex'))target.focus({preventScroll:true});});
}

// Existing dashboard tool controls navigate to tool pages, so use real links.
document.querySelectorAll('button[data-tool]').forEach(button=>{
 const name=button.dataset.tool,link=document.createElement('a');
 link.href=toolUrl(name);link.dataset.toolLink=name;
 link.className=button.classList.contains('tool-choice')?'tool-choice tool-tag':'tool-tag';
 link.innerHTML=toolLogo(name)+'<span>'+name+'</span>';
 button.replaceWith(link);
});
document.querySelectorAll('.tool-segment').forEach(link=>{
 const tool=new URL(link.href).searchParams.get('tool');
 if(tool&&!link.querySelector('img'))link.insertAdjacentHTML('afterbegin',toolLogo(tool));
});

function makeCardClickable(element,action,id,label){
 element.classList.add('card-clickable');
 const button=document.createElement('button');button.type='button';button.className='card-open';
 button.dataset[action]=id||'all';button.setAttribute('aria-label',label);button.setAttribute('aria-haspopup','dialog');
 element.prepend(button);
}
document.querySelectorAll('[data-agreement-card]').forEach(element=>{
 const rule=releaseRules.find(rule=>rule.id===element.dataset.agreementCard);
 makeCardClickable(element,'openAgreement',rule.id,'Open agreement: '+rule.title);
});
document.querySelectorAll('[data-review-card]').forEach(element=>{
 const review=releaseReviews.find(review=>review.id===element.dataset.reviewCard);
 makeCardClickable(element,'openReview',review.id,'Open release review: '+review.project+' · '+review.release);
});
const agreementHeading=document.querySelector('.agreement-list-heading');
if(agreementHeading){
 const title=agreementHeading.querySelector('h2');
 title.innerHTML='<a class="agreement-page-link" href="'+route('agreements')+'">'+title.innerHTML+'</a>';
}

// The dashboard leads with the AI assessment; tool configuration lives in Tools.
document.querySelector('#stack')?.remove();
if(pageView!=='tools')document.querySelector('#sources')?.remove();
