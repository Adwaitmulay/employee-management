// all employees stored here
var employees = [];

// id of employee being edited
var editId = null;

// id of employee being deleted
var deleteId = null;

// load employees from localStorage when page opens
window.onload = function() {
  var saved = localStorage.getItem("employees");
  if (saved != null) {
    employees = JSON.parse(saved);
  }
  showEmployees(employees);
}

// save to localStorage
function saveToStorage() {
  localStorage.setItem("employees", JSON.stringify(employees));
}

// add or update employee
function addEmployee() {

  var name = document.getElementById("empName").value.trim();
  var dept = document.getElementById("empDept").value.trim();
  var role = document.getElementById("empRole").value.trim();
  var salary = document.getElementById("empSalary").value.trim();
  var join = document.getElementById("empJoin").value;
  var errorMsg = document.getElementById("formError");

  // check empty fields
  if (name == "" || dept == "" || role == "" || salary == "" || join == "") {
    errorMsg.textContent = "Please fill in all fields.";
    return;
  }

  // check salary is positive
  if (salary <= 0) {
    errorMsg.textContent = "Salary must be more than 0.";
    return;
  }

  // clear error
  errorMsg.textContent = "";

  // if editing existing employee
  if (editId != null) {

    for (var i = 0; i < employees.length; i++) {
      if (employees[i].id == editId) {
        employees[i].name = name;
        employees[i].dept = dept;
        employees[i].role = role;
        employees[i].salary = salary;
        employees[i].join = join;
      }
    }

    editId = null;

    // reset form title and button
    document.getElementById("formTitle").textContent = "Add Employee";
    document.getElementById("addBtn").textContent = "Add Employee";
    document.getElementById("cancelBtn").style.display = "none";

  } else {

    // create new employee object
    var newEmp = {
      id: Date.now(),
      name: name,
      dept: dept,
      role: role,
      salary: salary,
      join: join
    };

    employees.push(newEmp);
  }

  // save and refresh table
  saveToStorage();
  clearForm();
  showEmployees(employees);
}

// show employees in table
function showEmployees(list) {

  var body = document.getElementById("empBody");
  var emptyMsg = document.getElementById("emptyMsg");
  var empCount = document.getElementById("empCount");

  // clear table first
  body.innerHTML = "";

  // show count
  empCount.textContent = "(" + list.length + " total)";

  // if no employees
  if (list.length == 0) {
    emptyMsg.style.display = "block";
    return;
  }

  emptyMsg.style.display = "none";

  // loop through and add rows
  for (var i = 0; i < list.length; i++) {

    var emp = list[i];
    var row = document.createElement("tr");

    row.innerHTML =
      "<td>" + (i + 1) + "</td>" +
      "<td>" + emp.name + "</td>" +
      "<td>" + emp.dept + "</td>" +
      "<td>" + emp.role + "</td>" +
      "<td>₹" + parseInt(emp.salary).toLocaleString() + "</td>" +
      "<td>" + emp.join + "</td>" +
      "<td>" +
        "<button class='edit-btn' onclick='editEmployee(" + emp.id + ")'>✏️ Edit</button>" +
        "<button class='del-btn' onclick='openPopup(" + emp.id + ")'>🗑️ Delete</button>" +
      "</td>";

    body.appendChild(row);
  }
}

// fill form with employee data for editing
function editEmployee(id) {

  for (var i = 0; i < employees.length; i++) {
    if (employees[i].id == id) {

      document.getElementById("empName").value = employees[i].name;
      document.getElementById("empDept").value = employees[i].dept;
      document.getElementById("empRole").value = employees[i].role;
      document.getElementById("empSalary").value = employees[i].salary;
      document.getElementById("empJoin").value = employees[i].join;

      editId = id;

      // change form title and button text
      document.getElementById("formTitle").textContent = "Edit Employee";
      document.getElementById("addBtn").textContent = "Save Changes";
      document.getElementById("cancelBtn").style.display = "inline-block";

      // scroll to top of form
      window.scrollTo(0, 0);
    }
  }
}

// cancel edit
function cancelEdit() {
  editId = null;
  clearForm();
  document.getElementById("formTitle").textContent = "Add Employee";
  document.getElementById("addBtn").textContent = "Add Employee";
  document.getElementById("cancelBtn").style.display = "none";
  document.getElementById("formError").textContent = "";
}

// open delete confirmation popup
function openPopup(id) {
  deleteId = id;
  document.getElementById("overlay").classList.add("show");
}

// close popup without deleting
function closePopup() {
  deleteId = null;
  document.getElementById("overlay").classList.remove("show");
}

// confirm and delete employee
function confirmDelete() {

  var newList = [];

  for (var i = 0; i < employees.length; i++) {
    if (employees[i].id != deleteId) {
      newList.push(employees[i]);
    }
  }

  employees = newList;
  deleteId = null;

  saveToStorage();
  closePopup();
  showEmployees(employees);
}

// search employees by name or department
function searchEmployees() {

  var query = document.getElementById("searchInput").value.toLowerCase();
  var filtered = [];

  for (var i = 0; i < employees.length; i++) {
    var nameMatch = employees[i].name.toLowerCase().indexOf(query) != -1;
    var deptMatch = employees[i].dept.toLowerCase().indexOf(query) != -1;

    if (nameMatch || deptMatch) {
      filtered.push(employees[i]);
    }
  }

  showEmployees(filtered);
}

// clear form fields
function clearForm() {
  document.getElementById("empName").value = "";
  document.getElementById("empDept").value = "";
  document.getElementById("empRole").value = "";
  document.getElementById("empSalary").value = "";
  document.getElementById("empJoin").value = "";
}
