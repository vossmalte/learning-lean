// Small conceptual quizzes. This grades declared choices; it is not a Lean checker.
// Responses remain on the page and are not stored or transmitted.
document.querySelectorAll("form[data-quiz]").forEach((form) => {
  const feedback = form.querySelector("[data-feedback]");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector("input[type=radio]:checked");
    if (!selected) {
      feedback.dataset.result = "retry";
      feedback.textContent =
        "Choose an answer first, then check your reasoning.";
      return;
    }
    const correct = selected.value === form.dataset.answer;
    feedback.dataset.result = correct ? "correct" : "retry";
    feedback.textContent = `${correct ? "Correct. " : "Try again. "}${selected.dataset.feedback}`;
  });
  form.addEventListener("change", () => {
    feedback.textContent = "";
    delete feedback.dataset.result;
  });
});
