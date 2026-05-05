fetch('http://localhost:3000/projects')
    .then(res => res.json())
    .then(data => {
        const div = document.getElementById('projects');
        data.forEach(p => {
            div.innerHTML += `<p><b>${p.title}</b>: ${p.description}</p>`;
        });
    });