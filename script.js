 let employees = [];
    let editIndex = -1;

    function renderTable() {
      const table = document.getElementById("employeeTable");
      table.innerHTML = "";
      employees.forEach((emp, index) => {
        table.innerHTML += `
          <tr>
            <td>${emp.name}</td>
            <td>${emp.phone}</td>
            <td>
              <button class="btn btn-warning btn-sm me-2" onclick="editEmployee(${index})">Edit</button>
              <button class="btn btn-danger btn-sm" onclick="deleteEmployee(${index})">Delete</button>
            </td>
          </tr>
        `;
      });
    }

    function addEmployee() {
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();

      if (!name || !phone) {
        alert("Please enter both name and phone number");
        return;
      }

      if (editIndex === -1) {
        employees.push({ name, phone });
      } else {
        employees[editIndex] = { name, phone };
        editIndex = -1;
      }

      document.getElementById("name").value = "";
      document.getElementById("phone").value = "";
      renderTable();
    }

    function editEmployee(index) {
      document.getElementById("name").value = employees[index].name;
      document.getElementById("phone").value = employees[index].phone;
      editIndex = index;
    }

    function deleteEmployee(index) {
      employees.splice(index, 1);
      renderTable();
    }