// roundRect polyfill for older browsersif(!CanvasRenderingContext2D.prototype.roundRect){  CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){    r=Math.min(r,h/2,w/2);    this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.arcTo(x+w,y,x+w,y+r,r);    this.lineTo(x+w,y+h-r);this.arcTo(x+w,y+h,x+w-r,y+h,r);    this.lineTo(x+r,y+h);this.arcTo(x,y+h,x,y+h-r,r);    this.lineTo(x,y+r);this.arcTo(x,y,x+r,y,r);this.closePath();    return this;  }
    ;}
// Sample booking data — rich mock reservations across 2026 (current) + 2025 historyconst BOOKINGS=[  // ══════════════════════════════════════  // ── APRIL 2026 (current month) ──  // ══════════════════════════════════════  // Week 1 – Apr 1–6  {id:'SSV-26A001',guest:'Maria Santos',email:'maria.santos@email.com',phone:'+63 917 123 4567',venue:'room-a',venueName:'Ocean Breeze Suite',venueIcon:'🛏️',checkIn:'2026-04-01',checkOut:'2026-04-03',guests:18,amount:28050,paymentMethod:'GCash',paymentType:'Full',status:'checked-in',bookingDate:'2026-03-10',activities:['Snorkeling','Paddleboarding'],specialReq:'Early check-in',paymentProof:null}
, { id: 'SSV-26A002', guest: 'James Tiu', email: 'james.tiu@email.com', phone: '+63 918 234 5678', venue: 'canopy', venueName: 'Seaside Canopy', venueIcon: '⛺', checkIn: '2026-04-04', checkOut: '2026-04-05', guests: 50, amount: 27500, paymentMethod: 'GCash', paymentType: 'Deposit', status: 'confirmed', bookingDate: '2026-03-12', activities: ['None'], specialReq: 'Sound system needed', paymentProof: null }
, { id: 'SSV-26A003', guest: 'Ana Reyes', email: 'ana.reyes@email.com', phone: '+63 919 345 6789', venue: 'room-b', venueName: 'Coral Cove Room', venueIcon: '🏡', checkIn: '2026-04-03', checkOut: '2026-04-06', guests: 16, amount: 25740, paymentMethod: 'BDO Transfer', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-03-15', activities: ['Paddleboarding'], specialReq: 'Vegetarian meals', paymentProof: null }
,  // Week 2 – Apr 7–13  {id:'SSV-26A005',guest:'Christine Go',email:'christine.go@email.com',phone:'+63 922 678 9012',venue:'room-a',venueName:'Ocean Breeze Suite',venueIcon:'🛏️',checkIn:'2026-04-07',checkOut:'2026-04-10',guests:20,amount:31200,paymentMethod:'Cash',paymentType:'Full',status:'confirmed',bookingDate:'2026-03-20',activities:['Snorkeling','Kayaking'],specialReq:'Birthday decorations',paymentProof:null}
, { id: 'SSV-26A006', guest: 'Roberto Lim', email: 'roberto.lim@email.com', phone: '+63 923 789 0123', venue: 'canopy', venueName: 'Seaside Canopy', venueIcon: '⛺', checkIn: '2026-04-09', checkOut: '2026-04-10', guests: 65, amount: 27500, paymentMethod: 'GCash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-03-22', activities: ['None'], specialReq: 'Projector & screen', paymentProof: null }
, { id: 'SSV-26A007', guest: 'Lucia Fernandez', email: 'lucia.f@email.com', phone: '+63 924 890 1234', venue: 'room-b', venueName: 'Coral Cove Room', venueIcon: '🏡', checkIn: '2026-04-11', checkOut: '2026-04-13', guests: 15, amount: 22400, paymentMethod: 'BDO Transfer', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-03-25', activities: ['Paddleboarding'], specialReq: 'Gluten-free meals', paymentProof: null }
,  // Week 3 – Apr 14–20  {id:'SSV-26A009',guest:'Juan dela Cruz',email:'juan@email.com',phone:'+63 920 456 7890',venue:'room-a',venueName:'Ocean Breeze Suite',venueIcon:'🛏️',checkIn:'2026-04-14',checkOut:'2026-04-17',guests:22,amount:34200,paymentMethod:'Cash',paymentType:'Full',status:'confirmed',bookingDate:'2026-03-30',activities:['Snorkeling'],specialReq:'Late checkout',paymentProof:null}
, { id: 'SSV-26A010', guest: 'Sofia Ramos', email: 'sofia.ramos@email.com', phone: '+63 926 012 3456', venue: 'canopy', venueName: 'Seaside Canopy', venueIcon: '⛺', checkIn: '2026-04-15', checkOut: '2026-04-16', guests: 75, amount: 27500, paymentMethod: 'BDO Transfer', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-01', activities: ['None'], specialReq: 'Debut event setup', paymentProof: null }
, { id: 'SSV-26A011', guest: 'Edwin Tan', email: 'edwin.tan@email.com', phone: '+63 927 123 4567', venue: 'room-b', venueName: 'Coral Cove Room', venueIcon: '🏡', checkIn: '2026-04-17', checkOut: '2026-04-20', guests: 14, amount: 24600, paymentMethod: 'GCash', paymentType: 'Deposit', status: 'confirmed', bookingDate: '2026-04-02', activities: ['Snorkeling', 'Paddleboarding'], specialReq: 'None', paymentProof: null }
, { id: 'SSV-26A012', guest: 'Pamela Torres', email: 'pamela.t@email.com', phone: '+63 928 321 0987', venue: 'room-a', venueName: 'Ocean Breeze Suite', venueIcon: '🛏️', checkIn: '2026-04-18', checkOut: '2026-04-21', guests: 17, amount: 26350, paymentMethod: 'GCash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-03', activities: ['Kayaking'], specialReq: 'Anniversary setup', paymentProof: null }
,  // Week 4 – Apr 21–30  {id:'SSV-26A014',guest:'Carla Soriano',email:'carla.s@email.com',phone:'+63 930 456 7890',venue:'canopy',venueName:'Seaside Canopy',venueIcon:'⛺',checkIn:'2026-04-22',checkOut:'2026-04-23',guests:55,amount:27500,paymentMethod:'GCash',paymentType:'Full',status:'confirmed',bookingDate:'2026-04-05',activities:['None'],specialReq:'Company outing',paymentProof:null}
, { id: 'SSV-26A015', guest: 'Noel Cruz', email: 'noel.cruz@email.com', phone: '+63 931 567 8901', venue: 'room-b', venueName: 'Coral Cove Room', venueIcon: '🏡', checkIn: '2026-04-23', checkOut: '2026-04-26', guests: 12, amount: 19200, paymentMethod: 'BDO Transfer', paymentType: 'Deposit', status: 'confirmed', bookingDate: '2026-04-07', activities: ['Paddleboarding'], specialReq: 'None', paymentProof: null }
, { id: 'SSV-26A016', guest: 'Patricia Ong', email: 'patricia.ong@email.com', phone: '+63 928 234 5678', venue: 'room-a', venueName: 'Ocean Breeze Suite', venueIcon: '🛏️', checkIn: '2026-04-25', checkOut: '2026-04-28', guests: 19, amount: 29400, paymentMethod: 'GCash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-08', activities: ['Snorkeling'], specialReq: 'Early check-in', paymentProof: null }
, { id: 'SSV-26A017', guest: 'Ruel Dizon', email: 'ruel.d@email.com', phone: '+63 933 789 0123', venue: 'canopy', venueName: 'Seaside Canopy', venueIcon: '⛺', checkIn: '2026-04-26', checkOut: '2026-04-27', guests: 80, amount: 27500, paymentMethod: 'Cash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-09', activities: ['None'], specialReq: '50th birthday party', paymentProof: null }
, { id: 'SSV-26A018', guest: 'Theresa Aquino', email: 'theresa.a@email.com', phone: '+63 934 890 1234', venue: 'room-b', venueName: 'Coral Cove Room', venueIcon: '🏡', checkIn: '2026-04-28', checkOut: '2026-04-30', guests: 13, amount: 20800, paymentMethod: 'GCash', paymentType: 'Deposit', status: 'pending', bookingDate: '2026-04-10', activities: ['Kayaking'], specialReq: 'None', paymentProof: null }
,  // ══════════════════════════════════════  // ── MAY 2026 (upcoming) ──  // ══════════════════════════════════════  {id:'SSV-26B001',guest:'Jasmine Pascual',email:'jasmine.p@email.com',phone:'+63 932 678 9012',venue:'room-a',venueName:'Ocean Breeze Suite',venueIcon:'🛏️',checkIn:'2026-05-02',checkOut:'2026-05-05',guests:20,amount:31200,paymentMethod:'GCash',paymentType:'Full',status:'confirmed',bookingDate:'2026-04-05',activities:['Snorkeling','Paddleboarding'],specialReq:'Early check-in',paymentProof:null}
, { id: 'SSV-26B002', guest: 'Kenneth Flores', email: 'kenneth.f@email.com', phone: '+63 937 123 4567', venue: 'canopy', venueName: 'Seaside Canopy', venueIcon: '⛺', checkIn: '2026-05-03', checkOut: '2026-05-04', guests: 70, amount: 27500, paymentMethod: 'Cash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-06', activities: ['None'], specialReq: 'Graduation party', paymentProof: null }
, { id: 'SSV-26B003', guest: 'Vivian Navarro', email: 'vivian.n@email.com', phone: '+63 936 012 3456', venue: 'room-b', venueName: 'Coral Cove Room', venueIcon: '🏡', checkIn: '2026-05-07', checkOut: '2026-05-10', guests: 15, amount: 24000, paymentMethod: 'GCash', paymentType: 'Deposit', status: 'confirmed', bookingDate: '2026-04-08', activities: ['Kayaking'], specialReq: 'None', paymentProof: null }
, { id: 'SSV-26B004', guest: 'Alma Castro', email: 'alma.c@email.com', phone: '+63 938 234 5678', venue: 'room-a', venueName: 'Ocean Breeze Suite', venueIcon: '🛏️', checkIn: '2026-05-09', checkOut: '2026-05-12', guests: 18, amount: 27900, paymentMethod: 'BDO Transfer', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-10', activities: ['Snorkeling'], specialReq: 'None', paymentProof: null }
, { id: 'SSV-26B005', guest: 'Ronaldo Bautista', email: 'ronaldo.b@email.com', phone: '+63 939 345 6789', venue: 'canopy', venueName: 'Seaside Canopy', venueIcon: '⛺', checkIn: '2026-05-10', checkOut: '2026-05-11', guests: 60, amount: 27500, paymentMethod: 'GCash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-12', activities: ['None'], specialReq: 'Corporate teambuilding', paymentProof: null }
, { id: 'SSV-26B007', guest: 'Luis Garcia', email: 'luis.g@email.com', phone: '+63 941 567 8901', venue: 'room-a', venueName: 'Ocean Breeze Suite', venueIcon: '🛏️', checkIn: '2026-05-16', checkOut: '2026-05-19', guests: 21, amount: 32550, paymentMethod: 'GCash', paymentType: 'Deposit', status: 'confirmed', bookingDate: '2026-04-15', activities: ['Snorkeling', 'Kayaking'], specialReq: 'Family reunion', paymentProof: null }
, { id: 'SSV-26B008', guest: 'Elena Cruz', email: 'elena.c@email.com', phone: '+63 942 678 9012', venue: 'room-b', venueName: 'Coral Cove Room', venueIcon: '🏡', checkIn: '2026-05-17', checkOut: '2026-05-20', guests: 16, amount: 25600, paymentMethod: 'BDO Transfer', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-16', activities: ['Paddleboarding'], specialReq: 'None', paymentProof: null }
, { id: 'SSV-26B009', guest: 'Marcus Tan', email: 'marcus.t@email.com', phone: '+63 943 789 0123', venue: 'canopy', venueName: 'Seaside Canopy', venueIcon: '⛺', checkIn: '2026-05-23', checkOut: '2026-05-24', guests: 85, amount: 27500, paymentMethod: 'Cash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-18', activities: ['None'], specialReq: 'Debut event', paymentProof: null }
, { id: 'SSV-26B010', guest: 'Grace Lim', email: 'grace.l@email.com', phone: '+63 944 890 1234', venue: 'room-a', venueName: 'Ocean Breeze Suite', venueIcon: '🛏️', checkIn: '2026-05-24', checkOut: '2026-05-27', guests: 17, amount: 26350, paymentMethod: 'GCash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-04-20', activities: ['Snorkeling'], specialReq: 'Late checkout', paymentProof: null }
,  // ══════════════════════════════════════  // ── MARCH 2026 (recent past) ──  // ══════════════════════════════════════  {id:'SSV-26C001',guest:'Pedro Garcia',email:'pedro@email.com',phone:'+63 921 567 8901',venue:'canopy',venueName:'Seaside Canopy',venueIcon:'⛺',checkIn:'2026-03-08',checkOut:'2026-03-09',guests:70,amount:27500,paymentMethod:'Cash',paymentType:'Full',status:'confirmed',bookingDate:'2026-02-10',activities:['None'],specialReq:'Vegan catering',paymentProof:null}
, { id: 'SSV-26C002', guest: 'Donna Villanueva', email: 'donna.v@email.com', phone: '+63 946 012 3456', venue: 'room-a', venueName: 'Ocean Breeze Suite', venueIcon: '🛏️', checkIn: '2026-03-14', checkOut: '2026-03-17', guests: 19, amount: 29400, paymentMethod: 'GCash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-02-15', activities: ['Snorkeling'], specialReq: 'None', paymentProof: null }
, { id: 'SSV-26C003', guest: 'Arnold Santos', email: 'arnold.s@email.com', phone: '+63 947 123 4567', venue: 'room-b', venueName: 'Coral Cove Room', venueIcon: '🏡', checkIn: '2026-03-20', checkOut: '2026-03-23', guests: 14, amount: 22400, paymentMethod: 'BDO Transfer', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-02-20', activities: ['Paddleboarding'], specialReq: 'None', paymentProof: null }
, { id: 'SSV-26C004', guest: 'Rina Aquino', email: 'rina.a@email.com', phone: '+63 948 234 5678', venue: 'canopy', venueName: 'Seaside Canopy', venueIcon: '⛺', checkIn: '2026-03-28', checkOut: '2026-03-29', guests: 60, amount: 27500, paymentMethod: 'GCash', paymentType: 'Full', status: 'confirmed', bookingDate: '2026-02-25', activities: ['None'], specialReq: 'Sound system', paymentProof: null }
,];    // ─── ANNOUNCEMENTS ───────────────────────────────────────────────────────────    let ANNOUNCEMENTS = [      { id: 'ANN-001', type: 'water', area: 'Main Pool', dateStr: '2026-04-05', time: '07:00', duration: '3 hours', message: 'The main pool will be closed this morning for scheduled water change and cleaning. All guests are advised to use the beach area in the meantime. We apologize for any inconvenience.', status: 'active' }
, { id: 'ANN-002', type: 'discount', title: 'Summer Splash Sale', emoji: '🌊', discDesc: '15% off all room bookings', discType: 'percent', discValue: '15', discFreeDesc: '', fromStr: '2026-04-01', untilStr: '2026-04-30', code: 'SPLASH26', message: 'Celebrate summer with us! Book any room this April and enjoy 15% off your total booking. Perfect for families, barkadas, and couples looking for a beach getaway.', status: 'active' }
, { id: 'ANN-003', type: 'discount', title: 'Labor Day Long Weekend', emoji: '🎉', discDesc: 'Free breakfast for 2 included', discType: 'free', discValue: '', discFreeDesc: 'Free breakfast for 2 pax', fromStr: '2026-04-30', untilStr: '2026-05-02', code: 'LABORDAY26', message: 'Celebrate the long weekend with a relaxing beach escape! Book any venue for the Labor Day holiday and enjoy free breakfast for two guests. Limited slots available.', status: 'active' }
,    ]; let annFilter = 'all'; let annDiscType = 'percent'; let annCurrentTab = 'water'; function switchAnnTab(tab) { annCurrentTab = tab; document.getElementById('annTabWater').classList.toggle('active', tab === 'water'); document.getElementById('annTabDiscount').classList.toggle('active', tab === 'discount'); document.getElementById('annFormWater').classList.toggle('active', tab === 'water'); document.getElementById('annFormDiscount').classList.toggle('active', tab === 'discount'); }
    function selectHoliday(el, name, emoji) { document.querySelectorAll('.holiday-chip').forEach(c => c.classList.remove('selected')); el.classList.add('selected'); const titleEl = document.getElementById('discTitle'); const emojiEl = document.getElementById('discEmoji'); if (!titleEl.value) titleEl.value = name + ' Special'; emojiEl.value = emoji; }
    function selectDiscType(type) {
      annDiscType = type;['percent', 'fixed', 'free'].forEach(t => { document.getElementById('discType' + t.charAt(0).toUpperCase() + t.slice(1)).classList.toggle('selected', t === type); }
      ); document.getElementById('discValueRow').style.display = (type === 'free') ? 'none' : 'grid'; document.getElementById('discFreeRow').style.display = (type === 'free') ? 'block' : 'none'; const lbl = document.getElementById('discValueLabel'); if (type === 'percent') lbl.textContent = 'Discount Value (%) *'; else if (type === 'fixed') lbl.textContent = 'Discount Amount (₱) *';
    }
    function generatePromoCode() { const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let code = ''; for (let i = 0; i < 8; i++) code += chars[Math.floor(Math.random() * chars.length)]; document.getElementById('discCode').value = code; }
    function postAnnouncement(type) {
      const today = new Date(); today.setHours(0, 0, 0, 0); if (type === 'water') {
        const dateVal = document.getElementById('wcDate').value; const time = document.getElementById('wcTime').value; const area = document.getElementById('wcArea').value; const duration = document.getElementById('wcDuration').value; const message = document.getElementById('wcMessage').value.trim(); if (!dateVal) { showAnnToast('❌ Please select a scheduled date.', true); return; }
        const scheduledDate = new Date(dateVal + 'T00:00:00'); const notifs = []; if (document.getElementById('wcNotifBoard').checked) notifs.push('Notice Board'); if (document.getElementById('wcNotifEmail').checked) notifs.push('Email'); if (document.getElementById('wcNotifSMS').checked) notifs.push('SMS'); const ann = { id: 'ANN-' + Date.now(), type: 'water', title: 'Water Change — ' + area, area, duration, time, date: scheduledDate, dateStr: dateVal, message: message || 'Pool will be temporarily closed for scheduled water change and cleaning.', notifs, postedAt: new Date(), emoji: '💧' }
          ; ANNOUNCEMENTS.unshift(ann);        // Reset form        document.getElementById('wcDate').value = '';        document.getElementById('wcMessage').value = '';        showAnnToast('💧 Water change notice posted!');      }
 else {
          const title = document.getElementById('discTitle').value.trim(); const emoji = document.getElementById('discEmoji').value || '🎉'; const fromVal = document.getElementById('discFrom').value; const untilVal = document.getElementById('discUntil').value; const message = document.getElementById('discMessage').value.trim(); const code = document.getElementById('discCode').value.trim().toUpperCase(); const appliesTo = document.getElementById('discAppliesTo').value; if (!title) { showAnnToast('❌ Please enter a promo name.', true); return; }
          if (!fromVal || !untilVal) { showAnnToast('❌ Please set valid from/until dates.', true); return; }
          let discDesc = ''; if (annDiscType === 'free') {
            const fd = document.getElementById('discFreeDesc').value.trim(); if (!fd) { showAnnToast('❌ Please describe the free add-on.', true); return; }
            discDesc = fd;
          }
          else {
            const val = document.getElementById('discValue').value; if (!val || val <= 0) { showAnnToast('❌ Please enter a valid discount value.', true); return; }
            discDesc = annDiscType === 'percent' ? val + '% off ' + appliesTo : '₱' + parseInt(val).toLocaleString() + ' off ' + appliesTo;
          }
          const ann = { id: 'ANN-' + Date.now(), type: 'discount', title, emoji, discType: annDiscType, discDesc, appliesTo, fromDate: new Date(fromVal + 'T00:00:00'), untilDate: new Date(untilVal + 'T00:00:00'), fromStr: fromVal, untilStr: untilVal, message: message || 'Special promotional offer for our valued guests.', code: code || null, postedAt: new Date() }
            ; ANNOUNCEMENTS.unshift(ann);        // Reset form        document.getElementById('discTitle').value = '';        document.getElementById('discEmoji').value = '';        document.getElementById('discValue').value = '';        document.getElementById('discCode').value = '';        document.getElementById('discMessage').value = '';        document.getElementById('discFrom').value = '';        document.getElementById('discUntil').value = '';        document.querySelectorAll('.holiday-chip').forEach(c => c.classList.remove('selected'));        showAnnToast('🎉 Special discount posted!');      }
          renderAnnouncements(); renderAnnPreview(); updateAnnounceBadge();
        }
        function getAnnStatus(ann) {
          const now = new Date(); now.setHours(0, 0, 0, 0); if (ann.type === 'water') { const d = new Date(ann.dateStr + 'T00:00:00'); if (d < now) return 'expired'; if (d.getTime() === now.getTime()) return 'active'; return 'upcoming'; }
          else { const from = new Date(ann.fromStr + 'T00:00:00'); const until = new Date(ann.untilStr + 'T00:00:00'); if (until < now) return 'expired'; if (from <= now && now <= until) return 'active'; return 'upcoming'; }
        }
        function fmtDate(str) {
          if (!str) return '—'; const d = new Date(str + 'T00:00:00'); return d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }
          );
        }
        function fmtTime(t) { if (!t) return ''; const [h, m] = t.split(':'); const hr = parseInt(h); return (hr % 12 || 12) + ':' + m + ' ' + (hr >= 12 ? 'PM' : 'AM'); }
        function renderAnnouncements() {
          const wrap = document.getElementById('annListWrap'); if (!wrap) return; const list = ANNOUNCEMENTS.filter(a => annFilter === 'all' || a.type === annFilter); if (list.length === 0) {
            wrap.innerHTML = '
              < div class="ann-empty" >
<div class="ann-empty-icon">📭
</div>
<div style="font-size:0.85rem">No announcements posted yet
</div>
</div > ';        return;      }
            wrap.innerHTML = list.map(a => {
              const status = getAnnStatus(a); const statusLabel = status === 'active' ? 'Active' : status === 'upcoming' ? 'Upcoming' : 'Expired'; const isWater = a.type === 'water'; let metaHtml = ''; if (isWater) {
                metaHtml = `        <span>📅 ${fmtDate(a.dateStr)}
</span>        <span>⏰ ${fmtTime(a.time)}
</span>        <span>⏱ ${a.duration}
</span>        ${a.notifs && a.notifs.length ? '<span>📣 ' + a.notifs.join(', ') + '</span>' : ''}
      `;
              }
              else {
                metaHtml = `        <span>📅 ${fmtDate(a.fromStr)}
 – ${fmtDate(a.untilStr)}
</span>        <span>🎯 ${a.discDesc}
</span>        ${a.code ? '<span style="font-family:Courier New,monospace;font-weight:700;letter-spacing:0.1em;color:var(--ocean-dark)">🏷 ' + a.code + '</span>' : ''}
      `;
              }
              return `      
<div class="ann-card ${a.type}
 ${status === 'expired' ? 'expired' : ''}
">        <button class="ann-card-del" onclick="deleteAnnouncement('${a.id}
')" title="Delete">✕</button>        
<div class="ann-card-top">          <span class="ann-card-badge ${a.type}
">${isWater ? '💧 Water Change' : (a.emoji || '🎉') + ' Special Discount'}
</span>          <span style="display:flex;align-items:center;gap:5px;font-size:0.74rem;color:var(--text-light)">            <span class="ann-status-dot ${status}
"></span>${statusLabel}
          </span>        
</div>        
<div class="ann-card-title">${isWater ? a.emoji + ' ' + a.area : (a.emoji || '🎉') + ' ' + a.title}

</div>        ${a.message ? `
<div class="ann-card-msg">${a.message}

</div>` : ''}
        
<div class="ann-card-meta">${metaHtml}

</div>      
</div>    `;
            }
            ).join('');
          }
          function renderAnnPreview() {
            const wrap = document.getElementById('annPreviewList'); if (!wrap) return; const now = new Date(); now.setHours(0, 0, 0, 0); const active = ANNOUNCEMENTS.filter(a => { const s = getAnnStatus(a); return s === 'active' || s === 'upcoming'; }
            ); if (active.length === 0) {
              wrap.innerHTML = '
                < div class="ann-empty" >
<div class="ann-empty-icon">📭
</div>
<div style="font-size:0.85rem">No active announcements
</div>
</div > ';        return;      }
              wrap.innerHTML = active.map(a => {
                const isWater = a.type === 'water'; const status = getAnnStatus(a); if (isWater) {
                  return `        
<div style="background:linear-gradient(135deg,rgba(91,191,223,0.12),rgba(91,191,223,0.05));border-radius:14px;padding:16px;margin-bottom:12px;border:1px solid rgba(91,191,223,0.2)">          
<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">            <span style="font-size:1.4rem">💧</span>            
<div>              
<div style="font-family:'Jost',sans-serif;font-size:1rem;font-weight:600;color:var(--ocean-dark)">Pool Water Change
</div>              
<div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--ocean);font-weight:700">${status === 'upcoming' ? '⏰ Upcoming' : '🔵 Today'}

</div>            
</div>          
</div>          
<div style="font-size:0.82rem;color:var(--text);margin-bottom:10px">${a.message}

</div>          
<div style="background:rgba(91,191,223,0.12);border-radius:8px;padding:8px 12px;font-size:0.78rem;color:var(--ocean-dark)">            <strong>📍 ${a.area}
</strong> &nbsp;|&nbsp; 📅 ${fmtDate(a.dateStr)}
 ${fmtTime(a.time)}
 &nbsp;|&nbsp; ⏱ ${a.duration}
          
</div>        
</div>      `;
                }
                else {
                  return `        
<div style="background:linear-gradient(135deg,rgba(240,165,0,0.1),rgba(240,165,0,0.04));border-radius:14px;padding:16px;margin-bottom:12px;border:1px solid rgba(240,165,0,0.2)">          
<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">            <span style="font-size:1.6rem">${a.emoji || '🎉'}
</span>            
<div>              
<div style="font-family:'Jost',sans-serif;font-size:1.05rem;font-weight:600;color:#7a5000">${a.title}

</div>              
<div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.08em;color:#d4850a;font-weight:700">${status === 'upcoming' ? '⏰ Upcoming' : '🔥 On Now'}

</div>            
</div>          
</div>          
<div style="font-size:0.82rem;color:var(--text);margin-bottom:10px">${a.message}

</div>          
<div style="background:rgba(240,165,0,0.12);border-radius:8px;padding:8px 12px;font-size:0.82rem;color:#7a5000;font-weight:700;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px">            <span>🎯 ${a.discDesc}
</span>            ${a.code ? `<span style="font-family:'Courier New',monospace;background:white;padding:3px 10px;border-radius:6px;letter-spacing:0.1em;border:1px solid rgba(240,165,0,0.3)">🏷 ${a.code}
</span>` : ''}
          
</div>          
<div style="font-size:0.74rem;color:var(--text-light);margin-top:8px">📅 Valid: ${fmtDate(a.fromStr)}
 – ${fmtDate(a.untilStr)}

</div>        
</div>      `;
                }
              }
              ).join('');
            }
            function filterAnnouncements(type, btn) { annFilter = type; document.querySelectorAll('#afAll,#afWater,#afDiscount').forEach(b => b.classList.remove('active')); btn.classList.add('active'); renderAnnouncements(); }
            function deleteAnnouncement(id) {
              const ann = ANNOUNCEMENTS.find(a => a.id === id); if (ann) { ann.archivedAt = new Date().toISOString(); ANN_ARCHIVE.unshift(ann); }
              ANNOUNCEMENTS = ANNOUNCEMENTS.filter(a => a.id !== id); renderAnnouncements(); renderAnnPreview(); updateAnnounceBadge(); renderAnnArchive(); showAnnToast('📦 Announcement moved to archive.');
            }
            function clearExpiredAnnouncements() {
              const before = ANNOUNCEMENTS.length; const expired = ANNOUNCEMENTS.filter(a => getAnnStatus(a) === 'expired'); expired.forEach(a => { a.archivedAt = new Date().toISOString(); ANN_ARCHIVE.unshift(a); }
              ); ANNOUNCEMENTS = ANNOUNCEMENTS.filter(a => getAnnStatus(a) !== 'expired'); const removed = before - ANNOUNCEMENTS.length; renderAnnouncements(); renderAnnPreview(); updateAnnounceBadge(); renderAnnArchive(); showAnnToast(removed > 0 ? `📦 Archived ${removed}
 expired notice${removed > 1 ? 's' : ''}
.` : 'No expired notices to clear.');
            }
            function updateAnnounceBadge() {
              const badge = document.getElementById('announceBadge'); if (!badge) return; const count = ANNOUNCEMENTS.filter(a => getAnnStatus(a) !== 'expired').length; if (count > 0) { badge.textContent = count; badge.style.display = 'inline-block'; }
              else { badge.style.display = 'none'; }
            }
            function showAnnToast(msg, isErr) {
              let t = document.getElementById('annToast'); if (!t) { t = document.createElement('div'); t.id = 'annToast'; t.style.cssText = "position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(20px);z-index:9999;color:#fff;padding:13px 26px;border-radius:13px;font-family:'Jost',sans-serif;font-size:0.87rem;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.18);opacity:0;transition:all 0.3s ease;pointer-events:none;white-space:nowrap"; document.body.appendChild(t); }
              t.style.background = isErr ? 'linear-gradient(135deg,#e05252,#c0392b)' : 'linear-gradient(135deg,var(--ocean),var(--ocean-dark))'; t.textContent = msg; setTimeout(() => { t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)'; }
                , 10); setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(20px)'; }
                  , 3200);
            }
    // ─── QUICK GENERATE ANNOUNCEMENTS ────────────────────────────────────────────    function quickGenerateAnnouncement(type) {      const today = new Date();      const todayStr = today.toISOString().split('T')[0];      const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);      const tomorrowStr = tomorrow.toISOString().split('T')[0];      if (type === 'water') {        const areas = ['Main Swimming Pool', 'All Pools', "Kids' Pool", 'Beach Area'];        const area = areas[Math.floor(Math.random() * areas.length)];        const durations = ['1–2 hours', '2–4 hours', 'Half day (4–6 hrs)'];        const duration = durations[Math.floor(Math.random() * durations.length)];        const messages = [          `The ${area}
 will be temporarily closed for scheduled water change and cleaning.We apologize for any inconvenience.`,          `Routine maintenance: ${ area }
 undergoing water treatment.Expected to reopen after ${ duration }
.`,          `Notice: ${ area }
 closed for water quality maintenance.Thank you for your understanding.`        ];        const ann = {          id: 'ANN-' + Date.now(),          type: 'water',          title: 'Water Change — ' + area,          area, duration,          time: '08:00',          date: tomorrow,          dateStr: tomorrowStr,          message: messages[Math.floor(Math.random() * messages.length)],          notifs: ['Notice Board'],          postedAt: new Date(),          emoji: '💧'        }
;        ANNOUNCEMENTS.unshift(ann);        showAnnToast('⚡💧 Water change notice auto-generated & posted!');      }
 else {        const promos = [          { title: 'Weekend Getaway Deal', emoji: '🏖️', pct: 10, code: 'WKND', msg: 'Escape to the beach this weekend! Enjoy a special discount on all room bookings.' }
,          { title: 'Flash Sale', emoji: '⚡', pct: 20, code: 'FLASH', msg: 'Limited time flash sale! Book now and save big on your next beach vacation.' }
,          { title: 'Summer Special', emoji: '☀️', pct: 15, code: 'SUN', msg: 'Summer is here! Celebrate with an exclusive discount on all venues.' }
,          { title: 'Family Fun Promo', emoji: '👨‍👩‍👧‍👦', pct: 12, code: 'FAM', msg: 'Bring the whole family! Special rates for family bookings this season.' }
,          { title: 'Early Bird Discount', emoji: '🐦', pct: 18, code: 'EARLY', msg: 'Book early and save! Reserve your dates in advance for the best rates.' }
        ];        const p = promos[Math.floor(Math.random() * promos.length)];        const fromDate = new Date(today); fromDate.setDate(fromDate.getDate() + 1);        const untilDate = new Date(today); untilDate.setDate(untilDate.getDate() + 14);        const fromStr = fromDate.toISOString().split('T')[0];        const untilStr = untilDate.toISOString().split('T')[0];        const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();        const ann = {          id: 'ANN-' + Date.now(),          type: 'discount',          title: p.title,          emoji: p.emoji,          discType: 'percent',          discDesc: p.pct + '% off All Venues',          discValue: String(p.pct),          appliesTo: 'All Venues',          fromDate, untilDate,          fromStr, untilStr,          message: p.msg,          code: p.code + suffix,          postedAt: new Date()        }
;        ANNOUNCEMENTS.unshift(ann);        showAnnToast('⚡🎉 Special discount auto-generated & posted!');      }
      renderAnnouncements();      renderAnnPreview();      updateAnnounceBadge();    }
    // ─── ANNOUNCEMENT ARCHIVE ────────────────────────────────────────────────────    let ANN_ARCHIVE = [];    let annArchiveFilter = 'all';    function toggleAnnArchive() {      const sec = document.getElementById('annArchiveSection');      const btn = document.getElementById('annArchiveToggleBtn');      if (sec.style.display === 'none') {        sec.style.display = 'block';        btn.style.background = 'var(--sky)';        btn.style.borderColor = 'var(--ocean)';        renderAnnArchive();        sec.scrollIntoView({ behavior: 'smooth', block: 'start' }
);      }
 else {        sec.style.display = 'none';        btn.style.background = '';        btn.style.borderColor = '';      }
    }
    function renderAnnArchive() {      const wrap = document.getElementById('annArchiveListWrap');      if (!wrap) return;      const list = ANN_ARCHIVE.filter(a => annArchiveFilter === 'all' || a.type === annArchiveFilter);      if (list.length === 0) {        wrap.innerHTML = '
<div class="ann-empty">
<div class="ann-empty-icon">📦
</div>
<div style="font-size:0.85rem">No archived announcements
</div>
</div>';        return;      }
      wrap.innerHTML = list.map(a => {        const isWater = a.type === 'water';        let metaHtml = '';        if (isWater) {          metaHtml = `< span >📅 ${ fmtDate(a.dateStr) }
</span ><span>⏰ ${fmtTime(a.time)}
</span><span>⏱ ${a.duration}
</span>`;        }
 else {          metaHtml = `< span >📅 ${ fmtDate(a.fromStr) }
 – ${ fmtDate(a.untilStr) }
</span > <span>🎯 ${a.discDesc}
            </span>${ a.code ? '<span style="font-family:Courier New,monospace;font-weight:700;letter-spacing:0.1em;color:var(--ocean-dark)">🏷 ' + a.code + '</span>' : '' }
            `;        }
        const archDate = a.archivedAt ? new Date(a.archivedAt).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
) : '';        return `
              < div class="ann-card ${a.type}
 expired" style="opacity: 0.7">        <button class="ann - card - del" onclick="restoreAnnouncement('${a.id}
')" title="Restore" style="color:var(--ocean-dark)">↩️</button>        
                < div class= "ann-card-top" >          <span class="ann-card-badge ${a.type}
">${isWater ? '💧 Water Change' : (a.emoji || '🎉') + ' Special Discount'}
</span>          <span style="display:flex;align-items:center;gap:5px;font-size:0.72rem;color:var(--text-light)">📦 Archived${archDate ? ' · ' + archDate : ''}
</span>        
</div >
                <div class="ann-card-title">${isWater ? (a.emoji || '💧') + ' ' + a.area : (a.emoji || '🎉') + ' ' + a.title}

                </div>        ${
                  a.message ? `
<div class="ann-card-msg">${a.message}

</div>` : ''
                }

              < div class= "ann-card-meta" > ${ metaHtml }

</div >      
</div > `;      }
).join('');    }
    function restoreAnnouncement(id) {      const ann = ANN_ARCHIVE.find(a => a.id === id);      if (ann) {        delete ann.archivedAt;        ANNOUNCEMENTS.unshift(ann);        ANN_ARCHIVE = ANN_ARCHIVE.filter(a => a.id !== id);        renderAnnouncements();        renderAnnPreview();        updateAnnounceBadge();        renderAnnArchive();        showAnnToast('↩️ Announcement restored!');      }
    }
    function filterAnnArchive(type, btn) {      annArchiveFilter = type;      document.querySelectorAll('#afArchAll,#afArchWater,#afArchDiscount').forEach(b => b.classList.remove('active'));      btn.classList.add('active');      renderAnnArchive();    }
    function clearAnnArchive() {      if (ANN_ARCHIVE.length === 0) { showAnnToast('Archive is already empty.'); return; }
      if (confirm('Permanently delete all archived announcements?')) {        const count = ANN_ARCHIVE.length;        ANN_ARCHIVE = [];        renderAnnArchive();        showAnnToast(`🗑 Permanently removed ${ count }
 archived announcement${ count > 1 ? 's' : ''}
.`);      }
    }
    // ─── END ANNOUNCEMENTS ────────────────────────────────────────────────────────// Staff accounts dataconst STAFF_ACCOUNTS=[  {id:1,name:'Admin User',username:'admin',email:'admin@seasideview.com',role:'admin',status:'active',lastActive:'2025-02-24 09:30 AM',createdDate:'2024-01-15'}
,  {id:2,name:'John Manager',username:'manager1',email:'john.manager@seasideview.com',role:'admin',status:'active',lastActive:'2025-02-24 08:15 AM',createdDate:'2024-03-20'}
,  {id:3,name:'Staff Member',username:'staff',email:'staff@seasideview.com',role:'staff',status:'active',lastActive:'2025-02-24 10:00 AM',createdDate:'2024-06-10'}
,  {id:4,name:'Maria Lopez',username:'maria.staff',email:'maria@seasideview.com',role:'staff',status:'active',lastActive:'2025-02-23 05:45 PM',createdDate:'2024-08-05'}
,  {id:5,name:'Carlos Santos',username:'carlos.staff',email:'carlos@seasideview.com',role:'staff',status:'inactive',lastActive:'2025-02-15 02:30 PM',createdDate:'2024-09-12'}
];let currentUser={username:'',role:'',isAdmin:false}
;let currentView='overview';let currentStatusFilter='all';let staffCalYear=new Date().getFullYear();let staffCalMonth=new Date().getMonth();let overviewCalYear=new Date().getFullYear();let overviewCalMonth=new Date().getMonth();// Loginfunction handleLogin(e){  if(e) e.preventDefault();  const role = sessionStorage.getItem('ssv_role');  const user = sessionStorage.getItem('ssv_user');  if(role === 'admin' && user){    currentUser={username:user,role:'Administrator',isAdmin:true}
;    document.getElementById('userName').textContent='Admin User';    document.getElementById('userRole').textContent='Administrator';    document.getElementById('loginPage').style.display='none';    document.getElementById('dashboard').classList.add('show');    initDashboard();  }
 else {    window.location.href='login.html';  }
}
function logout(){  if(confirm('Are you sure you want to logout?')){    sessionStorage.removeItem('ssv_role');    sessionStorage.removeItem('ssv_user');    window.location.href='login.html';  }
}
// Initialize Dashboardfunction initDashboard(){  updateStats();  renderRecentBookings();  renderOverviewCalendar();  updateAnalytics();  renderStaffTable();  renderReviews();  setTimeout(drawRevenueChart,100);  initPOS();}
function updateStats(){  document.getElementById('totalBookings').textContent=BOOKINGS.length;  const today=new Date().toISOString().split('T')[0];  const checkins=BOOKINGS.filter(b=>b.checkIn===today).length;  document.getElementById('todayCheckins').textContent=checkins;    const confirmed=BOOKINGS.filter(b=>b.status==='confirmed').length;  const occupancy=Math.round((confirmed/BOOKINGS.length)*100);  document.getElementById('occupancyRate').textContent=occupancy+'%';    const revenue=BOOKINGS.filter(b=>b.status==='confirmed').reduce((sum,b)=>sum+b.amount,0);  document.getElementById('revenue').textContent='₱'+(revenue/1000).toFixed(0)+'k';}
function refreshDashboard(){  updateStats();  renderRecentBookings();  renderOverviewCalendar();  alert('Dashboard refreshed!');}
// Overview Calendar Functionsfunction renderOverviewCalendar(){  const y=overviewCalYear,m=overviewCalMonth;  document.getElementById('overviewCalMonth').textContent=`${ MONTHS[m] }
 ${ y }
          `;    const grid=document.getElementById('overviewCalGrid');  grid.innerHTML='';    DAYS.forEach(d=>{    const h=document.createElement('div');    h.className='cal-day-header';    h.textContent=d;    grid.appendChild(h);  }
);    const firstDay=new Date(y,m,1).getDay();  const daysInMonth=new Date(y,m+1,0).getDate();  const today=new Date();today.setHours(0,0,0,0);  const venueFilter=document.getElementById('overviewVenueFilter')?.value||'all';    for(let i=0;i<firstDay;i++){    const e=document.createElement('div');    e.className='cal-cell empty';    grid.appendChild(e);  }
    for(let d=1;d<=daysInMonth;d++){    const cell=document.createElement('div');    cell.className='cal-cell';    const date=new Date(y,m,d);    const dateStr=`${ y }
          -${ String(m + 1).padStart(2, '0') }
          -${ String(d).padStart(2, '0') }
          `;        if(date<today)cell.classList.add('past');    if(date.toDateString()===today.toDateString())cell.classList.add('today');        const bookingsOnDate=BOOKINGS.filter(b=>{      const ci=new Date(b.checkIn),co=new Date(b.checkOut);      return date>=ci&&date<co&&(venueFilter==='all'||b.venue===venueFilter);    }
);        const guestPreview = bookingsOnDate.length === 0      ? ''      : bookingsOnDate.length === 1        ? `
            < div class="cal-guest-count" > ${ bookingsOnDate[0].guest.split(' ')[0] }

</div > `        : `
            < div class="cal-guest-count" > ${ bookingsOnDate.length }
          guests
</div > `;    cell.innerHTML=`
            < div class="cal-date" > ${ d }

</div >
            <div class="cal-bookings">        ${bookingsOnDate.map(b => `
<div class="cal-booking-dot ${b.venue}
">
</div>`).join('')}

            </div>      ${ guestPreview }
      ${
            date >= today ? `
<div class="cal-status ${bookingsOnDate.length === 0 ? 'available' : bookingsOnDate.length < 3 ? 'partial' : 'full'}
">
</div>`: ''
          }
          `;        cell.onclick=(e)=>showOverviewGuestList(e, dateStr, bookingsOnDate, cell);    grid.appendChild(cell);  }
}
function overviewCalPrevMonth(){overviewCalMonth--;if(overviewCalMonth<0){overviewCalMonth=11;overviewCalYear--;}
renderOverviewCalendar();}
function overviewCalNextMonth(){overviewCalMonth++;if(overviewCalMonth>11){overviewCalMonth=0;overviewCalYear++;}
renderOverviewCalendar();}
function showOverviewGuestList(e, dateStr, bookings, clickedCell){  e.stopPropagation();  closeCalPopup();  document.querySelectorAll('#overviewCalGrid .cal-cell').forEach(c=>c.classList.remove('selected'));  if(clickedCell) clickedCell.classList.add('selected');  const dateLabel=new Date(dateStr+'T00:00:00').toLocaleDateString('en-PH',{weekday:'short',month:'long',day:'numeric',year:'numeric'}
);  const venueColors={'room-a':'#5bbfdf','room-b':'#2ecc8f','canopy':'#f0a500'}
;  let inner='';  if(bookings.length===0){    inner='
<div style="text-align:center;padding:16px 0;color:var(--text-light)">
<div style="font-size:2rem;margin-bottom:6px;opacity:0.4">🏖️
</div>
<div style="font-size:0.85rem">No bookings on this date
</div>
</div>';  }
 else {    inner=bookings.map(b=>{      const vc=venueColors[b.venue]||'#5bbfdf';      return `
            < div style = "display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(91,191,223,0.1);cursor:pointer" onclick = "viewBookingDetails('${b.id}
          ');closeCalPopup()">        
            < div style = "width:4px;height:36px;border-radius:3px;background:${vc}
            ; flex - shrink: 0">
</div >        
<div style="flex:1;min-width:0">          
<div style="font-weight:600;font-size:0.85rem;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${b.venueIcon}
 ${b.guest}

</div>          
<div style="font-size:0.75rem;color:var(--text-light)">${b.venueName}
 \u00b7 ${b.guests}
 guests
</div>        
</div>        <span style="font-size:0.72rem;color:var(--text-light)">\u2192</span>      
</div > `;    }
).join('');  }
  const popup=document.createElement('div');  popup.id='calDatePopup';  popup.innerHTML=`
            < div style = "display:flex;justify-content:space-between;align-items:center;margin-bottom:12px" >      
<div style="font-family:'Jost',sans-serif;font-size:1rem;font-weight:600;color:var(--ocean-dark)">📅 ${dateLabel}

</div>      <button onclick="closeCalPopup()" style="background:none;border:none;font-size:1.2rem;cursor:pointer;color:var(--text-light);padding:2px 6px;border-radius:6px;transition:background 0.15s" onmouseover="this.style.background='var(--sky)'" onmouseout="this.style.background='none'">\u2715</button>    
</div >    
<div style="font-size:0.74rem;color:var(--text-light);margin-bottom:10px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase">${bookings.length}
 booking${bookings.length!==1?'s':''}

</div>    
<div style="max-height:240px;overflow-y:auto">${inner}

</div>    ${
            bookings.length > 0 ? '
              < div style = "text-align:center;padding-top:10px;border-top:1px solid rgba(91,191,223,0.12);margin-top:4px" > <span style="font-size:0.73rem;color:var(--text-light)">Click a booking to view details</span>
</div > ':''}
  `;  popup.style.cssText='position:fixed;z-index:500;background:white;border-radius:16px;padding:20px;width:320px;box-shadow:0 20px 60px rgba(13,58,74,0.25),0 0 0 1px rgba(91,191,223,0.15);animation:calPopIn 0.2s ease;max-height:400px';  const rect=e.currentTarget.getBoundingClientRect();  let top=rect.bottom+8;  let left=rect.left+rect.width/2-160;  if(left<12)left=12;  if(left+320>window.innerWidth-12)left=window.innerWidth-332;  if(top+400>window.innerHeight)top=rect.top-408;  if(top<12)top=12;  popup.style.top=top+'px';  popup.style.left=left+'px';  document.body.appendChild(popup);  const bd=document.createElement('div');  bd.id='calDatePopupBd';  bd.style.cssText='position:fixed;inset:0;z-index:499;background:rgba(13,58,74,0.15);backdrop-filter:blur(2px);animation:calPopFade 0.15s ease';  bd.onclick=closeCalPopup;  document.body.appendChild(bd);  const panel = document.getElementById('overviewGuestListPanel');  if(panel) panel.style.display = 'none';}
// View Navigationfunction showView(view){  document.querySelectorAll('.view').forEach(v=>v.style.display='none');  document.getElementById(`view - ${ view }
            `).style.display='block';  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));  event.currentTarget.classList.add('active');  currentView=view;    if(view==='analytics'){updateAnalytics();}
  if(view==='staff')renderStaffTable();  if(view==='feedback')renderReviews();  if(view==='pos'){initPOS();showPosTab('cashier');}
  if(view==='announcements'){renderAnnouncements();renderAnnPreview();}
}
// Recent Bookingsfunction renderRecentBookings(){  const recent=BOOKINGS.slice(0,5);  const html=recent.length===0?'
<div class="empty-state">
<div class="empty-state-icon">📭
</div>
<div class="empty-state-text">No bookings yet
</div>
</div>':`    < table class="bookings-table" >      <thead><tr><th>Reference</th><th>Guest</th><th>Venue</th><th>Check-in</th><th>Status</th><th>Actions</th></tr></thead>      <tbody>${recent.map(b=>`<tr onclick="viewBookingDetails('${b.id}
')"><td data-label="Reference">
<div class="booking-ref">${b.id}

</div></td><td data-label="Guest">
<div class="booking-guest">${b.guest}

</div>
<div style="font-size:0.78rem;color:var(--text-light)">${b.email}

</div></td><td data-label="Venue">
<div class="booking-venue"><span class="booking-venue-icon">${b.venueIcon}
</span><span>${b.venueName}
</span>
</div></td><td data-label="Check-in">${new Date(b.checkIn).toLocaleDateString('en-PH',{month:'short',day:'numeric'}
)}
</td><td data-label="Status"><span class="status-badge ${b.status}
">${b.status}
</span></td><td data-label="Actions">
<div class="action-btns"><button class="action-btn view" onclick="event.stopPropagation();viewBookingDetails('${b.id}
')">View</button>
</div></td></tr>`).join('')}
</tbody>    </table > `;  document.getElementById('recentBookingsTable').innerHTML=html;}
// Calendarconst MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];function renderStaffCalendar(){  const y=staffCalYear,m=staffCalMonth;  document.getElementById('staffCalMonth').textContent=`${ MONTHS[m] }
 ${ y }
            `;    const grid=document.getElementById('staffCalGrid');  grid.innerHTML='';    DAYS.forEach(d=>{    const h=document.createElement('div');    h.className='cal-day-header';    h.textContent=d;    grid.appendChild(h);  }
);    const firstDay=new Date(y,m,1).getDay();  const daysInMonth=new Date(y,m+1,0).getDate();  const today=new Date();today.setHours(0,0,0,0);  const venueFilter=document.getElementById('venueFilter')?.value||'all';    for(let i=0;i<firstDay;i++){    const e=document.createElement('div');    e.className='cal-cell empty';    grid.appendChild(e);  }
    for(let d=1;d<=daysInMonth;d++){    const cell=document.createElement('div');    cell.className='cal-cell';    const date=new Date(y,m,d);    const dateStr=`${ y }
            -${ String(m + 1).padStart(2, '0') }
            -${ String(d).padStart(2, '0') }
            `;        if(date<today)cell.classList.add('past');    if(date.toDateString()===today.toDateString())cell.classList.add('today');        const bookingsOnDate=BOOKINGS.filter(b=>{      const ci=new Date(b.checkIn),co=new Date(b.checkOut);      return date>=ci&&date<co&&(venueFilter==='all'||b.venue===venueFilter);    }
);        cell.innerHTML=`
              < div class="cal-date" > ${ d }

</div >
              <div class="cal-bookings">        ${bookingsOnDate.map(b => `
<div class="cal-booking-dot ${b.venue}
">
</div>`).join('')}

              </div>      ${
              date >= today ? `
<div class="cal-status ${bookingsOnDate.length === 0 ? 'available' : bookingsOnDate.length < 3 ? 'partial' : 'full'}
">
</div>`: ''
            }
            `;        cell.onclick=(e)=>showDateBookings(e,dateStr,bookingsOnDate);    grid.appendChild(cell);  }
}
function staffCalPrevMonth(){staffCalMonth--;if(staffCalMonth<0){staffCalMonth=11;staffCalYear--;}
renderStaffCalendar();}
function staffCalNextMonth(){staffCalMonth++;if(staffCalMonth>11){staffCalMonth=0;staffCalYear++;}
renderStaffCalendar();}
function showDateBookings(e,date,bookings){  e.stopPropagation();  closeCalPopup();  const dateLabel=new Date(date+'T00:00:00').toLocaleDateString('en-PH',{weekday:'short',month:'long',day:'numeric',year:'numeric'}
);  const venueColors={'room-a':'#5bbfdf','room-b':'#2ecc8f','canopy':'#f0a500'}
;  let inner='';  if(bookings.length===0){    inner='
<div style="text-align:center;padding:16px 0;color:var(--text-light)">
<div style="font-size:2rem;margin-bottom:6px;opacity:0.4">🏖️
</div>
<div style="font-size:0.85rem">No bookings on this date
</div>
</div>';  }
 else {    inner=bookings.map(b=>{      const vc=venueColors[b.venue]||'#5bbfdf';      return `
              < div style = "display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(91,191,223,0.1);cursor:pointer" onclick = "viewBookingDetails('${b.id}
            ');closeCalPopup()">        
              < div style = "width:4px;height:36px;border-radius:3px;background:${vc}
              ; flex - shrink: 0">
</div >        
<div style="flex:1;min-width:0">          
<div style="font-weight:600;font-size:0.85rem;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${b.venueIcon}
 ${b.guest}

</div>          
<div style="font-size:0.75rem;color:var(--text-light)">${b.venueName}
 \u00b7 ${b.guests}
 guests
</div>        
</div>        <span style="font-size:0.72rem;color:var(--text-light)">\u2192</span>      
</div > `;    }
).join('');  }
  const popup=document.createElement('div');  popup.id='calDatePopup';  popup.innerHTML=`
              < div style = "display:flex;justify-content:space-between;align-items:center;margin-bottom:12px" >      
<div style="font-family:'Jost',sans-serif;font-size:1rem;font-weight:600;color:var(--ocean-dark)">📅 ${dateLabel}

</div>      <button onclick="closeCalPopup()" style="background:none;border:none;font-size:1.2rem;cursor:pointer;color:var(--text-light);padding:2px 6px;border-radius:6px;transition:background 0.15s" onmouseover="this.style.background='var(--sky)'" onmouseout="this.style.background='none'">\u2715</button>    
</div >    
<div style="font-size:0.74rem;color:var(--text-light);margin-bottom:10px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase">${bookings.length}
 booking${bookings.length!==1?'s':''}

</div>    
<div style="max-height:240px;overflow-y:auto">${inner}

</div>    ${
              bookings.length > 0 ? '
                < div style = "text-align:center;padding-top:10px;border-top:1px solid rgba(91,191,223,0.12);margin-top:4px" > <span style="font-size:0.73rem;color:var(--text-light)">Click a booking to view details</span>
</div > ':''}
                `;  popup.style.cssText='position:fixed;z-index:500;background:white;border-radius:16px;padding:20px;width:320px;box-shadow:0 20px 60px rgba(13,58,74,0.25),0 0 0 1px rgba(91,191,223,0.15);animation:calPopIn 0.2s ease;max-height:400px';  const rect=e.currentTarget.getBoundingClientRect();  let top=rect.bottom+8;  let left=rect.left+rect.width/2-160;  if(left<12)left=12;  if(left+320>window.innerWidth-12)left=window.innerWidth-332;  if(top+400>window.innerHeight)top=rect.top-408;  if(top<12)top=12;  popup.style.top=top+'px';  popup.style.left=left+'px';  document.body.appendChild(popup);  const bd=document.createElement('div');  bd.id='calDatePopupBd';  bd.style.cssText='position:fixed;inset:0;z-index:499;background:rgba(13,58,74,0.15);backdrop-filter:blur(2px);animation:calPopFade 0.15s ease';  bd.onclick=closeCalPopup;  document.body.appendChild(bd);}
function closeCalPopup(){  const p=document.getElementById('calDatePopup');  const bd=document.getElementById('calDatePopupBd');  if(p)p.remove();  if(bd)bd.remove();}
// Bookings Table
function renderBookingsTable(){  const filtered=BOOKINGS.filter(b=>currentStatusFilter==='all'||b.status===currentStatusFilter);  const html=filtered.length===0?'
<div class="empty-state">
<div class="empty-state-icon">📭
</div>
<div class="empty-state-text">No bookings found
</div>
</div>':`    < table class="bookings-table" >      <thead><tr><th>Reference</th><th>Guest</th><th>Venue</th><th>Check-in</th><th>Check-out</th><th>Guests</th><th>Status</th><th>Actions</th></tr></thead>      <tbody>${filtered.map(b=>`<tr><td data-label="Reference">
<div class="booking-ref">${b.id}

</div></td><td data-label="Guest">
<div class="booking-guest">${b.guest}

</div>
<div style="font-size:0.78rem;color:var(--text-light)">${b.email}

</div></td><td data-label="Venue">
<div class="booking-venue"><span class="booking-venue-icon">${b.venueIcon}
</span><span>${b.venueName}
</span>
</div></td><td data-label="Check-in">${new Date(b.checkIn).toLocaleDateString('en-PH',{month:'short',day:'numeric'}
)}
</td><td data-label="Check-out">${new Date(b.checkOut).toLocaleDateString('en-PH',{month:'short',day:'numeric'}
)}
</td><td data-label="Guests">${b.guests}
</td><td data-label="Status"><span class="status-badge ${b.status}
">${b.status}
</span></td><td data-label="Actions">
<div class="action-btns"><button class="action-btn view" onclick="viewBookingDetails('${b.id}
')">View</button><button class="action-btn edit" onclick="editBooking('${b.id}
')">Edit</button>${b.status!=='cancelled'&&b.status!=='checked-in'?`<button class="action-btn cancel" onclick="cancelBooking('${b.id}
')">Cancel</button>`:''}

</div></td></tr>`).join('')}
</tbody>    </table > `;  document.getElementById('bookingsTableContainer').innerHTML=html;}
function filterBookingStatus(status,btn){  currentStatusFilter=status;  document.querySelectorAll('.filter-tab').forEach(t=>t.classList.remove('active'));  btn.classList.add('active');  renderBookingsTable();}
function filterBookingsTable(){  const search=document.getElementById('bookingSearch').value.toLowerCase();  const rows=document.querySelectorAll('.bookings-table tbody tr');  rows.forEach(row=>{    const text=row.textContent.toLowerCase();    row.style.display=text.includes(search)?'':'none';  }
);}
// Booking Details Modal
function viewBookingDetails(id){  const b=BOOKINGS.find(x=>x.id===id);  if(!b)return;    const nights=Math.round((new Date(b.checkOut)-new Date(b.checkIn))/86400000);  const subtotal=b.amount/1.1;  const serviceFee=b.amount-subtotal;    document.getElementById('modalRef').textContent=b.id;  document.getElementById('modalBody').innerHTML=`
                < div class="detail-section" >      
<div class="detail-section-title">📋 Guest Information
</div>      
<div class="detail-grid">        
<div class="detail-item">
<div class="detail-label">Full Name
</div>
<div class="detail-value">${b.guest}

</div>
</div>        
<div class="detail-item">
<div class="detail-label">Email
</div>
<div class="detail-value">${b.email}

</div>
</div>        
<div class="detail-item">
<div class="detail-label">Phone
</div>
<div class="detail-value">${b.phone}

</div>
</div>        
<div class="detail-item">
<div class="detail-label">Number of Guests
</div>
<div class="detail-value">${b.guests}
 people
</div>
</div>      
</div>    
</div >        
<div class="detail-section">      
<div class="detail-section-title">🏨 Booking Details
</div>      
<div class="detail-grid">        
<div class="detail-item">
<div class="detail-label">Venue
</div>
<div class="detail-value">${b.venueIcon}
 ${b.venueName}

</div>
</div>        
<div class="detail-item">
<div class="detail-label">Status
</div>
<div class="detail-value"><span class="status-badge ${b.status}
">${b.status}
</span>
</div>
</div>        
<div class="detail-item">
<div class="detail-label">Check-in
</div>
<div class="detail-value">${new Date(b.checkIn).toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric',year:'numeric'}
)}

</div>
</div>        
<div class="detail-item">
<div class="detail-label">Check-out
</div>
<div class="detail-value">${new Date(b.checkOut).toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric',year:'numeric'}
)}

</div>
</div>        
<div class="detail-item">
<div class="detail-label">Duration
</div>
<div class="detail-value">${nights}
 night${nights>1?'s':''}

</div>
</div>        
<div class="detail-item">
<div class="detail-label">Activities
</div>
<div class="detail-value">${b.activities.join(', ')}

</div>
</div>      
</div>      ${b.specialReq!=='None'?`
<div style="margin-top:12px">
<div class="detail-label">Special Requests
</div>
<div class="detail-value">${b.specialReq}

</div>
</div>`:''}
    
</div>        
<div class="detail-section">      
<div class="detail-section-title">💳 Payment Information
</div>      
<div class="payment-summary">        
<div class="payment-row"><span>Venue (${nights}
 night${nights>1?'s':''}
)</span><span>₱${subtotal.toLocaleString('en-PH',{minimumFractionDigits:2}
)}
</span>
</div>        
<div class="payment-row"><span>Service Fee (10%)</span><span>₱${serviceFee.toLocaleString('en-PH',{minimumFractionDigits:2}
)}
</span>
</div>        
<div class="payment-row total"><span>Total Amount</span><span>₱${b.amount.toLocaleString('en-PH',{minimumFractionDigits:2}
)}
</span>
</div>        
<div style="margin-top:12px;padding-top:12px;border-top:1px solid rgba(91,191,223,0.3)">          
<div class="payment-row"><span>Payment Method</span><span style="font-weight:600">${b.paymentMethod}
</span>
</div>          
<div class="payment-row"><span>Payment Type</span><span style="font-weight:600">${b.paymentType}
 Payment</span>
</div>        
</div>      
</div>    
</div>        ${
                b.paymentProof ? `    
<div class="detail-section">      
<div class="detail-section-title">📸 Payment Proof / Receipt
</div>      
<div style="background:var(--sky);border-radius:12px;padding:16px;text-align:center">        <img src="${b.paymentProof}
" alt="Payment Proof" style="max-width:100%;height:auto;border-radius:8px;box-shadow:0 4px 12px rgba(91,191,223,0.2);cursor:pointer" onclick="viewImageFullscreen('${b.paymentProof}
')"/>        
<div style="margin-top:12px;font-size:0.82rem;color:var(--text-light)">Click image to view fullscreen
</div>        <button class="modal-btn secondary" onclick="downloadImage('${b.paymentProof}
','${b.id}
-payment-proof.png')" style="margin-top:12px;padding:8px 20px;font-size:0.8rem">📥 Download Image</button>      
</div>    
</div>    `: `    
<div class="detail-section">      
<div class="detail-section-title">📸 Payment Proof / Receipt
</div>      
<div style="background:rgba(240,165,0,0.1);border:1px solid rgba(240,165,0,0.3);border-radius:12px;padding:20px;text-align:center">        
<div style="font-size:2.5rem;margin-bottom:8px;opacity:0.5">📭
</div>        
<div style="font-size:0.88rem;color:var(--text-light)">No payment proof uploaded${b.paymentMethod === 'Cash' ? ' (Cash on Arrival)' : ' yet'}

</div>      
</div>    
</div>    `}

              <div class="modal-actions">      <button class="modal-btn secondary" onclick="printBooking('${b.id}
')">🖨️ Print</button>      <button class="modal-btn secondary" onclick="emailGuest('${b.id}
')">📧 Email Guest</button>      ${b.status !== 'cancelled' && b.status !== 'checked-in' ? `<button class="modal-btn danger" onclick="cancelBookingConfirm('${b.id}
')">❌ Cancel Booking</button>`: ''}
                <button class="modal-btn primary" onclick="closeModal()">Close</button>
              </div>  `;    document.getElementById('bookingModal').classList.add('show');}
function closeModal(){  document.getElementById('bookingModal').classList.remove('show');}
function editBooking(id){  alert(`Edit booking ${ id }
              \n\nIn production, this would open an edit form.`);}
function cancelBookingConfirm(id){  if(confirm(`Cancel booking ${ id }
?\n\nThis action cannot be undone.`)){    const b=BOOKINGS.find(x=>x.id===id);    if(b){      b.status='cancelled';      closeModal();      renderBookingsTable();      renderRecentBookings();      updateStats();      alert('Booking cancelled successfully.');    }
  }
}
function printBooking(id){alert(`Print booking ${ id }
              `);}
function emailGuest(id){alert(`Email guest for booking ${ id }
                `);}
function exportCalendar(){alert('Export calendar data');}
function exportBookings(){alert('Export bookings as CSV');}
// View payment proof fullscreen
function viewImageFullscreen(imgSrc){  const overlay=document.createElement('div');  overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;cursor:pointer';  overlay.onclick=()=>document.body.removeChild(overlay);    const img=document.createElement('img');  img.src=imgSrc;  img.style.cssText='max-width:90%;max-height:90%;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,0.5)';    const closeBtn=document.createElement('button');  closeBtn.innerHTML='×';  closeBtn.style.cssText='position:absolute;top:20px;right:20px;width:50px;height:50px;background:rgba(255,255,255,0.2);border:none;border-radius:50%;color:white;font-size:2rem;cursor:pointer;backdrop-filter:blur(10px)';  closeBtn.onclick=()=>document.body.removeChild(overlay);    overlay.appendChild(img);  overlay.appendChild(closeBtn);  document.body.appendChild(overlay);}
// Analytics functions
function updateAnalytics(){  const range=document.getElementById('analyticsRange').value;  const bookingRev=BOOKINGS.filter(b=>b.status==='confirmed').reduce((sum,b)=>sum+b.amount,0);  const posRev = posTransactions.reduce((sum,t)=>sum+t.total,0);  const totalRevenue = bookingRev + posRev;    const totalBookings=BOOKINGS.length;  const avgNights=2.5;  const avgRating=4.8;    document.getElementById('analyticsRevenue').textContent='₱'+(totalRevenue/1000).toFixed(0)+'k';  document.getElementById('analyticsBookings').textContent=totalBookings;  document.getElementById('analyticsAvgStay').textContent=avgNights.toFixed(1);  document.getElementById('analyticsRating').textContent=avgRating.toFixed(1);  setTimeout(drawRevenueChart,50);  renderVenueChart(range);  updateAnalyticsPOS();}
function updateAnalyticsPOS(){  const rangeDays = parseInt(document.getElementById('posAnalyticsRange')?.value) || 30;  const cutoffDate = new Date();  cutoffDate.setDate(cutoffDate.getDate() - rangeDays);  const filteredTxs = posTransactions.filter(t => t.timestamp >= cutoffDate);  const totalSales = filteredTxs.reduce((s,t)=>s+t.total,0);  const totalItems = filteredTxs.reduce((s,t)=>s+t.items.reduce((si,i)=>si+i.qty,0),0);  const avgOrder = filteredTxs.length ? Math.round(totalSales/filteredTxs.length) : 0;  const el = id => document.getElementById(id);  if(el('posRangeLabel')) el('posRangeLabel').textContent = `Sales(Last ${ rangeDays }
 Days)`;  if(el('analyticsPosToday')) el('analyticsPosToday').textContent = '₱'+totalSales.toLocaleString();  if(el('analyticsPosTxCount')) el('analyticsPosTxCount').textContent = filteredTxs.length;  if(el('analyticsPosItems')) el('analyticsPosItems').textContent = totalItems;  if(el('analyticsPosAvg')) el('analyticsPosAvg').textContent = '₱'+avgOrder.toLocaleString();  const prodContainer = el('analyticsPosProducts');  if(prodContainer){    prodContainer.innerHTML = POS_PRODUCTS.map(p=>`
                  < div style = "display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(91,191,223,0.12)" >        <span style="font-size:1.3rem">${p.emoji}
</span>        
<div style="flex:1;min-width:0">          
<div style="font-size:0.82rem;font-weight:600;color:var(--text)">${p.name}

</div>          
<div style="font-size:0.72rem;color:var(--text-light)">${p.category}
${p.unit?' · '+p.unit:''}

</div>        
</div>        
<div style="text-align:right">          
<div style="font-size:0.85rem;font-weight:700;color:var(--ocean-dark)">₱${p.price.toLocaleString()}

</div>          
<div style="font-size:0.68rem;color:${p.stock>0?'var(--text-light)':'var(--danger)'}
">${p.category==='Venues'?'':(p.stock>0?p.stock+' in stock':'Out of stock')}

</div>        
</div>      
</div > `).join('');  }
  const txContainer = el('analyticsPosRecent');  if(txContainer){    if(filteredTxs.length===0){      txContainer.innerHTML='
<div style="text-align:center;padding:20px;color:var(--text-light);font-size:0.85rem;opacity:0.6">No transactions yet — process orders in POS
</div>';    }
 else {      const pad=n=>String(n).padStart(2,'0');      txContainer.innerHTML = filteredTxs.slice(0,5).map(tx=>{        const dt=tx.timestamp;        const time=`${ pad(dt.getHours()) }
:${ pad(dt.getMinutes()) }
              `;        const itemIcons=tx.items.map(i=>i.emoji).join('');        return `
                < div style = "display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(91,191,223,0.12);cursor:pointer" onclick = "showReceipt(posTransactions.find(t=>t.id==='${tx.id}
              '))">            
                < div style = "font-size:1.1rem;min-width:40px" > ${ itemIcons }

</div >            
<div style="flex:1;min-width:0">              
<div style="font-size:0.75rem;font-family:'Courier New',monospace;font-weight:700;color:var(--ocean-dark)">${tx.id}

</div>              
<div style="font-size:0.68rem;color:var(--text-light)">${dt.toLocaleDateString('en-PH',{month:'short',day:'numeric'}
)}
 · ${time}
 · ${tx.payMethod}

</div>            
</div>            
<div style="font-size:0.88rem;font-weight:700;color:var(--ocean-dark)">₱${tx.total.toLocaleString()}

</div>          
</div > `;      }
).join('');    }
  }
  const catColors = {    'Entrance':'#5bbfdf',    'Venues':'#f0a500',    'Activities':'#2ecc8f'  }
;  const catContainer = el('analyticsPosCatBars');  if(catContainer){    const catTotals = {}
;    const catCounts = {}
;     filteredTxs.forEach(tx=>{      tx.items.forEach(item=>{        catTotals[item.category] = (catTotals[item.category]||0) + (item.price * item.qty);        catCounts[item.category] = (catCounts[item.category]||0) + item.qty;      }
);    }
);        const allCats = [...new Set(POS_PRODUCTS.map(p=>p.category))];    const maxVal = Math.max(...Object.values(catTotals), 1);    if(filteredTxs.length === 0){      catContainer.innerHTML='
<div style="text-align:center;padding:24px;color:var(--text-light);font-size:0.85rem;opacity:0.6;grid-column: 1 / -1">No POS sales in the selected period
</div>';    }
 else {      catContainer.innerHTML = allCats.map(cat=>{        const value = catTotals[cat]||0;        const count = catCounts[cat]||0;        const pct = Math.round((value/maxVal)*100);        const color = catColors[cat] || '#888';        return `
                < div style = "margin-bottom:12px" >            
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">              <span style="font-size:0.88rem;color:var(--text);font-weight:600">${cat}
</span>              
<div style="display:flex;gap:12px;font-size:0.82rem">                <span style="color:var(--text-light)">${count}
 units sold</span>                <span style="font-weight:700;color:var(--ocean-dark)">₱${value.toLocaleString()}
 (${pct}
%)</span>              
</div>            
</div>            
<div style="height:10px;background:rgba(91,191,223,0.1);border-radius:5px;overflow:hidden">              
<div class="pos-cat-bar" style="width:0%;height:100%;background:${color}
;border-radius:5px;transition:width 0.8s cubic-bezier(0.4, 0, 0.2, 1)" data-target="${pct}
">
</div>            
</div>          
</div > `;      }
).join('');      setTimeout(() => {        catContainer.querySelectorAll('.pos-cat-bar').forEach(bar => {          bar.style.width = bar.dataset.target + '%';        }
);      }
, 50);    }
  }
}
/* ── VENUE POPULARITY CHART ── */const VENUE_POPULARITY={  week:{    label:'Last 7 Days',    venues:[      {name:'Ocean Breeze Suite',key:'room-a',bookings:3,pct:50,color:'linear-gradient(135deg,#5bbfdf,#2d9ec0)'}
,      {name:'Seaside Canopy',key:'canopy',bookings:2,pct:33,color:'linear-gradient(135deg,#f0a500,#d09000)'}
,      {name:'Coral Cove Room',key:'room-b',bookings:1,pct:17,color:'linear-gradient(135deg,#2ecc8f,#1a9060)'}
,    ]  }
,  month:{    label:'Last 30 Days',    venues:[      {name:'Ocean Breeze Suite',key:'room-a',bookings:9,pct:43,color:'linear-gradient(135deg,#5bbfdf,#2d9ec0)'}
,      {name:'Coral Cove Room',key:'room-b',bookings:7,pct:33,color:'linear-gradient(135deg,#2ecc8f,#1a9060)'}
,      {name:'Seaside Canopy',key:'canopy',bookings:5,pct:24,color:'linear-gradient(135deg,#f0a500,#d09000)'}
,    ]  }
,  quarter:{    label:'Last 3 Months',    venues:[      {name:'Ocean Breeze Suite',key:'room-a',bookings:22,pct:41,color:'linear-gradient(135deg,#5bbfdf,#2d9ec0)'}
,      {name:'Seaside Canopy',key:'canopy',bookings:18,pct:33,color:'linear-gradient(135deg,#f0a500,#d09000)'}
,      {name:'Coral Cove Room',key:'room-b',bookings:14,pct:26,color:'linear-gradient(135deg,#2ecc8f,#1a9060)'}
,    ]  }
,  year:{    label:'Last 12 Months',    venues:[      {name:'Ocean Breeze Suite',key:'room-a',bookings:78,pct:39,color:'linear-gradient(135deg,#5bbfdf,#2d9ec0)'}
,      {name:'Seaside Canopy',key:'canopy',bookings:65,pct:32,color:'linear-gradient(135deg,#f0a500,#d09000)'}
,      {name:'Coral Cove Room',key:'room-b',bookings:58,pct:29,color:'linear-gradient(135deg,#2ecc8f,#1a9060)'}
,    ]  }
}
;function renderVenueChart(range){  const container=document.getElementById('venueChart');  const label=document.getElementById('venuePeriodLabel');  if(!container)return;  const data=VENUE_POPULARITY[range]||VENUE_POPULARITY.month;  if(label)label.textContent=data.label+' — '+data.venues.reduce((s,v)=>s+v.bookings,0)+' total bookings';  // Sort by pct descending  const sorted=[...data.venues].sort((a,b)=>b.pct-a.pct);  container.innerHTML=sorted.map((v,i)=>`
                < div style = "margin-bottom:${i<sorted.length-1?'18':'6'}
px">      
                < div style = "display:flex;justify-content:space-between;align-items:center;margin-bottom:6px" >        <span style="font-size:0.83rem;color:var(--text);font-weight:500">${v.name}
</span>        
<div style="display:flex;align-items:center;gap:8px">          <span style="font-size:0.75rem;color:var(--text-light)">${v.bookings}
 bookings</span>          <span style="font-size:0.83rem;font-weight:700;color:var(--ocean-dark);min-width:36px;text-align:right">${v.pct}
%</span>        
</div>      
</div >
                <div style="height:9px;background:rgba(91,191,223,0.15);border-radius:5px;overflow:hidden">
                  <div class="venue-bar" style="width:0%;height:100%;background:${v.color}
;border-radius:5px;transition:width 0.7s cubic-bezier(0.4,0,0.2,1)" data-target="${v.pct}
">
                  </div>
                </div>    
</div > `).join('');  // Animate bars after render  requestAnimationFrame(()=>{    requestAnimationFrame(()=>{      container.querySelectorAll('.venue-bar').forEach(bar=>{        bar.style.width=bar.dataset.target+'%';      }
);    }
);  }
);}
/* ── REVENUE CHART ── */let currentChartType='bar';const CHART_DATA={  week:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],revenue:[8200,6400,11500,9300,14200,18700,15600],bookings:[1,1,2,1,2,3,2]}
,  month:{labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],revenue:[42000,38000,55000,49000,62000,75000,88000,95000,71000,58000,45000,82000],bookings:[4,3,5,4,6,7,8,9,6,5,4,7]}
,  quarter:{labels:['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'],revenue:[18000,22000,19500,24000,28000,21000,32000,35000,29000,38000,41000,45000],bookings:[2,2,2,3,3,2,3,4,3,4,4,5]}
,  year:{labels:['2020','2021','2022','2023','2024','2025'],revenue:[210000,185000,320000,410000,520000,490000],bookings:[18,15,28,35,44,40]}
}
;function setChartType(type,btn){  currentChartType=type;  document.querySelectorAll('.chart-tab-btn').forEach(b=>b.classList.remove('active'));  btn.classList.add('active');  drawRevenueChart();}
function drawRevenueChart(){  const canvas=document.getElementById('revenueCanvas');  if(!canvas)return;  const range=document.getElementById('analyticsRange')?document.getElementById('analyticsRange').value:'month';  const data=CHART_DATA[range];  const dpr=window.devicePixelRatio||1;  const container=canvas.parentElement;  const W=container.clientWidth||600;  const H=220;  canvas.width=W*dpr;  canvas.height=H*dpr;  canvas.style.width=W+'px';  canvas.style.height=H+'px';  const ctx=canvas.getContext('2d');  ctx.scale(dpr,dpr);  ctx.clearRect(0,0,W,H);  const pad={top:20,right:20,bottom:40,left:60}
;  const cW=W-pad.left-pad.right;  const cH=H-pad.top-pad.bottom;  const n=data.labels.length;  const maxRev=Math.max(...data.revenue)*1.15;  const maxBook=Math.max(...data.bookings)*1.15;  // Grid lines  ctx.strokeStyle='rgba(91,191,223,0.15)';  ctx.lineWidth=1;  for(let i=0;i<=4;i++){    const y=pad.top+cH*(1-i/4);    ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(pad.left+cW,y);ctx.stroke();    ctx.fillStyle='rgba(58,122,144,0.6)';    ctx.font=`10px Jost, sans - serif`;    ctx.textAlign='right';    ctx.fillText('₱'+(maxRev*i/4/1000).toFixed(0)+'k',pad.left-6,y+3);  }
  if(currentChartType==='bar'){    const grp=2,gap=4,grpGap=10;    const barW=(cW/n-grpGap)/grp-gap/grp;    data.labels.forEach((lbl,i)=>{      const grpX=pad.left+i*(cW/n);      // Revenue bar      const revH=(data.revenue[i]/maxRev)*cH;      const revX=grpX+grpGap/2;      const revY=pad.top+cH-revH;      const grad=ctx.createLinearGradient(0,revY,0,revY+revH);      grad.addColorStop(0,'#5bbfdf');grad.addColorStop(1,'#2d9ec0');      ctx.fillStyle=grad;      ctx.beginPath();      ctx.roundRect(revX,revY,barW,revH,4);      ctx.fill();      // Bookings bar (scaled to same height axis)      const bkH=(data.bookings[i]/maxBook)*cH*0.7;      const bkX=revX+barW+gap;      const bkY=pad.top+cH-bkH;      const grad2=ctx.createLinearGradient(0,bkY,0,bkY+bkH);      grad2.addColorStop(0,'#2ecc8f');grad2.addColorStop(1,'#1a9060');      ctx.fillStyle=grad2;      ctx.beginPath();      ctx.roundRect(bkX,bkY,barW,bkH,4);      ctx.fill();      // Label      ctx.fillStyle='rgba(58,122,144,0.75)';      ctx.font=`10px Jost, sans - serif`;      ctx.textAlign='center';      ctx.fillText(lbl,grpX+cW/(n*2),pad.top+cH+14);    }
);  }
 else {    // Line chart    const pts=data.revenue.map((v,i)=>({x:pad.left+i*(cW/(n-1)),y:pad.top+cH-(v/maxRev)*cH}
));    // Fill    const fillGrad=ctx.createLinearGradient(0,pad.top,0,pad.top+cH);    fillGrad.addColorStop(0,'rgba(91,191,223,0.25)');fillGrad.addColorStop(1,'rgba(91,191,223,0)');    ctx.beginPath();    ctx.moveTo(pts[0].x,pad.top+cH);    pts.forEach(p=>ctx.lineTo(p.x,p.y));    ctx.lineTo(pts[pts.length-1].x,pad.top+cH);    ctx.closePath();ctx.fillStyle=fillGrad;ctx.fill();    // Line    ctx.beginPath();ctx.strokeStyle='#2d9ec0';ctx.lineWidth=2.5;ctx.lineJoin='round';    pts.forEach((p,i)=>i===0?ctx.moveTo(p.x,p.y):ctx.lineTo(p.x,p.y));    ctx.stroke();    // Dots    pts.forEach(p=>{      ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);      ctx.fillStyle='white';ctx.fill();      ctx.strokeStyle='#2d9ec0';ctx.lineWidth=2;ctx.stroke();    }
);    // Labels    data.labels.forEach((lbl,i)=>{      const x=pad.left+i*(cW/(n-1));      ctx.fillStyle='rgba(58,122,144,0.75)';      ctx.font=`10px Jost, sans - serif`;      ctx.textAlign='center';      ctx.fillText(lbl,x,pad.top+cH+14);    }
);  }
}
/* ── REVIEWS & REPLY SYSTEM ── */const REVIEWS=[  {id:1,name:'Maria Santos',venue:'Ocean Breeze Suite',date:'January 15, 2025',stars:5,text:'Absolutely loved our stay at SeaSide View! The Ocean Breeze Suite was spacious and beautifully decorated. The staff went above and beyond to make our family reunion special. The snorkeling activity was incredible — we saw so many colorful fish!',reply:null}
,  {id:2,name:'James Tiu',venue:'Seaside Canopy',date:'December 28, 2024',stars:5,text:'We celebrated our wedding anniversary at the Seaside Canopy and it was magical! The sunset views were breathtaking. The resort arranged everything perfectly — from the decorations to the food. Thank you for making our special day unforgettable!',reply:null}
,  {id:3,name:'Ana Reyes',venue:'Coral Cove Room',date:'November 10, 2024',stars:5,text:'Perfect venue for our company retreat! The Coral Cove Room comfortably accommodated our team of 18. Loved the paddleboarding activity — great team bonding experience. The weather and tide information they provided before our stay was really helpful for planning our activities.',reply:null}
,  {id:4,name:'Roberto Lim',venue:'Ocean Breeze Suite',date:'October 5, 2024',stars:4,text:'Beautiful beachfront location and very clean facilities. The staff were friendly and helpful. Check-in was a bit slow but overall a great experience. The food packages were excellent value for money. Will definitely come back!',reply:'Thank you so much for your kind words, Roberto! We apologize for the slow check-in experience and have since improved our process. We look forward to welcoming you back soon! 🌊',replyDate:'October 6, 2024'}
,  {id:5,name:'Christine Go',venue:'Seaside Canopy',date:'September 20, 2024',stars:3,text:'Nice venue but the canopy had some minor maintenance issues during our event. The team responded quickly to fix them, which was appreciated. The view is stunning and food was great. With some improvements to facilities this would easily be 5 stars.',reply:null}
];function renderReviews(){  const container=document.getElementById('reviewsList');  if(!container)return;  container.innerHTML=REVIEWS.map(r=>`
                < div class="review-card" id = "review-${r.id}
              ">      
                < div style = "display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px" >        
<div>          
<div style="font-weight:600;font-size:0.95rem;color:var(--ocean-dark);margin-bottom:4px">${r.name}

</div>          
<div style="font-size:0.78rem;color:var(--text-light)">${r.venue}
 • ${r.date}

</div>        
</div>        
<div style="font-size:1.1rem;line-height:1">${'⭐'.repeat(r.stars)}
<span style="font-size:0.72rem;color:var(--text-light);margin-left:4px">${r.stars}
/5</span>
</div>      
</div >
                <div style="color:var(--text);font-size:0.88rem;line-height:1.7;margin-bottom:12px">${r.text}

                </div>      ${
                r.reply ? `        
<div class="existing-reply">          
<div class="existing-reply-label">✉️ Admin Reply
</div>          
<div class="existing-reply-text">${r.reply}

</div>          
<div class="existing-reply-meta">Replied on ${r.replyDate}

</div>        
</div>      `: ''
              }
      
<div style="display:flex;gap:8px;margin-top:12px;align-items:center">        <button class="action-btn ${r.reply?'edit':'view'}
" onclick="toggleReplyBox(${r.id}
)" id="replyToggleBtn-${r.id}
">          ${r.reply?'✏️ Edit Reply':'✉️ Reply'}
        </button>        ${r.reply?`<span style="font-size:0.75rem;color:#1a9060;font-weight:600">✓ Replied</span>`:'<span style="font-size:0.75rem;color:var(--warning);font-weight:600">⏳ Awaiting reply</span>'}
      
</div>      
<div class="review-reply-box" id="replyBox-${r.id}
">        
<div style="font-size:0.75rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--ocean-deep);margin-bottom:8px">✉️ ${r.reply?'Edit Your Reply':'Write a Reply'}
 to ${r.name}

</div>        <textarea id="replyText-${r.id}
" placeholder="Type your response here...">${r.reply||''}
</textarea>        
<div class="reply-actions">          <button class="reply-cancel-btn" onclick="toggleReplyBox(${r.id}
)">Cancel</button>          <button class="reply-send-btn" onclick="sendReply(${r.id}
)">📨 Send Reply</button>        
</div>      
</div>    
</div > `).join('');}
function toggleReplyBox(id){  const box=document.getElementById('replyBox-'+id);  box.classList.toggle('show');  if(box.classList.contains('show')){    setTimeout(()=>document.getElementById('replyText-'+id).focus(),50);  }
}
function sendReply(id){  const text=document.getElementById('replyText-'+id).value.trim();  if(!text){alert('Please type a reply before sending.');return;}
  const review=REVIEWS.find(r=>r.id===id);  if(!review)return;  const now=new Date();  const dateStr=now.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}
);  review.reply=text;  review.replyDate=dateStr;  renderReviews();  // Show brief success toast  const toast=document.createElement('div');  toast.style.cssText='position:fixed;bottom:30px;right:30px;background:linear-gradient(135deg,#2ecc8f,#1a9060);color:white;padding:14px 24px;border-radius:12px;font-size:0.88rem;font-weight:600;z-index:9999;box-shadow:0 8px 24px rgba(46,204,143,0.35);animation:fadeInUp 0.3s ease';  toast.textContent='✓ Reply sent successfully!';  document.body.appendChild(toast);  setTimeout(()=>toast.remove(),3000);}
function exportAnalytics(){  alert('Exporting analytics report...\n\nIn production, this would generate a detailed PDF or Excel report with charts and insights.');}
function exportFeedback(){  alert('Exporting customer feedback...\n\nIn production, this would export all reviews and ratings to CSV/Excel.');}
// Staff Management functions
function renderStaffTable(){  const tbody=document.getElementById('staffTableBody');  if(!tbody)return;    tbody.innerHTML=STAFF_ACCOUNTS.map(s=>`    < tr >      <td data-label="Name">        
<div style="font-weight:600;color:var(--ocean-dark)">${s.name}

</div>      </td>      <td data-label="Username">${s.username}
</td>      <td data-label="Role">        <span class="status-badge ${s.role==='admin'?'checked-in':'confirmed'}
" style="text-transform:capitalize">          ${s.role==='admin'?'👑 Admin':'👤 Staff'}
        </span>      </td>      <td data-label="Email">${s.email}
</td>      <td data-label="Status">        <span class="status-badge ${s.status==='active'?'confirmed':'cancelled'}
" style="text-transform:capitalize">          ${s.status}
        </span>      </td>      <td data-label="Last Active">${s.lastActive}
</td>      <td data-label="Actions">        
<div class="action-btns">          <button class="action-btn view" onclick="viewStaffDetails(${s.id}
)">👁️ View</button>          <button class="action-btn edit" onclick="editStaff(${s.id}
)">✏️ Edit</button>        
</div>      </td>    </tr > `).join('');    document.getElementById('totalStaff').textContent=STAFF_ACCOUNTS.length;  document.getElementById('activeStaff').textContent=STAFF_ACCOUNTS.filter(s=>s.status==='active').length;}
function addNewStaff(){  window._feId = null; // Add mode    // Reset fields  document.getElementById('feAvatar').textContent = '👤';  document.getElementById('feTitle').textContent = 'Add New Staff';  document.getElementById('feSubtitle').textContent = 'Resort Management';    document.getElementById('feName').value = '';  document.getElementById('feUsername').value = '';  document.getElementById('feUsername').disabled = false;  document.getElementById('feEmail').value = '';  document.getElementById('feRole').value = 'staff';  document.getElementById('feStatus').value = 'active';  document.getElementById('feNewPw').value = '';  document.getElementById('feConfirmPw').value = '';    document.getElementById('fePwNote').textContent = 'Set an initial login password.';  document.getElementById('feSaveBtn').textContent = '✨ Create Staff Account';    // Show panel  document.getElementById('floatEditBackdrop').classList.add('show');  document.getElementById('floatEditPanel').classList.add('show');  document.body.style.overflow = 'hidden';}
function viewStaffDetails(id){  const staff=STAFF_ACCOUNTS.find(s=>s.id===id);  if(!staff)return;  window._smId=id;  window._smName=staff.name;  const isAdmin=staff.role==='admin';  document.getElementById('smAvatar').textContent=isAdmin?'👑':'👤';  document.getElementById('smName').textContent=staff.name;  document.getElementById('smRoleBadge').textContent=isAdmin?'👑 Administrator':'👤 Staff Member';  document.getElementById('smUsername').textContent='@'+staff.username;  document.getElementById('smEmail').textContent=staff.email;  const isActive=staff.status==='active';  document.getElementById('smStatus').innerHTML=`< span class="staff-status-chip ${isActive?'active':'inactive'}
              ">${isActive?'● Active':'○ Inactive'}
</span > `;  document.getElementById('smLastActive').textContent=staff.lastActive;  document.getElementById('smCreated').textContent=staff.createdDate;    const toggleBtn=document.getElementById('smToggleBtn');  toggleBtn.textContent=isActive?'⏸ Deactivate':'▶ Activate';  document.getElementById('staffProfileModal').classList.add('show');  document.body.style.overflow='hidden';}
function closeStaffModal(){  document.getElementById('staffProfileModal').classList.remove('show');  document.body.style.overflow='';}
function toggleStaffStatus(id){  const staff=STAFF_ACCOUNTS.find(s=>s.id===id);  if(!staff)return;    const action = staff.status === 'active' ? 'Deactivate' : 'Reactivate';  if(!confirm(`Are you sure you want to ${ action.toLowerCase() }
 ${ staff.name }
              's account?`)) return;  staff.status=staff.status==='active'?'inactive':'active';  renderStaffTable();  // Refresh modal  viewStaffDetails(id);}
              function editStaff(id) {
                const staff = STAFF_ACCOUNTS.find(s => s.id === id); if (!staff) return;  // Close view modal if open  closeStaffModal();  window._feId = id; // Edit mode  // Populate header  const isAdmin = staff.role === 'admin';  document.getElementById('feAvatar').textContent = isAdmin ? '👑' : '👤';  document.getElementById('feTitle').textContent = staff.name;  document.getElementById('feSubtitle').textContent = isAdmin ? 'Administrator' : 'Staff Member';  // Populate fields  document.getElementById('feName').value = staff.name;  document.getElementById('feUsername').value = staff.username;  document.getElementById('feEmail').value = staff.email;  document.getElementById('feRole').value = staff.role;  document.getElementById('feStatus').value = staff.status;  document.getElementById('feNewPw').value = '';  document.getElementById('feConfirmPw').value = '';  document.getElementById('fePwNote').textContent = 'Leave blank to keep the current password.';  document.getElementById('feSaveBtn').textContent = '💾 Save Changes';  // Lock username for the main admin  document.getElementById('feUsername').disabled = staff.username === 'admin';  // Show panel  document.getElementById('floatEditBackdrop').classList.add('show');  document.getElementById('floatEditPanel').classList.add('show');  document.body.style.overflow = 'hidden';}
                function closeFloatEdit() {
                  const panel = document.getElementById('floatEditPanel'); const backdrop = document.getElementById('floatEditBackdrop'); panel.style.animation = 'floatEditOut 0.25s ease both'; setTimeout(() => { panel.classList.remove('show'); panel.style.animation = ''; backdrop.classList.remove('show'); document.body.style.overflow = ''; }
                    , 230);
                }
                function saveFloatEdit() {
                  const id = window._feId; const isAddMode = id === null; const staff = isAddMode ? null : STAFF_ACCOUNTS.find(s => s.id === id); const name = document.getElementById('feName').value.trim(); const username = document.getElementById('feUsername').value.trim(); const email = document.getElementById('feEmail').value.trim(); const role = document.getElementById('feRole').value; const status = document.getElementById('feStatus').value; const newPw = document.getElementById('feNewPw').value; const confirmPw = document.getElementById('feConfirmPw').value; if (!name || !username || !email) { showFeToast('⚠️ Name, username, and email are required.', true); return; }
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFeToast('⚠️ Please enter a valid email.', true); return; }
                  if (isAddMode && !newPw) { showFeToast('⚠️ Please set an initial password.', true); return; }
                  if (newPw) {
                    if (newPw.length < 6) { showFeToast('⚠️ Password must be at least 6 characters.', true); return; }
                    if (newPw !== confirmPw) { showFeToast('⚠️ Passwords do not match.', true); return; }
                  }
                  // Check duplicate username for add mode  if(isAddMode && STAFF_ACCOUNTS.some(s=>s.username===username)){    showFeToast('⚠️ Username already taken.', true); return;  }
                  if (isAddMode) {
                    const newStaff = { id: STAFF_ACCOUNTS.length ? Math.max(...STAFF_ACCOUNTS.map(s => s.id)) + 1 : 1, name, username, email, role, status, lastActive: 'Never', createdDate: new Date().toISOString().split('T')[0] }
                      ; STAFF_ACCOUNTS.push(newStaff);
                  }
                  else { staff.name = name; staff.username = username; staff.email = email; staff.role = role; staff.status = status; }
                  renderStaffTable(); closeFloatEdit(); setTimeout(() => showFeToast(isAddMode ? '✨ New staff account created!' : '✅ Staff account updated!'), 260);
                }
                function showFeToast(msg, isErr) {
                  let t = document.getElementById('feToastEl'); if (!t) { t = document.createElement('div'); t.id = 'feToastEl'; t.className = 'fe-toast'; document.body.appendChild(t); }
                  t.style.background = isErr ? 'linear-gradient(135deg,#e05252,#c0392b)' : 'linear-gradient(135deg,var(--ocean),var(--ocean-dark))'; t.textContent = msg; setTimeout(() => { t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)'; }
                    , 10); setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(20px)'; }
                      , 3200);
                }
                // Auto-login check on page load
window.addEventListener('DOMContentLoaded', function(){  const role = sessionStorage.getItem('ssv_role');  const user = sessionStorage.getItem('ssv_user');  if(role === 'admin' && user){    handleLogin();  }
              }
);// Close staff modal on Escape
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeStaffModal();}
);
  