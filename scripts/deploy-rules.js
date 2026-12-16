// Deploys firestore.rules to the live project (no Firebase CLI needed):
//   node scripts/deploy-rules.js
// Uses serviceAccountKey.json at repo root (gitignored).
const admin = require("firebase-admin");
const fs = require("fs");
const path = require("path");

admin.initializeApp({
  credential: admin.credential.cert(require(path.join(__dirname, "..", "serviceAccountKey.json"))),
});
const source = fs.readFileSync(path.join(__dirname, "..", "firestore.rules"), "utf8");
admin.securityRules().releaseFirestoreRulesetFromSource(source)
    .then((r) => console.log("Deployed ruleset", r.name))
    .catch((e) => {
      console.error(e.message);
      process.exit(1);
    });
