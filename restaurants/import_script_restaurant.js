// importRestaurants.js
const admin = require("firebase-admin");
const fs = require("fs");

admin.initializeApp({
  credential: admin.credential.cert(require("./serviceAccountKeyKamel.json")),
});

const db = admin.firestore();

async function importRestaurants() {
  const data = JSON.parse(fs.readFileSync("restaurants_data_json/users.json"));
  for (const item of data) {
    await db.collection("users").doc(item.id).set(item);
  }
  console.log("✅ Imported successfully!");
}

importRestaurants();
