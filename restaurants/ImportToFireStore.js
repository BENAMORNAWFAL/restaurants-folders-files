const admin = require("firebase-admin");
const fs = require("fs");

// Load Firebase service account key
// const serviceAccount = require("./serviceAccountKeyCamel.json"); // Replace with your actual Firebase Admin SDK JSON file

const serviceAccount = require("./serviceAccountKeyKamel.json");
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Read JSON file
const data = JSON.parse(fs.readFileSync("./restaurants_data_json/restaurants_updated.json", "utf8"));

// Function to check for nested arrays
function hasNestedArrays(obj) {
    for (const key in obj) {
      if (Array.isArray(obj[key])) {
        for (const item of obj[key]) {
          if (Array.isArray(item)) {
            return true; // Found a nested array
          }
        }
      }
    }
    return false;
  }
  
  // Upload data to Firestore
  async function uploadData() {
    const collectionName = 'Restaurants'; // Firestore collection name
    for (const item of data) {
      if (hasNestedArrays(item)) {
        console.error(`Skipping item ${item.id} due to nested arrays`);
        continue; // Skip invalid items
      }
  
      try {
        await db.collection(collectionName).doc(item.id.toString()).set(item);
        console.log(`Uploaded item with ID: ${item.id}`);
      } catch (error) {
        console.error(`Error uploading item ${item.id}:`, error);
      }
    }
  }
  
  uploadData();


