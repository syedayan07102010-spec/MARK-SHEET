let totalMarksPerSubject = 100;

// taking input from user
let english = Number(prompt("Enter English Marks"));
let math = Number(prompt("Enter Math Marks"));
let urdu = Number(prompt("Enter Urdu Marks"));

// calculations
let totalMarks = totalMarksPerSubject * 3;
let obtainedMarks = english + math + urdu;
let percentage = (obtainedMarks / totalMarks) * 100;

// table reference
let table = document.getElementById("resultTable");

// rows
table.innerHTML += `
<tr>
    <td>English</td>
    <td>100</td>
    <td>${english}</td>
    <td>${english}%</td>
</tr>
<tr>
    <td>Math</td>
    <td>100</td>
    <td>${math}</td>
    <td>${math}%</td>
</tr>
<tr>
    <td>Urdu</td>
    <td>100</td>
    <td>${urdu}</td>
    <td>${urdu}%</td>
</tr>
<tr>
    <th>Total</th>
    <th>${totalMarks}</th>
    <th>${obtainedMarks}</th>
    <th>${percentage.toFixed(0)}%</th>
</tr>
`;
