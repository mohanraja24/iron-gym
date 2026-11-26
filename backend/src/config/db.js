import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/irondistrict';

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000, // Quick timeout if database is not reachable
    });

    isConnected = true;
    console.log(`\n======================================================`);
    console.log(`✓ MONGODB ATLAS / DATABASE CONNECTED: ${conn.connection.host}`);
    console.log(`✓ Active Database Name: ${conn.connection.name}`);
    console.log(`======================================================\n`);
    return conn;
  } catch (error) {
    isConnected = false;
    console.warn(`\n[NOTICE] MongoDB connection not established at: ${mongoURI}`);
    console.warn(`Reason: ${error.message}`);
    console.log(`\n------------------------------------------------------`);
    console.log(`💡 BEGINNER SETUP GUIDE FOR MONGODB:`);
    console.log(`Option A (Cloud - Recommended):`);
    console.log(`1. Create a free account at https://www.mongodb.com/cloud/atlas`);
    console.log(`2. Create a free M0 cluster & click 'Connect' -> 'Drivers'`);
    console.log(`3. Copy the connection string into backend/.env (MONGODB_URI)`);
    console.log(`\nOption B (Local):`);
    console.log(`Run 'mongod' or 'net start MongoDB' in an administrator terminal.`);
    console.log(`------------------------------------------------------\n`);
    console.log(`⚡ The Express REST API will now run with seamless in-memory fallback`);
    console.log(`   so you can inspect, test, and develop without interruption!\n`);
  }
};

export const getDbStatus = () => isConnected;

