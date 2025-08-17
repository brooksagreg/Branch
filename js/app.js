if(location.search.includes('dev=1')&&'serviceWorker'in navigator){navigator.serviceWorker.getRegistrations().then(r=>r.forEach(x=>x.unregister()))}
function el(t,a={},txt){const n=document.createElement(t);for(const k in a){if(a[k]!=null)n.setAttribute(k,a[k])}if(txt!==undefined)n.textContent=txt;return n}
Router.add('#home',viewHome);Router.add('#events',viewEvents);Router.add('#tasks',viewTasks);Router.add('#fitness',viewFitness);Router.add('#members',viewMembers);
document.getElementById('brand').addEventListener('click',()=>Router.go('#home'));
document.querySelectorAll('#tabbar button').forEach(b=>b.addEventListener('click',()=>Router.go(b.dataset.route)));
if(!location.hash)location.hash='#home';Router.render();
if('serviceWorker'in navigator){navigator.serviceWorker.register('service-worker.js').catch(console.warn)}