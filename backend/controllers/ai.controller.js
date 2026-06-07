import { GoogleGenerativeAI } from "@google/generative-ai";


export const askAI = async (
  req,
  res,
  next
) => {
   console.log("askAI called");
  try {
    const { prompt } = req.body;
    console.log(
  "KEY:",
  process.env.GEMINI_API_KEY?.slice(0, 20)
);

    const genAI =
      new GoogleGenerativeAI(
        process.env.GEMINI_API_KEY
      );

    const model = genAI.getGenerativeModel({
  model: "gemini-flash-latest",
});

    const result =
      await model.generateContent(
        prompt
      );

    const response =
      result.response.text();

    res.json({
      success: true,
      answer: response,
    });
  } catch (error) {
    console.error(
      "GEMINI ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};