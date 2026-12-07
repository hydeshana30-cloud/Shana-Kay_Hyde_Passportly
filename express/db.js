const { MongoClient } = require('mongodb');
require('dotenv').config();
const connectionString = process.env.MONGODB_URI; //Connecting to MongoDB

const client = new MongoClient(connectionString);

async function connectDB() {
    try {
        await client.connect();
        console.log('It is connected to MongoDB!');
    } catch (error) {
        console.log('There is a database connetion error:', error);
    }
}
module.exports = { connectDB, client }; //connecting