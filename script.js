// Smooth Scroll for Hero Button
document.getElementById('pledgeBtn').addEventListener('click', () => {
  document.getElementById('pledge-form').scrollIntoView({ behavior: 'smooth' });
});

// Handle Form Submission
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const profile = document.querySelector('input[name="profile"]:checked').value;
  const commitments = document.querySelectorAll('input[type=checkbox]:checked').length;

  const pledges = JSON.parse(localStorage.getItem('pledges') || '[]');
  pledges.push({
    id: pledges.length + 1,
    name,
    profile,
    date: new Date().toLocaleDateString(),
    stars: commitments
  });
  localStorage.setItem('pledges', JSON.stringify(pledges));

  generateCertificate(name, commitments);
  updateWall();
  updateKPIs();

  document.getElementById('form').reset();
});

// Generate Certificate
function generateCertificate(name, stars) {
  const cert = document.getElementById('certificate');
  cert.innerHTML = `
    <h2>Certificate of Climate Action 🌎</h2>
    <p>This certifies that <strong>${name}</strong> is <em>Cool Enough to Care!</em></p>
    <p>⭐ Love for Planet: ${'⭐'.repeat(stars)}</p>
  `;
  cert.scrollIntoView({ behavior: 'smooth' });
}

// Update Pledge Wall
function updateWall() {
  const pledges = JSON.parse(localStorage.getItem('pledges') || '[]');
  const wall = document.getElementById('wall');
  wall.innerHTML = '<tr><th>ID</th><th>Name</th><th>Date</th><th>Profile</th><th>⭐</th></tr>';
  pledges.forEach(p => {
    wall.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.date}</td>
        <td>${p.profile}</td>
        <td>${'⭐'.repeat(p.stars)}</td>
      </tr>`;
  });
}

// Update KPI Counts
function updateKPIs() {
  const pledges = JSON.parse(localStorage.getItem('pledges') || '[]');
  document.getElementById('achieved').textContent = pledges.length;
  document.getElementById('students').textContent = pledges.filter(p => p.profile === 'Student').length;
  document.getElementById('professionals').textContent = pledges.filter(p => p.profile === 'Professional').length;
}

// Initialize
updateWall();
updateKPIs();
