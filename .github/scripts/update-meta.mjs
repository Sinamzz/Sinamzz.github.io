import fs from 'node:fs';

/* توضیح پیش‌نمایش لینک صفحه‌ی ریشه رو بر اساس تعداد روز باقی‌مونده تا کنکور می‌سازه */
const TARGET = new Date('2027-07-01T08:00:00+03:30').getTime(); // ۱۰ تیر ۱۴۰۶، ۸:۰۰ صبح به وقت تهران

const remaining = TARGET - Date.now();
const days = Math.floor(Math.max(0, Math.ceil(remaining / 1000)) / 86400);
const faNumber = new Intl.NumberFormat('fa-IR', { useGrouping: false });

let description;
if (remaining <= 0) {
  description = 'روز کنکور رسید!';
} else if (days === 0) {
  description = 'امروز روز کنکوره!';
} else {
  description = `${faNumber.format(days)} روز مونده تا کنکور`;
}

const before = fs.readFileSync('index.html', 'utf8');
const after = before
  .replace(/(<meta name="description" content=")[^"]*(">)/, `$1${description}$2`)
  .replace(/(<meta property="og:description" content=")[^"]*(">)/, `$1${description}$2`)
  .replace(/(<meta name="twitter:description" content=")[^"]*(">)/, `$1${description}$2`)
  .replace(/og-image\.png\?d=\d+/g, `og-image.png?d=${days}`);

if (after === before) {
  console.log(`Meta already up to date: ${description}`);
} else {
  fs.writeFileSync('index.html', after, 'utf8');
  console.log(`Meta updated: ${description} (d=${days})`);
}
