const express = require('express');
const {crateArtiste, getAllArtiste,getOneArtiste, updateArtiste, deleteArtiste} = require('../controllers/artisteController');




const router = express.Router();

router.post('/artiste', crateArtiste);
router.get('/artistes', getAllArtiste);
router.get('/artiste/:id', getOneArtiste);
router.put('/artiste/:id', updateArtiste);
router.delete('/artiste/:id', deleteArtiste);



module.exports = router;