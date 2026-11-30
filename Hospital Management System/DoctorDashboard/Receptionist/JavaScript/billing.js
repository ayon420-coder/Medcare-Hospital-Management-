function calculateTotal() {
    var feeInput = document.getElementById("consultationFee").value;
    var testInput = document.getElementById("testCharges").value;
    var otherInput = document.getElementById("otherCharges").value;

    var fee = parseFloat(feeInput);
    var test = parseFloat(testInput);
    var other = parseFloat(otherInput);

    if (isNaN(fee)) {
        fee = 0;
    }
    if (isNaN(test)) {
        test = 0;
    }
    if (isNaN(other)) {
        other = 0;
    }

    var total = fee + test + other;
    document.getElementById("totalAmount").value = total.toFixed(2);
}

var conFeeEl = document.getElementById("consultationFee");
var testChgEl = document.getElementById("testCharges");
var othChgEl = document.getElementById("otherCharges");

if (conFeeEl) {
    conFeeEl.oninput = calculateTotal;
}
if (testChgEl) {
    testChgEl.oninput = calculateTotal;
}
if (othChgEl) {
    othChgEl.oninput = calculateTotal;
}

var billingForm = document.getElementById("billingForm");
if (billingForm) {
    billingForm.onsubmit = function(event) {
        event.preventDefault();

        var patientId = document.getElementById("patientId").value.trim();
        var patientName = document.getElementById("patientName").value.trim();
        var fee = document.getElementById("consultationFee").value.trim();
        var test = document.getElementById("testCharges").value.trim();
        var other = document.getElementById("otherCharges").value.trim();
        var total = document.getElementById("totalAmount").value.trim();
        var method = document.getElementById("paymentMethod").value;
        var status = document.getElementById("paymentStatus").value;

        if (patientId === "") {
            alert("Please enter patient ID.");
            return false;
        }

        if (patientName === "") {
            alert("Please enter patient name.");
            return false;
        }

        if (fee === "" || parseFloat(fee) < 0) {
            alert("Please enter a valid consultation fee.");
            return false;
        }

        if (test === "" || parseFloat(test) < 0) {
            alert("Please enter valid test charges.");
            return false;
        }

        if (other === "" || parseFloat(other) < 0) {
            alert("Please enter valid other service charges.");
            return false;
        }

        if (method === "") {
            alert("Please select payment method.");
            return false;
        }

        if (status === "") {
            alert("Please select payment status.");
            return false;
        }

        var table = document.querySelector("table");
        if (table) {
            var tbody = table.getElementsByTagName("tbody")[0];
            var newRow = tbody.insertRow();

            var randomNum = Math.floor(Math.random() * 900) + 100;
            var invoiceId = "INV-" + randomNum;

            var cell1 = newRow.insertCell(0);
            var cell2 = newRow.insertCell(1);
            var cell3 = newRow.insertCell(2);
            var cell4 = newRow.insertCell(3);
            var cell5 = newRow.insertCell(4);
            var cell6 = newRow.insertCell(5);

            cell1.innerText = invoiceId;
            cell2.innerText = patientId;
            cell3.innerText = patientName;
            cell4.innerText = "$" + total;
            cell5.innerText = method;

            var statusClass = "pending";
            if (status === "Paid") {
                statusClass = "paid";
            } else if (status === "Partial") {
                statusClass = "partial";
            }
            cell6.innerHTML = '<span class="status ' + statusClass + '">' + status + '</span>';
        }

        alert("Invoice generated successfully!\nInvoice ID: " + invoiceId + "\nTotal Amount: $" + total);
        return true;
    };
}

var btnPrint = document.querySelector(".btn-print");
if (btnPrint) {
    btnPrint.onclick = function() {
        var patientId = document.getElementById("patientId").value.trim();
        var patientName = document.getElementById("patientName").value.trim();
        var total = document.getElementById("totalAmount").value.trim();
        var method = document.getElementById("paymentMethod").value;
        var status = document.getElementById("paymentStatus").value;

        if (patientId === "" || patientName === "" || total === "" || total === "0.00") {
            alert("Please fill the billing form and calculate total amount before printing receipt.");
            return;
        }

        window.print();
    };
}
