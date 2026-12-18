# Shuvojit Store — মডিফাই করার গাইড

| কী বদলাবেন | কোন ফাইলে |
|---|---|
| নাম, ইমেইল, ফোন, ফেসবুক, সেকশনের লেখা, ক্যাটাগরি, FAQ | `js/config.js` |
| সেকশন লুকানো বা ক্রম বদল | `js/config.js` → `sections` |
| অ্যাপের তালিকা | অ্যাডমিন প্যানেল (`admin.html`) অথবা `apps.json` |
| রং ও ডিজাইন | `css/style.css` (একদম ওপরে `:root`-এর রংগুলো) |
| লোগো / ব্যানার | `images/logo.png`, `images/banner.jpg` (একই নামে বদলান) |
| অ্যাডমিন লগইন সেটিং | `js/admin.js`-এর ওপরে Firebase ও GitHub তথ্য |

GitHub Pages: Settings → Pages → `main` ব্রাঞ্চ → Save।
