const express = require('express');
const app = express();
const PORT = 4000;

const { getProducts } = require('./product');
const { getCustomers } = require('./customer');
const { getEmployees } = require('./employee');
const { getPayments } = require('./payment');
const { getAllData } = require('./allData');

app.use(express.json());

// Routes
app.get('/product', getProducts);
app.get('/customer', getCustomers);
app.get('/employee', getEmployees);
app.get('/payment', getPayments);
app.get('/all', getAllData);

app.get('/', (req, res) => {
    res.send('DMart API is running. Try /product, /customer, /employee, /payment, /all');
});

app.listen(PORT, () => {
    console.log(`DMart server running at http://localhost:${PORT}`);
});
