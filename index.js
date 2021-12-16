const path = require('path') // gestion fichiers locaux
const express = require('express') //framework mvc
const nunjucks = require('nunjucks') // templates
const session = require('express-session') // sessions

const baseDeDonnee = require(path.join(__dirname, 'base_de_donnee.js'))


