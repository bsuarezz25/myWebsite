// Pre-select the job chosen on the vacancies page
const job = new URLSearchParams(location.search).get("job");
if (job) document.getElementById("job").value = job;

// Demo only: shows a message but does not send the application anywhere
document.getElementById("apply").addEventListener("submit", function (e) {
  e.preventDefault();
  this.reset();
  document.getElementById("done").textContent = "Thank you, your application is complete (demo only, nothing was sent).";
});
