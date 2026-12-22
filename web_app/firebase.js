// Modul Koneksi Firebase Realtime Database
window.FIREBASE_DB_URL = "https://monitoring-ph-tanah-iot-default-rtdb.asia-southeast1.firebasedatabase.app";

window.fetchLatestFromFirebase = async function() {
  const res = await fetch(`${window.FIREBASE_DB_URL}/soil_ph/latest.json`);
  return res.json();
};

window.fetchHistoryFromFirebase = async function() {
  const res = await fetch(`${window.FIREBASE_DB_URL}/soil_ph/history.json`);
  return res.json();
};

window.saveLahanConfigToFirebase = async function(lahanList) {
  await fetch(`${window.FIREBASE_DB_URL}/soil_ph/config/lahan.json`, {
    method: "PUT",
    body: JSON.stringify(lahanList)
  });
};
