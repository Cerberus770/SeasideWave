const fs = require('fs');

let staff = fs.readFileSync('C:/xampp1/htdocs/SeaSide/staff.html', 'utf8');

const s = staff.indexOf('<!-- ANNOUNCEMENTS VIEW -->');
const p = staff.indexOf('<div class="view" id="view-pos"');

console.log('Announcements Start:', s);
console.log('POS Start:', p);

if (s > -1 && p > -1) {
  let html = staff.substring(s, p);
  // write to a text file to check
  fs.writeFileSync('C:/xampp1/htdocs/SeaSide/announcments_html.txt', html);
  console.log('Wrote to announcments_html.txt');
}
