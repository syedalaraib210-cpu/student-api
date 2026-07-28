const mongoose = require("mongoose");

const studentSchema= mongoose.Schema(
    {
        name:
        {
            type: String,
            required: true
        },
        age:
        {
            type: Number,
            required: true
        },
        city:
        {
            type: String,
            required: true
        },

        photo:
        {
            type: String,
            default: null
        }
        
    }
);
module.exports = mongoose.model("Student",studentSchema);