document.addEventListener("DOMContentLoaded", function () {
    const flipCards = document.querySelectorAll(".flip-card");

    flipCards.forEach(function (card) {
        card.addEventListener("click", function () {
            card.classList.toggle("flipped");
        });
    });

    const crackSection = document.querySelector(".type-tester");
    const crackSize = document.getElementById("crack-size");
    const crackSizeValue = document.getElementById("crack-size-value");

    if (crackSection && crackSize && crackSizeValue) {
        function applyCrackSize() {
            const v = crackSize.value;
            crackSizeValue.textContent = v + "px";
            crackSection.style.setProperty("--crack-font-size", v + "px");
        }

        crackSize.addEventListener("input", applyCrackSize);
        applyCrackSize();
    }
});