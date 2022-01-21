

module.exports= function (mongoose) {
    // les schemas :
const ArtisteSchema = new mongoose.Schema(
    {
        nom: { type: String, required: true },
        anneeNaissance: { type: String, required: true },
        ville: String,
        label: String,
        style: String,
        bio: String,
        url_image: String,
        url_banniere: String,
        albums: []
    }
);

const AlbumSchema = new mongoose.Schema(
    {
        nom:{ type: String, required: true },
        annee: String,
        genre: String,
        url_image: String,
        titres: []
    }
);

const TitreSchema = new mongoose.Schema(
    {
        nom:{ type: String, required: true },
        duree: String,
        genre: String,
    }
);

// les models :

const models ={
     Artiste : mongoose.model('Artiste', ArtisteSchema),
 Album : mongoose.model('Album', AlbumSchema),
 Titre : mongoose.model('Titre', TitreSchema)
}

return models

}

