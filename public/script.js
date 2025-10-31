const formulaire = document.getElementById('taskform');
const listeTaches = document.getElementById('tasks');
formulaire.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;

    const response = await fetch('http://localhost:3000/api/createtasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            title: title,
            description: description
        })
    });

    if (response.ok) {
        console.log('Tâche créée avec succès');
    } else {
        console.error('Erreur lors de la création de la tâche');
    }
    afficherTaches();
});

async function afficherTaches() {
    const response = await fetch('http://localhost:3000/api/gettasks');

    const data = await response.json();

listeTaches.innerHTML = '';

    console.log(data); 

    for (let i = 0; i < data.length; i++) {
        const div = document.createElement('div');
        
         div.innerHTML = `
        <h3>${data[i].title}</h3>
        <p>${data[i].description}</p>
        <p>Status : <strong>${
          data[i].completed ? "Terminé" : "En cours"
        } </strong></p>
        ${!data[i].completed ? `<button onclick="changerStatut('${
          data[i].id
        }')">Terminer la tache</button>` : ""}
        
    `;
        listeTaches.appendChild(div);
}   
}

async function changerStatut(id) {
    const response = await fetch(`http://localhost:3000/api/changestatus/${id}`, {
        method: 'PUT'
    
    });

    if (!response.ok) {
        console.error('Erreur lors du changement de statut');
    }
   

    afficherTaches();
}
afficherTaches();