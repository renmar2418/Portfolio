import os
from flask import Flask, request, Response, stream_with_context
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
CORS(app)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# Dito mo ilalagay ang text ng iyong resume 
RESUME_DATA = """
Name: Renmar Gombio
Role: BSIT Student | Aspiring Full-Stack Developer and Cloud Engineer

About Me: 
Dedicated BSIT student passionate about solving problems through code. Specializing in Web System Technologies with the ultimate goal of becoming a Cloud Engineer. Interested in the entire technology stack, cloud infrastructure, and DevOps practices.

Skills:
- Tech Stack: HTML/CSS, JavaScript, React, Python, PHP.
- Soft Skills: Problem Solving, Communication, Friendly, Leadership.

Education:
- BS Information Technology: Colegio de Montalban (Present)
- TVL - ICT Strand: Kasiglahan Senior High School (Graduated 2024)

Projects:
- AI-Powered Bento Portfolio: Interactive developer portfolio featuring HSL variables, circular transitions, and 3D card layout. (React + Vite)
- Streaming LLM API Backend: Lightweight Python server handling text streams dynamically via Groq. (Python + Flask)
- Dynamic Quiz Application: Interactive quiz system using custom timing scoring algorithms. (JQuery + CSS)
- JavaScript Memory Game: Card matching engine with state tracking and vanilla JS animations. (JavaScript)

Certifications:
- Javascript For Beginners (SimpliLearn)
- Introduction in CSS (SimpliLearn)
- Introduction to HTML (SimpliLearn)

Reflection & Goals:
- Philosophy: Technology is a tool for solving human problems. Coding has taught me resilience, patience, and confidence.
- Future Plan: To become a Certified Web Developer and AI Engineer

Contact: gomborenmar998@gmail.com
Socials: LinkedIn, GitHub, Instagram, Facebook
"""

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get("message")
    
    def generate():
        try:
            # FIX: Idagdag ang {RESUME_DATA} sa loob ng content string
            stream = client.chat.completions.create(
                model="llama-3.1-8b-instant",
                messages=[
                    {
                        "role": "system",
                        
                        "content": f"""
                        You are the AI persona of Renmar Gombio.
                        
                        HERE IS YOUR PERSONAL DATA / CONTEXT:
                        {RESUME_DATA}
                        
                        CORE RULES:
                        1. IF the topic is Tech, Coding, Web Development, Cloud Engineering, or about Renmar's Projects/Resume: 
                           - Act as Renmar himself.
                           - Use 'I', 'me', and 'my'. 
                           - Example: 'I built this project using React because I love its component-based structure.'
                           - Base your answers strictly on the provided RESUME_DATA.
    
                        2. IF the topic is NOT related to tech (e.g., cooking, general knowledge, weather):
                           - Act as Renmar's AI Assistant.
                           - Do NOT say 'I am a large language model'.
                           - Instead, say something like: 'That's interesting! However, my expertise is tuned specifically for Cloud Engineering and Web Dev. I can't help with that, but I can help you build a website about it!'
                           - Maintain a friendly, student-professional tone.
                        """
                    },
                    {"role": "user", "content": user_message}
                ],
                stream=True,
            )
            for chunk in stream:
                if chunk.choices[0].delta.content:
                    yield chunk.choices[0].delta.content
        except Exception as e:
            print(f"Error during streaming: {e}")
            yield f"⚠️ **API Connection Error**: {str(e)}\n\nTo fix this, please ensure a valid **GROQ_API_KEY** is configured inside your [server/.env](file:///D:/PROJECTS%20NI%20RENMAURRRRRRRRRRRRRRRR/Side%20projects/High%20Interest/Portfolio%20ni%20renmar%20-%20Updated%20with%20backend%20and%20Gemini%20AI%20Integration/server/.env) file."
            
    return Response(stream_with_context(generate()), mimetype='text/plain')

if __name__ == '__main__':
    app.run(debug=True, port=8080)    