const mongoose = require('mongoose');

const Member = new mongoose.Schema({
        MEMBER_ID: Number,
        FULL_NAME: String,
        NIC : String,
        GENDER : String,
        DATE_OF_BIRTH : String,
        EMAIL: String,
        PHONE_NO : String,
        ADDRESS : String ,
        MEMBER_TYPE: String,
        REGISTRATION_DATE : String
       


});

module.exports = mongoose.model('Member', Member, 'members');




