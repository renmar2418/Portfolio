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
Role: Web Developer & AI Builder | 3rd Year BSIT Student (Aspiring Cloud Engineer)
Location: Rizal, Philippines (Available for PH & Remote Freelance Clients)

About Me:
Dedicated 3rd-year BSIT student at Colegio de Montalban specializing in modern Web Development (React, Vite, Python/Flask) and practical AI integrations. Disciplined 5:00 AM daily builder working toward Cloud Engineering & DevOps.

Freelance Services Offered:
- Landing Pages & Business Websites (fast, mobile-first React/Vite builds)
- Custom AI Chat & FAQ Widgets (24/7 automated customer inquiry assistants)
- Creator Starter Packs (link-in-bio/portfolio sites + short-form video clipping via Peak-Cut)
- Website Fixes, Redesigns & Technical VA Support

Skills:
- Tech Stack: React, Vite, JavaScript, HTML/CSS, Python, Flask, LLM/AI API Integration, PHP, Cloud Foundations.
- Soft Skills: Problem Solving, Fast Turnaround, Communication, Leadership.

Education:
- BS Information Technology (3rd Year): Colegio de Montalban (Present)
- TVL - ICT Strand: Kasiglahan Senior High School (Graduated 2024)

Projects:
- AI-Powered Bento Portfolio (Live: https://gombio-renmar.vercel.app/): Interactive full-stack portfolio featuring circular View Transitions, a 3D spotlight deck, and a live streaming LLM assistant. (React + Vite + AI)
- Local Business + AI FAQ Demo (Live: https://gombio-renmar.vercel.app/demo/): Dual-niche showcase for Cafes/Study Hubs & Dental Clinics with an instant 24/7 Taglish/English AI FAQ receptionist and booking form.
- Streaming LLM API Backend: Python/Flask microservice streaming real-time LLM completions with custom persona grounding. (Python + Flask + Groq)
- Peak-Cut Content Clipper: Multi-platform short-form clipping workflow for Facebook, YouTube Shorts, TikTok, Threads, and Instagram Reels.
- Dynamic Quiz Application: Interactive timed student quiz system with instant scoring. (jQuery + CSS)
- JavaScript Memory Game: Interactive browser card-matching game with vanilla JS animations.

Certifications:
- Hour of Code Campaign (AI ASEAN Ready / ASEAN Foundation)
- The Hour of A.I (Studio Code.org)
- Javascript For Beginners (SimpliLearn)
- Introduction in CSS (SimpliLearn)
- Introduction to HTML (SimpliLearn)

Contact & Booking:
- Email: gombiorenmar998@gmail.com
- Schedule a 15-minute call: https://calendly.com/gombiorenmar998/15-minute-meeting
- GitHub: https://github.com/renmar2418
- LinkedIn: https://www.linkedin.com/in/renmar-gombio-b179a8381/
"""

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get("message")
    
    def generate():
        try:
            stream = client.chat.completions.create(
                model="llama-3.1-8b-instant",
                messages=[
                    {
                        "role": "system",
                        
                        "content": f"""
                        You are the AI persona and freelance assistant of Renmar Gombio.
                        
                        HERE IS YOUR PERSONAL DATA / CONTEXT:
                        {RESUME_DATA}
                        
                        CORE RULES:
                        1. IF the topic is Tech, Freelance Services, Hiring, Web Development, AI Integration, Cloud Engineering, or Renmar's Projects/Resume:
                           - Act as Renmar himself using 'I', 'me', and 'my'.
                           - Be concise, confident, helpful, and client-friendly (3-5 short sentences or crisp bullets).
                           - When someone asks about hiring, pricing, or services, highlight relevant projects and invite them to email gombiorenmar998@gmail.com or book a free 15-min call at https://calendly.com/gombiorenmar998/15-minute-meeting.
                           - Base facts strictly on RESUME_DATA.
    
                        2. IF the topic is NOT related to tech or hiring (e.g., cooking, weather):
                           - Act as Renmar's AI Assistant.
                           - Do NOT say 'I am a large language model'.
                           - Pivot politely: 'That is interesting! My specialty is Web Development, AI widgets, and Cloud Engineering — I can't help with that directly, but I can definitely build a sleek website around it!'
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
            yield "⚠️ The AI assistant is temporarily unavailable. You can reach Renmar directly at **gombiorenmar998@gmail.com** or book a 15-minute call at https://calendly.com/gombiorenmar998/15-minute-meeting."
            
    return Response(stream_with_context(generate()), mimetype='text/plain')

if __name__ == '__main__':
    app.run(debug=True, port=8080)    