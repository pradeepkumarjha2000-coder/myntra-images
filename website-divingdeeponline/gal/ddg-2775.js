(function(){var C={"pre":{"1":"dd-hw1-","2":"dd-hw2-","3":"dd-hw3-","4":"dd-hw4-"},"S":{"s1":"dd-gal-hw-s1-1,dd-gal-hw-s1-2,dd-gal-hw-s1-3,dd-gal-hw-s1-4","s2":"dd-gal-hw-s2-1,dd-gal-hw-s2-2,dd-gal-hw-s2-3,dd-gal-hw-s2-4","s3":"dd-gal-hw-s3-1,dd-gal-hw-s3-2,dd-gal-hw-s3-3,dd-gal-hw-s3-4","s4":"dd-gal-hw-s4-1,dd-gal-hw-s4-2,dd-gal-hw-s4-3,dd-gal-hw-s4-4","s5":"dd-gal-hw-s5-1,dd-gal-hw-s5-2,dd-gal-hw-s5-3,dd-gal-hw-s5-4","s6":"dd-gal-hw-s6-1,dd-gal-hw-s6-2,dd-gal-hw-s6-3,dd-gal-hw-s6-4","s7":"dd-gal-hw-s7-1,dd-gal-hw-s7-2,dd-gal-hw-s7-3,dd-gal-hw-s7-4","1black":"dd-gal-hw1-black-1,dd-gal-hw1-black-2,dd-gal-hw1-black-3,dd-gal-hw1-black-5","1blue":"dd-gal-hw1-blue-1,dd-gal-hw1-blue-2,dd-gal-hw1-blue-3,dd-gal-hw1-blue-5","1grey":"dd-gal-hw1-grey-1,dd-gal-hw1-grey-2,dd-gal-hw1-grey-3,dd-gal-hw1-grey-4","1green":"dd-gal-hw1-green-1,dd-gal-hw1-green-2,dd-gal-hw1-green-3,dd-gal-hw1-green-5","1maroon":"dd-gal-hw1-maroon-1,dd-gal-hw1-maroon-2,dd-gal-hw1-maroon-3,dd-gal-hw1-maroon-5","1pink":"dd-gal-hw1-pink-1,dd-gal-hw1-pink-2,dd-gal-hw1-pink-4,dd-gal-hw1-pink-5","1red":"dd-gal-hw1-red-1,dd-gal-hw1-red-2,dd-gal-hw1-red-3,dd-gal-hw1-red-5"},"L":{"s1":"Black + Maroon|Grey + Blue|Pink + Blue|Red + Blue|Blue + Grey + Black|Green + Blue + Maroon|Pink + Blue + Grey|Green + Blue + Grey + Black|Grey + Blue + Black + Maroon","s2":"Green + Black|Green + Maroon|Red + Green|Pink + Green + Maroon|Pink + Green + Red|Green + Red + Black + Grey","s3":"Pink + Grey|Pink + Maroon|Red + Grey|Pink + Red + Grey + Maroon","s4":"Green + Red + Black|Grey + Red + Black|Maroon + Grey + Black|Pink + Green + Black|Pink + Red + Grey|Pink + Green + Blue + Black|Red + Grey + Black + Maroon","s5":"Green + Pink + Maroon + Grey|Pink + Green + Red + Grey","s6":"Pink + Blue + Black + Grey","s7":"Red + Blue + Black + Maroon","1black":"Black","1blue":"Blue","1grey":"Grey","1green":"Green","1maroon":"Maroon","1pink":"Pink","1red":"Red"},"P":{"Pack of 1":[399,799],"Pack of 2":[699,1598],"Pack of 3":[899,2397],"Pack of 4":[999,3196]}};
var d=document,w=window;
if(w.__ddgOn)return;w.__ddgOn=1;
var B='https://divingdeeponline.com/wp-content/uploads/2026/12/';
var gal=d.querySelector('.woocommerce-product-gallery'),form=d.querySelector('form.variations_form');
if(!gal||!form)return;
var css='.ddg-on .woocommerce-product-gallery{display:none!important}'
+'.ddg{position:relative;width:100%;max-width:560px;margin:0 auto 12px}'
+'.ddg-t{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;border-radius:16px;background:#fff;border:1px solid #e3eaf5}'
+'.ddg-t::-webkit-scrollbar{display:none}'
+'.ddg-s{flex:0 0 100%;min-width:0;scroll-snap-align:center;scroll-snap-stop:always;aspect-ratio:4/5;display:flex;align-items:center;justify-content:center;background:#fff;cursor:zoom-in}'
+'.ddg-s img{width:100%;height:100%;object-fit:contain;display:block;-webkit-user-select:none;user-select:none;-webkit-user-drag:none;max-width:none}'
+'.ddg-a{display:none;position:absolute;top:calc(50% - 16px);margin-top:-21px;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.94);box-shadow:0 2px 10px rgba(10,30,70,.28);font-size:28px;line-height:38px;color:#0b2a5b;cursor:pointer;padding:0;text-align:center;z-index:2}'
+'.ddg-p{left:10px}.ddg-n{right:10px}.ddg-a[disabled]{opacity:0;pointer-events:none}'
+'@media(min-width:992px){.ddg-a{display:block}}'
+'.ddg-c{position:absolute;top:10px;right:10px;background:rgba(11,42,91,.8);color:#fff;font:600 12px/1 Arial,sans-serif;padding:6px 10px;border-radius:20px;z-index:2}'
+'.ddg-d{display:flex;justify-content:center;align-items:center;gap:7px;padding:10px 0 2px;min-height:20px}'
+'.ddg-d i{width:8px;height:8px;border-radius:8px;background:#c9d4e6;cursor:pointer;transition:all .2s}'
+'.ddg-d i.on{background:#1479e0;width:22px}'
+'.ddg-z{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9999999;background:rgba(0,0,0,.93);display:flex;align-items:center;justify-content:center;overflow:auto;cursor:zoom-out}'
+'.ddg-z img{max-width:100%;max-height:100%;width:auto;height:auto}'
+'.ddg-z b{position:fixed;top:12px;right:18px;color:#fff;font:400 38px/1 Arial,sans-serif;cursor:pointer}'
+'@media(max-width:991px){.single-product section.page-title{display:none!important}.single-product .dd-title{font-size:24px!important;line-height:1.25!important;margin-top:6px}}';
var st=d.createElement('style');st.textContent=css;(d.head||d.documentElement).appendChild(st);
/* label -> [main file, set key] */
var MAP={},k,i;
for(k in C.L){if(C.L.hasOwnProperty(k)){var ls=C.L[k].split('|');for(i=0;i<ls.length;i++)MAP[ls[i]]=k}}
function mainOf(lab){
if(C.M){return C.M[lab]||''}
var n=lab.split(' + ').length,p=C.pre?C.pre[String(n)]:'';
return p?p+lab.toLowerCase().replace(/ \+ /g,'-'):'';
}
var orig=[];
[].forEach.call(gal.querySelectorAll('.woocommerce-product-gallery__image > a'),function(a){var h=a.getAttribute('data-o_href')||a.href;if(h){if(orig.indexOf(h)<0)orig.push(h)}});
var ttl=(d.querySelector('section.page-title h3')||{}).textContent||d.title;
var wrap=d.createElement('div');wrap.className='ddg';
wrap.innerHTML='<div class="ddg-t"></div><button type="button" class="ddg-a ddg-p" aria-label="Previous image">\u2039</button><button type="button" class="ddg-a ddg-n" aria-label="Next image">\u203a</button><div class="ddg-c"></div><div class="ddg-d"></div>';
gal.parentNode.insertBefore(wrap,gal);d.documentElement.className+=' ddg-on';
var T=wrap.querySelector('.ddg-t'),DT=wrap.querySelector('.ddg-d'),CT=wrap.querySelector('.ddg-c'),PV=wrap.querySelector('.ddg-p'),NX=wrap.querySelector('.ddg-n');
var N=0,cur=null,idx=0;
function upd(){
var cw=T.clientWidth||1;idx=Math.max(0,Math.min(N-1,Math.round(T.scrollLeft/cw)));
[].forEach.call(DT.children,function(b,j){b.className=j===idx?'on':''});
CT.textContent=(idx+1)+' / '+N;CT.style.display=N>1?'':'none';
PV.disabled=idx<=0;NX.disabled=idx>=N-1;
}
function go(j,fast){j=Math.max(0,Math.min(N-1,j));var x=j*T.clientWidth;if(fast||!T.scrollTo){T.scrollLeft=x}else{T.scrollTo({left:x,behavior:'smooth'})}}
function build(){
var cs=form.querySelector('[name=attribute_colour]'),lab=cs?cs.value:'';
if(lab===cur)return;cur=lab;
var list=[],m=mainOf(lab),sk=MAP[lab];
if(m){if(sk){list.push(B+m+'.jpg');(C.S[sk]||'').split(',').forEach(function(f){if(f)list.push(B+f+'.jpg')})}}
if(!list.length)list=orig.slice(0);
T.innerHTML='';DT.innerHTML='';N=list.length;
list.forEach(function(u,j){
var s=d.createElement('div');s.className='ddg-s';
var im=d.createElement('img');im.alt=ttl+(lab?' - '+lab:'')+' - image '+(j+1);im.draggable=false;im.decoding='async';if(j>1)im.loading='lazy';im.src=u;
s.appendChild(im);T.appendChild(s);
if(N>1){if(N<=10){var b=d.createElement('i');b.addEventListener('click',function(){go(j)});DT.appendChild(b)}}
});
T.scrollLeft=0;upd();
}
var tk=0;T.addEventListener('scroll',function(){if(tk)return;tk=1;(w.requestAnimationFrame||setTimeout)(function(){tk=0;upd()})});
PV.addEventListener('click',function(){go(idx-1)});NX.addEventListener('click',function(){go(idx+1)});
/* mouse drag on desktop */
var dn=false,sx=0,sl=0,mv=0;
T.addEventListener('mousedown',function(e){dn=true;mv=0;sx=e.pageX;sl=T.scrollLeft;T.style.scrollSnapType='none';e.preventDefault()});
w.addEventListener('mousemove',function(e){if(!dn)return;mv=e.pageX-sx;T.scrollLeft=sl-mv});
w.addEventListener('mouseup',function(){if(!dn)return;dn=false;var cw=T.clientWidth||1,j=Math.round(sl/cw);if(mv<-40)j++;else if(mv>40)j--;go(j);setTimeout(function(){T.style.scrollSnapType=''},350)});
/* tap to zoom */
T.addEventListener('click',function(e){
if(Math.abs(mv)>6){mv=0;return}
var im=e.target;if(!im||im.tagName!=='IMG')return;
var z=d.createElement('div');z.className='ddg-z';z.innerHTML='<b>\u00d7</b>';var zi=d.createElement('img');zi.src=im.src;zi.alt=im.alt;z.appendChild(zi);
z.addEventListener('click',function(){if(z.parentNode)z.parentNode.removeChild(z)});d.body.appendChild(z);
});
w.addEventListener('resize',function(){go(idx,true)});
/* price of the selected pack instead of "From" */
function amt(n){return '<span class="woocommerce-Price-amount amount"><bdi><span class="woocommerce-Price-currencySymbol">\u20b9</span>'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')+'</bdi></span>'}
var lastP=null;
function price(force){
if(!C.P)return;
var p=d.querySelector('.content-column .inner-column p.price')||d.querySelector('.summary p.price');
var ps=form.querySelector('[name=attribute_pack]');
if(!p||!ps)return;
var key=ps.value;if(!C.P[key]){for(var x in C.P){if(C.P.hasOwnProperty(x)){key=x;break}}}
if(!force){if(key===lastP)return}
lastP=key;var pr=C.P[key],ready=!!d.querySelector('.dd-title');
p.innerHTML='<del aria-hidden="true">'+amt(pr[1])+'</del> <ins>'+amt(pr[0])+'</ins>'+(ready?'<span class="dd-off">'+Math.round((pr[1]-pr[0])/pr[1]*100)+'% OFF</span>':'');
}
function tidy(){
price(true);
if((w.innerWidth||0)<992){var col=d.querySelector('.content-column .inner-column');if(col){var tx=col.querySelector(':scope > .text'),op=col.querySelector(':scope > .other-options');if(tx){if(op){if(tx.compareDocumentPosition(op)===4){col.insertBefore(tx,op.nextSibling)}}}}}
}
build();price(false);
setInterval(function(){build();price(false)},250);
function late(){setTimeout(tidy,200);setTimeout(function(){price(true)},900)}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',late);else late();
})();
