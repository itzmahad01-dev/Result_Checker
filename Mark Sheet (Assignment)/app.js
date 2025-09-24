function checkResult() {
  let username = document.getElementById("username").value;
  let science = parseInt(document.getElementById("science").value);
  let computer = parseInt(document.getElementById("computer").value);
  let math = parseInt(document.getElementById("math").value);

  if (isNaN(science) || isNaN(computer) || isNaN(math) || username === "") {
    document.getElementById("result").innerHTML = "Please enter all things correctly!";
    return;
  }

  let total = science + computer + math;
  let percentage = (total / 300) * 100;
  let grade = "";

  if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else if (percentage >= 50) grade = "D";
  else grade = "Fail";


  document.getElementById("result").innerHTML= `
    Name: ${username}<br>
    Science: ${science}<br>
    Computer: ${computer}<br>
    Math: ${math}<br>
    Total: ${total} / 300<br>
    Percentage: ${percentage.toFixed(2)}%<br>
    Grade: <strong>${grade}</strong>
  `;
}