
const express = require('express');

const app = express();

const PORT = 5001;

// Temporary project data.
// Later, we will retrieve this information from MongoDB.
const projects = [
    {
        id: 1,
        title: "Dev Diary Portfolio",
        description: "A personal developer portfolio.",
        technologies: ["React", "Vite", "Node.js", "Express"],
        featured: true
    },
    {
        id: 2,
        title: "Contact Book",
        description: "A command-line contact management application.",
        technologies: ["Python", "JSON"],
        featured: false
    },
    {
        id: 3,
        title: "Weather Application",
        description: "An application that displays weather information.",
        technologies: ["JavaScript", "API"],
        featured: false
    },
    {
        id: 4,
        title: "Booking application",
        description: "An app for booking road trips.",
        technologies: ["React", "Vite"],
        featured: true
    }
];

// Route 1: Check whether the backend is running.
app.get('/api/health', (req, res) => {

    res.status(200).json({
        success: true,
        message: "Dev Diary backend is running!",
        timestamp: new Date().toISOString()
    });

});

// Route 2: Retrieve all projects.
app.get('/api/projects', (req, res) => {

    res.status(200).json({
        success: true,
        count: projects.length,
        data: projects
    });

});

// Route 3: Retrieve one project using its ID.
app.get('/api/projects/:id', (req, res) => {

    const projectId = Number(req.params.id);

    const project = projects.find((item) => {
        return item.id === projectId;
    });

    if (!project) {
        return res.status(404).json({
            success: false,
            message: "Project not found."
        });
    }

    res.status(200).json({
        success: true,
        data: project
    });

});

// Start the server.
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
