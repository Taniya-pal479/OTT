 function calculateBill() {

    let credits = Number(document.getElementById("credits").value);
    let service = document.getElementById("service").value;
    let totalMinutes = Number(document.getElementById("totalMinutes").value);
    let peakMinutes = Number(document.getElementById("peakMinutes").value);

    let rate = 0;
    let bill = 0;

    
    if (credits < 1000 || credits > 10000) {
        output.innerText = "Invalid credit amount";
        return;
    }

    if (peakMinutes > totalMinutes) {
        output.innerText = "Peak minutes cannot be more than total minutes";
        return;
    }

 
    if (totalMinutes <= 100) {
        if (service === "hotstar") rate = 2;
        else if (service === "netflix") rate = 5;
        else if (service === "prime") rate = 3;
    }
    else if (totalMinutes <= 500) {
        if (service === "hotstar") rate = 3;
        else if (service === "netflix") rate = 6;
        else if (service === "prime") rate = 4;
    }
    else if (totalMinutes <= 1000) {
        if (service === "hotstar") rate = 5;
        else if (service === "netflix") rate = 7;
        else if (service === "prime") rate = 6;
    }
    else {
        if (service === "hotstar") rate = 8;
        else if (service === "netflix") rate = 9;
        else if (service === "prime") rate = 10;
    }

    let normalMinutes = totalMinutes - peakMinutes;

    let normalBill = normalMinutes * rate;
    let peakBill = peakMinutes * rate * 1.5;

    bill = normalBill + peakBill;

    if (bill > credits) {
        output.innerText =
            "Total Bill: " + bill + " credits\nInsufficient Balance";
    } else {
        output.innerText =
            "Total Bill: " + bill +
            " credits\nRemaining Credits: " + (credits - bill);
    }
}