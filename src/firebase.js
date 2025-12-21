import { initializeApp } from 'firebase/app';

const firebaseconfig = {
    apiKey: "AIzaSyCwBkQJg4w3ocRLQj-O-IWPOUbj4Y2_RGE",
    authDomain: "chat-f1572.firebaseapp.com",
    projectId: "chat-f1572",
    storageBucket: "chat-f1572.appspot.com",
    messagingSenderId: "180585604328",
    appId: "1:180585604328:web:ca8ff771cc1121d217155d",
    measurementId: "G-NKEKW87WP5",
    databaseURL: "https://chat-f1572-default-rtdb.firebaseio.com"
}

export const app = initializeApp(firebaseconfig);
