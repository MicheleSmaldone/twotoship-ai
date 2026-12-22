// Shared identity and navigation for connected tools. All artwork is local.
const toolLogos={
 'GitHub':'github','GitHub Actions':'github-actions','AWS Lambda':'aws-lambda',
 'Vercel':'vercel','Sentry':'sentry','Azure Repos':'azure-repos',
 'Azure Pipelines':'azure-pipelines','Azure App Service':'azure-app-service','Azure Monitor':'azure-monitor'
};
function toolLogo(name){return '<img class="tool-logo" src="logos/'+toolLogos[name]+'.svg" alt="" width="16" height="16">';}
function toolUrl(name,{project,setting}={}){
 const url=new URL(location.href),scope=project||url.searchParams.get('app')||applications[0].name;
 url.search='';url.hash='';url.searchParams.set('app',scope);url.searchParams.set('view','tool');url.searchParams.set('tool',name);
 if(setting){url.searchParams.set('setting',setting);url.hash='setting-'+setting;}
 return url.href;
}
function toolLink(name,options={}){
 return '<a class="tool-tag" data-tool-link="'+name+'"'+(options.setting?' data-setting-id="'+options.setting+'"':'')+' href="'+toolUrl(name,options)+'" title="'+(options.title||('View '+name+' settings'))+'">'+toolLogo(name)+'<span>'+name+'</span></a>';
}
