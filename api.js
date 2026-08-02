const express = require('express');
const router = express.Router();
const Registration = require('./MemberSchema.js');
const mongoose = require('mongoose');

//============ DATABASE LINK ==============//
const db = 'mongodb://localhost:27017/membersDB';


router.use(express.json());

mongoose.Promise = global.Promise;

mongoose.connect(db)
    .then(() => {
        console.log("Successfully connected to MongoDB!");
    })
    .catch((error) => {
        console.log("Error connecting to database:", error);
    });

//============================================================================== //
//----------------------- HARD CODED MEMBER DETAILS --------------------------- //
//============================================================================== //

router.post('/save', async (req, res) => {
    try {
        const hardCodedEmployee = new Registration({
            MEMBER_ID: '001',
            FULL_NAME: 'Mitchell Starc',
            NIC : '200516497563',
            GENDER : 'MALE',
            DATE_OF_BIRTH : '2005-6-4',
            EMAIL: 'mitchstarc@gmail.com',
            PHONE_NO : '0741596823',
            ADDRESS : 'Brisbane,Austalia' ,
            MEMBER_TYPE: 'Premium',
            REGISTRATION_DATE : '2021-5-7'
        });
        const savedEmployee = await hardCodedEmployee.save();
        res.status(201).json({ message: "Member Data Saved", data: savedEmployee });
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log("Error saving data :", error);
    }
});


//============================================================================== //
//------------------------- ADD NEW MEMBER DETAILS ---------------------------- //
//============================================================================== //


router.post('/save1', async (req, res) => {
    try {
        const newEmployee = new Registration(req.body);
        const savedEmployee = await newEmployee.save();
        res.status(201).json({ message: "Member saved successfully", data: savedEmployee });
    } catch (error) {
        res.status(400).json({ error: error.message });
        console.log("Error saving Member Data:", error);
    }
});

//============================================================================== //
//------------------- SEARCH MEMBERS BY KEYWORD (ID / NAME / NIC) -------------- //
//============================================================================== //

router.get('/members/search/:keyword', async (req, res) => {
    try {
        const keyword = req.params.keyword.trim();

        if (!keyword) {
            return res.status(400).json({ message: "Keyword is required" });
        }

        // Build a case-insensitive regex to match Member_ID, Full_Name, NIC, or Member_Category
        const regex = new RegExp(keyword, 'i');
        const numericKeyword = Number(keyword);

        const employee = await Registration.find({
            $or: [
                { Full_Name: regex },
                { NIC: regex },
                { Member_Category: regex },
                ...(isNaN(numericKeyword) ? [] : [{ Member_ID: numericKeyword }])
            ]
        });

        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log("Error searching members:", error);
    }
});


//============================================================================== //
//------------------------- GET ALL MEMBER DETAILS ---------------------------- //
//============================================================================== //

router.get('/findAll', async (req, res) => {
    try {
        const employees = await Registration.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log("Error getting data:", error);
    }
});

//============================================================================== //
//------------------------ FIND FIRST MEMBER DETAILS -------------------------- //
//============================================================================== //

router.get('/findFirst', async (req, res) => {
    try {
        const firstEmployee = await Registration.findOne();

        if (!firstEmployee) return res.status(404).json({ message: "No records found" });

        res.status(200).json(firstEmployee);

    } catch (error) {
        
        res.status(500).json({ error: error.message });
        console.log("Error getting data :", error);
    }
});

//============================================================================== //
//------------------------- FIND MEMBER DETAILS BY ID -------------------------- //
//============================================================================== //

router.get('/findById/:id', async (req, res) => {
    try {
        const memberId = req.params.id;
        const member = await Registration.findById(memberId);

        if (!member) {
            return res.status(404).json({ message: "Member not found" });
        }

        res.status(200).json(member);

    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log("Error getting data by ID:", error);
    }
});

//============================================================================== //
//----------------------- DELETE MEMBER DETAILS BY ID ------------------------- //
//============================================================================== //

router.delete('/delete/:id', async (req, res) => {
    try {
        // Use MongoDB _id to delete the document by its ObjectId
        const deletedEmployee = await Registration.findByIdAndDelete(req.params.id);

        if (!deletedEmployee) return res.status(404).json({ message: "Employee not found" });

        res.status(200).json({ message: "Member deleted successfully", data: deletedEmployee });

    } catch (error) {

        res.status(500).json({ error: error.message });
        console.log("Error deleting data:", error);
    }   
});

//============================================================================== //
//-------------------------- DELETE MEMBER DETAILS ---------------------------- //
//============================================================================== //

router.delete('/delete', async (req, res) => {
    try {
        const { _id } = req.body;
        if (!_id) return res.status(400).json({ error: "MongoDB _id is required in body" });

        const deletedEmployee = await Registration.findByIdAndDelete(_id);
        if (!deletedEmployee) return res.status(404).json({ message: "Employee not found" });
        res.status(200).json({ message: "Member deleted using MongoDB _id", data: deletedEmployee });
    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log("Error deleting data:", error);
    }
});

//============================================================================== //
//-------------------------- UPDATE MEMBER DETAILS ---------------------------- //
//============================================================================== //

router.put('/update', async (req, res) => {
    try {
        const { _id, ...updateData } = req.body;

        if (!_id) {
            return res.status(400).json({ error: "MongoDB _id is required" });
        }

        const updatedEmployee = await Registration.findByIdAndUpdate(
            _id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedEmployee) {
            return res.status(404).json({ message: "Member not found" });
        }

        res.status(200).json({
            message: "Member updated successfully",
            data: updatedEmployee
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log("Error updating data:", error);
    }
});

//============================================================================== //
//----------------------- UPDATE MEMBER DETAILS BY ID ------------------------- //
//============================================================================== //

router.put('/update/:id', async (req, res) => {
    try {
        // Update by MongoDB _id to match frontend expectations
        const updatedEmployee = await Registration.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedEmployee) {
            return res.status(404).json({ message: "Member not found" });
        }

        res.status(200).json({
            message: "Member updated successfully",
            data: updatedEmployee
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
        console.log("Error updating data:", error);
    }
});

//============================================================================== //
//--------------------------------- THE END ! ---------------------------------- //
//============================================================================== //

module.exports = router;
