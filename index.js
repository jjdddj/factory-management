// Employee data
let employees = [
    { name: "felix", age: 24, position: "Developer", contact: "0773370205", email: "felix@example.com", photo: "felix.png", totalHoursToday: 0 },
    { name: "maria", age: 29, position: "Designer", contact: "0773370105", email: "maria@example.com", photo: "maria.png", totalHoursToday: 0 }
];

// Store timers for real-time working hours
let workTimers = {};
let currentModalEmployee = "";

// Show Employees in Table
function showEmployees() {
    let tbody = document.getElementById("employeeTable");
    tbody.innerHTML = "";

    employees.forEach(emp => {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td><a href="#" class="name-link" onclick="showEmployeeDetails('${emp.name}')">${emp.name}</a></td>
            <td>${emp.age}</td>
            <td>${emp.position}</td>
            <td>${emp.contact}</td>
            <td>${emp.email}</td>
            <td>
                <button class="delete-btn" onclick="deleteEmployee('${emp.name}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Hide Employees Table
function hideEmployees() {
    let tbody = document.getElementById("employeeTable");
    tbody.innerHTML = "";
}

// Add Employee
function addEmployee() {
    let name = document.getElementById("employeeName").value.trim();
    let age = parseInt(document.getElementById("employeeAge").value);
    let position = document.getElementById("employeePosition").value.trim();
    let contact = document.getElementById("employeeContact").value.trim();
    let email = document.getElementById("employeeEmail").value.trim();

    if (!name) { alert("Please enter a name."); return; }

    employees.push({ name: name, age: age, position: position, contact: contact, email: email, photo: "default-photo.png", totalHoursToday: 0 });
    clearInputs();
    showEmployees();
}

// Clear input fields
function clearInputs() {
    document.getElementById("employeeName").value = "";
    document.getElementById("employeeAge").value = "";
    document.getElementById("employeePosition").value = "";
    document.getElementById("employeeContact").value = "";
    document.getElementById("employeeEmail").value = "";
}

// Delete Employee
function deleteEmployee(name) {
    employees = employees.filter(emp => emp.name.toLowerCase() !== name.toLowerCase());
    showEmployees();
}

// Search Employee
function searchEmployee() {
    let searchValue = document.getElementById("searchInput").value.toLowerCase();
    let tbody = document.getElementById("employeeTable");
    tbody.innerHTML = "";

    let filtered = employees.filter(emp => emp.name.toLowerCase().includes(searchValue));

    filtered.forEach(emp => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td><a href="#" class="name-link" onclick="showEmployeeDetails('${emp.name}')">${emp.name}</a></td>
            <td>${emp.age}</td>
            <td>${emp.position}</td>
            <td>${emp.contact}</td>
            <td>${emp.email}</td>
            <td>
                <button class="delete-btn" onclick="deleteEmployee('${emp.name}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Show Employee Details in Modal
function showEmployeeDetails(name) {
    const emp = employees.find(e => e.name.toLowerCase() === name.toLowerCase());
    if (!emp) return;

    currentModalEmployee = emp.name;

    document.getElementById("modalName").textContent = emp.name;
    document.getElementById("modalPhoto").src = emp.photo;
    document.getElementById("modalHours").textContent = formatTime(emp.totalHoursToday);

    document.getElementById("employeeModal").style.display = "block";
}

// Close Modal
function closeModal() {
    document.getElementById("employeeModal").style.display = "none";
}

// Employee Login
function employeeLogin(name) {
    const emp = employees.find(e => e.name.toLowerCase() === name.toLowerCase());
    if (!emp) return;

    if (workTimers[name]) { alert("Already logged in!"); return; }

    emp.loginTime = new Date();

    workTimers[name] = setInterval(() => {
        let now = new Date();
        emp.totalHoursToday = now - emp.loginTime;
        if (currentModalEmployee === name) {
            document.getElementById("modalHours").textContent = formatTime(emp.totalHoursToday);
        }
    }, 1000);
}

// Employee Logout
function employeeLogout(name) {
    const emp = employees.find(e => e.name.toLowerCase() === name.toLowerCase());
    if (!emp || !workTimers[name]) return;

    clearInterval(workTimers[name]);
    workTimers[name] = null;

    let logoutTime = new Date();
    emp.totalHoursToday += logoutTime - emp.loginTime;
    emp.loginTime = null;

    if (currentModalEmployee === name) {
        document.getElementById("modalHours").textContent = formatTime(emp.totalHoursToday);
    }
}

// Convert milliseconds to HH:MM:SS
function formatTime(ms) {
    let totalSeconds = Math.floor(ms / 1000);
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;

    return `${hours}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
}

// Initial display
showEmployees();
