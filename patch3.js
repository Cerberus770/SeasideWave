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
  const cssRegex = /(\/\* ── ANNOUNCEMENTS ── \*\/.*?)(\/\* ── MOBILE HAMBURGER ── \*\/)/s;
  const cssMatch = staff.match(cssRegex);
  if (cssMatch && !admin.includes('/* ── ANNOUNCEMENTS ── */')) {
    admin = admin.replace(
      /(\/\* ── MOBILE HAMBURGER ── \*\/)/s, 
      cssMatch[1] + '$1'
    );
  }

  // 3. HTML View
  const htmlRegex = /(<!-- ANNOUNCEMENTS VIEW -->.*?)<!-- POS PAGE -->/s;
  const htmlMatch = staff.match(htmlRegex);
  if (htmlMatch && !admin.includes('id="view-announcements"')) {
    // Inject before cashier tab or POS PAGE in admin.html ? 
    // Wait, admin.html doesn't have "POS PAGE". It has "<!-- POS VIEW -->" or something?
    // Let's use <div class="view" id="view-pos">
    admin = admin.replace(
      /(<div class="view" id="view-pos">)/,
      htmlMatch[1] + '$1'
    );
  } else { console.log('HTML match failed or already exists'); }


  // 4. JS global
  const jsRegex = /(\/\/ ─── ANNOUNCEMENTS ───────────────────────────────────────────────────────────.*?)(?:\/\/ ─── LOST & FOUND)/s;
  const jsMatch = staff.match(jsRegex);
  if (jsMatch && !admin.includes('let ANNOUNCEMENTS = [')) {
    // Find // Staff accounts data
    admin = admin.replace(
      /(\/\/ Staff accounts data)/,
      jsMatch[1] + '\n$1'
    );
  }

  // 5. JS Functions
  const jsFnRegex = /(function switchAnnTab\(tab\).*?)(\/\/ ─── LOST & FOUND FUNCTIONS|\/\/ Analytics functions)/s;
  const jsFnMatch = staff.match(jsFnRegex);
  if (jsFnMatch && !admin.includes('function switchAnnTab(tab)')) {
    admin = admin.replace(
      /(\/\/ Analytics functions)/,
      "// Announcements Functions \n" + jsFnMatch[1] + '\n$1'
    );
  }

  // 6. showView hook
  if (!admin.includes("if(view==='announcements')")) {
    admin = admin.replace(
      /(if\(view==='pos'\)\{initPOS\(\);showPosTab\('cashier'\);\})/,
      "$1\n  if(view==='announcements'){renderAnnouncements();renderAnnPreview();}"
    );
  }

  fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
  console.log("Admin.html patch script complete!");
} catch(e) {
  console.log(e);
}
