const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let employees = [];
if (fs.existsSync('employees.json')) {
    const data = fs.readFileSync('employees.json');
    employees = JSON.parse(data);
}
function saveData() {
    fs.writeFileSync('employees.json', JSON.stringify(employees, null, 2));
}
function menu() {
    console.log("\n=== Employee Management System ===");
    console.log("1. Add Employee");
    console.log("2. View Employees");
    console.log("3. Update Employee");
    console.log("4. Delete Employee");
    console.log("5. Exit");

    rl.question("Choose an option: ", (choice) => {
        switch (choice) {
            case '1': addEmployee(); break;
            case '2': viewEmployees(); break;
            case '3': updateEmployee(); break;
            case '4': deleteEmployee(); break;
            case '5': rl.close(); break;
            default:
                console.log("Invalid choice!");
                menu();
        }
    });
}
function addEmployee() {
    rl.question("Enter Employee ID: ", (id) => {

        if (employees.find(emp => emp.id === id)) {
            console.log("Employee ID already exists!");
            return menu();
        }

        rl.question("Enter Name: ", (name) => {
            rl.question("Enter Salary: ", (salary) => {

                if (isNaN(salary)) {
                    console.log("Salary must be a number!");
                    return menu();
                }

                employees.push({
                    id,
                    name,
                    salary: Number(salary)
                });

                saveData();
                console.log("Employee added successfully!");
                menu();
            });
        });
    });
}
function viewEmployees() {
    if (employees.length === 0) {
        console.log("No employees found.");
    } else {
        console.table(employees);
    }
    menu();
}
function updateEmployee() {
    rl.question("Enter Employee ID to update: ", (id) => {

        const emp = employees.find(e => e.id === id);

        if (!emp) {
            console.log("Employee not found!");
            return menu();
        }

        rl.question("Enter New Name: ", (name) => {
            rl.question("Enter New Salary: ", (salary) => {

                if (isNaN(salary)) {
                    console.log("Salary must be number!");
                    return menu();
                }

                emp.name = name;
                emp.salary = Number(salary);

                saveData();
                console.log("Employee updated successfully!");
                menu();
            });
        });
    });
}
function deleteEmployee() {
    rl.question("Enter Employee ID to delete: ", (id) => {

        const index = employees.findIndex(e => e.id === id);

        if (index === -1) {
            console.log("Employee not found!");
        } else {
            employees.splice(index, 1);
            saveData();
            console.log("Employee deleted successfully!");
        }

        menu();
    });
}
menu();
