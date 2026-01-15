async function loadYouthProjects() {
  const container = document.getElementById("projectsContainer");
  container.innerHTML = '<div class="col-12 text-center">⏳ Loading projects...</div>';

  Swal.fire({
    title: 'Loading Youth Projects...',
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading()
  });

  try {
    const response = await fetch('fetch_projects.php');
    const result = await response.json();
    Swal.close();

    if (result.status === 'success' && Array.isArray(result.projects) && result.projects.length > 0) {
      container.innerHTML = '';

      result.projects.forEach((project, index) => {
        const delay = 0.2 + index * 0.2;
        const bgImage = project.image || 'img/default.jpg';
        const overlayText = project.post_type;
        const description = project.description;

        const item = document.createElement('div');
        item.className = 'col-sm-12 col-md-6 col-lg-3 category';
        item.style.backgroundImage = `url('${bgImage}')`;
        item.style.transitionDelay = `${delay}s`;

        item.innerHTML = `
          <div class="overlay fw-bold">${overlayText}</div>
          <div class="description">${description}</div>
        `;

        container.appendChild(item);
      });
    } else {
      container.innerHTML = '<div class="col-12 text-center">📭 No youth projects found.</div>';
    }
  } catch (error) {
    Swal.close();
    container.innerHTML = '<div class="col-12 text-danger text-center">❌ Failed to load projects.</div>';
    console.error('Error fetching projects:', error);
  }
}

// Option 1: Auto-load on page load
document.addEventListener('DOMContentLoaded', loadYouthProjects);
