const projectList = document.getElementById('project-list');
const projectMessage = document.getElementById('project-message');

const renderProjects = (projects) => {
  if (!projects.length) {
    projectMessage.textContent = 'No projects available yet. Seed the database and refresh.';
    return;
  }

  projectList.innerHTML = projects
    .map((project) => {
      const techBlocks = project.tech.map((item) => `<li>${item}</li>`).join('');
      return `
        <article class="project-card">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <ul class="tech-list">${techBlocks}</ul>
          <div class="project-links">
            ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank">Live Demo</a>` : ''}
            ${project.repoUrl ? `<a href="${project.repoUrl}" target="_blank">Repository</a>` : ''}
          </div>
        </article>
      `;
    })
    .join('');
};

const fetchProjects = async () => {
  try {
    const response = await fetch('/api/projects');
    const data = await response.json();
    renderProjects(data.projects || []);
  } catch (error) {
    projectMessage.textContent = 'Unable to load projects. Please start the server.';
    console.error(error);
  }
};

fetchProjects();
