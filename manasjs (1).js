const form = document.getElementById("feedbackForm");
const successMsg = document.getElementById("successMsg");
const feedbackList = document.getElementById("feedbackList");

function loadFeedback() {
  feedbackList.innerHTML = "";
  const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  feedbacks.forEach(fb => {
    const li = document.createElement("li");
    li.textContent = `${fb.name} (${fb.email}): ${fb.message}`;
    feedbackList.appendChild(li);
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    alert("Name cannot be empty");
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Enter valid email");
    return;
  }

  const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  feedbacks.push({ name, email, message });
  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  successMsg.textContent = "✅ Feedback submitted successfully!";
  form.reset();
  loadFeedback();
});

loadFeedback();