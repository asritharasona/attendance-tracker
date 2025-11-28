let students = [];

function updateUI() {
    const tableBody = document.querySelector("#attendanceTable tbody");
    const finalBody = document.querySelector("#finalTable tbody");

    tableBody.innerHTML = "";
    finalBody.innerHTML = "";

    let present = 0;
    let absent = 0;

    students.forEach((student, index) => {

        if (student.attendance === "PRESENT") present++;
        if (student.attendance === "ABSENT") absent++;

        // MAIN TABLE ROW
        tableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td class="${student.attendance.toLowerCase()}">${student.attendance}</td>
                <td>
                    <button onclick="markPresent(${index})">Present</button>
                    <button onclick="markAbsent(${index})">Absent</button>
                </td>
            </tr>
        `;

        // FINAL SUMMARY ROW
        finalBody.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.attendance}</td>
            </tr>
        `;
    });

    // SUMMARY COUNTERS
    document.getElementById("presentCount").textContent = `Present: ${present}`;
    document.getElementById("absentCount").textContent = `Absent: ${absent}`;
    document.getElementById("totalCount").textContent = `Total: ${students.length}`;
}

function addStudent() {
    const name = document.getElementById("studentName").value.trim();

    if (name === "") {
        alert("Please enter a name");
        return;
    }

    students.push({
        name: name,
        attendance: "UNMARKED"
    });

    document.getElementById("studentName").value = "";
    updateUI();
}

function markPresent(index) {
    students[index].attendance = "PRESENT";
    updateUI();
}

function markAbsent(index) {
    students[index].attendance = "ABSENT";
    updateUI();
}

function resetAttendance() {
    students = students.map(s => ({ ...s, attendance: "UNMARKED" }));
    updateUI();
}
