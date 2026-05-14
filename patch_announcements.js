const fs = require('fs');

try {
  let staff = fs.readFileSync('C:/xampp1/htdocs/SeaSide/staff.html', 'utf8');
  let admin = fs.readFileSync('C:/xampp1/htdocs/SeaSide/admin.html', 'utf8');

  // 1. Update Navigation
  const navItem = `      <div class="nav-item" onclick="showView('announcements')">
        <span class="nav-item-icon">📢</span>
        <span>Announcements</span>
      </div>\n`;
  if (!admin.includes("onclick=\"showView('announcements')\"")) {
    admin = admin.replace(
      /(<div class="nav-item" onclick="showView\('pos'\)">)/,
      navItem + '      $1'
    );
  }

  // 2. Extract and Inject View HTML
  const viewMatch = staff.match(/(<div class="view" id="view-announcements" style="display:none">.*?)<div class="view" id="view-pos"/s);
  if (viewMatch) {
    const viewHtml = viewMatch[1];
    admin = admin.replace(/<div class="view" id="view-announcements" style="display:none">.*?<\/div>\n\s*<div class="view" id="view-pos"/s, '<div class="view" id="view-pos"');
    admin = admin.replace(
      /(<div class="view" id="view-pos")/,
      viewHtml + '    $1'
    );
  } else { console.log('NO VIEW MATCH'); }

  // 3. Extract and Inject CSS
  const cssMatch = staff.match(/(\/\* Announcements Tab \*\/.*?)\/\* LF Stats Header \*\//s);
  if (cssMatch) {
    const cssHtml = cssMatch[1];
    if (!admin.includes("/* Announcements Tab */")) {
      admin = admin.replace(
        /(<\/style>)/,
        cssHtml + '\n  $1'
      );
    }
  } else { console.log('NO CSS MATCH'); }

  // 4. Extract and inject JS arrays
  const jsArrMatch = staff.match(/(let ANNOUNCEMENTS = \[.*?)(?:\/\/ ─── LOST & FOUND|\/\/ Staff accounts data)/s);
  if (jsArrMatch) {
    const jsArrays = "// ─── ANNOUNCEMENTS ───────────────────────────────────────────────────────────\n" + jsArrMatch[1];
    if (!admin.includes("let ANNOUNCEMENTS =")) {
      admin = admin.replace(
        /(\/\/ Staff accounts data)/,
        jsArrays + '\n$1'
      );
    }
  } else { console.log('NO JS ARRAY MATCH'); }

  // 5. Extract and inject JS functions
  const jsFuncsMatch = staff.match(/(function switchAnnTab\(tab\).*?)(?:\/\/ ─── LOST & FOUND FUNCTIONS|\/\/ Analytics functions)/s);
  if (jsFuncsMatch) {
    const jsFuncs = jsFuncsMatch[1];
    if (!admin.includes("function switchAnnTab(tab)")) {
      admin = admin.replace(
        /(\/\/ Analytics functions)/,
        "// Announcements Functions \n" + jsFuncs + '\n$1'
      );
    }
  } else { console.log('NO JS FUNC MATCH'); }

  // 6. Patch showView
  if (!admin.includes("if(view==='announcements')")) {
    admin = admin.replace(
      /(if\(view==='pos'\)\{initPOS\(\);showPosTab\('cashier'\);\})/,
      "$1\n  if(view==='announcements'){renderAnnouncements();renderAnnPreview();}"
    );
  }

  fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
  console.log("Successfully patched admin.html with Announcements!");
} catch(e) {
  console.error("Error:", e);
}
