// exportRestaurants.js
const admin = require("firebase-admin");
const fs = require("fs");

admin.initializeApp({
  credential: admin.credential.cert(require("./serviceAccountKeyCamel.json")),
});

const db = admin.firestore();

async function exportRestaurants() {
  const snapshot = await db.collection("users").get();
  const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  fs.writeFileSync("restaurants_data_json/users.json", JSON.stringify(data, null, 2));
  console.log("✅ Exported to restaurants_data_json/AllRestaurants.json");
}

exportRestaurants();
