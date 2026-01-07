let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function addContact() {
    let id = document.getElementById("id").value;
    let studentName = document.getElementById("studentName").value;
    let parentName = document.getElementById("parentName").value;
    let phone = document.getElementById("phone").value;

    if (id === "" || studentName === "" || parentName === "" || phone === "") {
        alert("Please fill all fields");
        return;
    }

    contacts.push({ id, studentName, parentName, phone });
    localStorage.setItem("contacts", JSON.stringify(contacts));

    clearFields();
    displayContacts();
}

function displayContacts() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    contacts.forEach((c, index) => {
        let row = `
            <tr>
                <td>${c.id}</td>
                <td>${c.studentName}</td>
                <td>${c.parentName}</td>
                <td>${c.phone}</td>
                <td>
                    <button class="delete" onclick="deleteContact(${index})">Delete</button>
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

function deleteContact(index) {
    contacts.splice(index, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContacts();
}

function clearFields() {
    document.getElementById("id").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("parentName").value = "";
    document.getElementById("phone").value = "";
}

displayContacts();