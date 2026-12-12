// (a) Array of objects: five student enrollment records
const enrollments = [
  { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
  { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
  { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
  { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
  { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" },
  { studentName: "Sneha", rollNumber: "106", courseName: "Java", department: "ECE", status: "Enrolled" }
];

const departmentSelect = document.getElementById("departmentSelect");
const courseSelect = document.getElementById("courseSelect");

// (b) filter(): get records for the selected department
// (b) map(): get student names for the selected course
// (b) reduce(): count enrolled students in the selected course
function updateDisplay() {
  const department = departmentSelect.value;
  const course = courseSelect.value;

  const filteredStudents = department === "All"
    ? enrollments
    : enrollments.filter(student => student.department === department);

  const courseStudents = filteredStudents
    .filter(student => student.courseName === course)
    .map(student => student.studentName);

  const totalEnrolledInCourse = filteredStudents
    .filter(student => student.courseName === course)
    .reduce((count, student) => {
      return student.status === "Enrolled" ? count + 1 : count;
    }, 0);

  // Dynamically display table records
  document.getElementById("recordsTable").innerHTML = filteredStudents.map(student => `
    <tr>
      <td>${student.studentName}</td>
      <td>${student.rollNumber}</td>
      <td>${student.courseName}</td>
      <td>${student.department}</td>
      <td class="status ${student.status.toLowerCase()}">${student.status}</td>
    </tr>
  `).join("");

  document.getElementById("selectedDepartment").textContent = department;
  document.getElementById("studentNames").textContent =
    filteredStudents.map(student => student.studentName).join(", ") || "No students found";
  document.getElementById("studentCount").textContent = filteredStudents.length;
  document.getElementById("enrolledCount").textContent =
    filteredStudents.filter(student => student.status === "Enrolled").length;
  document.getElementById("courseStudents").textContent =
    courseStudents.join(", ") || "No students found";
  document.getElementById("courseTotal").textContent = totalEnrolledInCourse;
}

departmentSelect.addEventListener("change", updateDisplay);
courseSelect.addEventListener("change", updateDisplay);

// Show the initial output when the page loads.
updateDisplay();
