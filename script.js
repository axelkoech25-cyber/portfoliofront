// ⚠️ Change this to your backend API URL when deploying
const API_BASE_URL = "https://your-backend-url.onrender.com";

// Fetch and display projects
async function loadProjects() {
    try {
        const res = await fetch(`${API_BASE_URL}/projects`);
        const projects = await res.json();
        const container = document.getElementById('projects-container');
        container.innerHTML = '';
        projects.forEach(p => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `<h3>${p.title}</h3><p>${p.description}</p>`;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

// Handle contact form submission
document.getElementById('contact-form').addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    try {
        const res = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
        });
        if (res.ok) {
            document.getElementById('contact-status').textContent = "Message sent successfully!";
            document.getElementById('contact-form').reset();
        } else {
            document.getElementById('contact-status').textContent = "Failed to send message.";
        }
    } catch (error) {
        console.error('Error sending message:', error);
        document.getElementById('contact-status').textContent = "Error sending message.";
    }
});

// Initialize
loadProjects();
