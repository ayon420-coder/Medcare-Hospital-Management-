var aptForm = document.getElementById("appointmentForm");
if (aptForm) {
    aptForm.onsubmit = function(event) {
        event.preventDefault();

        var patientId = document.getElementById("patientId").value.trim();
        var patientName = document.getElementById("patientName").value.trim();
        var department = document.getElementById("department").value;
        var doctor = document.getElementById("doctor").value;
        var aptDate = document.getElementById("appointmentDate").value;
        var aptTime = document.getElementById("appointmentTime").value;

        if (patientId === "") {
            alert("Please enter patient ID.");
            return false;
        }

        if (patientName === "") {
            alert("Please enter patient name.");
            return false;
        }

        if (department === "") {
            alert("Please select a department.");
            return false;
        }

        if (doctor === "") {
            alert("Please select a doctor.");
            return false;
        }

        if (aptDate === "") {
            alert("Please select appointment date.");
            return false;
        }

        if (aptTime === "") {
            alert("Please select appointment time.");
            return false;
        }

        var table = document.querySelector("table");
        if (table) {
            var tbody = table.getElementsByTagName("tbody")[0];
            var newRow = tbody.insertRow();

            var randomNum = Math.floor(Math.random() * 900) + 100;
            var aptId = "APT-" + randomNum;

            var cell1 = newRow.insertCell(0);
            var cell2 = newRow.insertCell(1);
            var cell3 = newRow.insertCell(2);
            var cell4 = newRow.insertCell(3);
            var cell5 = newRow.insertCell(4);
            var cell6 = newRow.insertCell(5);
            var cell7 = newRow.insertCell(6);
            var cell8 = newRow.insertCell(7);
            var cell9 = newRow.insertCell(8);

            cell1.innerText = aptId;
            cell2.innerText = patientId;
            cell3.innerText = patientName;
            cell4.innerText = department;
            cell5.innerText = doctor;
            cell6.innerText = aptDate;
            cell7.innerText = aptTime;
            cell8.innerHTML = '<span class="status confirmed">Confirmed</span>';
            cell9.innerHTML = '<button type="button" class="btn-reschedule">Reschedule</button> <button type="button" class="btn-cancel">Cancel</button>';

            bindAppointmentButtons();
        }

        alert("Appointment booked successfully for " + patientName + "!");
        aptForm.reset();
        return true;
    };
}

function bindAppointmentButtons() {
    var rescheduleButtons = document.getElementsByClassName("btn-reschedule");
    for (var r = 0; r < rescheduleButtons.length; r++) {
        rescheduleButtons[r].onclick = function() {
            var row = this.parentNode.parentNode;
            var dateCell = row.getElementsByTagName("td")[5];
            var timeCell = row.getElementsByTagName("td")[6];

            var newDate = prompt("Enter new appointment date (YYYY-MM-DD):", dateCell.innerText);
            if (newDate !== null && newDate.trim() !== "") {
                dateCell.innerText = newDate.trim();
            }

            var newTime = prompt("Enter new appointment time (e.g., 10:30 AM):", timeCell.innerText);
            if (newTime !== null && newTime.trim() !== "") {
                timeCell.innerText = newTime.trim();
                alert("Appointment rescheduled successfully!");
            }
        };
    }

    var cancelButtons = document.getElementsByClassName("btn-cancel");
    for (var c = 0; c < cancelButtons.length; c++) {
        cancelButtons[c].onclick = function() {
            var confirmCancel = confirm("Are you sure you want to cancel this appointment?");
            if (confirmCancel) {
                var row = this.parentNode.parentNode;
                var statusCell = row.getElementsByTagName("td")[7];
                statusCell.innerHTML = '<span class="status cancelled">Cancelled</span>';
                alert("Appointment status updated to Cancelled.");
            }
        };
    }
}

bindAppointmentButtons();
