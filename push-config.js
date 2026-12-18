// Phone notifications (web push) through the free Firebase project "kinemach-attendance".
// These values are public by design: they only let a phone register for notifications.
// Used by index.html and sw.js. Firebase JS SDK 13.5.1 (compat builds) is kept in fb/.
var PUSH_CONFIG = {
  vapidKey: 'BFx6XHaZZCn3hu2QGsPMGNrXQ0ED8j40C_OpZ-6qmYldWg-YJKfv8Fly4R6b6uDfcA_WKcCn9yvCsToD6mD9OoQ',
  firebase: {
    apiKey: 'AIzaSyC_iobKKilWyKb90IZNhRrk_12VJHQiDJ4',
    authDomain: 'kinemach-attendance.firebaseapp.com',
    projectId: 'kinemach-attendance',
    storageBucket: 'kinemach-attendance.firebasestorage.app',
    messagingSenderId: '639163434743',
    appId: '1:639163434743:web:9808e3c5ead1d790e735f2'
  }
};
