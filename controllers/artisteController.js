//import model
const artisteModel = require('../models/artiste');


// Create an artiste
exports.crateArtiste = async (req, res) =>{
    try{
        const {name, gender, genre, country, is_married, record_label} = req.body;
    const newArtiste = await artisteModel.create({
        name,
        gender,
        genre,
        country,
        record_label,
        is_married
    })
    res.status(201).json({
        message: "Artiste created successfully",
        data: newArtiste
    })

    }catch (error){
        res.status(500).json({
            message: error.message
        })
    }
}

//Get all artiste
exports.getAllArtiste = async(req, res) =>{
    try{
        const allArtiste = await artisteModel.findAll();

        res.status(200).json({
            message: 'All Artistes in our database',
            data: allArtiste
        })

    }catch (error){
        res.status(500).json({
            message: error.message
        })
    }


}
//get for one artiste
exports.getOneArtiste =async (req, res) =>{
    try {
        const{id} = req.params;

    const Artiste =await artisteModel.findByPk(id);
    if(!Artiste){
        res.status(404).json({
            message: `Artiste with ID:${id} not found`
        })
    }
    res.staus(200).json({
        message: 'Artiste Found',
        data: Artiste
    })
    }catch(error){
        res.status(500).json({
            message: error.massage
        })
    }
}

//Update an artiste
exports.updateArtiste = async (req, res) =>{
    try {
        const {id} = req.params;
        const {name, gender, genre, country, is_married, record_label} = req.body;

        const Artiste = await artisteModel.findByPk(id);
        if(!Artiste) {
            return res.status(404).json({
                message: `Artiste with ID:${id} not found`
            })
        }

        const updatedArtiste = await Artiste.update({
            name,
            gender,
            genre,
            country,
            is_married,
            record_label
        });

        res.status(200).json({
            message: 'Artiste updated successfully',
            data: updatedArtiste
        })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

//Delete an artiste
exports.deleteArtiste = async (req, res) =>{
    try {
        const {id} = req.params;

        const Artiste = await artisteModel.findByPk(id);
        if(!Artiste) {
            return res.status(404).json({
                message: `Artiste with ID:${id} not found`
            })
        }

        await Artiste.destroy();

        res.status(200).json({
            message: 'Artiste deleted successfully'
        })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}
