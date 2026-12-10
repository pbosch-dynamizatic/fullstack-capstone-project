const express = require("express");
// Task 1: Import the Natural library
const natural = require("natural");

// Task 2: Initialize the Express server
const app = express();
const port = process.env.PORT || 3000;

// Task 3: Create the POST /sentiment endpoint
app.post("/sentiment", (req, res) => {
    // Task 4: Extract the sentence parameter (the lab reads it from the query string)
    const { sentence } = req.query;

    if (!sentence) {
        return res.status(400).json({ error: "No sentence provided" });
    }

    try {
        const analyzer = new natural.SentimentAnalyzer("English", natural.PorterStemmer, "afinn");
        const analysisResult = analyzer.getSentiment(sentence.split(" "));

        // Task 5: Label the score
        let sentiment = "neutral";
        if (analysisResult < 0) {
            sentiment = "negative";
        } else if (analysisResult > 0.33) {
            sentiment = "positive";
        }

        // Task 6: Success response
        res.status(200).json({ sentimentScore: analysisResult, sentiment: sentiment });
    } catch (error) {
        // Task 7: Error response
        console.error(`Error performing sentiment analysis: ${error}`);
        res.status(500).json({ message: "Error performing sentiment analysis" });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});