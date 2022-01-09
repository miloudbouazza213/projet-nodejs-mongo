

module.exports= function (mongoose) {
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
        titre:{ type: String, required: true },
        auteur : String,
        editeur: String,
        date_sortie: Date
    }
);

// les models :

const models ={
     Bibliotheque : mongoose.model('Bibliotheque', BibliothequeSchema),
 Collection : mongoose.model('Collection', CollectionSchema),
 Livre : mongoose.model('Livre', LivreSchema)
}

return models

}

