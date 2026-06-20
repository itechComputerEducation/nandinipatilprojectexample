let students = [];
let id = 1;

function addStudent(){

let name = document.getElementById("name").value;
let course = document.getElementById("course").value;
let age = document.getElementById("age").value;

if(name === "" || course === "" || age === ""){
alert("Please fill all fields");
return;
}

let student = {
id: id++,
name: name,
course: course,
age: age
};

students.push(student);

displayStudents();
clearForm();

}

function displayStudents(){

let table = document.getElementById("studentTable");
table.innerHTML = "";

students.forEach((s)=>{

table.innerHTML += `
<tr>
<td>${s.id}</td>
<td>${s.name}</td>
<td>${s.course}</td>
<td>${s.age}</td>
<td><button onclick="deleteStudent(${s.id})">Delete</button></td>
</tr>
`;

});

document.getElementById("totalStudents").innerText = students.length;

}

function deleteStudent(id){

students = students.filter(s => s.id !== id);

displayStudents();

}

function clearForm(){

document.getElementById("name").value="";
document.getElementById("course").value="";
document.getElementById("age").value="";

}

function exportExcel(){

let worksheet = XLSX.utils.json_to_sheet(students);

let workbook = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

XLSX.writeFile(workbook, "StudentData.xlsx");

}