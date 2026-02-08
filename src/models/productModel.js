const { CreateTableCommand, ScanCommand, PutItemCommand, DeleteItemCommand, UpdateItemCommand, GetItemCommand } = require('@aws-sdk/client-dynamodb');
const { client, ddbDocClient } = require('../config/db');
const { PutCommand, ScanCommand: DocScanCommand, GetCommand, DeleteCommand, UpdateCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const TABLE_NAME = process.env.TABLE_NAME || "Products";

const createTable = async () => {
    try {
        const command = new CreateTableCommand({
            TableName: TABLE_NAME,
            KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
            AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
            ProvisionedThroughput: { ReadCapacityUnits: 5, WriteCapacityUnits: 5 }
        });
        await client.send(command);
        console.log("Table created successfully");
    } catch (err) {
        if (err.name !== 'ResourceInUseException') {
            console.error(err);
        } else {
            console.log("Table already exists");
        }
    }
};

const getAllProducts = async () => {
    const command = new DocScanCommand({
        TableName: TABLE_NAME
    });
    const response = await ddbDocClient.send(command);
    return response.Items;
};

const getProductById = async (id) => {
    const command = new GetCommand({
        TableName: TABLE_NAME,
        Key: { id }
    });
    const response = await ddbDocClient.send(command);
    return response.Item;
};

const createProduct = async (product) => {
    const newProduct = { ...product, id: uuidv4() };
    const command = new PutCommand({
        TableName: TABLE_NAME,
        Item: newProduct
    });
    await ddbDocClient.send(command);
    return newProduct;
};

const updateProduct = async (id, product) => {
    // Using UpdateCommand for partial updates is better, but full overwrite is simpler for this correct CRUD
    // For this simple CRUD, we can overwrite or update specific attributes. Let's update attributes.
    const command = new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { id },
        UpdateExpression: "set #n = :n, price = :p, url_image = :u",
        ExpressionAttributeNames: {
            "#n": "name"
        },
        ExpressionAttributeValues: {
            ":n": product.name,
            ":p": product.price,
            ":u": product.url_image
        },
        ReturnValues: "ALL_NEW"
    });
    const response = await ddbDocClient.send(command);
    return response.Attributes;
};

const deleteProduct = async (id) => {
    const command = new DeleteCommand({
        TableName: TABLE_NAME,
        Key: { id }
    });
    await ddbDocClient.send(command);
};

module.exports = {
    createTable,
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
