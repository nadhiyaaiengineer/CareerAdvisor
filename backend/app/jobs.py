import random
from typing import List, Dict

# High-fidelity mock jobs pool
MOCK_JOBS = [
    {
        "id": "1",
        "title": "AI Software Engineer",
        "company": "Scale AI",
        "location": "San Francisco, CA (Hybrid)",
        "salary": "$140,000 - $190,000",
        "experience": "2+ years",
        "url": "https://wellfound.com/jobs/scale-ai-engineer",
        "source": "Wellfound",
        "keywords": ["ai engineer", "software developer", "software engineer", "developer"]
    },
    {
        "id": "2",
        "title": "Machine Learning Integration Engineer",
        "company": "Anthropic",
        "location": "San Francisco, CA",
        "salary": "$180,000 - $240,000",
        "experience": "3+ years",
        "url": "https://www.linkedin.com/jobs/anthropic-ml-integration",
        "source": "LinkedIn",
        "keywords": ["ai engineer", "software engineer", "mle"]
    },
    {
        "id": "3",
        "title": "AI Product Manager",
        "company": "OpenAI",
        "location": "San Francisco, CA (Onsite)",
        "salary": "$175,000 - $230,000",
        "experience": "4+ years",
        "url": "https://www.glassdoor.com/jobs/openai-ai-pm",
        "source": "Glassdoor",
        "keywords": ["ai product manager", "product manager", "pm"]
    },
    {
        "id": "4",
        "title": "AI Solutions Architect",
        "company": "Amazon Web Services (AWS)",
        "location": "Seattle, WA (Remote)",
        "salary": "$165,000 - $210,000",
        "experience": "5+ years",
        "url": "https://www.linkedin.com/jobs/aws-solutions-architect",
        "source": "LinkedIn",
        "keywords": ["solutions architect", "architect", "software engineer"]
    },
    {
        "id": "5",
        "title": "Data Engineer (AI Infrastructure)",
        "company": "Pinecone",
        "location": "New York, NY (Hybrid)",
        "salary": "$135,000 - $175,000",
        "experience": "3+ years",
        "url": "https://wellfound.com/jobs/pinecone-data-engineer",
        "source": "Wellfound",
        "keywords": ["data engineer", "software engineer", "database"]
    },
    {
        "id": "6",
        "title": "AI Operations Specialist",
        "company": "Stripe",
        "location": "San Francisco, CA (Hybrid)",
        "salary": "$110,000 - $150,000",
        "experience": "2+ years",
        "url": "https://www.indeed.com/jobs/stripe-ai-ops",
        "source": "Indeed",
        "keywords": ["ai operations specialist", "operations", "business analyst"]
    },
    {
        "id": "7",
        "title": "AI Business Consultant",
        "company": "Deloitte",
        "location": "Chicago, IL (Onsite)",
        "salary": "$125,000 - $160,000",
        "experience": "3+ years",
        "url": "https://www.monster.com/jobs/deloitte-ai-consultant",
        "source": "Monster",
        "keywords": ["ai business consultant", "consultant", "business analyst"]
    },
    {
        "id": "8",
        "title": "Associate Product Manager (Generative AI)",
        "company": "Google",
        "location": "Mountain View, CA",
        "salary": "$130,000 - $170,000",
        "experience": "1-3 years",
        "url": "https://www.linkedin.com/jobs/google-apm-ai",
        "source": "LinkedIn",
        "keywords": ["product manager", "pm"]
    },
    {
        "id": "9",
        "title": "Lead Data Scientist",
        "company": "Nvidia",
        "location": "Santa Clara, CA",
        "salary": "$190,000 - $260,000",
        "experience": "5+ years",
        "url": "https://www.naukri.com/nvidia-jobs",
        "source": "Naukri",
        "keywords": ["data scientist", "data analyst", "mle"]
    },
    {
        "id": "10",
        "title": "Digital Transformation Consultant",
        "company": "McKinsey & Company",
        "location": "Boston, MA (Hybrid)",
        "salary": "$140,000 - $185,000",
        "experience": "3+ years",
        "url": "https://www.glassdoor.com/jobs/mckinsey-consultant",
        "source": "Glassdoor",
        "keywords": ["consultant", "operations", "business analyst"]
    }
]

def search_matched_jobs(query: str) -> List[Dict]:
    query_clean = query.lower().strip()
    
    if not query_clean:
        return MOCK_JOBS
        
    matched = []
    for job in MOCK_JOBS:
        # Check if query matches keywords or title/company
        title = job["title"].lower()
        company = job["company"].lower()
        keywords = job["keywords"]
        
        is_match = (
            query_clean in title or 
            query_clean in company or 
            any(query_clean in kw for kw in keywords) or 
            any(kw in query_clean for kw in keywords)
        )
        if is_match:
            matched.append(job)
            
    # If no matches, dynamically generate 3 realistic jobs for that specific query
    if not matched:
        sources = ["LinkedIn", "Indeed", "Glassdoor", "Wellfound", "Naukri", "Monster"]
        locations = ["San Francisco, CA (Hybrid)", "New York, NY", "Remote (US)", "Chicago, IL", "Austin, TX (Remote)"]
        companies = ["Scale AI", "Harvey AI", "Midjourney", "Perplexity", "LangChain", "Glean", "Cohesive AI"]
        
        for i in range(1, 4):
            source = random.choice(sources)
            location = random.choice(locations)
            company = random.choice(companies)
            salary = f"${random.randint(110, 160)},000 - ${random.randint(170, 220)},000"
            exp_req = f"{random.randint(1, 4)}+ years"
            
            matched.append({
                "id": f"dyn_{i}",
                "title": f"Senior {query.title()}" if i == 1 else f"{query.title()} Analyst" if i == 3 else f"{query.title()}",
                "company": company,
                "location": location,
                "salary": salary,
                "experience": exp_req,
                "url": f"https://www.{source.lower()}.com/jobs/search?q={query.replace(' ', '+')}",
                "source": source,
                "keywords": [query_clean]
            })
            
    return matched
