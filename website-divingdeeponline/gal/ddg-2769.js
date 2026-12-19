(function(){var C={"pre":{"1":"dd-pp-","2":"dd-pk2-","3":"dd-pk3-"},"S":{"a":"dd-gal-nw-a1,dd-gal-nw-a2,dd-gal-nw-a3,dd-gal-nw-a4","b":"dd-gal-nw-b1,dd-gal-nw-b2,dd-gal-nw-b3,dd-gal-nw-b4","c":"dd-gal-nw-c1,dd-gal-nw-c2,dd-gal-nw-c3,dd-gal-nw-c4","d":"dd-gal-nw-d1,dd-gal-nw-d2,dd-gal-nw-d3,dd-gal-nw-d4","e":"dd-gal-nw-e1,dd-gal-nw-e2,dd-gal-nw-e3,dd-gal-nw-e4,dd-gal-nw-e5","k1":"dd-gal-nw1-black-1,dd-gal-nw-a2,dd-gal-nw1-black-3,dd-gal-nw1-black-4,dd-gal-nw1-black-5","m1":"dd-gal-nw-e2,dd-gal-nw1-maroon-2,dd-gal-nw1-maroon-3,dd-gal-nw-e4,dd-gal-nw1-black-5"},"L":{"a":"Red + Pink|Red + Grey|Black + Red|Black + Maroon|Black + Pink|Black + Grey|Black + Green|Black + Blue|Blue + Maroon + Grey|Black + Red + Grey|Black + Maroon + Red|Black + Maroon + Grey|Black + Blue + Red|Black + Blue + Maroon|Black + Blue + Grey|Blue + Maroon + Red|Grey|Red","c":"Red + Green|Grey + Green|Red + Grey + Green|Maroon + Grey + Green|Maroon + Green + Pink|Green + Red + Maroon|Blue + Maroon + Green|Blue + Grey + Green|Black + Red + Green|Black + Pink + Green|Black + Maroon + Green|Black + Grey + Green|Black + Blue + Green|Blue + Red + Green|Green","d":"Pink + Green|Grey + Pink|Red + Pink + Green|Red + Grey + Pink|Pink + Red + Maroon|Maroon + Grey + Pink|Grey + Pink + Green|Blue + Grey + Pink|Black + Red + Pink|Black + Maroon + Pink|Black + Grey + Pink|Black + Blue + Pink|Blue + Red + Pink|Blue + Maroon + Pink|Pink","e":"Maroon + Red|Maroon + Pink|Maroon + Green|Grey + Red + Maroon","b":"Blue + Red|Blue + Pink|Blue + Maroon|Blue + Grey|Blue + Green|Blue + Green + Pink|Blue + Red + Grey|Blue","k1":"Black","m1":"Maroon"},"P":{"Pack of 1":[299,599],"Pack of 2":[499,1198],"Pack of 3":[699,1797]}};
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
