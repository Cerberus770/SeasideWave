function toggleAdminSidebar() { const sidebar = document.getElementById('sidebar'); const burger = document.getElementById('mobBurger'); const overlay = document.getElementById('sidebarOverlay'); sidebar.classList.toggle('open'); burger.classList.toggle('open'); overlay.classList.toggle('show'); document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : ''; }
              function closeAdminSidebar() { const sidebar = document.getElementById('sidebar'); const burger = document.getElementById('mobBurger'); const overlay = document.getElementById('sidebarOverlay'); sidebar.classList.remove('open'); burger.classList.remove('open'); overlay.classList.remove('show'); document.body.style.overflow = ''; }
// Auto-close sidebar on nav item click (mobile)
document.addEventListener('DOMContentLoaded', function() {  document.querySelectorAll('.nav-item').forEach(function(item) {    item.addEventListener('click', function() {      if (window.innerWidth <= 900) closeAdminSidebar();    }
);
            }
);  // Wrap tables for horizontal scroll on mobile  document.querySelectorAll('.bookings-table, .guest-list-table').forEach(function(table) {    if (!table.parentElement.classList.contains('table-wrap')) {      const wrap = document.createElement('div');      wrap.className = 'table-wrap';      table.parentNode.insertBefore(wrap, table);      wrap.appendChild(table);    }
          }
);
        }
);// ═══════════════════════════════════════// POS SYSTEM// ═══════════════════════════════════════
const POS_PRODUCTS = [  // Day Entrance  {id:'de01',name:'Day Entrance',emoji:'🎟️',price:80,category:'Entrance',stock:999,isEntrance:true}
,  // Activities (from Booking Page)  {id:'a01',name:'Snorkeling',emoji:'🤿',price:200,category:'Activities',stock:10}
, { id: 'a02', name: 'Paddleboarding', emoji: '🏄', price: 200, category: 'Activities', stock: 6 }
,]; let posCart = []; let posPayMethod = 'Cash'; let posTransactions = []; let posActiveCat = 'All'; let posSearchQuery = ''; let posCurrentReceiptTx = null; function initPOS() { renderPosCategories(); renderPosProducts(); updatePosStats(); }
        function renderPosCategories() {
          const cats = ['All', ...new Set(POS_PRODUCTS.map(p => p.category))]; const container = document.getElementById('posCategories'); container.innerHTML = cats.map(c => `    <button class="pos-cat-btn${c === posActiveCat ? ' active' : ''}
" onclick="setPosCategory('${c}
')">${c}
</button>  `).join('');
        }
        function setPosCategory(cat) { posActiveCat = cat; renderPosCategories(); renderPosProducts(); }
        function filterPosProducts(q) { posSearchQuery = q.toLowerCase(); renderPosProducts(); }
        function renderPosProducts() {
          const grid = document.getElementById('posProductsGrid'); const filtered = POS_PRODUCTS.filter(p => { const catMatch = posActiveCat === 'All' || p.category === posActiveCat; const searchMatch = p.name.toLowerCase().includes(posSearchQuery); return catMatch && searchMatch; }
          ); if (!filtered.length) {
            grid.innerHTML = `
<div style="grid-column:1/-1;text-align:center;padding:30px;color:var(--text-light)">No products found.
</div>';    return;  }
  grid.innerHTML = filtered.map(p=>{    if(p.isEntrance){      return `
              < div class="pos-product-card" style = "grid-column:1/-1;display:flex;align-items:center;gap:18px;padding:18px 22px;background:linear-gradient(135deg,#d0edf8,#b8e0f0);border:2px solid var(--ocean);text-align:left;cursor:default" >          
<div style="font-size:2.8rem">${p.emoji}

</div>          
<div style="flex:1">            
<div class="pos-product-name" style="font-size:1rem;margin-bottom:2px">${p.name}

</div>            
<div class="pos-product-price">₱${p.price.toLocaleString()}
 per person
</div>          
</div>          
<div style="display:flex;align-items:center;gap:10px">            <label style="font-size:0.78rem;font-weight:700;color:var(--ocean-dark);letter-spacing:0.06em;text-transform:uppercase;">Persons:</label>            <input type="number" id="entranceCount" min="1" value="1" style="width:70px;padding:8px 10px;border:1.5px solid rgba(91,191,223,0.5);border-radius:8px;font-family:'Jost',sans-serif;font-size:1rem;font-weight:700;color:var(--ocean-dark);background:white;outline:none;text-align:center;" oninput="this.value=Math.max(1,parseInt(this.value)||1)"/>            <button onclick="addEntranceToCart()" style="background:linear-gradient(135deg,var(--ocean),var(--ocean-dark));color:white;border:none;padding:9px 18px;border-radius:8px;font-family:'Jost',sans-serif;font-size:0.82rem;font-weight:700;cursor:pointer;letter-spacing:0.06em;text-transform:uppercase;white-space:nowrap">+ Add</button>          
</div>        
</div > `;    }
    const unitLabel = p.unit ? `
              < div style = "font-size:0.68rem;color:var(--text-light);margin-top:1px" > ${ p.unit }

</div > ` : '';    const stockDisplay = `
              < div class="pos-product-stock" > ${
              p.stock > 0 ? `${p.stock}
 in stock`: 'Out of stock'
            }

</div > `;    return `
              < div class="pos-product-card${p.stock===0?' out-of-stock':''}
            " onclick="addToCart('${p.id}
')">        
              < div class= "pos-product-emoji" > ${ p.emoji }

</div >        
<div class="pos-product-name">${p.name}

</div>        
<div class="pos-product-price">₱${p.price.toLocaleString()}

</div>        ${ unitLabel }
        ${ stockDisplay }
      
</div > `;  }
).join('');}
function addEntranceToCart(){  const count = parseInt(document.getElementById('entranceCount').value)||1;  const product = POS_PRODUCTS.find(p=>p.id==='de01');  if(!product) return;  const existing = posCart.find(i=>i.id==='de01');  if(existing){    existing.qty += count;  }
 else {    posCart.push({...product, qty:count}
);  }
  renderCart();}
function addToCart(productId){  const product = POS_PRODUCTS.find(p=>p.id===productId);  if(!product||product.stock===0) return;  const existing = posCart.find(i=>i.id===productId);  if(existing){    if(existing.qty >= product.stock){ alert('Not enough stock!'); return; }
    existing.qty++;  }
 else {    posCart.push({...product, qty:1}
);  }
  renderCart();}
function changeQty(productId, delta){  const item = posCart.find(i=>i.id===productId);  if(!item) return;  item.qty += delta;  if(item.qty <= 0) posCart = posCart.filter(i=>i.id!==productId);  renderCart();}
function renderCart(){  const container = document.getElementById('posCartItems');  const summary = document.getElementById('posCartSummary');  const countEl = document.getElementById('posCartCount');  const totalItems = posCart.reduce((s,i)=>s+i.qty,0);  countEl.textContent = `${ totalItems }
 item${ totalItems!== 1 ? 's' : ''}
          `;  if(posCart.length===0){    container.innerHTML='
<div class="pos-cart-empty">
<div class="pos-cart-empty-icon">🛍️
</div>
<div>No items added yet.<br>Click a product to add.
</div>
</div>';    summary.style.display='none';  }
 else {    container.innerHTML = posCart.map(item=>`
            < div class="pos-cart-item" >        
<div class="pos-cart-item-emoji">${item.emoji}

</div>        
<div class="pos-cart-item-info">          
<div class="pos-cart-item-name">${item.name}

</div>          
<div class="pos-cart-item-price">${item.isEntrance ? `₱${item.price.toLocaleString()}
 / person` : `₱${item.price.toLocaleString()}
${item.unit?' '+item.unit:''}
`}

</div>        
</div>        
<div class="pos-cart-qty">          <button class="pos-qty-btn" onclick="changeQty('${item.id}
',-1)">−</button>          <span class="pos-qty-val">${item.qty}
</span>          <button class="pos-qty-btn" onclick="changeQty('${item.id}
',1)">+</button>        
</div>        
<div class="pos-cart-item-total">₱${(item.price*item.qty).toLocaleString()}

</div>      
</div > `).join('');    summary.style.display='block';  }
  recalcCart();}
function recalcCart(){  const subtotal = posCart.reduce((s,i)=>s+(i.price*i.qty),0);  const discountInput = parseFloat(document.getElementById('posDiscountInput').value)||0;  const discount = Math.min(discountInput, subtotal);  const total = subtotal - discount;  document.getElementById('posSubtotal').textContent = '₱'+subtotal.toLocaleString();  document.getElementById('posDiscountAmt').textContent = '-₱'+discount.toLocaleString();  document.getElementById('posTotal').textContent = '₱'+total.toLocaleString();  const btn = document.getElementById('posChargeBtn');  btn.textContent = posCart.length===0 ? 'Charge ₱0.00' : `Charge ₱${
            total.toLocaleString('en-PH', { minimumFractionDigits: 2 }
            )
          }
          `;  btn.disabled = posCart.length===0;}
function selectPayMethod(el, method){  posPayMethod = method;  document.querySelectorAll('.pos-pay-method').forEach(m=>m.classList.remove('selected'));  el.classList.add('selected');}
function clearCart(){  if(posCart.length===0) return;  if(!confirm('Clear all items from cart?')) return;  posCart = [];  document.getElementById('posDiscountInput').value='';  renderCart();}
function processPayment(){  if(posCart.length===0) return;  const subtotal = posCart.reduce((s,i)=>s+(i.price*i.qty),0);  const discountInput = parseFloat(document.getElementById('posDiscountInput').value)||0;  const discount = Math.min(discountInput, subtotal);  const total = subtotal - discount;  // Deduct stock  posCart.forEach(item=>{    const product = POS_PRODUCTS.find(p=>p.id===item.id);    if(product) product.stock -= item.qty;  }
);  const txId = 'POS-'+Date.now().toString().slice(-6);  const now = new Date();  const tx = {    id: txId,    items: posCart.map(i=>({...i}
)),    subtotal, discount, total,    payMethod: posPayMethod,    cashier: document.getElementById('userName').textContent||'Admin',    timestamp: now  }
;  posTransactions.unshift(tx);  posCurrentReceiptTx = tx;  // Reset cart  posCart = [];  document.getElementById('posDiscountInput').value='';  renderCart();  renderPosProducts(); // refresh stock display  updatePosStats();  renderPosTransactions();  showReceipt(tx);  // Update analytics if available  if(typeof updateAnalytics === 'function') updateAnalytics();}
function showReceipt(tx){  const pad = n=>String(n).padStart(2,'0');  const dt = tx.timestamp;  const dateStr = `${ pad(dt.getMonth() + 1) }
/${pad(dt.getDate())}
            / ${ dt.getFullYear() }
 ${ pad(dt.getHours()) }
:${ pad(dt.getMinutes()) }
          `;  document.getElementById('rcptNo').textContent = tx.id;  document.getElementById('rcptDate').textContent = dateStr;  document.getElementById('rcptCashier').textContent = tx.cashier;  document.getElementById('rcptPayMethod').textContent = tx.payMethod;  document.getElementById('rcptItems').innerHTML = tx.items.map(i=>`
            < div class="receipt-item" >      
<div class="receipt-item-left">        
<div class="receipt-item-name">${i.emoji}
 ${i.name}

</div>        
<div class="receipt-item-qty">${i.isEntrance ? `${i.qty}
 person${i.qty!==1?'s':''}
 @ ₱${i.price.toLocaleString()}
` : `x${i.qty}
 @ ₱${i.price.toLocaleString()}
${i.unit?' '+i.unit:''}
`}

</div>      
</div>      
<div class="receipt-item-amount">₱${(i.price*i.qty).toLocaleString()}

</div>    
</div > `).join('');  document.getElementById('rcptSubtotal').textContent = '₱'+tx.subtotal.toLocaleString();  document.getElementById('rcptDiscount').textContent = '-₱'+tx.discount.toLocaleString();  document.getElementById('rcptTotal').textContent = '₱'+tx.total.toLocaleString();  document.getElementById('receiptOverlay').classList.add('show');}
function closeReceipt(){  document.getElementById('receiptOverlay').classList.remove('show');}
function updatePosStats(){  const todayTxs = posTransactions;  const todaySales = todayTxs.reduce((s,t)=>s+t.total,0);  const todayItems = todayTxs.reduce((s,t)=>s+t.items.reduce((si,i)=>si+i.qty,0),0);  const avgOrder = todayTxs.length ? Math.round(todaySales/todayTxs.length) : 0;  document.getElementById('posTodaySales').textContent = '₱'+todaySales.toLocaleString();  document.getElementById('posTodayCount').textContent = todayTxs.length+' transaction'+(todayTxs.length!==1?'s':'');  document.getElementById('posTodayItems').textContent = todayItems;  document.getElementById('posAvgOrder').textContent = '₱'+avgOrder.toLocaleString();}
function renderPosTransactions(){  const container = document.getElementById('posTransactionsList');  if(posTransactions.length===0){    container.innerHTML='
<div class="empty-state">
<div class="empty-state-icon">🧾
</div>
<div class="empty-state-text">No transactions yet today.
</div>
</div>';    return;  }
  const pad=n=>String(n).padStart(2,'0');  container.innerHTML=`
            < div class="table-wrap" > <table class="pos-tx-table">      <thead><tr><th>Ref</th><th>Items</th><th>Subtotal</th><th>Discount</th><th>Total</th><th>Method</th><th>Time</th><th>Actions</th></tr></thead>      <tbody>${posTransactions.map(tx => {
              const dt = tx.timestamp; const time = `${pad(dt.getHours())}
:${pad(dt.getMinutes())}
`; const itemSummary = tx.items.map(i => `${i.emoji}
×${i.qty}
`).join(' '); return `<tr>          <td><span style="font-family:'Courier New',monospace;font-weight:700;color:var(--ocean-dark)">${tx.id}
</span></td>          <td style="font-size:0.82rem">${itemSummary}
</td>          <td>₱${tx.subtotal.toLocaleString()}
</td>          <td style="color:var(--danger)">${tx.discount > 0 ? '-₱' + tx.discount.toLocaleString() : '—'}
</td>          <td style="font-weight:700;color:var(--ocean-dark)">₱${tx.total.toLocaleString()}
</td>          <td>${tx.payMethod}
</td>          <td>${time}
</td>          <td><button class="action-btn view" onclick="showReceipt(posTransactions.find(t=>t.id==='${tx.id}
'))">🧾 Receipt</button></td>        </tr>`;
            }
            ).join('')}
            </tbody>    </table>    
</div > `;}
function exportPosTransactions(){  if(!posTransactions.length){alert('No transactions to export.');return;}
  const rows=[['Ref','Items','Subtotal','Discount','Total','Method','Time']];  const pad=n=>String(n).padStart(2,'0');  posTransactions.forEach(tx=>{    const dt=tx.timestamp;    rows.push([tx.id,tx.items.map(i=>`${ i.name }
x${ i.qty }
          `).join('; '),'₱'+tx.subtotal,'₱'+tx.discount,'₱'+tx.total,tx.payMethod,`${ pad(dt.getHours()) }
:${ pad(dt.getMinutes()) }
`]);  }
);  const csv=rows.map(r=>r.join(',')).join('\n');  const a=document.createElement('a');  a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv);  a.download='pos_transactions_'+new Date().toISOString().split('T')[0]+'.csv';  a.click();}
function showPosTab(tab){  document.getElementById('posCashierTab').style.display = tab==='cashier'?'block':'none';  document.getElementById('posHistoryTab').style.display = tab==='history'?'block':'none';  document.getElementById('posTabCashier').style.background = tab==='cashier'?'var(--sky)':'';  document.getElementById('posTabCashier').style.borderColor = tab==='cashier'?'var(--ocean)':'';  document.getElementById('posTabHistory').style.background = tab==='history'?'var(--sky)':'';  document.getElementById('posTabHistory').style.borderColor = tab==='history'?'var(--ocean)':'';  if(tab==='history') renderPosTransactions();}

  