const { initializeApp } = require("firebase/app");
const { getFirestore, collection, addDoc } = require("firebase/firestore");
const fs = require("fs");
const path = require("path");

// Firebase config (replace with your own)
const firebaseConfig = {
    apiKey: "AIzaSyDI2iYuymid1RWOrhRyng5LeuFufyQFv-U",
    authDomain: "camel-delivery-be648.firebaseapp.com",
    databaseURL: "https://camel-delivery-be648-default-rtdb.europe-west1.firebasedatabase.app/",
    projectId: "camel-delivery-be648",
    storageBucket: "camel-delivery-be648.appspot.com",
    messagingSenderId: "150220989438",
    appId: "1:150220989438:android:ffc19acea420cb021a96af",
    measurementId: "10008569385",
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Folder with JSON files
const folderPath = path.join(process.cwd(), "users-json");

async function importUsers() {
  try {
    const files = fs.readdirSync(folderPath);

    for (const file of files) {
      if (file.endsWith(".json")) {
        const filePath = path.join(folderPath, file);
        const rawData = fs.readFileSync(filePath, "utf-8");
        const userData = JSON.parse(rawData);

        // Add document with auto ID
        await addDoc(collection(db, "couriers"), userData);

        console.log(`✅ Imported ${file}`);
      }
    }
    console.log("🎉 All users imported successfully!");
  } catch (err) {
    console.error("❌ Error importing users:", err);
  }
}

importUsers();
