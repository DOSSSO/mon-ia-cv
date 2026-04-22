const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Fonction pour communiquer avec Ollama
async function appelerIA(prompt) {
    try {
        const response = await axios.post('http://localhost:11434/api/generate', {
            model: "llama3.2", // Vérifie bien que c'est le nom de ton modèle
            prompt: prompt,
            stream: false
        });
        return response.data.response;
    } catch (error) {
        console.error("Erreur Ollama:", error.message);
        return "Désolé, l'IA a mis trop de temps à répondre. Vérifiez qu'Ollama est lancé.";
    }
}

// Route principale pour générer le CV
app.post('/generer-cv', async (req, res) => {
    const { nom, poste, experiences, competences } = req.body;

    // Le "Prompt" : Les instructions secrètes pour l'IA
    const prompt = `
        Tu es un expert en recrutement international (RH). 
        Rédige le contenu professionnel du CV de ${nom} pour le poste de : ${poste}.

        Détails fournis : ${experiences}
        Compétences : ${competences}

        CONSIGNES DE RÉDACTION :
        1. Ne fais pas d'introduction (ne dis pas "Voici le CV...").
        2. Utilise un style percutant avec des verbes d'action (ex: "Piloter", "Optimiser", "Gérer").
        3. Transforme les phrases simples en réalisations professionnelles.
        4. Organise le contenu avec des tirets (•).
        5. Le texte doit être prêt à être lu par un employeur.
    `;

    console.log(`Génération en cours pour : ${nom}...`);
    
    const resultat = await appelerIA(prompt);
    res.json({ text: resultat });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`-----------------------------------------`);
    console.log(`🚀 SERVEUR IA CV PRO LANCÉ SUR LE PORT ${PORT}`);
    console.log(`Laissez cette fenêtre ouverte pour que le site fonctionne.`);
    console.log(`-----------------------------------------`);
});