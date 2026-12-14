/* Classy cloud store loader: fetch the module parts in order, then run them. */
(function(){var p=['c1.js','c2.js','c3.js','c4.js'];
Promise.all(p.map(function(n){return fetch(n,{cache:'no-store'}).then(function(r){return r.text()})}))
.then(function(a){try{(0,eval)(a.join('\n'))}catch(e){console.error('cloud module',e)}})
.catch(function(e){console.error('cloud parts',e)});})();
