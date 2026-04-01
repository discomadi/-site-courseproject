let darkMode = false;

function toggleTheme() {
  let body = document.body;
  let btn = document.getElementById("themeBtn");

  if (darkMode == false) {
    body.classList.add("dark-theme");
    btn.innerText = "Light Theme";
    darkMode = true;
  } else {
    body.classList.remove("dark-theme");
    btn.innerText = "Dark Theme";
    darkMode = false;
  }

}

let discount = 0;

const correctAnswers = ["a", "b", "a", "a"];

function getDiscount(score) {
  switch (score) {
    case 4:
      return 20;
    case 3:
      return 15;
    case 2:
      return 10;
    case 1:
      return 5;
    default:
      return 0;
  }
}

function getSelectedValue(list) {
  let i;

  for (i = 0; i < list.length; i++) {
    if (list[i].checked) {
      return list[i].value;
    }
  }

  return null;
}

function checkQuiz(event) {
  event.preventDefault();

  let score = 0;
  let i = 0;
  let userAnswers = [];

  let q1 = document.querySelectorAll("input[name='q1']");
  let q2 = document.querySelectorAll("input[name='q2']");
  let q3 = document.querySelectorAll("input[name='q3']");
  let q4 = document.querySelectorAll("input[name='q4']");

  userAnswers[0] = getSelectedValue(q1);
  userAnswers[1] = getSelectedValue(q2);
  userAnswers[2] = getSelectedValue(q3);
  userAnswers[3] = getSelectedValue(q4);

  while (i < userAnswers.length) {
    if (userAnswers[i] == null) {
      document.getElementById("quizResult").innerText = "Please answer all questions.";
      return;
    }

    if (userAnswers[i] == correctAnswers[i]) {
      score = score + 1;
    }

    i++;
  }

  discount = getDiscount(score);

  let resultText = "Your score: " + score + " out of 4. ";
  resultText = resultText + "Your discount: " + discount + "%.";

  document.getElementById("quizResult").innerText = resultText;

  showCreatedMessage(score);
  highlightQuestions(score);
}

function showCreatedMessage(score) {
  let box = document.getElementById("createdMessageBox");

  while (box.firstChild) {
    box.removeChild(box.firstChild);
  }

  let p = document.createElement("p");

  if (score >= 3) {
    p.innerText = "Good job. You can now use your discount in the calculator.";
  } else {
    p.innerText = "You may try the quiz again for a better discount.";
  }

  box.appendChild(p);
}

function highlightQuestions(score) {
  let questionList = document.getElementsByClassName("question");
  let i;

  for (i = 0; i < questionList.length; i++) {
    questionList[i].classList.remove("correct-answer");
  }

  for (i = 0; i < questionList.length; i++) {
    if (i == score) {
      break;
    }

      if (questionList[i] == null) {
      continue;
    }

    questionList[i].classList.add("correct-answer");
  }
}

function resetQuiz() {
  document.getElementById("quizForm").reset();
  document.getElementById("quizResult").innerText = "Quiz result will appear here.";
  document.getElementById("createdMessageBox").innerHTML = "";

  let questionList = document.getElementsByClassName("question");
  let i;

  for (i = 0; i < questionList.length; i++) {
    questionList[i].classList.remove("correct-answer");
  }

  discount = 0;
}

function setQuizEvents() {
  let quizForm = document.getElementById("quizForm");
  quizForm.addEventListener("submit", checkQuiz);
}

const prices = {
  starter: 500,
  business: 900,
  enterprise: 1500
};

function calculateTotal(packageName, months, guards) {
  let total = 0;
  let basePrice = prices[packageName];

  total = basePrice * months;
  total = total + guards * 75 * months;

  if (discount > 0) {
    total = total - (total * discount / 100);
  }

  return total;
}

function useCalculator(event) {
  event.preventDefault();

  let packageName = document.getElementById("package").value;
  let months = Number(document.getElementById("months").value);
  let guards = Number(document.getElementById("guards").value);

  if (months < 1) {
    document.getElementById("calcResult").innerText = "Months must be at least 1.";
    return;
  }

  if (guards < 0) {
    document.getElementById("calcResult").innerText = "Extra guards cannot be negative.";
    return;
  }

  let finalPrice = calculateTotal(packageName, months, guards);

  let text = "Package: " + packageName + "\n";
  text = text + "Months: " + months + "\n";
  text = text + "Extra guards: " + guards + "\n";
  text = text + "Discount: " + discount + "%\n";
  text = text + "Final price: $" + finalPrice;

  document.getElementById("calcResult").innerText = text;
}

function clearCalculator() {
  document.getElementById("calcForm").reset();
  document.getElementById("months").value = 1;
  document.getElementById("guards").value = 0;
  document.getElementById("calcResult").innerText = "Calculator result will appear here.";
}

function setCalculatorEvents() {
  let calcForm = document.getElementById("calcForm");
  calcForm.addEventListener("submit", useCalculator);
}

window.onload = function () {
  setQuizEvents();
  setCalculatorEvents();

  let headings = document.getElementsByTagName("h3");
  if (headings.length > 0) {
    headings[0].title = "Section heading";
  }
};