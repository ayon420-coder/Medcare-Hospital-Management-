function validateBDPhone(phone) {
    if (phone.length !== 11) {
        return false;
    }
    if (phone.charAt(0) !== "0" || phone.charAt(1) !== "1") {
        return false;
    }
    var thirdChar = phone.charAt(2);
    if (thirdChar === "3" || thirdChar === "4" || thirdChar === "5" || thirdChar === "6" || thirdChar === "7" || thirdChar === "8" || thirdChar === "9") {
        for (var i = 0; i < phone.length; i++) {
            if (phone.charAt(i) < "0" || phone.charAt(i) > "9") {
                return false;
            }
        }
        return true;
    }
    return false;
}

var regForm = document.getElementById("registrationForm");
if (regForm) {
    regForm.onsubmit = function(event) {
        event.preventDefault();

        var name = document.getElementById("patientName").value.trim();
        var age = document.getElementById("patientAge").value.trim();
        var gender = document.getElementById("patientGender").value;
        var phone = document.getElementById("phoneNumber").value.trim();
        var bloodGroup = document.getElementById("bloodGroup").value;
        var regDate = document.getElementById("registrationDate").value;
        var address = document.getElementById("address").value.trim();

        if (name === "") {
            alert("Please enter patient name.");
            return false;
        }

        if (age === "" || isNaN(age) || parseInt(age) < 0 || parseInt(age) > 120) {
            alert("Please enter a valid age between 0 and 120.");
            return false;
        }

        if (gender === "") {
            alert("Please select gender.");
            return false;
        }

        if (!validateBDPhone(phone)) {
            alert("Please enter a valid 11-digit Bangladeshi phone number (e.g., 01712345678).");
            return false;
        }

        if (bloodGroup === "") {
            alert("Please select blood group.");
            return false;
        }

        if (regDate === "") {
            alert("Please select registration date.");
            return false;
        }

        if (address === "") {
            alert("Please enter patient address.");
            return false;
        }

        alert("Patient registered successfully!");
        regForm.reset();
        return true;
    };
}

var btnSearch = document.querySelector(".btn-search");
if (btnSearch) {
    btnSearch.onclick = function() {
        var searchId = document.getElementById("searchById").value.trim().toLowerCase();
        var searchName = document.getElementById("searchByName").value.trim().toLowerCase();

        if (searchId === "" && searchName === "") {
            alert("Please enter Patient ID or Patient Name to search.");
            return;
        }

        var table = document.querySelector("table");
        if (!table) {
            return;
        }

        var rows = table.getElementsByTagName("tbody")[0].getElementsByTagName("tr");
        var found = false;

        for (var i = 0; i < rows.length; i++) {
            var idCell = rows[i].getElementsByTagName("td")[0];
            var nameCell = rows[i].getElementsByTagName("td")[1];

            var matchId = true;
            var matchName = true;

            if (searchId !== "") {
                if (idCell.innerText.toLowerCase().indexOf(searchId) === -1) {
                    matchId = false;
                }
            }

            if (searchName !== "") {
                if (nameCell.innerText.toLowerCase().indexOf(searchName) === -1) {
                    matchName = false;
                }
            }

            if (matchId && matchName) {
                rows[i].style.display = "";
                found = true;
            } else {
                rows[i].style.display = "none";
            }
        }

        if (!found) {
            alert("No patient record found matching your criteria.");
        }
    };
}

var btnReset = document.querySelector(".btn-reset");
if (btnReset) {
    btnReset.onclick = function() {
        document.getElementById("searchById").value = "";
        document.getElementById("searchByName").value = "";
        var table = document.querySelector("table");
        if (!table) {
            return;
        }
        var rows = table.getElementsByTagName("tbody")[0].getElementsByTagName("tr");
        for (var i = 0; i < rows.length; i++) {
            rows[i].style.display = "";
        }
    };
}

var viewButtons = document.getElementsByClassName("btn-view");
for (var v = 0; v < viewButtons.length; v++) {
    viewButtons[v].onclick = function() {
        var row = this.parentNode.parentNode;
        var pId = row.getElementsByTagName("td")[0].innerText;
        var pName = row.getElementsByTagName("td")[1].innerText;
        var pAge = row.getElementsByTagName("td")[2].innerText;
        var pGender = row.getElementsByTagName("td")[3].innerText;
        var pPhone = row.getElementsByTagName("td")[4].innerText;
        var pBlood = row.getElementsByTagName("td")[5].innerText;
        var pDate = row.getElementsByTagName("td")[6].innerText;

        alert("Patient Details:\nID: " + pId + "\nName: " + pName + "\nAge: " + pAge + "\nGender: " + pGender + "\nPhone: " + pPhone + "\nBlood Group: " + pBlood + "\nRegistration Date: " + pDate);
    };
}

var editButtons = document.getElementsByClassName("btn-edit");
for (var e = 0; e < editButtons.length; e++) {
    editButtons[e].onclick = function() {
        var row = this.parentNode.parentNode;
        var pNameCell = row.getElementsByTagName("td")[1];
        var pPhoneCell = row.getElementsByTagName("td")[4];

        var newName = prompt("Enter new patient name:", pNameCell.innerText);
        if (newName !== null && newName.trim() !== "") {
            pNameCell.innerText = newName.trim();
        }

        var newPhone = prompt("Enter new BD phone number (11 digits):", pPhoneCell.innerText);
        if (newPhone !== null && newPhone.trim() !== "") {
            if (validateBDPhone(newPhone.trim())) {
                pPhoneCell.innerText = newPhone.trim();
                alert("Patient information updated successfully!");
            } else {
                alert("Invalid Bangladeshi phone number! Phone number was not updated.");
            }
        }
    };
}
