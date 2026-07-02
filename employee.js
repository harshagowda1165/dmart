const employees = [
    { empId: "E101", empName: "Pooja", empAddress: "Jayanagar", empPhone: "56565433" },
    { empId: "E102", empName: "Kiran", empAddress: "KR Puram", empPhone: "9876543211" },
    { empId: "E103", empName: "Rakesh", empAddress: "Whitefield", empPhone: "9988776611" },
    { empId: "E104", empName: "Anita", empAddress: "Indiranagar", empPhone: "9123456712" },
    { empId: "E105", empName: "Suresh", empAddress: "HSR Layout", empPhone: "9012345671" },
    { empId: "E106", empName: "Divya", empAddress: "Marathahalli", empPhone: "9988123412" },
    { empId: "E107", empName: "Naveen", empAddress: "BTM Layout", empPhone: "9988775511" },
    { empId: "E108", empName: "Kavya", empAddress: "Yelahanka", empPhone: "9876512345" },
    { empId: "E109", empName: "Manoj", empAddress: "Electronic City", empPhone: "9988990011" },
    { empId: "E110", empName: "Deepa", empAddress: "Banashankari", empPhone: "9000112233" }
];

const getEmployees = (req, res) => {
    res.json(employees);
};

module.exports = { employees, getEmployees };
