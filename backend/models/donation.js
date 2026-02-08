const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['cooked', 'raw'], required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },

    mealType: { type: String },
    peopleCount: { type: Number },

    itemName: { type: String },
    quantityKg: { type: Number },

    status: {
      type: String,
      enum: ['pending', 'accepted'],
      default: 'pending',
    },
    acceptedBy: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Donation', donationSchema);
