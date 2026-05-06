function getRemedy() {

    let disease = document.getElementById("disease").value.toLowerCase().trim();

    let remedies = {
        "jaundice": [
            "Amla Juice",
            "Turmeric Milk",
            "Coconut Water",
            "Neem Leaves Juice"
        ],
        "headache": [
            "Turmeric Milk",
            "Ginger Tea",
            "Peppermint Oil"
        ],
        "cold": [
            "Tulsi Tea",
            "Ginger Honey",
            "Steam Inhalation"
        ],
        "digestion": [
            "Ginger",
            "Amla",
            "Jeera Water"
        ],
        "stress": [
            "Ashwagandha",
            "Tulsi Tea",
            "Meditation"
        ]
    };

    let output = "";

    if (!remedies[disease]) {
        output = "<p>❌ Disease not found</p>";
    } else {
        output = `<h3>🌿 Remedies for ${disease}:</h3>`;
        remedies[disease].forEach(item => {
            output += `<p>• ${item}</p>`;
        });

        output += `<hr><p><b>⚠️ Note:</b> Consult a doctor before use.</p>`;
    }

    document.getElementById("popupResult").innerHTML = output;

    // SHOW POPUP
    document.getElementById("popup").style.display = "block";
}

// CLOSE POPUP
function closePopup() {
    document.getElementById("popup").style.display = "none";
}