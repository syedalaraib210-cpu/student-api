const multer = require("multer");
const path= require("path");

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() + "-" + file.originalname;

        cb(null, uniqueName);

    }

});

const fileFilter = (req,file,cb) =>
{
    const allowedTypes = /png|jpg|jpeg/;

    const extension= allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimeType = allowedTypes.test(file.mimetype);

    if(extension && mimeType)
    {
        cb(null, true);
    }
    else{
        cb(new Error("only jpg, jpeg or png is accepted"));
    }

};

const upload = multer({
    storage,
    fileFilter,
    limits:
    {
        fileSize: 2 * 1024 * 1024
    }
});

module.exports = upload;