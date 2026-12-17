import express from "express";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const app = express();
const PORT = 5000;

const ai = new GoogleGenAI({});

const main = async () => {
    const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: "Hi",
    });

    console.log(response.text);


}


main();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});