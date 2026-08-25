const mongoose = require('mongoose');

const state = {
  connected: false,
  mode: 'memory',
};

// Falls back to the in-memory store instead of crashing, so the app still
// runs on a machine that has no mongod installed.
async function connectDatabase(uri) {
  if (!uri) {
    console.warn('[db] MONGODB_URI is empty, using the in-memory store.');
    return state;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    state.connected = true;
    state.mode = 'mongodb';
    console.log(`[db] Connected to MongoDB (${mongoose.connection.name}).`);
  } catch (error) {
    state.connected = false;
    state.mode = 'memory';
    console.warn(`[db] Could not reach MongoDB (${error.message}), using the in-memory store.`);
  }

  return state;
}

function getDatabaseState() {
  return { ...state };
}

module.exports = { connectDatabase, getDatabaseState };
