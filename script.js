// LISTA DE PERGUNTAS (você altera quando quiser)
const questions = [
  "What is the main idea of the topic?",
  "Why did you choose this topic?",
  "What are the main examples?",
  "What is your opinion about this topic?",
  "How does this topic affect society?"
];

// Referência do container
const container = document.getElementById("questions-container");

// Gera os checkboxes dinamicamente
questions.forEach((question, index) => {
  const label = document.createElement("label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "questions";
  checkbox.value = question;

  label.appendChild(checkbox);
  label.append(" " + question);

  container.appendChild(label);
});

// Submit do formulário
document.getElementById("presentation-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("student-name").value;
    const theme = document.getElementById("theme").value;

    const selectedQuestions = Array.from(
      document.querySelectorAll('input[name="questions"]:checked')
    ).map(q => q.value);

    let body = `Student Name: ${name}\n`;
    body += `Theme: ${theme}\n\n`;
    body += `Selected Questions:\n`;

    selectedQuestions.forEach(q => {
      body += `- ${q}\n`;
    });

    const email = "albericocordeirodasilvaneto@gmail.com"; // EMAIL DA SUA IRMÃ
    const subject = "Presentation Topic Submission";

    const mailtoLink =
      `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  });
