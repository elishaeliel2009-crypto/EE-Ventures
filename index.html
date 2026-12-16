<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>EE Ventures | Shop</title>
<style>
body{font-family:Arial;margin:0;background:#f6f6f6;color:#111}
header{background:#0d4a2e;color:#fff;padding:16px;text-align:center;position:sticky;top:0;z-index:10}
header h1{margin:0} header p{margin:4px 0 0;opacity:.9}
.tabs{display:flex;gap:8px;padding:12px;overflow:auto;background:#fff;position:sticky;top:78px;z-index:9}
.tabs button{border:1px solid #0d4a2e;background:#fff;padding:10px 14px;border-radius:20px;font-weight:700;white-space:nowrap}
.tabs button.active{background:#0d4a2e;color:#fff}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px}
.card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.card img{width:100%;height:150px;object-fit:cover;background:#eee}
.card .p{padding:12px}.price{color:#0d4a2e;font-weight:800;font-size:18px}
.stock{font-size:12px;font-weight:700}.in{color:green}.out{color:red}
select,input{width:100%;padding:10px;margin:6px 0;border:1px solid #ddd;border-radius:10px}
.btn{background:#25D366;border:0;padding:12px;border-radius:12px;font-weight:800;width:100%;margin-top:6px}
.btn2{background:#ffcc29;border:0;padding:12px;border-radius:12px;font-weight:800;width:100%}
#aiBtn{position:fixed;bottom:20px;right:20px;width:60px;height:60px;border-radius:50%;background:#0d4a2e;color:#fff;font-size:28px;border:0;z-index:99}
#aiBox{display:none;position:fixed;bottom:90px;right:12px;left:12px;max-width:400px;margin-left:auto;background:#fff;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.25);overflow:hidden;z-index:99}
#aiMsgs{height:280px;overflow:auto;padding:12px;font-size:14px}
.msg{background:#f0f5f0;padding:10px;border-radius:10px;margin:6px 0}
.msg.me{background:#0d4a2e;color:#fff;margin-left:20%}
</style></head>
<body>
<header><h1>EE VENTURES</h1><p>Agri • Fashion • Books • Movies</p></header>
<div class="tabs" id="tabs"></div>
<div class="grid" id="grid"></div>
<button id="aiBtn">🤖</button>
<div id="aiBox">
<div style="background:#0d4a2e;color:#fff;padding:12px;font-weight:800">EE AI Assistant • Ask price / stock</div>
<div id="aiMsgs"><div class="msg">Hello! Ask me e.g. "Price of eggs?" or "Do you have red dress size M?"</div></div>
<div style="display:flex;border-top:1px solid #eee"><input id="aiIn" placeholder="Ask anything..."><button id="aiSend" style="background:#ffcc29;border:0;padding:0 16px;font-weight:800">Send</button></div>
</div>
<script src="firebase-config.js"></script>
<script>
// DEFAULT PRODUCTS - Admin will overwrite these
let PRODUCTS = JSON.parse(localStorage.getItem('ee_products')||'null') || [
{id:1,cat:'Agri',name:'Eggs - Tray',price:35000,stock:'IN',img:'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600',sizes:['Tray'],colors:['Brown']},
{id:2,cat:'Agri',name:'BSF Larvae 1kg',price:15000,stock:'IN',img:'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600',sizes:['1kg','5kg'],colors:['Natural']},
{id:3,cat:'Fashion',name:'Ladies Dress - Red',price:40000,stock:'IN',img:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',sizes:['S','M','L','XL'],colors:['Red','Black','Blue']},
{id:4,cat:'Fashion',name:'Leather Bag',price:65000,stock:'IN',img:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600',sizes:['One Size'],colors:['Brown','Black']},
{id:5,cat:'Books',name:'EE Farming Book',price:20000,stock:'IN',img:'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',sizes:['PDF'],colors:['-'],link:'https://drive.google.com'},
{id:6,cat:'Movies',name:'EE Vencast - Ep 1',price:10000,stock:'IN',img:'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600',sizes:['HD'],colors:['-'],link:'https://drive.google.com'}
];
let CAT='All';
const cats=['All','Agri','Fashion','Books','Movies'];
function renderTabs(){
 document.getElementById('tabs').innerHTML=cats.map(c=>`<button class="${c===CAT?'active':''}" onclick="setCat('${c}')">${c}</button>`).join('');
}
function setCat(c){CAT=c;renderTabs();render();}
function render(){
 let list=PRODUCTS.filter(p=>CAT==='All'||p.cat===CAT);
 document.getElementById('grid').innerHTML=list.map(p=>`
 <div class="card"><img src="${p.img}">
 <div class="p"><b>${p.name}</b><div class="price">UGX ${p.price.toLocaleString()}</div>
 <div class="stock ${p.stock==='IN'?'in':'out'}">${p.stock==='IN'?'● IN STOCK':'● OUT OF STOCK'}</div>
 <label>Size</label><select id="s${p.id}">${p.sizes.map(s=>`<option>${s}</option>`).join('')}</select>
 <label>Colour</label><select id="c${p.id}">${p.colors.map(s=>`<option>${s}</option>`).join('')}</select>
 <label>Qty</label><input id="q${p.id}" type="number" value="1" min="1">
 <button class="btn" onclick="order(${p.id})">Order on WhatsApp</button>
 ${p.link?`<a href="${p.link}" target="_blank"><button class="btn2">View / Download</button></a>`:''}
 </div></div>`).join('')||'<p style="padding:20px">No products yet. Check back soon.</p>';
}
function order(id){
 let p=PRODUCTS.find(x=>x.id===id);
 if(p.stock!=='IN'){alert('Sorry, this is OUT OF STOCK');return;}
 let size=document.getElementById('s'+id).value, col=document.getElementById('c'+id).value, qty=document.getElementById('q'+id).value;
 let total=p.price*qty;
 let msg=`Hello EE Ventures, I want to order:%0A%0AProduct: ${p.name}%0ASize: ${size}%0AColour: ${col}%0AQty: ${qty}%0ATotal: UGX ${total.toLocaleString()}%0A%0AMy Name: %0AMy Location: `;
 window.open(`https://wa.me/256789698042?text=${msg}`,'_blank');
}
// AI
document.getElementById('aiBtn').onclick=()=>{let b=document.getElementById('aiBox');b.style.display=b.style.display==='block'?'none':'block';}
function aiReply(q){
 let low=q.toLowerCase();
 let found=PRODUCTS.find(p=>low.includes(p.name.toLowerCase().split(' ')[0])||low.includes(p.name.toLowerCase()));
 let el=document.getElementById('aiMsgs');
 let div=document.createElement('div');div.className='msg';div.textContent=q;div.classList.add('me');el.appendChild(div);
 let ans='';
 if(found){ ans = found.stock==='IN' ? `Yes! ${found.name} is IN STOCK. Price: UGX ${found.price.toLocaleString()}. Sizes: ${found.sizes.join(', ')}. Colours: ${found.colors.join(', ')}. Want to order? Tap Order on WhatsApp on its card.` : `Sorry, ${found.name} is OUT OF STOCK now. Send us WhatsApp and we will notify you when back.`; }
 else if(low.includes('price')||low.includes('how much')) ans='Tell me product name e.g. "Price of eggs?" or "Price of dress?" and I will tell you.';
 else if(low.includes('bsf')) ans='BSF Larvae 1kg is UGX 15,000. It grows in 14 days from market waste. Want Starter Kit?';
 else if(low.includes('egg')) ans='Eggs Tray is UGX 35,000. Delivery in Kampala available.';
 else ans='I know Agri, Fashion, Books and Movies prices and stock. Ask e.g. "Do you have red dress size M?"';
 let a=document.createElement('div');a.className='msg';a.textContent=ans;el.appendChild(a);el.scrollTop=9999;
}
document.getElementById('aiSend').onclick=()=>{let i=document.getElementById('aiIn');if(!i.value.trim())return;aiReply(i.value);i.value='';}
renderTabs();render();
</script></body></html>