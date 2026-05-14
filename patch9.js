const fs = require('fs');

let admin = fs.readFileSync('C:/xampp1/htdocs/SeaSide/admin.html', 'utf8');
let staff = fs.readFileSync('C:/xampp1/htdocs/SeaSide/staff.html', 'utf8');

console.log("Check HTML View:", admin.includes('id="view-announcements"'));
console.log("Check CSS:", admin.includes('.ann-layout {'));
console.log("Check JS logic:", admin.includes('let ANNOUNCEMENTS = ['));

if (!admin.includes('let ANNOUNCEMENTS = [')) {
    // Manually split and find bounds instead of guessing exact matches
    const allLines = staff.split('\n');
    let startIdx = -1;
    let endIdx = -1;
    for(let i=0; i<allLines.length; i++){
        if (allLines[i].includes('let ANNOUNCEMENTS = [')) startIdx = i;
        if (allLines[i].includes('LOST & FOUND') && startIdx > -1 && i > startIdx) {
            endIdx = i;
            break;
        }
    }
    
    if(startIdx > -1 && endIdx > -1) {
        const jsBlock = allLines.slice(startIdx, endIdx).join('\n');
        admin = admin.replace('// Staff accounts data', jsBlock + '\n// Staff accounts data');
        fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
        console.log("Fixed JS array injection!");
    } else {
        console.log(startIdx, endIdx);
    }
}

if (!admin.includes('.ann-layout {')) {
    const allLines = staff.split('\n');
    let startIdx = -1;
    let endIdx = -1;
    for(let i=0; i<allLines.length; i++){
        if (allLines[i].includes('.ann-layout {')) startIdx = i;
        if (allLines[i].includes('/* ── MOBILE HAMBURGER ── */') && startIdx > -1 && i > startIdx) {
            endIdx = i;
            break;
        }
    }
    
    if(startIdx > -1 && endIdx > -1) {
        const cssBlock = allLines.slice(startIdx, endIdx).join('\n');
        admin = admin.replace('</style>', cssBlock + '\n</style>');
        fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
        console.log("Fixed CSS injection!");
    } else {
        console.log(startIdx, endIdx);
    }
}
