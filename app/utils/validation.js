
const { tutorials } = require("../Models/index");
const { body } = require('express-validator');

// Case-sensitive duplicate title check
const checkDuplicateTitles = async (value) => {
    const result = await tutorials.findOne({ 'title': { $regex: new RegExp(`^${value}$`, 'i') } });
    if (result) {
        throw new Error("Title already exists");
    }
    return true;
};

// Case-sensitive validation for title and description
exports.createRecordValidator = [
    body('title')
        .trim()
        .notEmpty().withMessage("Title cannot be empty")
        .bail()
        .custom(checkDuplicateTitles),
      
    body('description')
        .trim()
        .notEmpty().withMessage("Description cannot be empty"),
        // .bail()
        // .custom(value => {
        //     // Check for repeated words (case-sensitive)
        //     const words = value.split(/\s+/);
        //     const wordSet = new Set();
        //     for (const word of words) {
        //         if (wordSet.has(word)) {
        //             throw new Error("Description cannot contain repeated words");
        //         }
        //         wordSet.add(word);
        //     }
        //     if (/\s{2,}/.test(value)) {
        //         throw new Error("Description cannot contain extra spaces");
        //     }
        //     return true;
        // }),
    body('published')
        .trim()
        .notEmpty().withMessage("Published cannot be empty")
];

exports.checkDuplicateTitles = checkDuplicateTitles;