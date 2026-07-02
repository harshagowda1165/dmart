const products = [
    { prodId: "P101", prodName: "Pears Face Wash", prodCost: 760, prodQty: 50 },
    { prodId: "P102", prodName: "Dove Soap", prodCost: 65, prodQty: 100 },
    { prodId: "P103", prodName: "Lux Soap", prodCost: 45, prodQty: 120 },
    { prodId: "P104", prodName: "Clinic Plus Shampoo", prodCost: 180, prodQty: 80 },
    { prodId: "P105", prodName: "Colgate Toothpaste", prodCost: 120, prodQty: 90 },
    { prodId: "P106", prodName: "Aashirvaad Atta", prodCost: 520, prodQty: 40 },
    { prodId: "P107", prodName: "Fortune Oil", prodCost: 210, prodQty: 60 },
    { prodId: "P108", prodName: "Tata Salt", prodCost: 35, prodQty: 150 },
    { prodId: "P109", prodName: "Surf Excel", prodCost: 450, prodQty: 70 },
    { prodId: "P110", prodName: "Good Day Biscuits", prodCost: 40, prodQty: 200 }
];

const getProducts = (req, res) => {
    res.json(products);
};

module.exports = { products, getProducts };
