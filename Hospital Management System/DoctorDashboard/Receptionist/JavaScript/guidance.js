var table = document.querySelector("table");
if (table) {
    var rows = table.getElementsByTagName("tbody")[0].getElementsByTagName("tr");
    for (var i = 0; i < rows.length; i++) {
        rows[i].style.cursor = "pointer";
        rows[i].onclick = function() {
            var dept = this.getElementsByTagName("td")[0].innerText;
            var doctor = this.getElementsByTagName("td")[1].innerText;
            var room = this.getElementsByTagName("td")[2].innerText;
            var floor = this.getElementsByTagName("td")[3].innerText;
            var wing = this.getElementsByTagName("td")[4].innerText;

            alert("Department Details:\n\nDepartment: " + dept + "\nDoctor: " + doctor + "\nRoom: " + room + "\nFloor: " + floor + "\nWing: " + wing);
        };
    }
}
