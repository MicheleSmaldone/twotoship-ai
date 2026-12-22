const params = new URLSearchParams(location.search);
// A project represents one repository; old names remain valid in saved links.
const projectAliases = {'Checkout':'Online store','Payment page':'Online store','Marketing site':'Company website','Client portal':'Customer portal'};
const normalizeProjectName = name => projectAliases[name] || name;
const requestedProject = normalizeProjectName(params.get('app'));
if (requestedProject && requestedProject !== params.get('app')) {
  params.set('app', requestedProject);
  const canonicalUrl = new URL(location.href);
  canonicalUrl.search = params.toString();
  history.replaceState(null, '', canonicalUrl);
}
const allProjects = requestedProject === "All projects";
const inScope = project => allProjects || project === app.name;
const app = applications.find(item => item.name === requestedProject) || applications[0];
document.querySelector('#projects').innerHTML = [{name:'All projects',key:'all'}, ...applications].map(project => {
  const url = new URL(location.href);
  url.searchParams.set('app', project.name);
  url.hash = '';
  return '<a class="project-link" data-project="' + project.key + '" href="' + url.href +
    '"' + ((allProjects ? project.key === 'all' : project === app) ? ' aria-current="page"' : '') + '><span aria-hidden="true"></span>' + project.name + '</a>';
}).join('');
document.querySelector('#app-name').textContent = allProjects ? 'All projects' : app.name;
document.title = (allProjects ? 'All projects' : app.name) + ' · Release dashboard · TwoToShip AI';

// The example grants describe access to a particular resource, independently of the person's job title.
const team = [
  {name:'Nora Lin', title:'On-call engineer', roles:{'Online store':'On-call engineer','Company website':'On-call engineer'}, grants:[
    ['Online store','GitHub Actions','Emergency rollback','Run workflow'],
    ['Online store','AWS Lambda','Live payment page','Restore via rollback job'],
    ['Company website','Sentry','Website errors','View errors']]},
  {name:'Elliot Reed', title:'Release reviewer', roles:{'Online store':'Release reviewer'}, grants:[
    ['Online store','GitHub','Online store repository','Review code'],
    ['Online store','GitHub Actions','Rollback history','View runs']]},
  {name:'Maya Patel', title:'Release owner', roles:{'Online store':'Release owner','Customer portal':'Client release owner'}, grants:[
    ['Online store','AWS Lambda','Live payment page','View version'],
    ['Customer portal','Azure Pipelines','Production release','Approve release']]},
  {name:'Miles Brooks', title:'Web editor', roles:{'Company website':'Web editor'}, grants:[
    ['Company website','GitHub','Website content','Edit content'],
    ['Company website','GitHub','Website changes','Review updates']]},
  {name:'Clara Hayes', title:'Web engineer', roles:{'Company website':'Web engineer','Customer portal':'Backup client release owner'}, grants:[
    ['Customer portal','Azure Pipelines','Production release','Approve release'],
    ['Company website','GitHub','Company website repository','Write code'],
    ['Company website','GitHub Actions','Page checks','Run tests']]},
  {name:'Theo Park', title:'Site owner', roles:{'Company website':'Site owner'}, grants:[
    ['Company website','Vercel','Production website','Publish updates'],
    ['Company website','Vercel','Deployment history','View releases']]},
  {name:'Ines Costa', title:'Portal engineer', roles:{'Customer portal':'Portal engineer'}, grants:[
    ['Customer portal','Azure Repos','Customer portal repository','Write code'],
    ['Customer portal','Azure Pipelines','Build history','View runs']]},
  {name:'Luca Moretti', title:'Platform engineer', roles:{'Customer portal':'Platform team'}, grants:[
    ['Customer portal','Azure App Service','Production portal','Deploy updates'],
    ['Customer portal','Azure Monitor','Application logs','Read logs']]},
  {name:'June Ellis', title:'Support engineer', roles:{'Customer portal':'Support team'}, grants:[
    ['Customer portal','Azure Monitor','Portal health','View metrics'],
    ['Customer portal','Azure Monitor','Service alerts','Acknowledge alerts']]}
];



function personTag(name) {
  const person = team.find(member => member.name === name);
  return '<button class="person-tag" type="button" data-person="' + team.indexOf(person) +
    '" aria-controls="access" title="' + person.title + '">' + avatar(person) + '<span>' + person.name + '</span></button>';
}
function namedText(text) {
  for (const person of team) {
    const firstName = person.name.split(' ')[0];
    text = text.replace(new RegExp('\\b' + firstName + '\\b', 'g'), personTag(person.name));
  }
  return text;
}


const displayTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Zurich', day: 'numeric', month: 'short', year: 'numeric',
  hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
});
function timestamp(iso) {
  return '<time datetime="' + iso + '">' + displayTime.format(new Date(iso)) + '</time>';
}
document.body.dataset.project = allProjects ? 'all' : app.key;
document.querySelector('#project-intro').textContent = allProjects ? 'Compare release settings and share procedures across your projects.' : app.intro;


const people = team.filter(user => allProjects || user.roles[app.name]);
// Lucide icons, stored locally so the prototype works offline.
const icons = {
  workflow:'workflow', changes:'arrow-left-right', users:'users-round',
  procedures:'clipboard-check', overview:'layout-grid', stack:'layers', sources:'sliders-horizontal'
};
const aiMark = '<img class="ai-mark" src="logos/twotoship-ai.svg?v=outlined-left-2" alt="" width="28" height="28">';


function avatar(person) {
  const index = team.indexOf(person);
  return '<span class="avatar" aria-hidden="true" style="background-position:' +
    (index % 3 * 50) + '% ' + (Math.floor(index / 3) * 50) + '%"></span>';
}
function personButton(person, role) {
  return '<button type="button" class="person" data-person="' + team.indexOf(person) +
    '" aria-controls="access">' + avatar(person) + '<span><b>' + person.name + '</b><small>' +
    role + '</small></span><span class="open-map" aria-hidden="true">↗</span></button>';
}
function panel(id, title, subtitle, content) {
  return '<section class="panel" id="'+id+'"><div class="panel-head"><h2><span class="icon"><img src="icons/'+icons[id]+'.svg" alt="" width="20" height="20"></span>'+title+'</h2><small>'+subtitle+'</small></div>'+content+'</section>';
}
// Each row records the application's main setting and its accountable workflow role.
const stackSettings = {
  'GitHub': [
    ['Online store', 'Emergency approval', 'No reviewer is required to restore the payment page.', 'Release reviewer'],
    ['Company website', 'Required check', 'The link check must pass before changes can merge.', 'Web engineer'],
    ['Company website', 'Content review', 'A teammate reviews website updates.', 'Web editor']
  ],
  'GitHub Actions': [
    ['Online store', 'Rollback workflow', 'The rollback job runs in the emergency environment.', 'On-call engineer'],
    ['Company website', 'Page tests', 'Run page checks on proposed website updates.', 'Web engineer']
  ],
  'AWS Lambda': [
    ['Online store', 'Live payment page', 'The rollback job can bring back the previous version of the live payment page.', 'Release owner']
  ],
  'Vercel': [
    ['Company website', 'Production branch', 'Publish the website from main.', 'Site owner']
  ],
  'Sentry': [
    ['Company website', 'Production errors', 'Send website errors to the on-call queue.', 'On-call engineer']
  ],
  'Azure Repos': [
    ['Customer portal', 'Code review', 'Propose portal updates through a pull request.', 'Portal engineer']
  ],
  'Azure Pipelines': [
    ['Customer portal', 'Production approval', 'Wait for the client release owner before publishing.', 'Client release owner']
  ],
  'Azure App Service': [
    ['Customer portal', 'Deployment target', 'Publish approved builds to the production portal.', 'Platform team']
  ],
  'Azure Monitor': [
    ['Customer portal', 'Service alerts', 'Route portal health alerts to the support team.', 'Support team']
  ]
};
const scopedSettings = Object.fromEntries(Object.entries(stackSettings)
  .map(([tool,rows]) => [tool,rows.filter(([project]) => inScope(project))])
  .filter(([,rows]) => rows.length));
const toolNames = Object.keys(scopedSettings);
const toolForStep = name => name === 'GitHub environment' ? 'GitHub' : name;
function stackPicker() {
  return '<div class="tool-picker" role="group" aria-label="Choose a team tool">' +
    toolNames.map(name => '<button type="button" class="tool-choice" data-tool="' + name +
      '" aria-controls="tool-detail" aria-pressed="false">' + name + '</button>').join('') +
    '</div><div id="tool-detail" tabindex="-1" aria-labelledby="tool-name"></div>';
}
function showTool(name) {
  const settings = scopedSettings[name];
  const rows = settings.map(([application, setting, value, role]) => {
    const owner = team.find(person => person.roles[application] === role);
    return '<li><div><small>' + application + '</small><h4>' + setting + '</h4><p>' + value +
      '</p></div><div class="setting-owner"><small>Owner</small>' +
      personButton(owner, role) + '</div></li>';
  });
  const accessRows = team.flatMap(person => {
    const grants = person.grants.filter(([project,tool]) => inScope(project) && tool === name);
    if (!grants.length) return [];
    return ['<li>' + personButton(person, person.title) + '<div>' +
      grants.map(([application,,resource,permission]) => '<p><b>' + permission + '</b> · ' +
        resource + '<small>' + application + '</small></p>').join('') + '</div></li>'];
  });
  document.querySelectorAll('.tool-choice').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.tool === name)));
  document.querySelector('#tool-detail').innerHTML = '<h3 id="tool-name">' + name + '</h3>' +
    '<div class="tool-columns"><section><h4 class="tool-label">Release settings</h4><ul class="settings-list">' +
    rows.join('') + '</ul></section><section><h4 class="tool-label">People with access</h4><ul class="tool-access">' +
    accessRows.join('') + '</ul></section></div>';
}


function workflow(){
  const steps = app.steps.map(([name,role,tool,description]) => {
    const person = team.find(member => member.roles[app.name] === role);
    return '<li><div class="step-copy"><button type="button" class="step-tool" data-tool="'+toolForStep(tool)+'">'+tool+'</button><h3>'+name+'</h3><p>'+namedText(description)+'</p></div>'+
      personButton(person, role)+'</li>';
  });
  return '<ol class="steps">'+steps.join('')+'</ol>';
}
// Compact AI findings: people and tools stay linked to their dashboard details.
function toolTag(name) { return toolLink(name); }
function changes(){
  if(app.key !== 'payment') return '<div class="ai-positive"><span class="ai-eyebrow">Release conflicts</span><h3>'+app.headline+'</h3><p>'+namedText(app.why)+'</p><button class="step-tool" data-tool="'+(app.key === 'marketing' ? 'GitHub' : 'Azure Pipelines')+'">View the setting →</button></div>';
  return `<div class="ai-compact">
    <div class="ai-compact-head"><h2>Release conflicts</h2></div>
    <ol class="ai-findings"><li>
      <div class="ai-finding-card">
        <p class="ai-finding-sentence">${personTag('Nora Lin')} can now restore the payment page in ${toolTag('AWS Lambda')} without ${personTag('Elliot Reed')}’s approval.</p>
        <p class="ai-finding-explanation">AWS now permits the restore. ${toolTag('GitHub')} still skips review, so the live page can change without approval.</p>
      </div>
      <div class="ai-fix-row"><span class="ai-fix-branch" aria-hidden="true"></span><button type="button" class="review-fix-button" data-review-fix="payment-review" aria-haspopup="dialog">${aiMark} Review AI fix</button><p>Require Elliot’s approval in GitHub and prevent self-approval.</p><span class="ai-owner">Owner ${personTag('Maya Patel')}</span></div>
      <div class="fix-feedback" data-fix-feedback="payment-review" role="status" aria-live="polite" aria-atomic="true"></div>
    </li></ol>

  </div>`;
}
function directory(){
  return '<div class="people-layout"><div class="directory" aria-label="People">'+people.map(person => personButton(person, person.title)).join('')+'</div><section id="access" aria-labelledby="person-name" tabindex="-1"><div class="access-heading"><strong>Access map</strong><small>All projects</small></div><div id="profile"></div><div id="paths"></div></section></div>';
}


function settings(){
  return '<p class="settings-intro">Settings for '+(allProjects ? 'all projects' : app.name)+'.</p><div class="source-grid">' +
    Object.entries(scopedSettings).map(([tool, rows]) =>
      '<article><button class="step-tool" type="button" data-tool="' + tool + '">' + tool + ' ↗</button>' +
      rows.map(([project,title,meaning]) => '<div class="setting-summary"><small>' + project +
        '</small><h3>' + title + '</h3><p>' + meaning + '</p></div>').join('') + '</article>'
    ).join('') + '</div>';
}



const procedures = [
  {id:'review', title:'Review before release', owner:'Maya Patel',
    text:'Another engineer reviews and approves the change before it reaches customers.',
    projects:['Online store','Customer portal']},
  {id:'health', title:'Check the service after release', owner:'Luca Moretti',
    text:'After publishing, the responsible engineer checks for new errors and confirms the service is working.',
    projects:['Company website','Customer portal']}
];
function projectUrl(name) {
  const url = new URL(location.href);
  url.search = '';
  url.searchParams.set('app', name);
  url.hash = '';
  return url.href;
}
function sharedProcedures() {
  const visible = procedures.filter(procedure => allProjects || procedure.projects.includes(app.name));
  return '<p class="settings-intro">Use the same procedure across projects. Each project keeps its own people and tools.</p>' +
    visible.map(procedure => '<article class="procedure"><div><h3>' + procedure.title +
      '</h3><p>' + procedure.text + '</p><p class="procedure-owner">Procedure owner ' +
      personTag(procedure.owner) + '</p><div class="procedure-projects">' +
      procedure.projects.map(name => '<a href="' + projectUrl(name) + '">' + name + '</a>').join('') +
      '</div></div></article>'
    ).join('') +
    (visible.length ? '' : '<p>No shared procedures assigned to this project.</p>') +
    (!allProjects ? '<a class="all-procedures" href="' + projectUrl('All projects') + '#procedures">View all shared procedures →</a>' : '');
}
document.querySelector('#sections').innerHTML = [
  ...(allProjects
    ? []
    : ['<section class="panel ai-panel" id="changes" aria-label="Release conflicts">'+changes()+'</section>',
       panel('workflow','How we release',app.process,workflow())]),
  panel('procedures','Shared procedures',allProjects ? 'Across projects' : app.name,sharedProcedures()),
  panel('stack','Release tools',toolNames.length+' tools · '+(allProjects ? 'All projects' : app.name),stackPicker()),
  panel('users','People',people.length+' people',directory()),
  panel('sources','What the tools currently allow',allProjects ? 'All projects' : app.name,settings())
].join('');
showTool(toolNames[0]);
document.querySelector('#sections').addEventListener('click', event => {
  const button = event.target.closest('button[data-tool]');
  if (!button) return;
  showTool(button.dataset.tool);
  if (button.classList.contains('step-tool')) {
    document.querySelector('#tool-detail').focus();
    document.querySelector('#stack').scrollIntoView({block:'start'});
  }
});

// Demo people have no Slack IDs. Keep the draft local until the user copies it.
const slackDraft = document.querySelector('#slack-draft');
const slackMessage = slackDraft.querySelector('textarea');
const copyStatus = slackDraft.querySelector('[role="status"]');
function openSlackDraft(person) {
  const project = !allProjects && person.roles[app.name] ? app.name : null;
  const canApprove = person.grants.some(([scope,,,permission]) =>
    scope === project && permission === 'Approve release');
  const request = canApprove ? 'could you review the pending ' + project + ' release?'
    : 'could you help me check the release process' + (project ? ' for ' + project : '') + '?';
  slackDraft.querySelector('#slack-recipient').textContent = person.name;
  slackMessage.value = 'Hi ' + person.name.split(' ')[0] + ', ' + request;
  copyStatus.textContent = '';
  slackDraft.showModal();
}
slackMessage.oninput = () => { copyStatus.textContent = ''; };
slackDraft.querySelector('#copy-message').onclick = async () => {
  try {
    await navigator.clipboard.writeText(slackMessage.value);
    copyStatus.textContent = 'Message copied.';
  } catch {
    slackMessage.select();
    copyStatus.textContent = 'Use your device’s Copy command to copy the selected message.';
  }
};

function selectPerson(index) {
  const person = team[index];
  const profile = document.querySelector('#profile');
  profile.innerHTML = avatar(person)+'<div><h2 id="person-name">'+person.name+'</h2><p>'+person.title+'</p>'+
    '<button class="slack-contact" type="button" aria-haspopup="dialog" aria-controls="slack-draft">'+
    '<img src="logos/slack.svg" width="16" height="16" alt="">Contact on Slack</button></div>';
  profile.querySelector('.slack-contact').onclick = () => openSlackDraft(person);
  // Group the person's permission edges by application. Each leaf names both the tool and resource.
  document.querySelector('#paths').innerHTML = Object.keys(person.roles).map(application => {
    const leaves = person.grants.filter(([scope]) => scope === application).map(([,tool,resource,permission]) =>
      '<li><span class="permission">'+permission+'</span><span class="destination"><b>'+resource+'</b><small>'+toolLink(tool,{project:application})+'</small></span></li>'
    );
    return '<div class="branch"><h3>'+application+'</h3><ul>'+leaves.join('')+'</ul></div>';
  }).join('');
  if (!document.querySelector('#paths').innerHTML) document.querySelector('#paths').innerHTML = '<p>No access recorded for this person.</p>';

  document.querySelectorAll('.directory button[data-person]').forEach(button =>
    button.setAttribute('aria-pressed', String(Number(button.dataset.person) === index)));
}
selectPerson(team.indexOf(people[0]));
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-person]');
  if (!button) return;
  selectPerson(Number(button.dataset.person));
  if (!button.closest('#users')) {
    const modal = button.closest('dialog');
    if (modal) modal.close();
    document.querySelector('#access').focus({preventScroll:true});
    document.querySelector('#users').scrollIntoView({block:'start'});
  }
});
const legacyView = {flow:'workflow',change:'changes',people:'users'}[params.get('variant')];
const target = document.getElementById(location.hash.slice(1) || legacyView || '');
if (target?.classList.contains('panel')) target.scrollIntoView();
