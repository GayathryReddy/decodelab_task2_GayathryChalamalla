const express = require("express");

const app = express();

app.use(express.json());

const PORT = 3000;


let internships = [
    {
        id: 1,
        title: "Frontend Developer",
        location: "Remote"
    },
    {
        id: 2,
        title: "Java Developer",
        location: "Hyderabad"
    }
];


app.get("/internships", (req, res) => {
    res.json(internships);
});


app.get("/internships/:id", (req, res) => {

    const internshipId = parseInt(req.params.id);

    const internship = internships.find(
        item => item.id === internshipId
    );

    if (!internship) {
        return res.status(404).json({
            message: "Internship not found"
        });
    }

    res.json(internship);

});


app.post("/internships", (req, res) => {

    const { id, title, location } = req.body;

    if (!title || !location) {
        return res.status(400).json({
            message: "Title and location are required"
        });
    }

    const newInternship = {
        id,
        title,
        location
    };

    internships.push(newInternship);

    res.status(201).json({
        message: "Internship added successfully",
        internship: newInternship
    });

});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});