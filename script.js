const predictBtn = document.getElementById("predictBtn");

predictBtn.addEventListener("click", function () {
    predictBtn.classList.add("loading");
    predictBtn.innerText = "Predicting...";
    predictBtn.disabled = true;

    const dealvalue = Number(document.getElementById("dealValue").value);
    const dealstage = document.getElementById("dealStage").value;
    const lastcontact = document.getElementById("lastContactDate").value;
    const activityscore = Number(document.getElementById("customerActivityScore").value);
    const feedback = document.getElementById("feedback").value.toLowerCase();

    // ✅ EMPTY FIELD CHECK
    if (
        isNaN(dealvalue) ||
        dealstage === "" ||
        lastcontact === "" ||
        isNaN(activityscore) ||
        feedback.trim() === ""
    ) {
        alert("Please fill in all fields before predicting.");
        resetButton();
        return;
    }

    // ✅ DATE GAP LOGIC
    const lastDate = new Date(lastcontact);
    const currentDate = new Date();
    const daysSinceContact = Math.floor(
        (currentDate - lastDate) / (1000 * 3600 * 24)
    );

    let riskReason = 0;
    let nextActions = [];
    let behaviorPatterns = [];
    let followUps = [];

    // ✅ DEAL VALUE
    if (dealvalue < 5000) {
        riskReason += 1;
        nextActions.push("Offer discounts or added value.");
        behaviorPatterns.push("Low deal value indicates weak commitment.");
        followUps.push("Discuss budget concerns.");
    } 
    else if (dealvalue <= 20000) {
        riskReason += 0.5;
        nextActions.push("Highlight ROI and product benefits.");
        behaviorPatterns.push("Moderate interest detected.");
        followUps.push("Send detailed proposal.");
    }

    // ✅ DEAL STAGE
    if (dealstage === "negotiation") {
        riskReason += 1;
    } 
    else if (dealstage === "proposal_sent") {
        riskReason += 0.5;
    } 
    else if (dealstage === "qualification") {
        riskReason += 0.2;
    } 
    else if (dealstage === "closed_won") {
        riskReason -= 1;
    } 
    else if (dealstage === "closed_lost") {
        riskReason += 2;
    }

    // ✅ CONTACT GAP
    if (daysSinceContact > 30) {
        riskReason += 1;
    } 
    else if (daysSinceContact > 14) {
        riskReason += 0.5;
    } 
    else {
        riskReason += 0.2;
    }

    // ✅ ACTIVITY SCORE
    if (activityscore <= 3) {
        riskReason += 1;
    } 
    else if (activityscore <= 7) {
        riskReason += 0.5;
    } 
    else {
        riskReason -= 0.3;
    }

    // ✅ FEEDBACK KEYWORDS
    if (
        feedback.includes("not interested") ||
        feedback.includes("no budget") ||
        feedback.includes("competitor")
    ) {
        riskReason += 1.5;
    }

    // ✅ LIMIT SCORE
    if (riskReason < 0) riskReason = 0;
    if (riskReason > 5) riskReason = 5;

    // ✅ RISK LABEL
    let riskLabel = "";
    if (riskReason >= 3) {
        riskLabel = "High Risk of Loss";
    } 
    else if (riskReason >= 1.5) {
        riskLabel = "Moderate Risk of Loss";
    } 
    else {
        riskLabel = "Low Risk of Loss";
    }

   // ✅ DISPLAY RESULTS (simple version, no backticks / arrow)

    // Risk line
    var riskText = "<strong>Risk Level:</strong> " + riskLabel +
                   " (Score: " + riskReason.toFixed(2) + ")";
    document.getElementById("riskReason").innerHTML = riskText;

    // Next Actions list
    var nextHtml = "<strong>Next Actions:</strong><ul>";
    nextActions.forEach(function (a) {
        nextHtml += "<li>" + a + "</li>";
    });
    nextHtml += "</ul>";
    document.getElementById("nextActions").innerHTML = nextHtml;

    // Behavior Patterns list
    var behaviorHtml = "<strong>Behavior:</strong><ul>";
    behaviorPatterns.forEach(function (b) {
        behaviorHtml += "<li>" + b + "</li>";
    });
    behaviorHtml += "</ul>";
    document.getElementById("behaviorPatterns").innerHTML = behaviorHtml;

    // Follow-Ups list
    var followHtml = "<strong>Follow-Ups:</strong><ul>";
    followUps.forEach(function (f) {
        followHtml += "<li>" + f + "</li>";
    });
    followHtml += "</ul>";
    document.getElementById("followUps").innerHTML = followHtml;

    // ✅ BUTTON RESET
    predictBtn.classList.remove("loading");
    predictBtn.innerText = "Predicted Successfully ";
    predictBtn.disabled = false;
});