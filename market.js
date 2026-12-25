const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], app=$('#app');
const P=id=>PRODUCTS.find(p=>p.id===id), rs=n=>'₹'+n.toLocaleString('en-IN');
const CATS={spices:'Spices',sweet:'Jaggery',rice:'Rice'};
const BLURB={'':'Spices, jaggery and rice from one farm brand.',spices:'Turmeric, ginger and chilli for everyday cooking.',sweet:'Sugarcane jaggery as cubes or powder.',rice:'Extra long grain basmati for daily meals and biryani.'};
const calm=matchMedia('(prefers-reduced-motion: reduce)'), reduce=calm.matches;
const anim=(el,frames,opt)=>{if(el&&!reduce)return el.animate(frames,opt)};
const bump=el=>anim(el,[{scale:1},{scale:1.25},{scale:1}],{duration:300});
let cart={}; try{cart=JSON.parse(localStorage.getItem('pld-cart'))||{}}catch(e){}
for(const k in cart) if(!P(k)||!(cart[k]>0)) delete cart[k];
let query='', sort='featured', fav='spices', slide=0;

const price=p=>`<span class="price${p.was?' off':''}">${rs(p.price)}</span>${p.was?` <s>${rs(p.was)}</s>`:''}`;
const tag=p=>p.was?`<span class="tag red">-${Math.round((1-p.price/p.was)*100)}%</span>`:p.badge==='New'?'<span class="tag green">New</span>':p.badge?`<span class="tag dark">${p.badge}</span>`:'';
const card=p=>`<article class="card">${tag(p)}<div class="ph"><a href="#p-${p.id}" tabindex="-1" aria-hidden="true"><img src="img/${p.id}.jpg" alt="" loading="lazy"></a><button class="add" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add +</button></div><a href="#p-${p.id}"><h3>${p.name}, ${p.weight}</h3></a><p>${price(p)}</p></article>`;
const comboSum=c=>{const full=c.items.reduce((s,i)=>s+P(i).price,0);return [full,full-Math.round(full*c.off/100)]};
const head=(t,extra='')=>`<div class="head"><h2>${t}</h2>${extra}</div>`;
const arrows=id=>`<div class="arrows"><button data-row="${id}" data-dir="-1" aria-label="Scroll left">‹</button><button data-row="${id}" data-dir="1" aria-label="Scroll right">›</button></div>`;

const SLIDES=[
 {a:'Good food.',b:'Straight from our farms',d:'Single-ingredient spices, sugarcane jaggery and basmati rice for everyday cooking.',pack:'turmeric',float:'chilli'},
 {a:'Sweet days.',b:'Made with jaggery',d:'Cubes for festive cooking, powder for your daily chai.',pack:'jaggery',float:'jaggery-powder'},
 {a:'Every meal.',b:'Better with basmati',d:'Extra long grain rice for biryani, pulao and weeknight dinners.',pack:'basmati',float:'ginger'}];
const CUPS=[['shop','All products','turmeric'],['c-spices','Spices','chilli'],['c-sweet','Jaggery','jaggery'],['c-rice','Rice','basmati']];
const trending=()=>`<section class="wrap">${head('Trending now',arrows('trend'))}<div class="row" id="trend">${PRODUCTS.map(card).join('')}</div></section>`;
const PANELS=[['c-spices','Spices','raw-turmeric','banner'],['c-sweet','Jaggery','raw-jaggery','hero-jaggery'],['c-rice','Rice','raw-basmati','hero-rice']];
const panels=()=>`<section class="panels">${PANELS.map(([h,n,raw,bg])=>`<a href="#${h}" style="--bg:url(img/${bg}.jpg)"><span><img src="img/${raw}.webp" alt="" loading="lazy"></span><b>${n}</b></a>`).join('')}</section>`;
const highlight=()=>`<section class="highlight"><p>Farm-grown <mark id="word">spices</mark> for your everyday kitchen</p></section>`;
const tabs=()=>`<section class="wrap">${head('Something special for every meal',`<div class="chips" role="group" aria-label="Choose category">${Object.entries(CATS).map(([k,n])=>`<button data-fav="${k}" aria-pressed="${fav===k}">${n}</button>`).join('')}</div>`)}<div class="grid four" id="favs">${favGrid()}</div></section>`;
const about=()=>`<section class="wrap about" id="about"><div><small class="kicker">About us</small><h2>From our fields to your kitchen, with nothing in between.</h2><p>PureLand.Farm grows and packs everyday staples: spices, jaggery and basmati rice. The full brand story will go here once it is supplied.</p><a class="pill" href="#shop">Explore products</a></div><div class="shots"><img src="img/land-hero.jpg" alt="Rows of crops on a farm" loading="lazy"><img src="img/land-l2-1.jpg" alt="Farmland" loading="lazy"></div></section>`;
const deal=()=>`<section class="wrap dealrow"><div class="dealbox"><h2>Deal of the week</h2><p>Buy a bundle and save 10%.</p><div class="pics"><img src="img/cut-turmeric.webp" alt=""><img src="img/cut-chilli.webp" alt=""></div><a class="pill light" href="#offers">Explore now</a><em>Sample offer</em></div><div class="row" id="dealrow">${['turmeric','ginger','jaggery-powder'].map(i=>card(P(i))).join('')}</div></section>`;
const reveal=()=>`<section class="wrap reveal" aria-label="Freshness, taste, quality"><p>Freshness, Taste, Quality</p></section>`;
const spotlight=()=>{const p=P('jaggery-powder');return `<section class="wrap pdp spot">
 <div class="gallery"><div class="thumbs">${[['Full pack','50% 50%',1],['Label close-up','50% 30%',2],['Contents close-up','50% 78%',2.2]].map(([n,pos,z],i)=>`<button data-view="${pos}" data-zoom="${z}" aria-label="${n}" aria-pressed="${!i}"><img src="img/${p.id}.jpg" alt="" style="object-position:${pos};transform:scale(${z});transform-origin:${pos}"></button>`).join('')}</div><div class="main"><img id="mainimg" src="img/${p.id}.jpg" alt="${p.name} pack" loading="lazy"></div></div>
 <div class="info"><h2>${p.name}, ${p.weight}</h2><p class="big">${price(p)}</p><p>${p.desc}</p>
 <p class="lbl">How many packs</p><div class="packs" role="group" aria-label="Number of packs">${[1,2,3].map(n=>`<button data-pack="${n}" aria-pressed="${n===1}">${n} pack${n>1?'s':''}</button>`).join('')}</div>
 <div class="buy"><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><output id="qv">1</output><button data-q="1" aria-label="Increase">+</button></div></div>
 <div class="two"><button class="pill" data-add="${p.id}" data-useq>Add to cart</button><button class="pill deep" data-buy="${p.id}">Buy it now</button></div>
 <a class="more" href="#p-${p.id}">View full details</a></div></section>`};
const video=()=>`<section class="kitchen"><img src="img/hero-jaggery.jpg" alt="" loading="lazy"><div><h2>Where farm freshness meets honest packaging</h2><p>Each spice pack holds a single ingredient.</p><a class="pill" href="#shop">Explore now</a></div></section>`;
const essentials=()=>`<section class="wrap essentials"><div class="promo"><img src="img/land-l5-1.jpg" alt="" loading="lazy"><div><small>Pantry essentials</small><h2>Food that lets every ingredient speak</h2><p>Simple staples for daily cooking.</p></div></div><div class="grid two-col">${['chilli','basmati','jaggery','ginger'].map(i=>card(P(i))).join('')}</div></section>`;
const WORDS=['Straight from farms','No added chemicals','100% natural','Sustainably farmed','Single ingredient'];
const ticker=()=>`<div class="ticker" aria-hidden="true"><div>${[...WORDS,...WORDS,...WORDS,...WORDS].map(w=>`<span>${w}</span>`).join('')}</div></div>`;
const LOOK=[['ginger',30,46],['turmeric',43,62],['basmati',58,78],['jaggery',75,62],['chilli',90,46]];
let hot='turmeric';
const hotcard=()=>{const p=P(hot);return `<img src="img/${p.id}.jpg" alt=""><span><b>${p.name}</b>${price(p)}</span><button class="pill" data-add="${p.id}">Add to cart</button>`};
const look=()=>`<section class="wrap"><h2 class="mid">Shop the look</h2><div class="look"><div class="scene">${LOOK.map(([i,x,h])=>`<figure style="left:${x}%;height:${h}%"><img src="img/cut-${i}.webp" alt="" loading="lazy"><button data-hot="${i}" aria-label="Show ${P(i).name}" aria-pressed="${i===hot}"></button></figure>`).join('')}</div><div class="hotcard" id="hotcard" aria-live="polite">${hotcard()}</div></div></section>`;
const REVIEWS=['A customer’s words about the turmeric will appear here.','Feedback on delivery and packaging will appear here.','A recipe made with the jaggery could be shared here.','A note on the basmati rice will appear here.'];
const reviews=()=>`<section class="wrap reviews"><h2 class="mid">What our customers say</h2><p class="mid-note">Placeholders until real reviews are collected.</p><div class="row">${REVIEWS.map(r=>`<figure><span>Sample</span><blockquote>${r}</blockquote><figcaption>Customer name</figcaption></figure>`).join('')}</div></section>`;
const GALLERY=['raw-turmeric','raw-chilli','raw-ginger','raw-jaggery','raw-basmati','raw-jaggery-powder'];
const gallery=()=>`<section class="wrap"><h2 class="mid">From our ingredient shelf</h2><div class="row ing" id="ing">${GALLERY.map(g=>`<a href="#p-${g.slice(4)}"><img src="img/${g}.webp" alt="${P(g.slice(4)).name}" loading="lazy"></a>`).join('')}</div></section>`;
const BLOG=[['land-l1-1','How to store ground spices','Keep them sealed, dry and away from the stove. Use a clean, dry spoon every time.'],['hero-jaggery','Cooking with jaggery','Add it off the boil to milk drinks, and melt it gently for sweets so it does not catch.'],['hero-rice','Fluffier basmati','Rinse until the water runs clearer, soak for 20 to 30 minutes, then cook gently.']];
const blog=()=>`<section class="wrap" id="blog"><h2 class="mid">Kitchen notes</h2><div class="blog">${BLOG.map(([i,t,d])=>`<article><img src="img/${i}.jpg" alt="" loading="lazy"><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></section>`;

const favGrid=()=>PRODUCTS.filter(p=>p.cat===fav).map(card).join('');

function home(){return `
<section class="hero" aria-roledescription="carousel" aria-label="Featured"><div class="slides">${SLIDES.map((s,i)=>`<div class="slide"><div class="wrap">
 <div class="words"><h${i?2:1}>${s.a}<span>${s.b}</span></h${i?2:1}><p>${s.d}</p><a class="pill" href="#p-${s.pack}">Shop now</a></div>
 <img class="pack" src="img/cut-${s.pack}.webp" alt="${P(s.pack).name} pack">
 <a class="float" href="#p-${s.float}"><img src="img/cut-${s.float}.webp" alt=""><b>${P(s.float).name}</b><small>${price(P(s.float))}</small></a></div></div>`).join('')}</div>
 <button class="hnav prev" data-hero="-1" aria-label="Previous slide">‹</button><button class="hnav next" data-hero="1" aria-label="Next slide">›</button>
 <div class="dots">${SLIDES.map((_,i)=>`<button data-slide="${i}" aria-label="Show slide ${i+1}"></button>`).join('')}</div></section>
<nav class="wrap cups" aria-label="Categories">${CUPS.map(([h,n,i])=>`<a href="#${h}"><img src="img/cut-${i}.webp" alt="">${n}</a>`).join('')}</nav>
${trending()}${panels()}${highlight()}${tabs()}${about()}${deal()}${reveal()}${spotlight()}${video()}${essentials()}${ticker()}${look()}${reviews()}${gallery()}${blog()}`}

function listing(cat){
 let l=PRODUCTS.filter(p=>(!cat||p.cat===cat)&&(p.name+' '+CATS[p.cat]).toLowerCase().includes(query));
 if(sort==='low')l.sort((a,b)=>a.price-b.price); if(sort==='high')l.sort((a,b)=>b.price-a.price);
 return `<div class="band"><h1>${cat?CATS[cat]:'All products'}</h1><p>${BLURB[cat]}</p><p class="crumb"><a href="#home">Home</a> / ${cat?CATS[cat]:'All products'}</p></div><div class="wrap">
 <div class="toolbar"><div class="chips">${[['shop','','All'],['c-spices','spices','Spices'],['c-sweet','sweet','Jaggery'],['c-rice','rice','Rice']].map(([h,k,n])=>`<a href="#${h}" ${k===cat?'aria-current="page"':''}>${n}</a>`).join('')}</div>
 <label>Sort <select id="sort">${[['featured','Featured'],['low','Price: low to high'],['high','Price: high to low']].map(([v,n])=>`<option value="${v}"${v===sort?' selected':''}>${n}</option>`).join('')}</select></label></div>
 <p class="found">${l.length} product${l.length===1?'':'s'}${query?` for “<span id="term"></span>” <button class="link" data-clear>Clear search</button>`:''}</p>
 ${l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<p class="empty">Nothing matches. Try “turmeric” or “rice”.</p>'}</div>`}

function product(p){
 const pair=COMBOS.find(c=>c.items.includes(p.id)), others=(pair?pair.items.filter(i=>i!==p.id):[]).concat(PRODUCTS.filter(x=>x.id!==p.id&&!(pair&&pair.items.includes(x.id))).map(x=>x.id)).slice(0,3);
 return `<div class="wrap"><p class="crumb"><a href="#home">Home</a> / <a href="#c-${p.cat}">${CATS[p.cat]}</a> / ${p.name}</p>
 <div class="pdp">
  <div class="gallery"><div class="thumbs">${[['Full pack','50% 50%',1],['Label close-up','50% 30%',2],['Contents close-up','50% 78%',2.2]].map(([n,pos,z],i)=>`<button data-view="${pos}" data-zoom="${z}" aria-label="${n}" aria-pressed="${!i}"><img src="img/${p.id}.jpg" alt="" style="object-position:${pos};transform:scale(${z});transform-origin:${pos}"></button>`).join('')}</div>
   <div class="main"><img id="mainimg" src="img/${p.id}.jpg" alt="${p.name} pack"></div></div>
  <div class="info">
   <h1>${p.name}, ${p.weight}</h1><p class="meta">PureLand.Farm · <a href="#c-${p.cat}">${CATS[p.cat]}</a></p>
   <p class="big">${price(p)}</p><small>${rs(Math.round(p.price/p.grams*1000))}/kg · sample price</small>
   <p>${p.desc}</p>
   <p class="lbl">How many packs</p><div class="packs" role="group" aria-label="Number of packs">${[1,2,3].map(n=>`<button data-pack="${n}" aria-pressed="${n===1}">${n} pack${n>1?'s':''}<small>${rs(p.price*n)}</small></button>`).join('')}</div>
   <div class="buy"><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><output id="qv">1</output><button data-q="1" aria-label="Increase">+</button></div><button class="pill soft" data-add="${p.id}" data-useq>Add to cart</button></div>
   <button class="pill wide" data-buy="${p.id}">Buy it now</button>
   <ul class="assure"><li>Free delivery above ₹499, otherwise ₹49</li><li>Pay by UPI or cash on delivery (demo)</li></ul>
   ${pair?`<div class="offer"><b>Save ${pair.off}% as a bundle</b><span>${pair.name}: ${pair.items.map(i=>P(i).name).join(' + ')}</span><button class="link" data-combo="${pair.id}">Add bundle</button></div>`:''}
   <h2 class="sm">Goes well with</h2><div class="match">${others.map(i=>`<div><a href="#p-${i}"><img src="img/${i}.jpg" alt=""><span><b>${P(i).name}</b>${rs(P(i).price)}</span></a><button data-add="${i}" aria-label="Add ${P(i).name}">+</button></div>`).join('')}</div>
  </div>
  <div class="acc"><details open><summary>About this product</summary><p>${p.desc} Store in an airtight container, away from moisture and sunlight.</p></details>
   <details><summary>Ingredients</summary><p>${p.cat==='sweet'?'Sugarcane jaggery.':p.cat==='rice'?'Basmati rice.':p.name+'.'} Confirm against the final pack label.</p></details>
   <details><summary>Nutrition facts</summary><p>Values to be supplied from the final pack label.</p></details>
   <details><summary>Customer reviews</summary><p>No reviews yet. Real reviews will appear here after launch.</p></details>
   <details><summary>Delivery and returns</summary><p>Sample terms: free delivery above ₹499, otherwise ₹49. Return policy to be confirmed.</p></details></div>
 </div></div>
 <div class="stick"><span><b>${p.name}</b>${rs(p.price)} · ${p.weight}</span><button class="pill" data-add="${p.id}" data-useq>Add to cart</button></div>`}

function totals(){
 const sub=Object.entries(cart).reduce((s,[i,q])=>s+P(i).price*q,0);
 const save=COMBOS.reduce((s,c)=>{const n=Math.min(...c.items.map(i=>cart[i]||0)),[f,d]=comboSum(c);return s+n*(f-d)},0);
 const ship=!sub||sub-save>=FREE_SHIP?0:SHIP; return{sub,save,ship,total:sub-save+ship}}
const summary=t=>`<dl><dt>Subtotal</dt><dd>${rs(t.sub)}</dd>${t.save?`<dt class="save">Bundle discount</dt><dd class="save">−${rs(t.save)}</dd>`:''}<dt>Delivery</dt><dd>${t.ship?rs(t.ship):'Free'}</dd><dt class="total">Total</dt><dd class="total">${rs(t.total)}</dd></dl>`;

function checkout(){
 if(!Object.keys(cart).length)return `<div class="wrap empty box"><h1>Your cart is empty</h1><a class="pill" href="#shop">Start shopping</a></div>`;
 const f=(l,a)=>`<label>${l}<input required autocomplete="off" ${a}></label>`;
 return `<div class="wrap"><h1>Checkout</h1><p class="note">Demo only. Use made-up details. Nothing is sent or charged.</p><div class="pay"><form id="order">
 ${f('Full name','')}${f('Mobile number','type="tel" inputmode="numeric" pattern="[6-9][0-9]{9}" maxlength="10" title="10 digits, starting 6 to 9"')}
 ${f('PIN code','inputmode="numeric" pattern="[1-9][0-9]{5}" maxlength="6" title="6 digits"')}${f('House, street and area','')}${f('City','')}${f('State','')}
 <fieldset><legend>Payment</legend><label><input type="radio" name="pay" checked> UPI</label><label><input type="radio" name="pay"> Cash on delivery</label></fieldset>
 <button class="pill wide">Place demo order</button></form>
 <div class="box"><h2>Order summary</h2>${Object.entries(cart).map(([i,q])=>`<p class="line"><img src="img/${i}.jpg" alt=""><span>${P(i).name} × ${q}</span><b>${rs(P(i).price*q)}</b></p>`).join('')}${summary(totals())}</div></div></div>`}

function drawCart(){
 const e=Object.entries(cart), t=totals(), after=t.sub-t.save, n=e.reduce((s,[,q])=>s+q,0);
 $$('.count').forEach(c=>{c.textContent=n;c.hidden=!n});
 $('#drawer').innerHTML=`<div class="dhead"><h2>Your cart (${n})</h2><button data-close aria-label="Close cart">✕</button></div>`+(e.length?
 `<div class="ship"><p>${after<FREE_SHIP?`Add <b>${rs(FREE_SHIP-after)}</b> for free delivery`:'You have free delivery'}</p><div class="meter"><i style="width:${Math.min(100,after/FREE_SHIP*100)}%"></i></div></div>
 <div class="items">${e.map(([i,q])=>`<div class="item"><img src="img/${i}.jpg" alt=""><div><b>${P(i).name}</b><small>${P(i).weight} · ${rs(P(i).price)}</small><div class="qty"><button data-c="${i}" data-d="-1" aria-label="Decrease">−</button><output>${q}</output><button data-c="${i}" data-d="1" aria-label="Increase">+</button></div></div><button class="link" data-c="${i}" data-d="0">Remove</button></div>`).join('')}</div>
 <div class="dfoot"><details class="extra"><summary>Order note and discount code</summary><textarea id="note" rows="2" maxlength="200" placeholder="Add a note for your order" aria-label="Order note"></textarea><div><input id="code" placeholder="Discount code" aria-label="Discount code"><button class="pill" data-code>Apply</button></div></details>${summary(t)}<a class="pill wide" href="#checkout" data-close>Checkout</a></div>`:`<div class="empty"><p>Your cart is empty.</p><a class="pill" href="#shop" data-close>Start shopping</a></div>`);
 const nt=$('#note');if(nt){nt.value=note;nt.oninput=()=>note=nt.value}
 try{localStorage.setItem('pld-cart',JSON.stringify(cart))}catch(_){}}
let opener,note='';
function openCart(o){const d=$('#drawer'),was=d.classList.contains('open');if(o===was)return;
 d.classList.toggle('open',o);d.inert=!o;$('#shade').hidden=!o;document.body.style.overflow=o?'hidden':'';
 if(o){opener=document.activeElement;d.querySelector('[data-close]').focus()}else opener?.focus?.({preventScroll:true})}
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2000)}
function add(i,n=1){cart[i]=Math.min(20,(cart[i]||0)+n)}
function setQty(n){n=Math.max(1,Math.min(20,n));$('#qv').textContent=n;$$('[data-pack]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pack===n))}

function paintSlide(){$$('[data-slide]').forEach((d,i)=>d.setAttribute('aria-current',i===slide))}
function go(i){const t=$('.slides');if(!t)return;slide=(i+SLIDES.length)%SLIDES.length;t.scrollTo({left:slide*t.clientWidth,behavior:reduce?'auto':'smooth'});paintSlide()}


const io='IntersectionObserver'in window&&!reduce?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -40px'}):null;
function render(scroll=true){
 const h=location.hash.slice(1)||'home', p=h.startsWith('p-')&&P(h.slice(2)), cat=h.startsWith('c-')&&CATS[h.slice(2)]?h.slice(2):'';
 app.innerHTML=isLand(h)?landView(h):p?product(p):cat||h==='shop'?listing(cat):h==='checkout'?checkout():h==='done'?`<div class="wrap empty box"><div class="tick">✓</div><h1>Demo order placed</h1><p>No payment was taken and nothing will be shipped.</p><a class="pill" href="#home">Back to home</a></div>`:home();
 if($('#term'))$('#term').textContent=query;
 landChrome();
 document.body.dataset.page=app.querySelector('.stick')?'product':h;
 $$('header nav a,.tabs a').forEach(a=>a.toggleAttribute('data-on',a.hash==='#'+h));
 slide=0;const t=$('.slides');if(t){paintSlide();t.addEventListener('scroll',()=>{const i=Math.round(t.scrollLeft/t.clientWidth);if(i!==slide){slide=i;paintSlide()}},{passive:true})}
 if(scroll){scrollTo(0,0);if(h==='offers'){$('.dealrow').scrollIntoView()}if(h==='about'||h==='blog')$('#'+h).scrollIntoView();if(h==='land-how')$('#how').scrollIntoView();
  if(io&&h==='home')$$('#app>section').forEach(s=>{if(s.getBoundingClientRect().top>innerHeight){s.classList.add('rise');io.observe(s)}})}}

const ANN=['Free delivery on orders above ₹499','Save 10% on kitchen and jaggery bundles','Straight from our farms'];let ann=0;
function announce(d){if(mode==='land')return;ann=(ann+d+ANN.length)%ANN.length;$('#ann').textContent=ANN[ann]}
const clearSearch=()=>{query='';$('#q').value='';$('#scat').value=''};

document.addEventListener('click',ev=>{
 const b=ev.target.closest('button,a,#shade');if(!b)return;const d=b.dataset;
 const hd=$('header');
 if('burger'in d){const o=hd.classList.toggle('menu');b.setAttribute('aria-expanded',o)}else if(b.closest('header nav'))hd.classList.remove('menu');
 if('find'in d||'search'in d){const o=hd.classList.toggle('finding','search'in d?true:undefined);if(o)setTimeout(()=>$('#q').focus())}
 if(d.hero)go(slide+ +d.hero);
 if(d.hot){hot=d.hot;$$('[data-hot]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#hotcard').innerHTML=hotcard()}
 if('code'in d)toast('Demo: discount codes are not connected');
 if('ann'in d)announce(+d.ann);
 if('open'in d)openCart(true);
 if('close'in d)openCart(false);
 if('contact'in d)toast('Demo: the contact form is not connected yet');
 if('search'in d)scrollTo({top:0});
 if('top'in d)scrollTo({top:0,behavior:reduce?'auto':'smooth'});
 if(b.matches('header nav a,.chips a,.tabs a,.cups a,.panels a')){clearSearch();if(b.hash===location.hash)render()}
 if(d.slide!==undefined)go(+d.slide);
 if(d.row){const r=$('#'+d.row);r.scrollBy({left:+d.dir*r.clientWidth*.8,behavior:reduce?'auto':'smooth'})}
 if(d.fav){fav=d.fav;$$('[data-fav]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#favs').innerHTML=favGrid()}
 if(d.view){const m=$('#mainimg');m.style.objectPosition=m.style.transformOrigin=d.view;m.style.transform=`scale(${d.zoom})`;$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 if(d.pack)setQty(+d.pack);
 if(d.q)setQty(+$('#qv').textContent+ +d.q);
 if(d.add){add(d.add,'useq'in d?+$('#qv').textContent:1);drawCart();toast(P(d.add).name+' added to cart')}
 if(d.buy){add(d.buy,+$('#qv').textContent);drawCart();location.hash='checkout'}
 if(d.combo){COMBOS.find(c=>c.id===d.combo).items.forEach(i=>add(i));drawCart();openCart(true)}
 if(d.c){const q=+d.d?cart[d.c]+ +d.d:0;q>0?cart[d.c]=Math.min(20,q):delete cart[d.c];drawCart();$('#drawer [data-close]').focus();if(location.hash==='#checkout')render(false)}
 if('clear'in d){clearSearch();render(false)}
});
document.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;render(false)}});
document.addEventListener('submit',e=>{e.preventDefault();
 if(e.target.id==='search'&&!isLand(location.hash.slice(1))){query=$('#q').value.trim().toLowerCase();const c=$('#scat').value,h=c?'c-'+c:'shop';document.activeElement.blur();location.hash==='#'+h?render():location.hash=h}
 if(e.target.id==='news'){e.target.innerHTML='<p><b>Thanks.</b> This is a demo, so your email was not saved.</p>'}
 if(e.target.id==='order'){const b=e.target.querySelector('.pill');if(b.disabled)return;b.disabled=true;b.textContent='Placing order…';setTimeout(()=>{if(location.hash!=='#checkout')return;cart={};drawCart();location.hash='done'},900)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openCart(false)});
addEventListener('hashchange',()=>{openCart(false);$('header').classList.remove('menu');render()});
addEventListener('resize',()=>{const t=$('.slides');t?.scrollTo({left:slide*t.clientWidth})});
if(!reduce)setInterval(()=>{const h=$('.hero');if(h&&!document.hidden&&!h.matches(':hover,:focus-within'))go(slide+1);announce(1)},6000);
const WORDLIST=['spices','jaggery','basmati'];let wi=0;
if(!reduce)setInterval(()=>{const w=$('#word');if(w&&!document.hidden){w.textContent=WORDLIST[++wi%3];anim(w,[{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:300})}},2200);
drawCart();render();
