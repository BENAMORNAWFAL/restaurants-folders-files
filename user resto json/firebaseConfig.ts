import {initializeApp, getApps, getApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
import { getDatabase } from 'firebase/database';
import { initializePerformance } from 'firebase/performance';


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

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app)
const database = getDatabase(app);
const perf = initializePerformance(app);

 


export {db, app, firebaseConfig, database, perf, auth  };