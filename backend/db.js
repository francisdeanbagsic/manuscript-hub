const mongoose = require('mongoose');
const dns = require('node:dns/promises');
dns.setServers(['1.1.1.1', '1.0.0.1']); // Use Cloudflare DNS to avoid local DNS issues
// Default to a local MongoDB instance for development.
// Override by setting MONGODB_URI in your environment.
const localUri = 'mongodb://127.0.0.1:27017/research-web-app';
const mongoUri = "mongodb+srv://manuscript_db_user:kzwvYGLuA9wyLZFb@manuscript.ylfgxre.mongodb.net/?appName=manuscript";

let dbConnection = null;

async function connectDB() {
  if (dbConnection) {
    return dbConnection;
  }

  if (mongoose.connection.readyState === 1) {
    dbConnection = mongoose.connection;
    return dbConnection;
  }

  const tryConnect = async (uri) => {
    await mongoose.connect(uri);
    console.log(`✅ Connected to MongoDB: ${uri}`);
    dbConnection = mongoose.connection;
    return dbConnection;
  };

  try {
    return await tryConnect(mongoUri);
  } catch (error) {
    console.error(`Failed to connect to MongoDB at ${mongoUri}:`, error.message);
    if (mongoUri !== localUri) {
      console.warn(`Falling back to local MongoDB at ${localUri}`);
      try {
        return await tryConnect(localUri);
      } catch (localError) {
        console.error(`Failed to connect to local MongoDB at ${localUri}:`, localError.message);
      }
    }

    // Don't throw here so the server can still start; route handlers can check for dbConnection
    return null;
  }
}

function isConnected() {
  return !!dbConnection || mongoose.connection.readyState === 1;
}

module.exports = {
  connectDB,
  isConnected,
  mongoUri,
  localUri,
};
