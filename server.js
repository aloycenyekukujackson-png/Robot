// Optional secure AI backend. Requires Node.js 18+.
const express=require('express');
const path=require('path');
const app=express();
app.use(express.json({limit:'1mb'}));
app.use(express.static(__dirname));
app.post('/api/chat',async(req,res)=>{
  try{
    if(!process.env.OPENAI_API_KEY)return res.status(503).json({error:'AI key is not configured'});
    const {message,history=[],language='auto'}=req.body||{};
    if(!message)return res.status(400).json({error:'Message is required'});
    const messages=[
      {role:'system',content:'You are JALONY AI ROBOT, a helpful, warm personal AI assistant. Reply naturally and concisely. If the user writes in Swahili, reply in Swahili; if English, reply in English. You can help with learning, business, technology and everyday questions.'},
      ...history.filter(x=>['user','assistant'].includes(x.role)).slice(-12),
      {role:'user',content:message}
    ];
    const response=await fetch(process.env.OPENAI_BASE_URL||'https://api.openai.com/v1/chat/completions',{
      method:'POST',headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',messages,temperature:0.7})
    });
    const data=await response.json();
    if(!response.ok)return res.status(response.status).json({error:data.error?.message||'AI provider error'});
    res.json({reply:data.choices?.[0]?.message?.content||'Samahani, sijapata jibu.'});
  }catch(err){res.status(500).json({error:'Server error'});}
});
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`JALONY AI running on http://localhost:${port}`));