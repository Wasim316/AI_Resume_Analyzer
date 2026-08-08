require("dotenv").config();
const fs = require("fs");

const path = require("path");
const fss = require("fs/promises");

const { GoogleGenAI } =require('@google/genai');

const multer = require("multer");

const processText = async(text) => {
    console.log("Received:", text);
}

let genAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const uploadController = async(req,res)=>{
        console.log("Upload route hit")
        console.log('body', req.body.text)
        console.log(req.file);
        try{
      const pdfBytes = fs.readFileSync(req.file.path);

      const prompt = `
You are an expert recruiter and resume reviewer.

Job Description:
${req.body.text}
Compare the attached resume against this job description.

Return ONLY valid JSON.

Do not use markdown.
Do not wrap the JSON.
Do not include any explanation before or after the JSON.

Analyze the attached resume against the job description and Return ONLY valid JSON in this exact format:

// 1. Match score (0-100%)
// 2. Missing skills
// 3. Matching skills
// 4. ATS keyword gaps
// 5. Resume improvement suggestions
// 6. Recommended skills section
// 7. Suggested projects/certifications
// 8. Interview readiness assessment
{Match_score:  ,
Missing_skills: [] ,
Matching_skills: [] ,
ATS_keyword_gaps: [] ,
Resume_improvement_suggestions: [],
Recommended_skills_section: [] ,
Suggested_projects_certifications: [] ,
Interview_readiness_assessment: []} 

`;

      const response = await genAI.models.generateContent({
        model: "gemini-3.5-flash-lite",
        systemInstruction: `You are an AI Resume Analyser you will get a resume in pdf format,
         parse that pdf and also you will job description as second input get it from prompt.
          Analyze the pdf and job description and give the summary, skills , strengths, missing skills, and some improvemnet points
          and give the resume a score based on the job description on a scale of 100`,
        contents: [
    {
      role: "user",
      parts: [
        {
          inlineData: {
            mimeType: "application/pdf",
            data: pdfBytes.toString("base64")
          }
        },
        {
          text: prompt
        },
      ]
    }
  ]
      });
      console.log(response.text)
      const parsedData = JSON.parse(response.text);
      console.log(parsedData)

      res.json({
        success: true,
        analysis: parsedData
      });

        }catch(error){
            console.log(error)
        }
    await fss.unlink(req.file.path);
}

module.exports={uploadController, processText}
