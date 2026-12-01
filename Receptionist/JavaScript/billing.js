
function calculateTotal() {
    var fee = Number(document.getElementById("consultationFee").value) || 0;
    var test = Number(document.getElementById("testCharges").value) || 0;
    var other = Number(document.getElementById("otherCharges").value) || 0;

    var total = fee + test + other;
    document.getElementById("totalAmount").value = total.toFixed(2);
}

document.getElementById("consultationFee").oninput = calculateTotal;
document.getElementById("testCharges").oninput = calculateTotal;
document.getElementById("otherCharges").oninput = calculateTotal;



document.getElementById("billingForm").onsubmit = function(event) {
    event.preventDefault();

   
    var patientId = document.getElementById("patientId").value.trim();
    var patientName = document.getElementById("patientName").value.trim();
    var fee = document.getElementById("consultationFee").value;
    var test = document.getElementById("testCharges").value;
    var other = document.getElementById("otherCharges").value;
    var total = document.getElementById("totalAmount").value;
    var method = document.getElementById("paymentMethod").value;
    var status = document.getElementById("paymentStatus").value;

    if (!patientId || !patientName || !method || !status) {
        alert("Please fill in all required fields.");
        return;
    }
    if (fee === "" || fee < 0 || test === "" || test < 0 || other === "" || other < 0) {
        alert("Please enter valid positive charges.");
        return;
    }

    
    var invoiceId = "INV-" + (Math.floor(Math.random() * 900) + 100);

    var tbody = document.querySelector("table tbody");
    var statusClass = status.toLowerCase();

    tbody.innerHTML += `
        <tr>
            <td>${invoiceId}</td>
            <td>${patientId}</td>
            <td>${patientName}</td>
            <td>$${total}</td>
            <td>${method}</td>
            <td><span class="status ${statusClass}">${status}</span></td>
        </tr>
    `;

    alert("Invoice generated!\nID: " + invoiceId + "\nTotal: $" + total);
};


=
document.querySelector(".btn-print").onclick = function() {
    var patientId = document.getElementById("patientId").value.trim();
    var patientName = document.getElementById("patientName").value.trim();
    var total = document.getElementById("totalAmount").value;

    if (!patientId || !patientName || total === "" || total === "0.00") {
        alert("Please fill the form first before printing.");
        return;
    }

    window.print();
};
