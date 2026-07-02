const customers = [
    { custId: "C101", custName: "Vikas Bhaghat", custAddress: "KR Puram", custPhone: "88776665" },
    { custId: "C102", custName: "Rahul Kumar", custAddress: "Whitefield", custPhone: "9876543210" },
    { custId: "C103", custName: "Sneha Rao", custAddress: "Indiranagar", custPhone: "9988776655" },
    { custId: "C104", custName: "Anjali Sharma", custAddress: "Marathahalli", custPhone: "9123456789" },
    { custId: "C105", custName: "Rohan Das", custAddress: "BTM Layout", custPhone: "9988123456" },
    { custId: "C106", custName: "Priya Nair", custAddress: "HSR Layout", custPhone: "9871234567" },
    { custId: "C107", custName: "Amit Singh", custAddress: "Jayanagar", custPhone: "9012345678" },
    { custId: "C108", custName: "Neha Gupta", custAddress: "Yelahanka", custPhone: "9988771122" },
    { custId: "C109", custName: "Arjun Reddy", custAddress: "Electronic City", custPhone: "9900112233" },
    { custId: "C110", custName: "Meena Joshi", custAddress: "Banashankari", custPhone: "9888997766" }
];

const getCustomers = (req, res) => {
    res.json(customers);
};

module.exports = { customers, getCustomers };
