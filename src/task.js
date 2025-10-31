const {nanoid} = require('nanoid');

let listeTaches = [];

exports.addTask = (req, res) => {
    const { title, description } = req.body;

    if (!title ) {
        return res.status(400).json({ error: 'Nommez votre tache !' });
    }

    const newTask = {
            id: nanoid(),
         title: title,
         description: description,
         completed: false,
         createdAt: new Date()
    };

   listeTaches.push(newTask);
   return res.status(201).json(newTask);


};

exports.getTasks = (req, res) => { 
    return res.status(200).json(listeTaches);
};


exports.getTaskbyId = (req, res) => {
    const idToFind = req.params.id;
    const task = listeTaches.find(t => t.id === idToFind);
    if (!task) {
        return res.status(404).json({ error: 'Cette tache n\'existe pas' });
    }

    return res.status(200).json(task);
};

exports.changestatus = (req, res) => {
    const idToFind = req.params.id;
    const tache = listeTaches.find(t => t.id === idToFind);
    if (!tache) {
        return res.status(404).json({ error: 'Cette tache n\'existe pas' });
    }

    tache.completed = true;
    return res.json({message: 'Le statut de la tache a ete modifie avec succes',tache});
};

exports.deleteTask = (req, res) => {
    const idToFind = req.params.id;
    const taskIndex = listeTaches.findIndex(t => t.id === idToFind);
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Cette tache n\'existe pas' });
    }
const deletedTask = listeTaches.splice(taskIndex, 1);
return res.status(200).json({message: 'Tache supprimee avec succes', deletedTask});
};
