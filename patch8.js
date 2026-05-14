const fs = require('fs');

let admin = fs.readFileSync('C:/xampp1/htdocs/SeaSide/admin.html', 'utf8');
let staff = fs.readFileSync('C:/xampp1/htdocs/SeaSide/staff.html', 'utf8');

// Force inject Arrays and logic.
// Find the exact boundaries again using simple splits
let annLogicStart = staff.indexOf('let ANNOUNCEMENTS = [');
let annLogicEnd = staff.indexOf('// ─── LOST & FOUND ──────────────────');

if (annLogicStart > -1 && annLogicEnd > -1 && !admin.includes('let ANNOUNCEMENTS = [')) {
    let jsCode = staff.substring(annLogicStart, annLogicEnd);
    admin = admin.replace('// Staff accounts data', jsCode + '\n// Staff accounts data');
    console.log("Injected JS logic!");
}

let cssStart = staff.indexOf('.ann-layout {');
let cssEnd = staff.indexOf('/* ── MOBILE HAMBURGER ── */');
if (cssStart > -1 && cssEnd > -1 && !admin.includes('.ann-layout {')) {
    let cssCode = staff.substring(cssStart, cssEnd);
    admin = admin.replace('</style>', cssCode + '\n</style>');
    console.log("Injected CSS!");
}

fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
