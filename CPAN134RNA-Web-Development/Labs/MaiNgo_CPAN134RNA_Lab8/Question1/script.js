fetch("students.json")
    .then(response => response.json())
    .then(data => {

        let rows = "";

        for (let i = 0; i < data.length; i++) {

            rows += "<tr>";
            rows += "<td>" + data[i].name + "</td>";
            rows += "<td>" + data[i].gpa + "</td>";
            rows += "</tr>";

        }

        document.getElementById("studentTable").innerHTML = rows;

    })
    .catch(error => {
        console.log(error);
    });