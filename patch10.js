const fs = require('fs');

let admin = fs.readFileSync('C:/xampp1/htdocs/SeaSide/admin.html', 'utf8');
let staff = fs.readFileSync('C:/xampp1/htdocs/SeaSide/staff.html', 'utf8');

if (!admin.includes('let ANNOUNCEMENTS = [')) {
    const allLines = staff.split('\n');
    let startIdx = -1;
    let endIdx = -1;
    for(let i=0; i<allLines.length; i++){
        if (allLines[i].includes('let ANNOUNCEMENTS = [')) startIdx = i - 1; // get the comment before
        if (allLines[i].includes('END ANNOUNCEMENTS') && startIdx > -1 && i > startIdx) {
            endIdx = i + 1; // get the line itself
            break;
        }
    }
    
    if(startIdx > -1 && endIdx > -1) {
        const jsBlock = allLines.slice(startIdx, endIdx).join('\n');
        admin = admin.replace('// Staff accounts data', jsBlock + '\n\n// Staff accounts data');
        fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
        console.log("Fixed JS array and function injection!");
    } else {
        console.log("Not found bounds: ", startIdx, endIdx);
    }
} else { console.log('Already has JS Arrays'); }
