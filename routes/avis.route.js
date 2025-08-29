const express = require('express');
const router = express.Router();

const { getAvisVenteByAnnonce } = require('../controllers/vente/viewall.avisvente');
const { getOneAvisVente } = require('../controllers/vente/viewone.avisvente');
const { createAvisVente } = require('../controllers/vente/create.avisvente');
const { deleteAvisVente } = require('../controllers/vente/delete.avisvente');
const { updateAvisVente } = require('../controllers/vente/update.avisvente');
const { getLoadingOpinions } = require('../controllers/vente/no-avis.avisvente');

const { getAvisByAchatAnnonce } = require('../controllers/achat/viewall.avisachat');
const { getOneAchatReview } = require('../controllers/achat/viewone.avisachat');
const { createAchatReview } = require('../controllers/achat/create.avisachat');
const { deleteAvisAchat } = require('../controllers/achat/delete.avisachat');
const { updateAvisAchat } = require('../controllers/achat/update.avisachat');

const { createAvisPrefinancement } = require('../controllers/prefinancement/create.avisprefinancement');
const { getAllAvisPrefinancement } = require('../controllers/prefinancement/viewall.avisprefinancement');
const { getOneAvisPrefinancement } = require('../controllers/prefinancement/viewone.avisprefinancement');
const { deleteAvisPrefinancement } = require('../controllers/prefinancement/delete.avisprefinancement');
const { updateAvisPrefinancement } = require('../controllers/prefinancement/update.avisprefinancement');

const authenticateToken = require('../middlewares/auth');

// Routes for Avis Vente
router.get('/avis-vente/annonce/:annonce_id', getAvisVenteByAnnonce);
router.get('/avis-vente/:vente_id', getOneAvisVente);
router.post('/avis-vente', authenticateToken, createAvisVente);
router.delete('/avis-vente/:vente_id', authenticateToken, deleteAvisVente);
router.put('/avis-vente/:vente_id', authenticateToken, updateAvisVente);
router.get('/avis-vente-en-attente/:vente_id', authenticateToken, getLoadingOpinions);

// Routes for Avis Achat
router.get('/avis-achat/annonce/:annonce_id', getAvisByAchatAnnonce);
router.get('/avis-achat/:id', getOneAchatReview);
router.post('/avis-achat', authenticateToken, createAchatReview);
router.delete('/avis-achat/:id', authenticateToken, deleteAvisAchat);
router.put('/avis-achat/:id', authenticateToken, updateAvisAchat);

// Routes for Avis Prefinancement
router.get('/avis-prefinancement/annonce/:annonce_id', getAllAvisPrefinancement);
router.get('/avis-prefinancement/:prefinancement_id', getOneAvisPrefinancement);
router.post('/avis-prefinancement', authenticateToken, createAvisPrefinancement);
router.delete('/avis-prefinancement/:prefinancement_id', authenticateToken, deleteAvisPrefinancement);
router.put('/avis-prefinancement/:prefinancement_id', authenticateToken, updateAvisPrefinancement);


module.exports = router;        