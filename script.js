let students = JSON.parse(localStorage.getItem("students")) || [];
let staff = JSON.parse(localStorage.getItem("staff")) || [];

let editStudentIndex = -1;
let editStaffIndex = -1;

/* ================= STUDENTS ================= */

function addStudent() {
    const worker = {
        name: document.getElementById("name").value,
        class: document.getElementById("class").value,
        section: document.getElementById("section").value,

        schoolFee: Number(document.getElementById("schoolFee").value),
        totalSchoolFee: Number(document.getElementById("totalSchoolFee").value),

        busFee: Number(document.getElementById("busFee").value),
        totalBusFee: Number(document.getElementById("totalBusFee").value)
    };

    if (editStudentIndex >= 0) {
        students[editStudentIndex] = worker;
        editStudentIndex = -1;
    } else {
        students.push(worker);
    }

    localStorage.setItem("students", JSON.stringify(students));
    clearStudentForm();
    renderStudents();
    updateChart();
}

function renderStudents() {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((s, i) => {

        let schoolRemaining = s.totalSchoolFee - s.schoolFee;
        let busRemaining = s.totalBusFee - s.busFee;

        let totalPaid = s.schoolFee + s.busFee;
        let totalRemaining = (s.totalSchoolFee + s.totalBusFee) - totalPaid;

        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.class}</td>
            <td>${s.section}</td>

            <td>${s.schoolFee}</td>
            <td>${s.totalSchoolFee}</td>
            <td>${schoolRemaining}</td>

            <td>${s.busFee}</td>
            <td>${s.totalBusFee}</td>
            <td>${busRemaining}</td>

            <td><b>${totalRemaining}</b></td>

            <td>
                <button onclick="editStudent(${i})">Edit</button>
                <button onclick="deleteStudent(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

function editStudent(i) {
    const s = students[i];

    document.getElementById("name").value = s.name;
    document.getElementById("class").value = s.class;
    document.getElementById("section").value = s.section;

    document.getElementById("schoolFee").value = s.schoolFee;
    document.getElementById("totalSchoolFee").value = s.totalSchoolFee;

    document.getElementById("busFee").value = s.busFee;
    document.getElementById("totalBusFee").value = s.totalBusFee;

    editStudentIndex = i;
}

function deleteStudent(i) {
    students.splice(i, 1);
    localStorage.setItem("students", JSON.stringify(students));
    renderStudents();
    updateChart();
}

function clearStudentForm() {
    document.getElementById("name").value = "";
    document.getElementById("schoolFee").value = "";
    document.getElementById("totalSchoolFee").value = "";
    document.getElementById("busFee").value = "";
    document.getElementById("totalBusFee").value = "";
}

/* ================= STAFF ================= */

function addStaff() {
    const s = {
        name: document.getElementById("staffName").value,
        paid: Number(document.getElementById("salaryPaid").value),
        total: Number(document.getElementById("salaryTotal").value)
    };

    if (editStaffIndex >= 0) {
        staff[editStaffIndex] = s;
        editStaffIndex = -1;
    } else {
        staff.push(s);
    }

    localStorage.setItem("staff", JSON.stringify(staff));
    clearStaffForm();
    renderStaff();
    updateChart();
}

function renderStaff() {
    const table = document.getElementById("staffTable");
    table.innerHTML = "";

    staff.forEach((s, i) => {

        let remaining = s.total - s.paid;

        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.paid}</td>
            <td>${s.total}</td>
            <td><b>${remaining}</b></td>

            <td>
                <button onclick="editStaff(${i})">Edit</button>
                <button onclick="deleteStaff(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

function editStaff(i) {
    const s = staff[i];

    document.getElementById("staffName").value = s.name;
    document.getElementById("salaryPaid").value = s.paid;
    document.getElementById("salaryTotal").value = s.total;

    editStaffIndex = i;
}

function deleteStaff(i) {
    staff.splice(i, 1);
    localStorage.setItem("staff", JSON.stringify(staff));
    renderStaff();
    updateChart();
}

function clearStaffForm() {
    document.getElementById("staffName").value = "";
    document.getElementById("salaryPaid").value = "";
    document.getElementById("salaryTotal").value = "";
}

/* ================= CHART ================= */

let chart;

function updateChart() {
    const studentCount = students.length;

    let totalFees = students.reduce((a, b) =>
        a + (b.schoolFee + b.busFee), 0);

    let totalRemainingFees = students.reduce((a, b) =>
        a + ((b.totalSchoolFee + b.totalBusFee) - (b.schoolFee + b.busFee)), 0);

    let totalSalaryPaid = staff.reduce((a, b) => a + b.paid, 0);
    let totalSalaryRemaining = staff.reduce((a, b) => a + (b.total - b.paid), 0);

    const ctx = document.getElementById("chart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: [
                "Students",
                "Fees Collected",
                "Fees Remaining",
                "Salary Paid",
                "Salary Remaining"
            ],
            datasets: [{
                label: "School Overview",
                data: [
                    studentCount,
                    totalFees,
                    totalRemainingFees,
                    totalSalaryPaid,
                    totalSalaryRemaining
                ]
            }]
        }
    });
}

/* INIT */
renderStudents();
renderStaff();
updateChart();