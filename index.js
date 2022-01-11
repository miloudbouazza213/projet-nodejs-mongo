/**
 * --------------------------- IMPORT nessaicaire ------------------------------------
 */

const path = require('path') // gestion fichiers locaux
const express = require('express') //framework mvc
const nunjucks = require('nunjucks') // templates
let bodyParser = require('body-parser');
const config = require(path.join(__dirname, 'config.js')) // config dans fichier config.js
const mongoose = require('mongoose');//mongoose
const { Schema } = mongoose;//shcema de mongoose


/**
 * --------------------------- MONGOOSE ------------------------------------
 */


// ----------------connexion  base de donnee mongodb----------------------
mongoose.connect('mongodb://' + config.mongodb.host + '/' + config.mongodb.db)
mongoose.connection.on('error', err => {
  console.error(err)
})


//recuperer les models mis dans un fichier separé
const models = require('./models')(mongoose);

// ajout de donnee pr test :
let l1 = new models.Livre({
    titre:"mon livre 1",auteur:"aut1",editeur: "edit1",date_sortie: Date.now()
})
l1.save().then(
    console.log(l1 + "ajouté")
)

let l2 = new models.Livre({
  titre:"mon livre 2",auteur:"aut2",editeur: "edit2",date_sortie: Date.now()
})
l2.save().then(
  console.log(l1 + "ajouté")
)


//collection
let coll1 = new models.Collection({nom:"ma collection",livres:[l1,l2]})
coll1.save().then(
  console.log(coll1 + "ajouté")
)
// bibli
let bibli1 = new models.Bibliotheque({nom:"BibliOrleans",  adresse: "5 rue jspquoi", collections: [coll1]}  )

bibli1.save().then(
  console.log(bibli1 + "ajouté")
)




/**
 * --------------------------- EXPRESS ------------------------------------
 */

let app = express()

//nunjuck
nunjucks.configure('views', {
  express: app
})

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))


//utilise le dossier views comme static
app.use(express.static(path.join(__dirname, '/views')))



//routeur
let router = express.Router()
//utilise le router
app.use(router);


/**
 * --------------------------- ROUTAGE et REQUETE ------------------------------------
 */

//acceuil => 
router.route('/')
  .get((req, res) => {
    models.Bibliotheque.find().then(bibliotheques => {
        res.render('base.njk', { bibliotheques: bibliotheques })
      }).catch(err => {
        console.error(err)
      })
  })


/**
 * --------------------------- LANCER SERVER ------------------------------------
 */



//lance le serveur
app.listen(config.express.port, config.express.ip, () => {
  console.log('Server listening on ' + config.express.ip + ':' + config.express.port)
})
