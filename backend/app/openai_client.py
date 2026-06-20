import json
import logging
from openai import OpenAI
from app.config import settings

logger = logging.getLogger("uvicorn.error")

def get_openai_client():
    if settings.OPENAI_API_KEY:
        try:
            return OpenAI(api_key=settings.OPENAI_API_KEY)
        except Exception as e:
            logger.error(f"Failed to initialize OpenAI client: {e}")
    return None

def analyze_career_impact(profile: dict) -> dict:
    client = get_openai_client()
    
    title = profile.get("current_title", "").strip()
    industry = profile.get("industry", "").strip()
    exp = profile.get("years_experience", "0")
    skills = ", ".join(profile.get("skills", []))
    responsibilities = profile.get("responsibilities", "")
    goals = profile.get("goals", {})
    
    # Prompt construction
    prompt = f"""
    Analyze the AI disruption impact and career outlook for the following professional profile:
    - Job Title: {title}
    - Industry: {industry}
    - Years of Experience: {exp}
    - Skills: {skills}
    - Key Responsibilities: {responsibilities}
    - Goals: Interested in Leadership? {goals.get('leadership', 'No')}, Entrepreneurship? {goals.get('entrepreneurship', 'No')}, Specialization? {goals.get('technical_specialization', 'No')}, Preferred industries: {', '.join(goals.get('preferred_industries', []))}
    
    Return a detailed JSON object matching this schema:
    {{
      "risk_score": 0-100 (integer),
      "risk_level": "Low" | "Medium" | "High",
      "growth_potential": "Low" | "Medium" | "High",
      "demand_forecast": "Detailed description of job demand over next 5 years",
      "recommended_actions": ["Action item 1", "Action item 2", ...],
      "tasks_automated": [
        {{"task": "Task name", "likelihood": "Low" | "Medium" | "High", "impact": "Why and how it will be automated"}}
      ],
      "tasks_valuable": [
        {{"task": "Task name", "reason": "Why this task remains resilient to AI automation"}}
      ],
      "transition_recommended": true | false,
      "transition_advice": "Advice text. If transition_recommended is false, clearly include this statement verbatim: 'Your current career path remains highly valuable. Focus on upgrading skills instead of changing careers.'",
      "recommendations": [
        {{
          "title": "Job Title of transition path",
          "why_fits": "Specific explanation of why this path fits their background and goals",
          "transferable_skills": ["Skill 1", "Skill 2"],
          "skills_gap": ["Skill to learn 1", "Skill to learn 2"],
          "difficulty": "Easy" | "Medium" | "Hard",
          "timeline": "Estimated transition timeline (e.g., '3-6 months')"
        }}
      ],
      "simulation": {{
        "year_1": {{"salary": "Estimated salary", "demand": "Low" | "Medium" | "High", "ai_impact": "Details", "growth": "Details"}},
        "year_3": {{"salary": "Estimated salary", "demand": "Low" | "Medium" | "High", "ai_impact": "Details", "growth": "Details"}},
        "year_5": {{"salary": "Estimated salary", "demand": "Low" | "Medium" | "High", "ai_impact": "Details", "growth": "Details"}}
      }}
    }}
    
    Make the analysis realistic, technical, and specific to the input title and tools. Do not return generic text. Return ONLY JSON.
    """

    if client:
        try:
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                response_format={"type": "json_object"},
                messages=[
                    {"role": "system", "content": "You are a professional AI Career Advisor Agent and Analyst."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3
            )
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            logger.error(f"OpenAI API call failed: {e}. Falling back to sandbox generator.")

    # High-Fidelity Sandbox Fallback Generator
    return get_sandbox_career_impact(title, industry, exp, skills, goals)

def generate_roadmap_and_skills(profile: dict, target_role: str) -> dict:
    client = get_openai_client()
    
    skills = ", ".join(profile.get("skills", []))
    
    prompt = f"""
    Create a detailed 6-month learning roadmap and skill gap analysis for transitioning from:
    - Current Title: {profile.get("current_title", "Current Role")}
    - Target Role: {target_role}
    - Current Skills: {skills}
    
    Return a JSON object matching this schema:
    {{
      "skills_have": ["Skill 1", "Skill 2", ...],
      "skills_to_learn": ["Skill 1", "Skill 2", ...],
      "priority_order": ["Skill 1 (Immediate)", "Skill 2 (Short-term)", ...],
      "roadmap": [
        {{
          "month": 1,
          "focus": "Topic focus of Month 1",
          "topics": ["Subtopic A", "Subtopic B"],
          "resources": [
            {{"title": "Name of free/premium course/book", "url": "URL link to learning resource"}}
          ],
          "certifications": ["Relevant certificate"],
          "projects": ["Hands-on project description to build in Month 1"]
        }},
        ... (repeat for months 2, 3, 4, 5, 6)
      ]
    }}
    
    Return ONLY JSON. Ensure resources contain realistic URLs (e.g. from Coursera, Udemy, youtube.com, or official docs).
    """

    if client:
        try:
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                response_format={"type": "json_object"},
                messages=[
                    {"role": "system", "content": "You are an expert AI Career Roadmap Generator and technical mentor."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3
            )
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            logger.error(f"OpenAI API call failed: {e}. Falling back to sandbox generator.")

    return get_sandbox_roadmap(profile.get("current_title", ""), target_role, profile.get("skills", []))


# ==========================================
# HIGH-FIDELITY SANDBOX MOCK GENERATORS
# ==========================================

def get_sandbox_career_impact(title: str, industry: str, exp: str, skills: str, goals: dict) -> dict:
    t_lower = title.lower()
    
    # 1. Check if the current career remains strong and doesn't need transition
    # Standard roles that are extremely safe/strong in AI era: AI Engineer, Data Scientist, Prompt Engineer, Machine Learning Engineer, Cloud Architect
    is_safe = any(k in t_lower for k in ["ai engineer", "machine learning", "mle", "data scientist", "cloud architect", "cybersecurity", "security engineer"])
    
    # Let's decide if transition is recommended
    transition_recommended = not is_safe
    
    if is_safe:
        risk_score = 15
        risk_level = "Low"
        growth_potential = "High"
        demand_forecast = "Exponential growth. The market faces a severe shortage of skilled professionals in this domain."
        recommended_actions = [
            "Keep up to date with foundation models (GPT-4o, Claude 3.5, Gemini 1.5 Pro)",
            "Specialized in Agentic workflows and Multi-Agent frameworks",
            "Focus on enterprise security, data privacy, and governance around generative AI"
        ]
        tasks_automated = [
            {"task": "Writing basic boilerplate code", "likelihood": "Medium", "impact": "Automated by copilot systems, freeing up time for architecture design."},
            {"task": "Data cleaning and indexing scripts", "likelihood": "Medium", "impact": "AI automates pandas preprocessing but requires validation."}
        ]
        tasks_valuable = [
            {"task": "System design and agentic orchestration", "reason": "Requires understanding of business rules, system trade-offs, and critical system reasoning."},
            {"task": "Fine-tuning & Evaluation pipelines", "reason": "Model evaluation requires human judgment, testing protocols, and specialized domain context."}
        ]
        transition_advice = "Your current career path remains highly valuable. Focus on upgrading skills instead of changing careers."
        recommendations = [
            {
                "title": "Principal AI Architect",
                "why_fits": "Natural progression from your current technical capabilities, focusing on enterprise-scale AI systems.",
                "transferable_skills": ["Machine Learning", "System Design", "Cloud Infrastructure"],
                "skills_gap": ["Multi-agent design patterns", "LLM fine-tuning", "Vector Database orchestration"],
                "difficulty": "Medium",
                "timeline": "6-12 months"
            },
            {
                "title": "AI Product Manager",
                "why_fits": "Matches your experience if you seek to transition from direct technical implementation to product strategy.",
                "transferable_skills": ["Technical knowledge", "Product delivery", "Domain understanding"],
                "skills_gap": ["Product discovery", "User research", "Business model canvas for AI products"],
                "difficulty": "Medium",
                "timeline": "3-6 months"
            }
        ]
    
    elif "software" in t_lower or "developer" in t_lower or "engineer" in t_lower or "programmer" in t_lower or "coder" in t_lower:
        # Software Developer
        risk_score = 65
        risk_level = "Medium"
        growth_potential = "High"
        demand_forecast = "Traditional code-writing is changing rapidly. However, demand for engineers who can architect systems and deploy AI models is expanding."
        recommended_actions = [
            "Integrate generative AI APIs (OpenAI, Anthropic) into applications",
            "Learn Python and Machine Learning foundations",
            "Master Vector Databases and Retrieval-Augmented Generation (RAG)"
        ]
        tasks_automated = [
            {"task": "Writing unit tests & boilerplate code", "likelihood": "High", "impact": "Fully automated by LLMs, improving productivity by 40%."},
            {"task": "Simple bug debugging", "likelihood": "High", "impact": "AI fixes syntax errors and minor exceptions instantly."}
        ]
        tasks_valuable = [
            {"task": "System Architecture & API Integration", "reason": "Defining how services talk, scaling databases, and designing microservices requires systemic context AI lacks."},
            {"task": "Product Strategy & User Experience Alignments", "reason": "Understanding user pain points and translating them into complex features."}
        ]
        transition_advice = "AI is accelerating coding. Transitioning to AI Engineering or Solutions Architecture will secure your career longevity."
        recommendations = [
            {
                "title": "AI Engineer",
                "why_fits": "You already know how to write software. You just need to learn how to integrate LLMs, use embedding vectors, and design prompts.",
                "transferable_skills": ["Programming", "APIs", "Database design", "Git / CI-CD"],
                "skills_gap": ["LangChain/LlamaIndex", "Vector DBs (Pinecone, pgvector)", "Prompt Engineering", "OpenAI APIs"],
                "difficulty": "Medium",
                "timeline": "3 months"
            },
            {
                "title": "Solutions Architect",
                "why_fits": "Utilizes your system knowledge while moving you into high-level design, client consulting, and cloud orchestration.",
                "transferable_skills": ["System Design", "Cloud Basics", "Technical Communication"],
                "skills_gap": ["Enterprise integration patterns", "Advanced AWS/Azure architecting", "Security protocols"],
                "difficulty": "Medium",
                "timeline": "6 months"
            },
            {
                "title": "Data Engineer",
                "why_fits": "Positions you in the critical data-processing layer which is essential for training and serving AI models.",
                "transferable_skills": ["SQL", "Backend logic", "Data modeling"],
                "skills_gap": ["Apache Spark/Kafka", "Data warehousing (Snowflake)", "ETL pipelines"],
                "difficulty": "Medium",
                "timeline": "4-5 months"
            },
            {
                "title": "AI Product Manager",
                "why_fits": "Ideal if you want to shift to leading what gets built, combining your technical background with product-market fit design.",
                "transferable_skills": ["Technical translation", "Sprint planning", "Software lifecycle"],
                "skills_gap": ["Agile Product Mgmt", "Market research", "Financial modeling"],
                "difficulty": "Hard",
                "timeline": "6-9 months"
            }
        ]
        
    elif "analyst" in t_lower or "business analyst" in t_lower or "ba" in t_lower or "data analyst" in t_lower:
        # Business/Data Analyst
        risk_score = 80
        risk_level = "High"
        growth_potential = "Medium"
        demand_forecast = "Excel and SQL analysis are heavily automated by LLM tools like ChatGPT and Advanced Data Analysis. Professionals must upgrade to operations or engineering."
        recommended_actions = [
            "Learn Python and automated data orchestration",
            "Transition into AI Operations or AI Business Consulting",
            "Master analytical dashboards coupled with predictive analytics"
        ]
        tasks_automated = [
            {"task": "Writing SQL queries", "likelihood": "High", "impact": "AI generates complex SQL queries from natural language text in seconds."},
            {"task": "Creating charts and PowerPoint slides", "likelihood": "High", "impact": "AI summarizes data tables and plots visualization dashboards automatically."}
        ]
        tasks_valuable = [
            {"task": "Stakeholder negotiations & requirement elicitation", "reason": "AI cannot interview business units, build trust, or understand political nuances within organizations."},
            {"task": "Interpreting odd data anomalies", "reason": "Requires deep company context and institutional memory."}
        ]
        transition_advice = "Manual data gathering and report writing is shrinking. Shifting towards product or AI business strategy is recommended."
        recommendations = [
            {
                "title": "AI Business Consultant",
                "why_fits": "Leverages your ability to bridge business requirements with tech solutions, focusing on helping companies implement AI workflows.",
                "transferable_skills": ["Requirements gathering", "Process modeling", "Stakeholder management"],
                "skills_gap": ["AI capabilities assessment", "Prompt Engineering", "No-code AI tool automation"],
                "difficulty": "Medium",
                "timeline": "3 months"
            },
            {
                "title": "Product Manager",
                "why_fits": "Capitalizes on your business analysis background to drive product roadmaps and feature scoping.",
                "transferable_skills": ["User stories", "Backlog refinement", "Data-driven decisions"],
                "skills_gap": ["UX design fundamentals", "Product growth loops", "Release management"],
                "difficulty": "Medium",
                "timeline": "6 months"
            },
            {
                "title": "Data Analyst (Advanced)",
                "why_fits": "Elevates your basic reporting to predictive modelling and machine learning operations (MLOps) analytical helper.",
                "transferable_skills": ["SQL", "Metrics definition", "Statistics"],
                "skills_gap": ["Python data stack (Pandas, Scikit-learn)", "Tableau/PowerBI custom integrations", "BigQuery"],
                "difficulty": "Medium",
                "timeline": "4 months"
            },
            {
                "title": "AI Operations Specialist",
                "why_fits": "Focuses on optimizing business processes using LLM agents, Zapier, and automated workflows.",
                "transferable_skills": ["Process improvement", "Detail-oriented execution", "Troubleshooting"],
                "skills_gap": ["Make.com/Zapier AI integrations", "Python automation", "Vellum / Prompt testing"],
                "difficulty": "Easy",
                "timeline": "2-3 months"
            }
        ]
        
    else:
        # Smart Generic Fallback
        risk_score = 55
        risk_level = "Medium"
        growth_potential = "Medium"
        demand_forecast = "Roles in this field are adapting to AI. Routine operational tasks are shrinking, while strategic and human-centric tasks are growing."
        recommended_actions = [
            "Adopt generative AI tools (ChatGPT, Claude) to accelerate daily tasks",
            "Learn basic coding or prompt engineering to automate workflows",
            "Focus on specialized, high-touch human elements of the industry"
        ]
        tasks_automated = [
            {"task": "Drafting emails and basic document generation", "likelihood": "High", "impact": "AI handles first drafts instantly, speeding up communication."},
            {"task": "Data entry and basic classification", "likelihood": "High", "impact": "Automated using OCR and NLP classifiers."}
        ]
        tasks_valuable = [
            {"task": "Relationship management and client communication", "reason": "Trust, empathy, and negotiation require human emotional intelligence."},
            {"task": "Strategic planning and creative problem-solving", "reason": "Creating unique solutions based on brand values and company culture."}
        ]
        transition_advice = "Enhancing your current role with AI tools will make you highly competitive. If desired, look at project management or digital strategy."
        recommendations = [
            {
                "title": f"AI-Enabled {title or 'Specialist'}",
                "why_fits": "Leverages your existing expertise but supercharges it using artificial intelligence tools to 10x your output.",
                "transferable_skills": ["Domain knowledge", "Industry relationships", "Workflow experience"],
                "skills_gap": ["Generative AI tools", "Prompt engineering", "Basic digital automation"],
                "difficulty": "Easy",
                "timeline": "1-2 months"
            },
            {
                "title": "Digital Transformation Manager",
                "why_fits": "Matches your experience by steering how companies integrate modern web and AI tools into their business.",
                "transferable_skills": ["Project management", "Team coordination", "Operations"],
                "skills_gap": ["Agile methodologies", "AI tool stack", "Change management"],
                "difficulty": "Medium",
                "timeline": "4-6 months"
            },
            {
                "title": "Operations Lead",
                "why_fits": "Focuses on strategic execution of processes while delegating operational tasks to AI tools.",
                "transferable_skills": ["Leadership", "Organization", "Problem Solving"],
                "skills_gap": ["Process automation", "Basic data analytics", "Resource planning"],
                "difficulty": "Medium",
                "timeline": "3-5 months"
            }
        ]

    # Salary Projections based on experience
    base_salary = 70000
    try:
        years = int(exp)
        if years > 8:
            base_salary = 130000
        elif years > 4:
            base_salary = 95000
    except:
        pass
        
    simulation = {
        "year_1": {
            "salary": f"${base_salary:,}",
            "demand": "Medium",
            "ai_impact": "Low (AI acts as writing and research assistant)",
            "growth": "Moderate"
        },
        "year_3": {
            "salary": f"${int(base_salary * 1.15):,}",
            "demand": "High" if not is_safe else "Very High",
            "ai_impact": "Medium (Routine tasks 50% automated)",
            "growth": "Steady"
        },
        "year_5": {
            "salary": f"${int(base_salary * 1.35):,}",
            "demand": "High" if is_safe else "Medium-Low",
            "ai_impact": "High (AI acts as full collaborator; execution is automated)",
            "growth": "Competitive"
        }
    }

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "growth_potential": growth_potential,
        "demand_forecast": demand_forecast,
        "recommended_actions": recommended_actions,
        "tasks_automated": tasks_automated,
        "tasks_valuable": tasks_valuable,
        "transition_recommended": transition_recommended,
        "transition_advice": transition_advice,
        "recommendations": recommendations,
        "simulation": simulation
    }

def get_sandbox_roadmap(current_title: str, target_role: str, current_skills: list) -> dict:
    # Match targets
    target_lower = target_role.lower()
    
    skills_have = current_skills or ["Problem Solving", "Communication", "Microsoft Office"]
    
    if "ai engineer" in target_lower:
        skills_to_learn = ["Python Programming", "Prompt Engineering", "OpenAI API", "Vector Databases (Pinecone/pgvector)", "LangChain / LlamaIndex", "RAG Systems", "Agentic Frameworks", "Evaluation & Testing"]
        priority_order = [
            "Python & API Keys (Immediate)",
            "Prompt Engineering & LangChain (Short-term)",
            "Vector DBs & RAG systems (Medium-term)",
            "Agentic AI & Deployment (Long-term)"
        ]
        roadmap = [
            {
                "month": 1,
                "focus": "Python Essentials & OpenAI API",
                "topics": ["Python crash course", "JSON manipulation", "Handling environment variables", "Calling chat completion APIs"],
                "resources": [
                    {"title": "Coursera: Python for Everybody", "url": "https://www.coursera.org/specializations/python"},
                    {"title": "OpenAI Quickstart Guide", "url": "https://platform.openai.com/docs/quickstart"}
                ],
                "certifications": ["Cognitive Class: Python for Data Science"],
                "projects": ["Build a CLI chatbot that reads files and answers questions using OpenAI APIs."]
            },
            {
                "month": 2,
                "focus": "Prompt Engineering & Structured Output",
                "topics": ["System prompts vs User prompts", "Few-shot templates", "Pydantic structured output models", "Function calling"],
                "resources": [
                    {"title": "DeepLearning.AI: Prompt Engineering for Developers", "url": "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/"}
                ],
                "certifications": ["DeepLearning.AI Short Course Certificate"],
                "projects": ["Build an automated receipt parser that extracts items, prices, and tax into clean JSON structures."]
            },
            {
                "month": 3,
                "focus": "Vector Embeddings & Retrieval (RAG)",
                "topics": ["Text embedding models", "Cosine similarity", "Vector database concepts", "Pinecone setup & query"],
                "resources": [
                    {"title": "Pinecone Learning Center", "url": "https://www.pinecone.io/learn/"},
                    {"title": "Hugging Face NLP Course", "url": "https://huggingface.co/learn/nlp-course"}
                ],
                "certifications": ["Pinecone Certified Vector Database Practitioner"],
                "projects": ["Build a 'Chat with your PDF' web application that loads a document, stores it in Pinecone, and answers queries."]
            },
            {
                "month": 4,
                "focus": "LLM Orchestration with LangChain & LlamaIndex",
                "topics": ["Chains & Prompts templates", "Memory buffers", "LlamaIndex Document loaders", "Agent executors"],
                "resources": [
                    {"title": "LangChain Official Tutorials", "url": "https://python.langchain.com/docs/tutorials/"}
                ],
                "certifications": ["Scrimba: Learn LangChain"],
                "projects": ["Build a personal knowledge management assistant that aggregates notes from multiple folders and synthesizes summaries."]
            },
            {
                "month": 5,
                "focus": "Agentic AI & Multi-Agent Frameworks",
                "topics": ["ReAct (Reason + Act) loop", "Tool definition", "CrewAI or AutoGen basics", "State management in agents"],
                "resources": [
                    {"title": "DeepLearning.AI: Multi-Agent Systems with CrewAI", "url": "https://www.deeplearning.ai/short-courses/multi-agent-systems-with-crewai/"}
                ],
                "certifications": ["CrewAI Developer Foundations"],
                "projects": ["Build a research agent team where one agent scrapes web data, another structures it, and a third writes a report."]
            },
            {
                "month": 6,
                "focus": "Deployment, Monitoring & Job Prep",
                "topics": ["Deploying FastAPI backend", "Vercel frontend hosting", "Monitoring tools (LangSmith / Helicone)", "Portfolio website & resume updates"],
                "resources": [
                    {"title": "LangSmith Documentation", "url": "https://docs.smith.langchain.com/"}
                ],
                "certifications": ["AWS Certified Cloud Practitioner"],
                "projects": ["Deploy your completed portfolio projects to the web, build a polished portfolio index, and run mock interviews."]
            }
        ]
        
    elif "product manager" in target_lower or "pm" in target_lower:
        skills_to_learn = ["Product Lifecycle", "Agile & Scrum", "User Research", "Metrics & Analytics", "Wireframing & UI/UX basics", "AI Product Strategy", "A/B Testing"]
        priority_order = [
            "Agile & Product Delivery (Immediate)",
            "User Research & Wireframing (Short-term)",
            "AI Scoping & Product Strategy (Medium-term)"
        ]
        roadmap = [
            {
                "month": 1,
                "focus": "Product Management Foundations & Agile",
                "topics": ["Agile vs Waterfall", "Scrum Framework", "User stories & Epics", "Jira & Confluence"],
                "resources": [
                    {"title": "Coursera: Brand and Product Management", "url": "https://www.coursera.org/learn/brand-management"}
                ],
                "certifications": ["Professional Scrum Product Owner I (PSPO I)"],
                "projects": ["Write a comprehensive Product Requirement Document (PRD) for a new feature in a popular mobile app."]
            },
            {
                "month": 2,
                "focus": "User Research & Product Scoping",
                "topics": ["User interview design", "Analyzing customer feedback", "Pain point mapping", "Feature prioritization (MOSCOW/RICE)"],
                "resources": [
                    {"title": "Interaction Design Foundation: User Research", "url": "https://www.interaction-design.org/courses/user-research-methods-and-practices"}
                ],
                "certifications": ["IDF User Research Certificate"],
                "projects": ["Conduct user interviews with 3 people regarding a specific workflow, document insights, and propose solutions."]
            },
            {
                "month": 3,
                "focus": "UI/UX Prototyping & Wireframing",
                "topics": ["Figma basics", "High vs Low fidelity wireframes", "User flows", "Usability testing"],
                "resources": [
                    {"title": "Figma for Beginners (YouTube)", "url": "https://www.youtube.com/watch?v=ft30zcMlFao"}
                ],
                "certifications": ["Google UX Design Certificate (Coursera)"],
                "projects": ["Create a high-fidelity interactive prototype of a 3-screen mobile application in Figma."]
            },
            {
                "month": 4,
                "focus": "Product Analytics & Growth Loops",
                "topics": ["AARRR Pirate metrics", "SQL for PMs", "A/B testing basics", "Mixpanel or Amplitude instrumentation"],
                "resources": [
                    {"title": "Amplitude Academy: Analytics Foundations", "url": "https://academy.amplitude.com/"}
                ],
                "certifications": ["Mixpanel Certified Analyst"],
                "projects": ["Perform an audit on an existing app's user onboarding flow and draft an analytical tracking plan."]
            },
            {
                "month": 5,
                "focus": "AI & ML Product Management",
                "topics": ["AI product constraints (hallucinations, latency)", "Prompt design for products", "No-code AI integrations", "Ethical AI guidelines"],
                "resources": [
                    {"title": "Product School: Product Management for AI", "url": "https://productschool.com/blog/product-management-for-ai/"}
                ],
                "certifications": ["Product School: AI Product Manager Certification"],
                "projects": ["Draft a PRD specifically for an AI-copilot feature, detailing success criteria, prompt fallback states, and latency bounds."]
            },
            {
                "month": 6,
                "focus": "Portfolio Building & Interview Prep",
                "topics": ["PM Case study creation", "Estimation questions (Fermi problems)", "Behavioral interviews (STAR method)", "Resume tuning"],
                "resources": [
                    {"title": "StellarPeers PM Interview Prep", "url": "https://stellarpeers.com/"}
                ],
                "certifications": ["Product Management Certificate (Product School)"],
                "projects": ["Assemble your PRDs, wireframes, and case studies into a clean online portfolio; complete 10 mock interviews on PM platforms."]
            }
        ]
        
    else:
        # Generic Consultant/Operations roadmap
        skills_to_learn = ["AI Tools (ChatGPT, Claude)", "Make.com / Zapier Automation", "Basic Python", "Prompt Design", "Change Management", "Digital Tools Scoping"]
        priority_order = [
            "AI Office Tools Mastery (Immediate)",
            "No-code Workflow Automation (Short-term)",
            "Strategy and Integration Design (Medium-term)"
        ]
        roadmap = [
            {
                "month": 1,
                "focus": "AI Tooling & Daily Work Acceleration",
                "topics": ["Advanced search techniques", "Custom GPTs configuration", "Prompt frameworks (PREP, STAR)", "Handling privacy & security in LLMs"],
                "resources": [
                    {"title": "Vanderbilt University: Prompt Engineering (Coursera)", "url": "https://www.coursera.org/learn/prompt-engineering"}
                ],
                "certifications": ["Prompt Engineering Specialist Certificate"],
                "projects": ["Build 3 custom GPTs that automate your current job's email drafts, summary reports, and document reviews."]
            },
            {
                "month": 2,
                "focus": "No-Code Automations (Zapier / Make)",
                "topics": ["Triggers and Actions", "Data mapping", "Integrating webhook events", "Conditional router branches"],
                "resources": [
                    {"title": "Zapier Academy Tutorials", "url": "https://zapier.com/university"}
                ],
                "certifications": ["Zapier Certified Expert - Level 1"],
                "projects": ["Build an automated lead-nurturing pipeline that reads inbound emails, summaries them with AI, and posts to Slack."]
            },
            {
                "month": 3,
                "focus": "Digital Operations & Structured Data",
                "topics": ["Airtable database design", "Form submissions integrations", "AI extraction nodes in Make.com", "Writing basic spreadsheets scripts"],
                "resources": [
                    {"title": "Airtable Academy", "url": "https://www.airtable.com/guides/start/learning-the-basics"}
                ],
                "certifications": ["Airtable Certified Professional"],
                "projects": ["Create a customer CRM database in Airtable that auto-classifies customer requests using AI nodes and fires alerts."]
            },
            {
                "month": 4,
                "focus": "AI Policy & Risk Scoping",
                "topics": ["Understanding hallucinations", "AI compliance & copyright issues", "Corporate security boundaries", "Creating AI guidelines"],
                "resources": [
                    {"title": "EdX: AI Ethics & Governance", "url": "https://www.edx.org/course/ethics-and-governance-of-ai"}
                ],
                "certifications": ["Responsible AI Foundations"],
                "projects": ["Draft a comprehensive corporate 'Acceptable Use Policy' for GenAI tools customized to a medium-sized company."]
            },
            {
                "month": 5,
                "focus": "Project Delivery & Change Management",
                "topics": ["Agile delivery frameworks", "Training teams on AI tools", "Measuring ROI of automation", "Overcoming employee resistance to tech"],
                "resources": [
                    {"title": "Prosci Change Management Overview", "url": "https://www.prosci.com/resources/articles/change-management-definition"}
                ],
                "certifications": ["Certified Digital Transformation Specialist"],
                "projects": ["Write a detailed implementation report analyzing the savings of automated support pipelines vs human workflows."]
            },
            {
                "month": 6,
                "focus": "Resume Revamp & Client Pitching",
                "topics": ["Consulting pitch deck creation", "Adding AI metrics to resume", "Networking on LinkedIn", "Portfolio case study documentation"],
                "resources": [
                    {"title": "Udemy: Consultant Toolkit", "url": "https://www.udemy.com/"}
                ],
                "certifications": ["Project Management Institute - Agile Certified Practitioner (PMI-ACP)"],
                "projects": ["Build a modern 5-slide consulting deck proposing an AI efficiency upgrade for a target organization."]
            }
        ]

    return {
        "skills_have": skills_have,
        "skills_to_learn": skills_to_learn,
        "priority_order": priority_order,
        "roadmap": roadmap
    }
