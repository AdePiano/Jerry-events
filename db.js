// =============================================
// DATABASE MODULE
// Uses a JSON file as our database.
// Later you can swap this for MongoDB or MySQL.
// =============================================
const { JsonDB, Config } = require('node-json-db');
const path = require('path');

// This creates/opens a file called "jerry_db.json"
// All bookings and contacts are saved there
const db = new JsonDB(new Config(path.join(__dirname, 'jerry_db'), true, true, '/'));

// Make sure base structure exists on first run
async function initDB() {
  try {
    await db.getData('/bookings');
  } catch {
    await db.push('/bookings', []);
  }
  try {
    await db.getData('/contacts');
  } catch {
    await db.push('/contacts', []);
  }
  console.log('✅ Database ready: jerry_db.json');
}

module.exports = { db, initDB };
