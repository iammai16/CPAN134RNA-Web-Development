function calculate() {

    let lastName = document.getElementById("lastName").value.trim();
    let firstName = document.getElementById("firstName").value.trim();
    let phone = document.getElementById("phone").value.trim();

    let product1 = parseFloat(document.getElementById("product1").value);
    let product2 = parseFloat(document.getElementById("product2").value);
    let product3 = parseFloat(document.getElementById("product3").value);

    document.getElementById("total").value = "";
    document.getElementById("tax").value = "";
    document.getElementById("totalWithTax").value = "";

    if (lastName == "") {
        alert("Please enter your last name.");
    }
    else if (firstName == "") {
        alert("Please enter your first name.");
    }
    else if (phone == "" || isNaN(phone) || phone.length != 10) {
        alert("Please enter a valid 10-digit phone number.");
    }
    else if (isNaN(product1) || product1 < 0) {
        alert("Please enter a valid Product 1 amount.");
    }
    else if (isNaN(product2) || product2 < 0) {
        alert("Please enter a valid Product 2 amount.");
    }
    else if (isNaN(product3) || product3 < 0) {
        alert("Please enter a valid Product 3 amount.");
    }
    else {

        let total = product1 + product2 + product3;
        let tax = total * 0.13;
        let totalWithTax = total + tax;

        document.getElementById("total").value = total.toFixed(2);
        document.getElementById("tax").value = tax.toFixed(2);
        document.getElementById("totalWithTax").value = totalWithTax.toFixed(2);
    }
}