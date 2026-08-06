// Firebase Configuration and Real-time Synchronization Layer
const firebaseConfig = {
  apiKey: "AIzaSyBa8LGhlMgp_d5IYaXpepJ8xUaAMudwmvU",
  authDomain: "sweetcake-503d7.firebaseapp.com",
  projectId: "sweetcake-503d7",
  storageBucket: "sweetcake-503d7.firebasestorage.app",
  messagingSenderId: "220239655884",
  appId: "1:220239655884:web:998235f0fd734199c3a369"
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();

    const collectionsMapping = {
        'cakes_inventory': { col: 'cakes', defaultKey: 'cakes_inventory' },
        'cakes_orders': { col: 'orders', defaultKey: 'cakes_orders' },
        'cakes_owners': { col: 'customers', defaultKey: 'cakes_owners' },
        'cakes_users': { col: 'users', defaultKey: 'cakes_users' },
        'cakes_reviews': { col: 'reviews', defaultKey: 'cakes_reviews' },
        'cakes_messages': { col: 'messages', defaultKey: 'cakes_messages' },
        'cakes_notifications': { col: 'notifications', defaultKey: 'cakes_notifications' }
    };

    // Global Database Sync Helper
    window.dbSync = {
        isSyncingFromFirestore: false,
        
        // Method to save/modify a list of records in Firestore
        save: async function(key, dataArray) {
            const map = collectionsMapping[key];
            if (!map) return;

            console.log(`Syncing ${key} to Firestore...`, dataArray);
            
            for (const item of dataArray) {
                if (item.id) {
                    await db.collection(map.col).doc(item.id.toString()).set(item);
                }
            }

            // Clean up any deleted items in Firestore that are not in dataArray
            try {
                const currentIds = dataArray.map(item => item.id.toString());
                const snapshot = await db.collection(map.col).get();
                snapshot.forEach(async (doc) => {
                    if (!currentIds.includes(doc.id)) {
                        await db.collection(map.col).doc(doc.id).delete();
                    }
                });
            } catch (err) {
                console.error("Error cleaning up deleted records:", err);
            }
        }
    };

    // Intercept localStorage.setItem to write changes back to Firestore in real-time
    const originalSetItem = localStorage.setItem;
    localStorage.setItem = function(key, value) {
        originalSetItem.apply(this, arguments);

        if (collectionsMapping[key] && !window.dbSync.isSyncingFromFirestore) {
            try {
                const parsed = JSON.parse(value);
                if (Array.isArray(parsed)) {
                    window.dbSync.save(key, parsed);
                }
            } catch (e) {
                console.error("Error parsing value for Firestore sync:", e);
            }
        }
    };

    // Initialize real-time synchronization listeners for each collection
    Object.keys(collectionsMapping).forEach(key => {
        const config = collectionsMapping[key];
        
        db.collection(config.col).onSnapshot((snapshot) => {
            let list = [];
            snapshot.forEach(doc => {
                list.push(doc.data());
            });

            // If Firestore is empty, seed it with the default seed data from local storage
            if (list.length === 0) {
                const localData = localStorage.getItem(key);
                if (localData) {
                    try {
                        const parsed = JSON.parse(localData);
                        if (Array.isArray(parsed) && parsed.length > 0) {
                            console.log(`Seeding empty Firestore collection ${config.col} with local data...`);
                            window.dbSync.save(key, parsed);
                            return;
                        }
                    } catch (e) {
                        console.error(e);
                    }
                }
            }

            // Update local storage without triggering recursive setItem syncs
            window.dbSync.isSyncingFromFirestore = true;
            localStorage.setItem(key, JSON.stringify(list));
            window.dbSync.isSyncingFromFirestore = false;

            // Notify application views to refresh their content
            window.dispatchEvent(new Event('databaseUpdated'));
            if (typeof window.refreshDashboards === 'function') {
                window.refreshDashboards();
            }
            if (typeof window.updateCart === 'function') {
                window.updateCart();
            }
        }, (error) => {
            console.error(`Firebase snapshot error for ${config.col}:`, error);
        });
    });
} else {
    console.error("Firebase SDK not loaded. Please make sure Firebase Compat scripts are included before firebase-db.js");
}
