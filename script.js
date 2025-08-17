const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const userInput = document.getElementById("user-input");
const resultsDiv = document.getElementById("results-div");

const phoneRegex = /^1?\s?(\(\d{3}\)|\d{3})[\s-]?\d{3}[\s-]?\d{4}$/;

checkBtn.addEventListener("click", () => {
  const value = userInput.value.trim();
  if (!value) {
    alert("Please provide a phone number");
    return;
  }

  const isValid = phoneRegex.test(value);
  resultsDiv.textContent = `${
    isValid ? "Valid" : "Invalid"
  } US number: ${value}`;
  resultsDiv.className = isValid ? "valid" : "invalid";
});

clearBtn.addEventListener("click", () => {
  resultsDiv.textContent = "";
  resultsDiv.className = "";
  userInput.value = "";
});

/* Allow Enter key to trigger check */
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkBtn.click();
});
