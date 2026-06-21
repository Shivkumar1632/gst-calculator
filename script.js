function calculateGST() {

    let amount =
        parseFloat(document.getElementById("amount").value);

    let gst =
        parseFloat(document.getElementById("gst").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    let gstAmount = (amount * gst) / 100;

    let totalAmount = amount + gstAmount;

    document.getElementById("gstAmount").innerText =
        gstAmount.toFixed(2);

    document.getElementById("totalAmount").innerText =
        totalAmount.toFixed(2);
}

function resetFields() {

    document.getElementById("amount").value = "";

    document.getElementById("gst").value = "5";

    document.getElementById("gstAmount").innerText = "0.00";

    document.getElementById("totalAmount").innerText = "0.00";
}