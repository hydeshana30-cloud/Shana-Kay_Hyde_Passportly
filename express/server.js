const express = require('express');
const cors = require('cors');
const { connectDB, client }  = require('./db');
const { ObjectId } = require('mongodb'); 

const app = express();

app.use(express.json()); //connecting with backend
app.use(cors());

connectDB(); //connecting to the database 

app.put('/api/destinations/:id', async (req, res) => { //updating an exisiting destination
    try{
        const database = client.db('passportly');
        const destinations = database.collection('destinations');
        const id = new ObjectId(req.params.id);

        const updateDestination = req.body;
        delete updateDestination._id;

        const result = await destinations.updateOne(
            {_id: id},
            {$set: updateDestination}
        );

        if ( result.matchedCount === 0 ){
            return res.status(404).json({
                message: 'The destination is not found.'
            });
        }
        res.json({message: 'The destination has updated successfully!'});
    }catch (error) {
        res.status(500).json({
            message: 'There is an error with updating the destination.'
        });
    }
});

app.delete('/api/destinations/:id', async (req, res) => { //deleting a travel destination
    try {
        const database = client.db('passportly');
        const destinations = database.collection('destinations');

        const id = new ObjectId(req.params.id);

        const result = await destinations.updateOne({ _id: id }, {$set: {isDeleted:true}});

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: 'The destination is not found.'
            });
        }

        res.json({
            message: 'The destination has been deleted successfully!'
        });

    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message: 'There is an error with deleting the destination.'
        });
    }
});

//Restoring a deleted destination
app.put('/api/destinations/undo/:id', async (req, res) => {
    try {
        const database = client.db('passportly');
        const destinations = database.collection('destinations');
        const id = new ObjectId(req.params.id);

        await destinations.updateOne(
            {_id: id},
            {$set: { isDeleted: false }}
        );

        res.json({ message: 'The destination has been restored!' });

    } catch (error) {
        res.status(500).json({
            message: 'There was an error restoring the destination.'
        });
    }
});

app.get(['/api', '/api/destinations'], async (req, res) => {
    try {
        const database = client.db('passportly');
        const destinations = database.collection('destinations');
        const results = await destinations.find().toArray();
        const activeDestinations = results.filter(destination => !destination.isDeleted);
        res.json(activeDestinations);

    } catch (error) {
        res.status(500).json({message: 'There is an error getting the destinations'});
    }
});

//Users will be able to add new travel destinations
app.post('/api/destinations', async (req, res) => {
    try {
        const database = client.db('passportly');
        const destinations = database.collection('destinations');
        const newDestination = req.body;

        const result = await destinations.insertOne(newDestination); //adding a destination

        res.status(201).json({
            message: 'The destination is added successfully!',
            insertedId: result.insertedId //unique ID
        });
    } catch (error) {
        res.status(500).json({messgae: 'There is an error with adding a new destination'}); //response
    }
});

let PORT = 3000;

if (process.env.PORT){
    PORT = process.env.PORT;
}

app.listen(PORT, () => { //start the server 
    console.log(`The server is running on port ${PORT}`);
    console.log(`API link: http://localhost:${PORT}/api`);
});
