let patients = JSON.parse(localStorage.getItem("patients")) || [];

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        alert("Login successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid login!");
    }
}

function addPatient() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let disease = document.getElementById("disease").value;

    if (!name || !age || !disease) {
        alert("Fill all fields!");
        return;
    }

    patients.push({ name, age, disease });
    localStorage.setItem("patients", JSON.stringify(patients));

    alert("Saved!");
}

function displayPatients(list) {
    let recordList = document.getElementById("recordList");
    if (!recordList) return;

    recordList.innerHTML = "";

    list.forEach(p => {
        let li = document.createElement("li");
        li.textContent = `Name: ${p.name} | Age: ${p.age} | Disease: ${p.disease}`;
        recordList.appendChild(li);
    });
}

function searchPatient() {
    let keyword = document.getElementById("search").value.toLowerCase();
    let filtered = patients.filter(p => p.name.toLowerCase().includes(keyword));
    displayPatients(filtered);
}

window.onload = function () {
    displayPatients(patients);

    let loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
};