// Attach each connector to rendered badge edges, including after fonts or layout change.
(() => {
  const tools = document.querySelector('.release-map-tools');
  if (!tools) return;
  const map = tools.closest('.release-map');
  const svg = tools.querySelector('svg');
  const badges = [...tools.querySelectorAll('.release-map-tool')];
  const ns = 'http://www.w3.org/2000/svg';
  // Separate routes illustrate alternatives, not a single mandatory toolchain.
  const runs = [
    {tools:['azure-repos', 'azure-pipelines', 'azure-app-service'], color:'#9584ad',
     step:'azure-pipelines', issue:'Awaiting approval', resolution:'Approved'},
    {tools:['github', 'github-actions', 'aws-lambda'], color:'#62869c',
     step:'aws-lambda', issue:'Deploy permission denied'},
    {tools:['github', 'vercel'], color:'#6d9a91',
     step:'github', issue:'Review missing', resolution:'Review received'}
  ];
  // The two GitHub routes share their first connector.
  const byEndpoints = new Map();
  for (const run of runs) {
    const stops = ['input', ...run.tools, 'output'];
    run.edges = stops.slice(1).map((to, index) => {
      const from = stops[index], key = from + ':' + to;
      if (!byEndpoints.has(key)) {
        const path = svg.appendChild(document.createElementNS(ns, 'path'));
        const pulse = svg.appendChild(document.createElementNS(ns, 'path'));
        path.classList.add('route-edge');
        pulse.classList.add('route-pulse');
        pulse.setAttribute('pathLength', '100');
        byEndpoints.set(key, {from, to, path, pulse});
      }
      return byEndpoints.get(key);
    });
  }
  const edges = [...byEndpoints.values()];
  function draw() {
    const box = tools.getBoundingClientRect();
    const width = tools.clientWidth, height = tools.clientHeight;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    const nodes = Object.fromEntries(badges.map(badge => {
      const r = badge.getBoundingClientRect();
      const left = r.left - box.left - tools.clientLeft;
      const top = r.top - box.top - tools.clientTop;
      return [badge.dataset.tool, {left, top, right:left+r.width, bottom:top+r.height, x:left+r.width/2, y:top+r.height/2}];
    }));
    const mobile = matchMedia('(max-width:1000px)').matches;
    const input = mobile ? [width/2,0] : [0,height/2];
    const output = mobile ? [width/2,height] : [width,height/2];
    function connector(from, to) {
      const a = nodes[from], b = nodes[to];
      // Use actual badge edges so curved paths remain attached at every width.
      const start = !a ? input : mobile ? [a.x,a.bottom] : [a.right,a.y];
      const end = !b ? output : mobile ? [b.x,b.top] : [b.left,b.y];
      if (mobile) {
        const bend = (end[1]-start[1]) * .55;
        return `M${start} C${start[0]} ${start[1]+bend} ${end[0]} ${end[1]-bend} ${end}`;
      }
      const bend = Math.max(35, Math.abs(end[0]-start[0]) * .5);
      const sway = from === 'github' && to === 'vercel' ? 75 : -20;
      return `M${start} C${start[0]+bend} ${start[1]+sway} ${end[0]-bend} ${end[1]-sway} ${end}`;
    }
    edges.forEach(({from,to,path,pulse}) => {
      const d = connector(from,to);
      path.setAttribute('d', d);
      pulse.setAttribute('d', d);
    });
  }
  const observer = new ResizeObserver(draw);
  observer.observe(tools);
  observer.observe(map);
  const status = document.createElement('span');
  status.className = 'run-status';
  const playback = map.querySelector('.map-playback');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  let visible = false;
  let timer;
  let nextStep;
  let remaining = 0;
  let deadline = 0;

  // Only one step runs at a time. Preserve its remaining delay while paused.
  function schedule(step, delay) {
    nextStep = step;
    remaining = delay;
    deadline = performance.now() + delay;
    timer = setTimeout(step, delay);
  }

  function startRun(index) {
    status.remove();
    for (const badge of badges) delete badge.dataset.state;
    for (const {path, pulse} of edges) {
      delete path.dataset.state;
      pulse.classList.remove('traveling');
    }
    const run = runs[index];
    const badge = badges.find(item => item.dataset.tool === run.step);
    function nextRun() {
      startRun((index + 1) % runs.length);
    }
    function travel(i) {
      if (i === run.edges.length) {
        schedule(nextRun, 1600);
        return;
      }
      const {path, pulse, to} = run.edges[i];
      path.style.setProperty('--route-color', run.color);
      pulse.style.stroke = run.color;
      path.dataset.state = 'active';
      pulse.classList.add('traveling');
      schedule(() => {
        pulse.classList.remove('traveling');
        if (to !== run.step) {
          travel(i + 1);
          return;
        }
        badge.dataset.state = 'blocked';
        status.textContent = run.issue;
        badge.append(status);
        const pendingEdges = run.edges.slice(i + 1);
        for (const edge of pendingEdges) edge.path.dataset.state = 'blocked';
        schedule(() => {
          if (!run.resolution) {
            nextRun();
            return;
          }
          badge.dataset.state = 'fixed';
          status.textContent = run.resolution;
          for (const edge of pendingEdges) delete edge.path.dataset.state;
          travel(i + 1);
        }, 3100);
      }, 650);
    }
    schedule(() => travel(0), 450);
  }
  function syncPlayback() {
    const playing = visible && !document.hidden && !paused;
    playback.textContent = paused ? 'Resume' : 'Pause';
    playback.setAttribute('aria-label', playback.textContent + ' release workflow');
    map.classList.toggle('is-flowing', playing);
    if (playing && timer === undefined) {
      if (nextStep) schedule(nextStep, remaining);
      else startRun(0);
    } else if (!playing && timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
      remaining = Math.max(0, deadline - performance.now());
    }
  }
  playback.hidden = false;
  playback.addEventListener('click', () => {
    paused = !paused;
    syncPlayback();
  });
  reducedMotion.addEventListener('change', () => {
    paused = reducedMotion.matches;
    syncPlayback();
  });
  syncPlayback();
  document.addEventListener('visibilitychange', syncPlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(tools);
  badges.forEach(badge => observer.observe(badge));
  document.fonts.ready.then(draw);
  draw();
})();
