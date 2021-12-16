db = connect("mabd")



let livre1 = {titre:"mon livre 1",auteur:"aut1",editeur: "edit1",date_sortie: Date.now()}
let livre2 = {titre:"mon livre 2",auteur:"aut2",editeur: "edit2",date_sortie: Date.now()}
let livre3 = {titre:"mon livre 3",auteur:"aut3",editeur: "edit3",date_sortie: Date.now()}

let col = {nom:"drame",livres:[livre1,livre2,livre3]}

let bibli = {nom:"bibli",adresse:"une adresse",collections: [col]}

// insert
db.livre.insert(livre1)
db.livre.insert(livre2)
db.livre.insert(livre3)

db.collection.insert(col)
db.bibliotheque.insert(bibli)

let dbs = db.adminCommand("listDatabases")
printjson(dbs)

let livres =db.livre.find();
livres.forEach( function (livre){
printjson ( livre );
});