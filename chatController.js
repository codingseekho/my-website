const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


const chatWithAI = async (req, res) => {

  try {

    const { message } = req.body;


    const response = await groq.chat.completions.create({

      messages: [
        {
          role: "user",
          content: message,
        },
      ],

      model: "llama-3.1-8b-instant",

    });


    res.json({

      success: true,

      reply: response.choices[0].message.content,

    });


  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "AI response error",

    });

  }

};


module.exports = {
  chatWithAI,
};