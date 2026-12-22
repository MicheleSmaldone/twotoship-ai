const applications=[
  {
  name: 'Online store',
  repository: {provider:'GitHub', name:'online-store'},
  key: 'payment',
  intro: 'GitHub repository · online-store',
  process: 'Restore the last working version',
  editors: ['Maya Patel', 'Elliot Reed'],
  history: [
    {at: '2026-12-04T14:35:00+01:00', author: 'Maya Patel', mentions: [["another engineer", "Elliot Reed"]], wording: 'Before we bring back an earlier version of the payment page, another engineer must review and approve the change.'},
    {at: '2026-12-01T09:10:00+01:00', author: 'Elliot Reed', mentions: [["The on-call engineer", "Nora Lin"]], wording: 'The on-call engineer can bring back an earlier version of the payment page.'},
  ],
  steps:[
 ['Start the restore','On-call engineer','GitHub Actions','Nora starts the emergency restore in GitHub Actions.'],
 ['Review the restore','Release reviewer','GitHub environment','The agreement calls for Elliot’s review. GitHub lets the job continue without it.'],
 ['Bring back the last working page','Release owner','AWS Lambda','The job tells AWS to serve the last working payment page to shoppers.']],
 affected:2,headline:'Nora can now restore the payment page without a second engineer’s approval.',prior:'Nora could start the job. AWS stopped it before it could change the live page.',now:'AWS now lets the same job bring the last working payment page back online.',why:'The team still requires a second engineer’s approval. Maya owns the live payment page, and Elliot owns the review step.',fields:['GitHub · rollback.yml → emergency','GitHub · required reviewers: []','AWS · checkout-rollback → lambda:UpdateAlias','Resource · checkout:live · Denied → Allowed']},
  {
  name: 'Company website',
  repository: {provider:'GitHub', name:'company-website'},
  key: 'marketing',
  intro: 'GitHub repository · company-website',
  process: 'Website release',
  editors: ['Clara Hayes', 'Theo Park'],
  history: [
    {at: '2026-12-03T11:20:00+01:00', author: 'Clara Hayes', mentions: [["A teammate", "Miles Brooks"]], wording: 'A teammate reviews the update and the page checks must pass.'},
    {at: '2026-11-26T16:00:00+01:00', author: 'Theo Park', mentions: [["A teammate", "Miles Brooks"]], wording: 'A teammate reviews each website update before publication.'},
  ],
  steps:[
 ['Review update','Web editor','GitHub','Reviews the proposed website change.'],['Test pages','Web engineer','GitHub Actions','Verifies pages before a release can proceed.'],['Publish site','Site owner','Vercel','Makes the approved site available to visitors.'],['Watch errors','On-call engineer','Sentry','Checks for new errors after publication.']],
 affected:1,headline:'The link check is now required.',prior:'Broken links produced a warning.',now:'Broken links block publication.',why:'The web team added the link check to the checks required before merging a change for publication.',fields:['GitHub · main branch ruleset','Required status checks · added link-check','Vercel · production branch: main']},
  {
  name: 'Customer portal',
  repository: {provider:'Azure Repos', name:'customer-portal'},
  key: 'portal',
  intro: 'Azure Repos repository · customer-portal',
  process: 'Client release',
  editors: ['Maya Patel', 'Luca Moretti'],
  history: [
    {at: '2026-12-02T10:15:00+01:00', author: 'Maya Patel', mentions: [["The client\u2019s release owner", "Maya Patel"]], wording: 'The client’s release owner approves each production update.'},
    {at: '2026-11-25T09:45:00+01:00', author: 'Luca Moretti', mentions: [["The account team", "Luca Moretti"]], wording: 'The account team approves each production update.'},
  ],
  steps:[
 ['Prepare update','Portal engineer','Azure Repos','Prepares the change for review.'],['Approve release','Client release owner','Azure Pipelines','Approves this client’s release before the pipeline continues.'],['Publish portal','Platform team','Azure App Service','Runs the version used by the client.'],['Monitor service','Support team','Azure Monitor','Watches the service after rollout.']],
 affected:1,headline:'The approval now goes to the client’s release owner.',prior:'The account team approved releases.',now:'The client’s release owner approves.',why:'The production environment’s approver group changed. The next release request goes directly to the new group.',fields:['Azure Pipelines · portal-production','Approval group · Account team → Client release owners']},
];
