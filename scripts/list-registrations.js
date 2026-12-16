// Prints every registration from the website form as CSV:
//   node scripts/list-registrations.js > registrations.csv
// Uses serviceAccountKey.json at repo root (gitignored).
const admin = require("firebase-admin");
const path = require("path");

admin.initializeApp({
  credential: admin.credential.cert(require(path.join(__dirname, "..", "serviceAccountKey.json"))),
});
const cols = ["createdAt", "course", "name", "email", "phone", "country", "experience", "message"];
const esc = (v) => `"${String(v ?? "").replace(/"/g, "\"\"")}"`;

admin.firestore().collection("registrations").orderBy("createdAt").get().then((snap) => {
  console.log(cols.join(","));
  snap.forEach((doc) => {
    const d = doc.data();
    if (d.createdAt) d.createdAt = d.createdAt.toDate().toISOString();
    console.log(cols.map((c) => esc(d[c])).join(","));
  });
});
