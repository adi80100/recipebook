const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/recipeBook', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log(err));

// Recipe Schema
const recipeSchema = new mongoose.Schema({
    name: String,
    ingredients: [String],
    steps: String,
    cookingTime: Number,
    category: String,
    createdAt: { type: Date, default: Date.now }
});

// Recipe Model
const Recipe = mongoose.model('Recipe', recipeSchema);

// Routes
// Get all recipes
app.get('/recipes', async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.json(recipes);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching recipes' });
    }
});

// Create a new recipe
app.post('/recipes', async (req, res) => {
    const { name, ingredients, steps, cookingTime, category } = req.body;
    try {
        const newRecipe = new Recipe({ name, ingredients, steps, cookingTime, category });
        await newRecipe.save();
        res.status(201).json(newRecipe);
    } catch (err) {
        res.status(500).json({ message: 'Error adding recipe' });
    }
});

// Delete a recipe
app.delete('/recipes/:id', async (req, res) => {
    try {
        await Recipe.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Recipe deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting recipe' });
    }
});

// Edit a recipe
app.put('/recipes/:id', async (req, res) => {
    const { name, ingredients, steps, cookingTime, category } = req.body;
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            { name, ingredients, steps, cookingTime, category },
            { new: true }
        );
        res.json(updatedRecipe);
    } catch (err) {
        res.status(500).json({ message: 'Error editing recipe' });
    }
});

// Start the server
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
