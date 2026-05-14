const fs = require('fs');

try {
  let staff = fs.readFileSync('C:/xampp1/htdocs/SeaSide/staff.html', 'utf8');
  let admin = fs.readFileSync('C:/xampp1/htdocs/SeaSide/admin.html', 'utf8');

  const s = staff.indexOf('<!-- ANNOUNCEMENTS VIEW -->');
  const p = staff.indexOf('<div class="view" id="view-pos"');

  if (s > -1 && p > -1 && !admin.includes('id="view-announcements"')) {
    let html = staff.substring(s, p);
    admin = admin.replace(
      /(<div class="view" id="view-pos" style="display:none">)/,
      html + '    $1'
    );
    fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
    console.log("Admin.html HTML patch script complete!");
  } else {
    console.log("Already added or missing bounds.");
  }
} catch(e) {
  console.log(e);
}
