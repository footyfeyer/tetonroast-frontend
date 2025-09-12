// Existing functions and event listeners that don't depend on the injected navbar
function subscribe() {
  alert("Thanks for your interest! We'll notify you when we launch.");
}

document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    answer.classList.toggle('show');
  });
});

console.log("Welcome to Teton Roast Club!");

// ------------------- Navbar Injection Code -------------------
const navbarHTML = `
  <nav class="navbar">
    <div class="nav-brand">
        <a href="index.html">
          <img src="images/TRC-logo.png" alt="TRC Logo" class="nav-logo" style="height: 50px;" />
        </a>
    </div>
      <select class="nav-dropdown" aria-label="Navigation">
        <option value="">☰ Menu</option>
        <option value="index.html">Home</option>
        <option value="faq.html">FAQ</option>
		<option value="about.html">About</option>
		<option value="https://essentialservices.coffee/join.html">Join</option>
		<option value="https://essentialservices.coffee/">Essential Services Coffee</option>
    </select>
  </nav>
`;

function loadNavbar() {
  const navbarContainer = document.getElementById('navbar-container');
  if (navbarContainer) {
    navbarContainer.innerHTML = navbarHTML;
    // Add the event listener for the dropdown here, after it's been created
    document.querySelector('.nav-dropdown').addEventListener('change', (e) => {
      const path = e.target.value;
      if (path) window.location.href = path;
    });
  }
}

// Call the main function to load the navbar when the DOM is ready
document.addEventListener('DOMContentLoaded', loadNavbar);
// -------------------------------------------------------------