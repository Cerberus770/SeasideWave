const fs = require('fs');
let admin = fs.readFileSync('C:/xampp1/htdocs/SeaSide/admin.html', 'utf8');
console.log(admin.includes('id="view-announcements"'));
