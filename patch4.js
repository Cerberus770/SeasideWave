const fs = require('fs');

try {
  let staff = fs.readFileSync('C:/xampp1/htdocs/SeaSide/staff.html', 'utf8');
  let admin = fs.readFileSync('C:/xampp1/htdocs/SeaSide/admin.html', 'utf8');

  // 3. HTML View
  const htmlRegex = /(<!-- ANNOUNCEMENTS VIEW -->.*?)<!-- POS VIEW -->/s;
  const htmlMatch = staff.match(htmlRegex);
  if (htmlMatch && !admin.includes('id="view-announcements"')) {
    admin = admin.replace(
      /(<div class="view" id="view-pos">)/,
      htmlMatch[1] + '$1'
    );
  } else { console.log('HTML match failed or already exists'); }

  fs.writeFileSync('C:/xampp1/htdocs/SeaSide/admin.html', admin, 'utf8');
  console.log("Admin.html HTML patch script complete!");
} catch(e) {
  console.log(e);
}
