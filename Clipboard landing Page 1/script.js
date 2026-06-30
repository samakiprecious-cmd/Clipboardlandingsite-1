const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert(`You clicked: ${button.textContent}`);
    });
});