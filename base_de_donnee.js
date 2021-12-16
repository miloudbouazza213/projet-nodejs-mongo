// import
const bodyParser = require('body-parser')
const path = require('path') // gestion fichiers locaux
const config = require(path.join(__dirname, 'config.js'))

const mongoose = require('mongoose')
const { Schema } = mongoose;

// to fix all deprecation warnings
mongoose.set('useFindAndModify', false);
mongoose.set('useNewUrlParser', true);
mongoose.set('useUnifiedTopology', true);
mongoose.set('useCreateIndex', true);

// connexion 
mongoose.connect('mongodb://' + config.mongodb.host + '/' + config.mongodb.db)
mongoose.connection.on('error', err => {
  console.error(err)
})


// les schemas :
const BibliothequeSchema = new mongoose.Schema(
    {
        nom: { type: String, required: true },
        adresse: { type: String, required: true },
        collections: []
    }
);

const CollectionSchema = new mongoose.Schema(
    {
        nom:{ type: String, required: true },
        livres: []
    }
);

const LivreSchema = new mongoose.Schema(
    {
        nom:{ type: String, required: true },
        auteur : String,
        editeur: String,
        date_sortie: Date
    }
);

// les models :


const Bibliotheque = mongoose.model('Bibliotheque', BibliothequeSchema)
const Collection = mongoose.model('Collection', CollectionSchema)
const Livre = mongoose.model('Livre', LivreSchema)


// test :

let l1 = new Livre({
    titre:"mon livre 1",auteur:"aut1",editeur: "edit1",date_sortie: Date.now()
}).save().then(
    console.log(l1 + "ajouté")
)