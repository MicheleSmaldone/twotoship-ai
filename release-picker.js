// A keyboard-accessible disclosure keeps release choices grouped by project.
(() => {
 const root=document.querySelector('#release-picker-root');if(!root)return;
 const groups=groupReviews(scopedReviews);
 root.innerHTML='<details class="release-picker" id="release-filter"><summary aria-label="Filter releases: All releases"><span class="release-picker-value">All releases</span><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><div class="release-picker-menu" role="group" aria-label="Choose release"><button type="button" data-release-choice="all" aria-pressed="true"><span>All releases</span><small>'+groups.length+' releases</small><span class="release-selected" aria-hidden="true">✓</span></button>'+visibleProjects.map(project=>'<div class="release-picker-group"><p><span class="release-project-dot" data-project="'+project.key+'"></span>'+project.name+'</p>'+groups.filter(([review])=>review.project===project.name).map(([review])=>'<button type="button" data-release-choice="'+review.id+'" aria-pressed="false"><span>'+review.release+'</span><small>'+releaseStateLabel(review)+'</small><span class="release-selected" aria-hidden="true">✓</span></button>').join('')+'</div>').join('')+'</div></details><span class="release-filter-status" role="status" aria-live="polite"></span>';
 const picker=root.querySelector('details'),summary=picker.querySelector('summary');
 picker.addEventListener('click',event=>{
  const button=event.target.closest('[data-release-choice]');if(!button)return;
  const selected=button.dataset.releaseChoice,review=scopedReviews.find(review=>review.id===selected);
  const label=review?(allProjects?review.project+' · ':'')+review.release:'All releases';
  picker.querySelector('.release-picker-value').textContent=label;summary.setAttribute('aria-label','Filter releases: '+label);
  picker.querySelectorAll('[data-release-choice]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  document.querySelectorAll('.release-group').forEach(group=>group.hidden=selected!=='all'&&group.dataset.release!==selected);
  root.querySelector('.release-filter-status').textContent=selected==='all'?'Showing all '+groups.length+' releases.':'Showing '+label+'.';
  picker.open=false;summary.focus({preventScroll:true});
 });
 picker.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&picker.open){event.preventDefault();picker.open=false;summary.focus({preventScroll:true});}
  if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)&&picker.open){
   event.preventDefault();const buttons=[...picker.querySelectorAll('[data-release-choice]')],index=buttons.indexOf(document.activeElement);
   const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:event.key==='ArrowDown'?(index+1)%buttons.length:index<0?buttons.length-1:(index-1+buttons.length)%buttons.length;
   buttons[next].focus();
  }
 });
 document.addEventListener('click',event=>{if(!picker.contains(event.target))picker.open=false;});
 picker.addEventListener('focusout',event=>{if(event.relatedTarget&&!picker.contains(event.relatedTarget))picker.open=false;});
})();
