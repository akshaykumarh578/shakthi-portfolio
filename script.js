// Save GitHub link
function saveGithub() {
    const link = document.getElementById("github").value;
    document.getElementById("githubDisplay").innerText = "Saved: " + link;
}

// Form submission
document.getElementById("joinForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        skills: document.getElementById("skills").value
    };

    const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    alert(result.message);
});