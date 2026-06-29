function calculateEMI(emi, dueDay) {
    let today = new Date();

    let dueDate = new Date(
        today.getFullYear(),
        today.getMonth(),
        dueDay
    );

    let lateDays = 0;

    if (today > dueDate) {
        lateDays = Math.floor(
            (today - dueDate) / (1000 * 60 * 60 * 24)
        );
    }

    let penalty = lateDays * 200;
    let totalAmount = emi + penalty;

    console.log("EMI Amount: ₹" + emi);
    console.log("Due Date: " + dueDay);
    console.log("Late Days: " + lateDays);
    console.log("Penalty: ₹" + penalty);
    console.log("Total Amount to Pay: ₹" + totalAmount);
}

calculateEMI(15000, 4);