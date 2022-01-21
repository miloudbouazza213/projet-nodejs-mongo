# Projet-nodejs-mongo

# à faire :
la base des vus
les vues
    les vue de tests sont à effacer
crud


si prblemes mongodb , erreur Textencoder non defini ( en fonction des version node ,...)
ajouter la ligne : const { TextEncoder, TextDecoder } = require("util");
en haut du fichier 
node_modules/whatwg-url/lib/encoding.js

## idee : 
3 entités
### entité Artiste
- nom
- anneeNaissance
- label
- style
- bio
- albums

### entité Album
- nom
- annee
- genre
- titres
### entité Titre
- nom
- duree 
- genre

# lancement du serveur
node index.js
# chargement des donnees : 
node generationdedonnees.js



