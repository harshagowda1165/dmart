const payments = [
    { billNo: "B1022", billAmount: 1560, billDate: "01-07-2026" },
    { billNo: "B1023", billAmount: 850, billDate: "02-07-2026" },
    { billNo: "B1024", billAmount: 2300, billDate: "03-07-2026" },
    { billNo: "B1025", billAmount: 1450, billDate: "04-07-2026" },
    { billNo: "B1026", billAmount: 980, billDate: "05-07-2026" },
    { billNo: "B1027", billAmount: 1760, billDate: "06-07-2026" },
    { billNo: "B1028", billAmount: 2050, billDate: "07-07-2026" },
    { billNo: "B1029", billAmount: 1320, billDate: "08-07-2026" },
    { billNo: "B1030", billAmount: 750, billDate: "09-07-2026" },
    { billNo: "B1031", billAmount: 2680, billDate: "10-07-2026" }
];

const getPayments = (req, res) => {
    res.json(payments);
};

module.exports = { payments, getPayments };
