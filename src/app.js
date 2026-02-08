const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const productRoutes = require('./routes/productRoutes');
const { createTable } = require('./models/productModel'); // Import table creation logic

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files (optional, but good practice)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', productRoutes);

// Initialize Table and Start Server
const startServer = async () => {
    // Wait a bit for DynamoDB to be ready in Docker
    console.log("Waiting for DynamoDB to start...");
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Create Table if not exists
    const { CreateTableCommand, ListTablesCommand } = require('@aws-sdk/client-dynamodb');
    const { client } = require('./config/db');

    try {
        const listTables = await client.send(new ListTablesCommand({}));
        if (!listTables.TableNames.includes(process.env.TABLE_NAME)) {
            console.log("Creating table...");
            // Call the logic from model or do it here. 
            // Since model has createTable, let's use it or just rely on manual init.
            // But for a "complete" assignment, auto-creation is better.
            await createTable();
        } else {
            console.log("Table already exists.");
        }
    } catch (err) {
        console.error("Error checking/creating table:", err);
    }

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
