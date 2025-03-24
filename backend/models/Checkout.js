const mongoose = require("mongoose");

const checkoutItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required:true,
    },
    name: {
        type: String,
        required:true,
    },
    image: {
        type: String,
        required:true,
    },
    price: {
        type: Number,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
    size: String,
    frameFcolor: String,
},
{ _id: false }
);

const checkoutSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true,
    },
    checkoutItems: [checkoutItemSchema],
    deliveryAddress: {
        address: { type: String, required: true },
        city: { type: String, required: true },
        region: { type: String, required: true },
        area: { type: String, required: true },
        locality: { type: String, required: true },
    },
    paymentMethod: {
        type: String,
        required: true,
    },
    totalPrice: {
        type: Number,
        required:true,
    },
    isPaid: {
        type: Boolean,
        default:false,
    },
    PaidAt: {
        type: Date,
    },
    paymentStatus: {
        type: String,
        default:"pending",
    },
    paymentDetails: {
        type: mongoose.Schema.Types.Mixed, //store payment-related details (transaction ID, paypal response)
        default:"pending",
    },
    isFinalized: {
        type: Boolean,
        default: false,
    },
    finalizedAt: {
        type: Date,
    },
},
{ timestamps: true }
);

module.exports = mongoose.model("Checkout", checkoutSchema);
