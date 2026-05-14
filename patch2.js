const fs = require('fs');

try {
  let staff = fs.readFileSync('C:/xampp1/htdocs/SeaSide/staff.html', 'utf8');
  let admin = fs.readFileSync('C:/xampp1/htdocs/SeaSide/admin.html', 'utf8');

  // 1. Navigation
  const navItem = `      <div class="nav-item" onclick="showView('announcements')">\n        <span class="nav-item-icon">📢</span>\n        <span>Announcements</span>\n      </div>\n`;
  if (!admin.includes("onclick=\"showView('announcements')\"")) {
    admin = admin.replace(
      /(<div class="nav-item" onclick="showView\('pos'\)">)/,
      navItem + '      $1'
    );
  }

  // 2. CSS 
  // It starts at "/* ── ANNOUNCEMENTS ── */" and goes to "/* ── LOST & FOUND ── */"
  const cssPreamble = staff.indexOf('/* ── ANNOUNCEMENTS ── */');
  let cssEnd = staff.indexOf('/* ── LOST & FOUND ── */');
  if (cssPreamble > -1 && cssEnd > -1) {
    let cssBlock = staff.substring(cssPreamble, cssEnd);
    if (!admin.includes('/* ── ANNOUNCEMENTS ── */')) {
      admin = admin.replace('</style>', cssBlock + '\n</style>');
    }
  } else { console.log('CSS NOT FOUND'); }

  // 3. JS Arrays & Functions combined
  // Everything from "// ─── ANNOUNCEMENTS" to "// ─── LOST & FOUND" block
  const jsStart = staff.indexOf('// ─── ANNOUNCEMENTS ────────────────────────');
  const jsEnd = staff.indexOf('// ─── LOST & FOUND ────────────────────────');
  if (jsStart > -1 && jsEnd > -1) {
    let jsBlock = staff.substring(jsStart, jsEnd);
    if (!admin.includes('let ANNOUNCEMENTS = [')) {
      admin = admin.replace('// ─── LOST & FOUND ────────────────────────', jsBlock + '\n// ─── LOST & FOUND ────────────────────────');
    }
  } else { console.log('JS NOT FOUND'); }
  
  // 4. showView hook
  if (!admin.includes("if(view==='announcements')")) {
    admin = admin.replace(
      /(if\(view==='pos'\)\{initPOS\(\);showPosTab\('cashier'\);\})/,
      "$1\n  if(view==='announcements'){renderAnnouncements();renderAnnPreview();}" // update hook
    );
  }

  fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
  console.log('Done patching admin!');
} catch(e) { console.log(e); }
