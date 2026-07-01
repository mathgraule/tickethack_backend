var express = require('express');
var router = express.Router();

const Cart = require('../models/carts');


// création d'un nouveau panier
router.post('/', (req, res) => {

  const newCart = new Cart({
    trip: req.body.tripId,
  });

  newCart.save().then(data => {
    res.json({
      result: true,
      cart: data,
    });
  });

});

//afficher tout les trajets du panier

router.get('/', (req, res) => {
  Cart.find()
    .populate('trip')
    .then(data => {
      res.json({
        result: true,
        cart: data,
      });
    });
});

// Supprimer trajet du panier
router.delete('/:id', (req, res) => {
  Cart.deleteOne({ _id: req.params.id }).then(data => {
    if (data.deletedCount > 0) {
      res.json({ result: true });
    } else {
      res.json({ result: false, error: 'Trip not found in cart' });
    }
  });
});





module.exports = router;

