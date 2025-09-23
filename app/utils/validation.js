const { tutorials } = require("../Models/index");

exports.checkDuplicateTitles = (title) => {
    return tutorials.find({'title': title})   
}