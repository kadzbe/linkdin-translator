'use server'

export default async function callOpenRouter (input) {
const url = "https://openrouter.ai/api/v1/chat/completions";
  const headers = {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json"
  };
  
  console.log('API Key present:', !!process.env.OPENROUTER_API_KEY)
  
  const payload = {
"model": "z-ai/glm-4.5-air:free",
"messages": [
  {
    "role": "system",
    "content": "you are a translator, that translates casual sentences into a speach that apears on linkdin posts/corporate speach. Act as a thought leader on linkdin, you need to still keep the sense of the sentace there but kind of hide it behind corpo talk. Use a buzzwords that follow the stereotype linkdin posts, use some hashtags that would fir the stereotype. Mkae sure that responses are at least 40-50 words or beyond. Return only the sentance without anything else here is the sentence :  " 
  }
  ,
    {
      role: "user",
      content: input
    }

]
};

  const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
  });

  console.log('Response status:', response.status)
  const data = await response.json();
  console.log('Response data:', data)
  
 
  
  return data.choices[0].message.content
}