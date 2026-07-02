const { products } = require('./product');
const { customers } = require('./customer');
const { employees } = require('./employee');
const { payments } = require('./payment');

const getAllData = (req, res) => {
    res.json({
        products,
        customers,
        employees,
        payments
    });
};

module.exports = { getAllData };
