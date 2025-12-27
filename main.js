const inputOne = document.getElementById("input1");
const inputTwo = document.getElementById("input2");
const btn = document.getElementById("Calculate");
const total = document.getElementById("total");
btn.addEventListener("click", () => {
    const inputOneValue = Number(inputOne.value);
    const inputTwoValue = Number(inputTwo.value);
    total.textContent = inputOneValue + inputTwoValue;
});
