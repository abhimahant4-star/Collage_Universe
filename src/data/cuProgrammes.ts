/**
 * Programme facts published by Chandigarh University Online (onlinecu.in),
 * used on CU's programme pages: credits, subjects, specialisations with
 * electives, stats, eligibility, average salaries and section topics.
 * Generated from the CU website on 2026-12-03 — re-check before each admission cycle.
 * Keys are our programme slugs. The Microsoft BBA and BCA and the triple-certificate MBA
 * lead to the same degree as the regular course, so they share its syllabus and credits.
 */
export type CuProgramme = {
  source: string;
  eligibility: string;
  stats: string[];
  curriculum: { title: string; credits?: number; subjects: { name: string; credits?: number }[] }[];
  specialisations: { name: string; electives: { sem: string; subjects: string[] }[] }[];
  sections: { heading: string; labels: string[] }[];
  careers: { role: string; salary: string }[];
};

export const cuProgrammes: Record<string, CuProgramme> = {
  "mba": {
    "source": "https://www.onlinecu.in/online-mba.php",
    "eligibility": "Bachelor degree in any discipline from recognized University/ Institution. Graduates of recognized professional programs like CA/ ICWA etc. are also eligible to apply.",
    "stats": [
      "92 Credits",
      "40+ Live Sessions",
      "80+ TA Sessions"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Business, Society and Law",
            "credits": 4
          },
          {
            "name": "Financial Reporting and Analysis",
            "credits": 4
          },
          {
            "name": "Leadership & Organization Behavior",
            "credits": 4
          },
          {
            "name": "Managerial Economics",
            "credits": 4
          },
          {
            "name": "Marketing Management",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Strategic People Management (with Live Industry Project)",
            "credits": 4
          },
          {
            "name": "Consumer Behaviour",
            "credits": 4
          },
          {
            "name": "Business Research Methods",
            "credits": 4
          },
          {
            "name": "Financial Management",
            "credits": 4
          },
          {
            "name": "Operations and Quality Management",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 28,
        "subjects": [
          {
            "name": "Strategy, Business and Globalization",
            "credits": 4
          },
          {
            "name": "Decision Science",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - I",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - II",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - III",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - IV",
            "credits": 4
          },
          {
            "name": "Capstone Project – I (Specialization-Based) (with Live Industry Project)",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 24,
        "subjects": [
          {
            "name": "Project Management",
            "credits": 4
          },
          {
            "name": "AI for Managers",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - I",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - II",
            "credits": 4
          },
          {
            "name": "Capstone Project – II (Specialization-Based) (with Live Industry Project)",
            "credits": 8
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "Marketing",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Marketing Analytics",
              "Advertising and Brand Management",
              "Marketing of Services",
              "Digital & D2C Marketing"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Integrated Marketing Communication",
              "AI-Powered Performance Marketing & Growth"
            ]
          }
        ]
      },
      {
        "name": "Human Resource Management (HRM)",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Human Resource Analytics",
              "Organisation Change & Development",
              "AI in Talent Acquisition & Workforce Planning",
              "Compensation Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Performance Management: Systems and strategies",
              "Methodology of Training and Development"
            ]
          }
        ]
      },
      {
        "name": "International Business (IB)",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Export Import Documentation",
              "International Economics",
              "International Trade",
              "Financing of International Trade"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "International Human Resource Management",
              "International Advertising and Brand Management"
            ]
          }
        ]
      },
      {
        "name": "Entrepreneurship",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Entrepreneurial Strategies-I",
              "Social Entrepreneurship",
              "Entrepreneurial Strategies-II",
              "Family Business Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Innovation and Creativity in Business",
              "Small Business Management"
            ]
          }
        ]
      },
      {
        "name": "Finance",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Banking and Financial Services Management",
              "Project Finance and Financial Modeling",
              "Tax Planning and Management",
              "International Finance"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Investment Management",
              "Mergers and Acquisitions"
            ]
          }
        ]
      },
      {
        "name": "Business Analytics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Python for Business Analytics",
              "SQL, Data Engineering & Dashboard Design",
              "Big Data Analytics and Tools",
              "Business Forecasting & Time Series"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Machine Learning",
              "GenAI & AI-Augmented Business Intelligence"
            ]
          }
        ]
      },
      {
        "name": "Information Technology (IT)",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Business Intelligence",
              "system analysis and design",
              "Managing IT-Enabled Services",
              "Knowledge Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Agentic AI & Intelligent Process Automation",
              "Data Engineering & MLOps Essentials"
            ]
          }
        ]
      },
      {
        "name": "Banking & Insurance",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Merchant Banking & Financial Services",
              "Legal Aspect of Banking",
              "Treasury & Risk Management",
              "Corporate Insurance management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Mutual funds and portfolio management",
              "Banking & Insurance Management"
            ]
          }
        ]
      },
      {
        "name": "Logistics and Supply Chain Management (LSCM)",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Logistic management",
              "Quality management and quality techniques",
              "Logistics and supply chain management",
              "AI-Enabled Demand Forecasting & Supply Chain Analytics"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Smart Logistics, Last-Mile & Quick Commerce Operations",
              "Operations management"
            ]
          }
        ]
      },
      {
        "name": "Hospital Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Hospital Planning & Services",
              "AI in Healthcare Operations & Diagnostics",
              "Health Informatics & Digital Health Platforms",
              "Human Resource Management in Health Care"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Ethical & Legal Aspects of Health Care",
              "Health Care Marketing"
            ]
          }
        ]
      },
      {
        "name": "Event Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Event Planning",
              "Culture and Entertainment",
              "Event Risk Management",
              "Event Marketing Campaign"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Principles of Event Management",
              "Budgeting and Costing of Events"
            ]
          }
        ]
      },
      {
        "name": "Travel and Tourism Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Tourism Economics",
              "Tourism Marketing",
              "Geography and International Tourism",
              "Tourism Concept and Impact"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Travel Agency Management",
              "Tourism Policy, Planning and Development"
            ]
          }
        ]
      },
      {
        "name": "Airlines & Airport Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Airline and Airport Operations",
              "Strategic Airport Planning and Marketing",
              "Aircraft Maintenance Management",
              "Aviation Safety and Security"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Aviation Resource Management",
              "Aviation Legal Environment"
            ]
          }
        ]
      },
      {
        "name": "Operations Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Production Planning and Control",
              "Quantitative Techniques & Methods",
              "Operations Management and Strategy",
              "Logistics & Supply Chain Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "AI-Predictive Supply Chain & Digital Twins",
              "Sustainable Supply Chain & ESG Procurement"
            ]
          }
        ]
      },
      {
        "name": "Digital Marketing",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Search Engine Optimization",
              "AI-Powered Content Marketing & Personalisation",
              "Social Media Marketing",
              "E-commerce, D2C & Quick Commerce Strategy"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Affiliate Marketing and Google AdSense",
              "Performance Marketing"
            ]
          }
        ]
      },
      {
        "name": "Retail Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Retail Marketing",
              "Buying Merchandising",
              "AI-Driven Pricing, Personalisation & CX",
              "D2C Brand Building & Omnichannel Strategy"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Retail Management Perspective",
              "Retail Operations Management"
            ]
          }
        ]
      },
      {
        "name": "Disaster Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Disasters, Hazards and Extreme Events",
              "Disasters, Vulnerability and Risk",
              "Policy, Institutions, Governance and Disaster Management",
              "Disasters and Development"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Disaster Risk Reduction and Development Planning",
              "Introduction to Public Health and Mental Health in Disasters"
            ]
          }
        ]
      },
      {
        "name": "Entertainment and Media",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to Mass Media, Industry & Management",
              "Corporate Communication and Reputation Management",
              "Social Media Management",
              "Advertising, PR and Event Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Digital Advertising and PR Strategies",
              "Strategic Brand Management and Communications"
            ]
          }
        ]
      },
      {
        "name": "Data Science & Artificial Intelligence",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "GenAI & Prompt Engineering for Business",
              "NLP & LLM Applications for Business",
              "RAG Systems & AI Knowledge Assistants",
              "Agentic AI & Business Automation"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Advanced Business Analytics Using R & Python",
              "Advanced Excel for Data Science"
            ]
          }
        ]
      },
      {
        "name": "General Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Corporate Strategy and Policy",
              "Cross-Cultural Management",
              "Corporate Social Responsibility and Sustainability",
              "Corporate Mergers and Acquisitions"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Entrepreneurship and Innovation",
              "Business Analytics for Managers"
            ]
          }
        ]
      },
      {
        "name": "International Relations",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Global Business & Trade",
              "International Economics & Finance",
              "Geopolitics & Diplomatic Strategies",
              "International Marketing & Cultural Intelligence"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Global Human Resource & Leadership",
              "Sustainable Development & Global CSR"
            ]
          }
        ]
      },
      {
        "name": "Brand Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Brand Strategy & Positioning",
              "AI-Enabled Project Analytics & Risk Forecasting",
              "Luxury & Retail Brand Management",
              "Digital & Social Media Branding"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "New Product Development",
              "Innovation in Product Branding"
            ]
          }
        ]
      },
      {
        "name": "Foreign Exchange Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Foreign Exchange Markets and Currency Derivatives",
              "International Banking and Forex Operations",
              "Global Financial Markets and Institutions",
              "International Trade Finance and Documentation"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Export-Import Management",
              "FinTech and Digital Currency in Forex Markets"
            ]
          }
        ]
      },
      {
        "name": "Family Business",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Strategic Management for Family Businesses",
              "Innovation and Entrepreneurship in Family Business",
              "Managing Family Relationships and Conflict Resolution",
              "Legal and Taxation Issues in Family Business"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Family Constitution and Governance Framework",
              "Advanced Succession Planning and Wealth Transfer"
            ]
          }
        ]
      },
      {
        "name": "Product Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Product Strategy & User Research",
              "Agile Product Development & Roadmapping",
              "Product Analytics, Metrics & Experimentation",
              "AI Product Management & LLM Applications"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Growth PM, Monetisation & Go-to-Market",
              "Product Leadership & Stakeholder Management"
            ]
          }
        ]
      }
    ],
    "sections": [
      {
        "heading": "Key Highlights",
        "labels": [
          "Flexible Online Learning",
          "Dual Specialization Options",
          "Industry-Relevant Curriculum",
          "Global Staff",
          "HBPE & KPMG Empowered Course"
        ]
      },
      {
        "heading": "Benefits & Advantages",
        "labels": [
          "Leadership Development",
          "Strategic Thinking",
          "Career Advancement",
          "Business Exposure",
          "Professional Credibility"
        ]
      },
      {
        "heading": "Ideal Candidates",
        "labels": [
          "Fresh Graduates",
          "Working Professionals",
          "Business Owners",
          "Career Switchers",
          "Aspiring Leaders"
        ]
      },
      {
        "heading": "Teaching Methodology",
        "labels": [
          "Live Interactive Classes",
          "Case-Based Learning",
          "Digital Learning Platform",
          "Industry Learning",
          "Applied Learning Activities"
        ]
      },
      {
        "heading": "Eligibility Criteria",
        "labels": [
          "Graduation Requirement",
          "Professional Qualifications",
          "Open Eligibility"
        ]
      },
      {
        "heading": "Documents Required",
        "labels": [
          "Identity Proof",
          "Address Proof",
          "School Certificates",
          "Graduation Marksheet"
        ]
      },
      {
        "heading": "Admission Process",
        "labels": [
          "Program Selection",
          "Application Completion",
          "Fee Payment",
          "Submission & Registration"
        ]
      },
      {
        "heading": "Career Assistance",
        "labels": [
          "Resume Help",
          "Interview Practice",
          "Industry Workshops",
          "Career Advice",
          "Placement Support"
        ]
      },
      {
        "heading": "Career Outcomes",
        "labels": [
          "Management Skills",
          "Salary Growth",
          "Entrepreneurial Skills",
          "Continuous Growth"
        ]
      }
    ],
    "careers": [
      {
        "role": "Marketing Manager",
        "salary": "₹12 LPA"
      },
      {
        "role": "Human Resources Manager",
        "salary": "₹8 LPA"
      },
      {
        "role": "Operations Manager",
        "salary": "₹8 LPA"
      },
      {
        "role": "Business Development Manager",
        "salary": "₹7 LPA"
      },
      {
        "role": "Financial Analyst",
        "salary": "₹5 LPA"
      }
    ]
  },
  "bba": {
    "source": "https://www.onlinecu.in/online-bba.php",
    "eligibility": "10+2 or its equivalent examination in any stream conducted by a recognized Board / University / Council.",
    "stats": [
      "124 Credits",
      "60+ Live Sessions",
      "120+ TA Sessions",
      "30+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Microeconomics",
            "credits": 4
          },
          {
            "name": "Marketing Management",
            "credits": 4
          },
          {
            "name": "Accounting for managers",
            "credits": 4
          },
          {
            "name": "Management Principles and Organizational Behaviour",
            "credits": 4
          },
          {
            "name": "Communication Skills",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Macroeconomics",
            "credits": 4
          },
          {
            "name": "Human Resource Management (with Live Industry Project)",
            "credits": 4
          },
          {
            "name": "Business Mathematics and Statistics",
            "credits": 4
          },
          {
            "name": "Environmental, Waste and Disaster Management",
            "credits": 4
          },
          {
            "name": "Financial Management",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 24,
        "subjects": [
          {
            "name": "Research Methodology",
            "credits": 4
          },
          {
            "name": "Indian Knowledge System(IKS)",
            "credits": 4
          },
          {
            "name": "Gender Equity and Women Empowerment",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - I",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization -II",
            "credits": 4
          },
          {
            "name": "Capstone Project – I (Specialization-Based) (with Live Industry Project)",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "Operations Research",
            "credits": 4
          },
          {
            "name": "Commercial & Company Law",
            "credits": 4
          },
          {
            "name": "Consumer Behaviour",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization- I",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization -II",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 5",
        "credits": 20,
        "subjects": [
          {
            "name": "Strategy, Business and Globalization",
            "credits": 4
          },
          {
            "name": "Business Environment",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - I",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization -II",
            "credits": 4
          },
          {
            "name": "Capstone Project – II (Specialization-Based) (with Live Industry Project)",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 6",
        "credits": 20,
        "subjects": [
          {
            "name": "AI for Managers",
            "credits": 4
          },
          {
            "name": "Digital Marketing",
            "credits": 4
          },
          {
            "name": "Banking & Insurance",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization - I",
            "credits": 4
          },
          {
            "name": "Elective as per Specialization-II",
            "credits": 4
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "Entrepreneurship",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Entrepreneurship",
              "Sales and Marketing for Entrepreneurs"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Behavioral and Personal Finance",
              "Sustainability and Green Business"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Innovation and expansion in family managed business",
              "Global Entrepreneurship"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Internationalization of Family Managed Business",
              "Social Entrepreneurship"
            ]
          }
        ]
      },
      {
        "name": "Human Resource Management (HRM)",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Training and Development",
              "Talent Acquisition and Recruitment"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Compensation Management",
              "Employee Engagement and Retention"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "HR Analytics",
              "Global Human Resource Management"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Organizational change and development",
              "Employee Wellness and Stress Management"
            ]
          }
        ]
      },
      {
        "name": "Marketing",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Advertising & Brand Management",
              "Product and Pricing Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Sales and Distribution Management",
              "Integrated Marketing Communication (IMC)"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Service Marketing",
              "International Marketing"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Rural marketing",
              "Green and Sustainable Marketing"
            ]
          }
        ]
      },
      {
        "name": "International Business",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Foreign exchange Management for business",
              "Cross-Cultural Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Treasury Management",
              "Emerging Economies and International Markets"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Global Financial Environment",
              "International Negotiation"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "International Economics and Trade",
              "Sustainability in Global Business"
            ]
          }
        ]
      },
      {
        "name": "Family Business",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Family Business Fundamentals",
              "Family Business Succession and Leadership"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Family Business Environment",
              "Family Business Governance"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Marketing and Branding Family Businesses",
              "Human Resource Management in Family Business"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Scaling up Family Business",
              "Family Business Diagnosis and Trends"
            ]
          }
        ]
      },
      {
        "name": "Digital Marketing",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Marketing in the Digital World",
              "Omni Channel Marketing"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Email, Mobile and Lead Generation Strategies",
              "Search Marketing: SEO and SEM"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Social Media Marketing",
              "Affiliate and Influencer Marketing"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Search Marketing Skills",
              "Social Media Listening and Analytics"
            ]
          }
        ]
      },
      {
        "name": "Retail and E-Commerce",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Fundamentals of Digital Marketing in Retail & E-Commerce",
              "Retail Consumer Behavior & Buying Patterns"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "E-Commerce Marketing Strategies",
              "CRM in Retail and E-Commerce"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Basics of Banking and Retail Operations",
              "E-Commerce Payment Systems & Digital Transactions"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Data-Driven Personalization in Online Shopping",
              "Innovation in Retail"
            ]
          }
        ]
      },
      {
        "name": "Artificial Intelligence",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "AI in Pricing Strategies & Demand Forecasting",
              "AI in Online Advertising & Consumer Targeting"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "AI in Healthcare & Pharma Industries",
              "AI in Insurance & Financial Planning"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "AI in Human Resource Management",
              "AI Ethics, Privacy & Governance"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Future Trends & Innovations in AI",
              "Building an AI-Driven Startup"
            ]
          }
        ]
      },
      {
        "name": "HealthCare Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Healthcare in Supply Chain and Logistics",
              "Telemedicine and Digital Healthcare"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Marketing and Public Relations in Healthcare",
              "Financial Management in Healthcare"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Entrepreneurship in Healthcare",
              "Human Resource Management in Healthcare"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Healthcare Leadership and Change Management",
              "Healthcare Laws and Ethics"
            ]
          }
        ]
      },
      {
        "name": "Logistics and Supply Chain Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Transportation and Distribution Management",
              "Inventory and Warehouse Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Enterprise Resource Planning (ERP) in Supply Chain",
              "Customer Relationship Management in Supply Chain"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Procurement and Supplier Management",
              "Logistics and Warehouse Management"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Sustainable and Green Supply Chain Management",
              "Global Supply Chain Management"
            ]
          }
        ]
      },
      {
        "name": "Foreign Exchange Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "International Trade and Finance",
              "Foreign Exchange Markets and Instruments"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Digital Currencies and Forex Trading Technologies",
              "International Banking and Forex Operations"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Foreign Risk Management and Analysis",
              "Balance of Payments and Global Trade Policies"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Global Financial Markets and Institutions",
              "Foreign Exchange Regulations and Compliance"
            ]
          }
        ]
      },
      {
        "name": "Travel & Tourism Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Online Travel Agencies (OTAs) & E-Tourism Platforms",
              "Tourism Marketing & Branding"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Hospitality & Customer Experience Management",
              "Travel & Tour Operations"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Smart Tourism & ICT Applications",
              "Tourism Management in Tourism & Hospitality"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Sustainable & Responsible Tourism",
              "Global Tourism Trends & Emerging Markets"
            ]
          }
        ]
      },
      {
        "name": "Event Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Corporate Event Management & MICE (Meetings, Incentives, Conferences, Exhibitions)",
              "Niche Tourism (Wellness, Medical, Film, Space Tourism)"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Wedding Planning & Luxury Events",
              "Sports & Culture Event Management"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Cruise, Airline, & Luxury Travel Management",
              "Tourism & Venue Event Management"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Event Sponsorship & Fundraising Strategies",
              "Entrepreneurship & Innovation in Event Management"
            ]
          }
        ]
      },
      {
        "name": "Banking and Finance",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Retail and Digital Banking",
              "Commercial Banking Operations"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Investment Banking and Financial Services",
              "Wealth and Portfolio Management"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Financial Technology (Fin-Tech) & Banking Innovation",
              "Marketing & Customer-centric Banking"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Financial Management for Startups & SMEs",
              "Banking Laws & Compliance (RBI, SEBI, FEMA, IRDA)"
            ]
          }
        ]
      },
      {
        "name": "Finance",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Financial Statement Analysis",
              "Cost and Management Accounting"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Investment Analysis and Portfolio Management",
              "Corporate Finance"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Financial Markets and Institutions",
              "Financial Modeling Basics"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "International Finance",
              "Financial Derivatives"
            ]
          }
        ]
      },
      {
        "name": "Information Technology",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Fundamentals of Information Technology",
              "Computer Applications in Business"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Web Designing and Development",
              "E-Commerce and Digital Business"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Business Data Analytics",
              "Data Visualization for Business"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "IT Infrastructure and Cloud Computing",
              "Blockchain Technology Basics"
            ]
          }
        ]
      },
      {
        "name": "Airlines & Airport Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to Aviation Industry",
              "Airport Operations Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Airline Marketing and Revenue Management",
              "Airline Finance and Cost Control"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Aviation Law and Regulatory Framework",
              "Aviation Safety and Security Management"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Logistics and Supply Chain in Aviation",
              "Digital Transformation in Aviation Industry"
            ]
          }
        ]
      },
      {
        "name": "Operations Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Principles of Operations Management",
              "Production Planning and Control"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Logistics & Supply Chain Management",
              "Total Quality Management (TQM)"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Six Sigma and Process Improvement",
              "Procurement and Material Management"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Service Operations Management",
              "Digital Operations and Industry 4.0"
            ]
          }
        ]
      },
      {
        "name": "Disaster Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to Disaster Management",
              "Disaster Risk Reduction (DRR) Strategies"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Climate Change and Disaster Management",
              "Emergency Operations and Incident Management"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Crisis Management and Decision Making",
              "Disaster Management Laws and Policies"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Humanitarian Logistics and Supply Chain",
              "Rehabilitation and Resettlement Management"
            ]
          }
        ]
      },
      {
        "name": "Entertainment and Media",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Digital Media Ecosystem",
              "Media Laws and Ethics"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Content Development and Script Writing",
              "Music Marketing and Advertising"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Public Relations and Corporate Communication",
              "Digital Content Strategy and Monetization"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Media Planning and Buying",
              "Event Management in Entertainment Industry"
            ]
          }
        ]
      },
      {
        "name": "General Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Business Ethics and Corporate Governance",
              "Strategic Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Decision Making for Managers",
              "Business Analytics for Managers"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Entrepreneurship and New Venture Management",
              "International Business Management"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Conflict and Negotiation Management",
              "Corporate Strategy and Business Policy"
            ]
          }
        ]
      },
      {
        "name": "International Relations",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to International Relations",
              "International Trade and Policy"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Geopolitics and World Economy",
              "Diplomacy and Foreign Policy"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Human Rights and Global Governance",
              "Media and International Relations"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Media and International Relations",
              "International Law"
            ]
          }
        ]
      },
      {
        "name": "Brand Management",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Brand Strategy and Positioning",
              "Brand Equity and Valuation"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Product and Brand Development",
              "Media Planning and Strategy"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Digital Marketing and Branding",
              "Market Research for Branding"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Brand Performance Analytics",
              "Sensory Branding and Influencer Marketing"
            ]
          }
        ]
      },
      {
        "name": "Business Analytics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to Business Analytics and Computer programming",
              "Basic to Advance Excel"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Data Mining",
              "Introduction to Programming (Using Python)"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Data Visualization",
              "Introduction to Programming (Using R)"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Big Data Analytics",
              "Machine Learning for Business (Unsupervised)"
            ]
          }
        ]
      }
    ],
    "sections": [
      {
        "heading": "Key Highlights",
        "labels": [
          "124 Total Credits",
          "60+ Live Sessions",
          "Teaching Assistant Sessions",
          "Projects & Case Studies",
          "Flexible Examination Dates",
          "Hiring Partners"
        ]
      },
      {
        "heading": "Why Choose CU Online?",
        "labels": [
          "UGC-Entitled Online BBA Degree",
          "GenAI-Enhanced Learning",
          "Industry-Relevant Certifications",
          "Multiple Specialisation Options",
          "Practical Learning & Industry Exposure",
          "Career Support & Hiring Network"
        ]
      },
      {
        "heading": "Ideal Candidates",
        "labels": [
          "New 10+2 Graduates",
          "Working Professionals",
          "Prospective Entrepreneurs",
          "Career Switchers",
          "Learners Who Want Flexibility"
        ]
      },
      {
        "heading": "Eligibility Criteria",
        "labels": [
          "Educational Qualification",
          "Open for Any Stream",
          "Entrance Test Not Required",
          "No Age Limit"
        ]
      },
      {
        "heading": "Documents Required",
        "labels": [
          "Mark Sheet of 10th and 12th Class",
          "Proof of Government-issued ID",
          "Passport Size Photo",
          "Proof of Address",
          "Transfer/Migration Certificate",
          "Category Certificate"
        ]
      },
      {
        "heading": "Admission Process",
        "labels": [
          "Selection of Program",
          "Application Form Filling",
          "Fee Payment",
          "Document Submission and Registration"
        ]
      },
      {
        "heading": "Benefits & Advantages",
        "labels": [
          "Flexible Study Timings",
          "Cost Effective",
          "Same Value of Degree",
          "Greater Reach without Moving Places",
          "Gaining Career Experience While Studying",
          "Skill-Focused Learning"
        ]
      },
      {
        "heading": "Teaching Methodology",
        "labels": [
          "Live Interactive Classes",
          "Video Lecture",
          "Advanced Learning Management System (LMS)",
          "Practical Case Studies",
          "Interaction With Industry Experts",
          "TA-Session"
        ]
      },
      {
        "heading": "Career Outcomes",
        "labels": [
          "Stronger Career Foundations",
          "Better Growth Prospects",
          "Access to Postgraduate Studies",
          "Wider Industry Exposure",
          "Improved Earning Potential"
        ]
      },
      {
        "heading": "Career Assistance",
        "labels": [
          "Resume Writing Workshops",
          "Mock Interviews",
          "LinkedIn Masterclass",
          "Internship Support",
          "300+ Hiring Partners"
        ]
      }
    ],
    "careers": [
      {
        "role": "Management Trainee",
        "salary": "₹8.8 L/yr"
      },
      {
        "role": "Marketing Executive",
        "salary": "₹3.8 L/yr"
      },
      {
        "role": "HR Executive",
        "salary": "₹3.7 L/yr"
      },
      {
        "role": "Business Development Executive",
        "salary": "₹4.1 L/yr"
      },
      {
        "role": "Financial Analyst",
        "salary": "₹6.8 L/yr"
      },
      {
        "role": "Operations Executive",
        "salary": "₹3.3 L/yr"
      },
      {
        "role": "Digital Marketing Specialist",
        "salary": "₹7.1 L/yr"
      },
      {
        "role": "Logistics and Supply Chain Executive",
        "salary": "₹3.6 L/yr"
      }
    ]
  },
  "bca": {
    "source": "https://www.onlinecu.in/online-bca.php",
    "eligibility": "10+2 or its equivalent examination in any stream conducted by a recognized Board / University / Council.",
    "stats": [
      "120 Credits",
      "30+ Live Sessions",
      "100+ TA Sessions",
      "30+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Computer Programming",
            "credits": 4
          },
          {
            "name": "Communication Skills",
            "credits": 4
          },
          {
            "name": "Finance & Economics",
            "credits": 4
          },
          {
            "name": "Discrete Mathematics",
            "credits": 4
          },
          {
            "name": "Electrical and Electronic Circuits",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Object Oriented Programming",
            "credits": 4
          },
          {
            "name": "Data Structures and Algorithms",
            "credits": 4
          },
          {
            "name": "Introduction to Management & Leadership",
            "credits": 4
          },
          {
            "name": "Soft Skills",
            "credits": 4
          },
          {
            "name": "Computer Systems Architecture",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "5 subjects from your chosen specialisation (see Specialisations)",
            "credits": 20
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "5 subjects from your chosen specialisation (see Specialisations)",
            "credits": 20
          }
        ]
      },
      {
        "title": "Semester 5",
        "credits": 20,
        "subjects": [
          {
            "name": "5 subjects from your chosen specialisation (see Specialisations)",
            "credits": 20
          }
        ]
      },
      {
        "title": "Semester 6",
        "credits": 20,
        "subjects": [
          {
            "name": "Subjects from your chosen specialisation (see Specialisations)",
            "credits": 8
          },
          {
            "name": "Capstone Project (Specialization-Based) (with Live Industry Project)",
            "credits": 12
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "General",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Design and Analysis of Algorithms",
              "Software Engineering",
              "Database Management Systems",
              "Operating Systems",
              "Web Applications"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Python Programming",
              "Computer Graphics",
              "Machine Learning",
              "Computer Networks",
              "Probability & Statistics"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Data Visualization",
              "Linear Algebra and Optimization",
              "Data Warehousing and Data Mining",
              "Cloud Computing",
              "RAG Systems & Knowledge Engineering"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "AI Governance, Ethics & Safety",
              "Cloud Native Development",
              "Capstone Project (with Live Industry Project)"
            ]
          }
        ]
      },
      {
        "name": "Data Science",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to Data Science",
              "Python for Data Science",
              "Machine Learning Fundamentals",
              "Probability & Statistics for Data Science",
              "Data Visualization & Exploratory Data Analysis"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Advanced Data Structures & Algorithms",
              "Linear Algebra for Data Science",
              "Big Data Technologies (Hadoop & Spark)",
              "Statistical Methods for Data Science",
              "Data Warehousing & Business Intelligence"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Cloud Computing for Data Science",
              "Deep Learning Fundamentals",
              "Natural Language Processing",
              "Data Mining & Predictive Analytics",
              "Data Engineering & Data Pipelines"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "AI Governance, Ethics & Safety",
              "MLOps & Model Deployment",
              "Capstone Project: Building an Agentic AI System"
            ]
          }
        ]
      },
      {
        "name": "Cloud Computing & Cyber Security",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Network Essentials & Operating Systems-1 with Projects",
              "Deploying Windows (10/11) & Linux Environment (Ubuntu) with Projects",
              "Inter-Networking with Cisco",
              "Server OS-1 (W2K22-P1)",
              "Server OS-2 (W2K22-P2)"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Working with Enterprise Linux (RHCSA)",
              "Deploying & Administering Azure Cloud",
              "Programming with Python & Shell scripting",
              "Wireshark NW Monitoring, Storage with SNIA & Checkpoint Security",
              "Administering AWS Cloud"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Hacking Safeguards & CyberSec (CEH-V11) with use cases",
              "Cyber Laws & Working with Kali Tools",
              "Digital Forensics (CHFI-V.9) with usecases",
              "Penetration Testing & Deploying Bug Bounty",
              "Cyber Security with Splunk"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Internet of Things",
              "AI Governance, Ethics & Safety",
              "Capstone Project on Network, Cloud & Cyber security Deployment & Security"
            ]
          }
        ]
      },
      {
        "name": "Agentic AI",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to Artificial Intelligence",
              "Python for AI and Data Science",
              "Data Analytics and Visualization",
              "Foundations of Intelligent Agents",
              "AI Tools, APIs and Development Frameworks"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Machine Learning Fundamentals",
              "Natural Language Processing",
              "Cloud Computing for AI Applications",
              "Autonomous Intelligent Systems",
              "AI Application Development"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Foundations of Agentic AI Systems",
              "Multi-Agent Systems and Coordination",
              "Generative AI and Large Language Models",
              "AI Workflow Automation and AI Agents",
              "Agentic AI Architecture and System Design"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Human–AI Interaction and Cognitive Systems",
              "AI Ethics, Governance and Responsible AI",
              "Capstone Project: Building an Agentic AI System"
            ]
          }
        ]
      },
      {
        "name": "UI / UX (Unity)",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction of UI/UX Design",
              "UI/UX Tools-I",
              "Fundamental of Design",
              "Design Thinking Techniques",
              "UI Design and Application"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "UX Research",
              "UI/UX Tools-II",
              "Design Thinking Techniques",
              "Python programming",
              "Computer Networks"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "UI Design and Application",
              "Website Design UI",
              "Wireflow Creation",
              "Service Design",
              "Minor Project (with Live Industry Project)"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Machine Learning",
              "Mobile Application Development using UI/UX",
              "UI Animation and Motion Graphics",
              "AI for All",
              "Major Project (with Live Industry Project)"
            ]
          }
        ]
      },
      {
        "name": "AR & VR (Meta)",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Fundamentals of AR & VR",
              "Digital Media Design & Editing (using Adobe Photoshop)",
              "Fundamentals of Animation",
              "Design Thinking and Creativity for Innovation",
              "Environmental, Waste and Disaster Management"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Animation Techniques & Visual Storytelling (using Industry tools such as Adobe After Effects/Animate)",
              "3D Animation and Modelling",
              "Design Thinking Techniques",
              "Python programming",
              "Computer Networks"
            ]
          },
          {
            "sem": "5th",
            "subjects": [
              "Programming in Unity using C#",
              "3D and VR Workflows",
              "Modern Art and Design",
              "Virtual Reality context and Technology",
              "Minor Project (with Live Industry Project)"
            ]
          },
          {
            "sem": "6th",
            "subjects": [
              "Service Design",
              "E Portfolio",
              "VR Development",
              "XR Studio",
              "Major Project (with Live Industry Project)"
            ]
          }
        ]
      }
    ],
    "sections": [
      {
        "heading": "Key Highlights",
        "labels": [
          "UGC Entitled Degree",
          "GenAI-Driven Curriculum",
          "On-Demand Examination"
        ]
      },
      {
        "heading": "Why Choose CU Online?",
        "labels": [
          "UGC Entitled Online BCA Degree",
          "Industry Relevant Curriculum",
          "Project Based Learning",
          "Flexible Online Learning",
          "Clear Career Paths",
          "Career Support and Hiring Network"
        ]
      },
      {
        "heading": "Ideal Candidates",
        "labels": [
          "School Graduates",
          "Working Professionals",
          "Career Switchers",
          "Military Professionals",
          "International Students",
          "Full-Time Learners"
        ]
      },
      {
        "heading": "Documents Required",
        "labels": [
          "Proof of Identity",
          "Proof of Address",
          "Educational Certificate",
          "Prospectus Fee"
        ]
      },
      {
        "heading": "Admission Process",
        "labels": [
          "Course Selection",
          "Online Form Filling",
          "Paying the Fee",
          "Admission Application & Registration"
        ]
      },
      {
        "heading": "Benefits & Advantages",
        "labels": [
          "Here’s what you get as part of the program",
          "UGC-entitled BCA",
          "Exposure to newer technologies",
          "Career guidance in the job search",
          "An easier schedule to follow",
          "Fee payment choices",
          "Additional certifications",
          "One week on campus"
        ]
      },
      {
        "heading": "Teaching Methodology",
        "labels": [
          "Live Interactive Class",
          "Case-Based Learning",
          "Digital Learning Platform",
          "Industry-based Learning",
          "Applied Learning Activities"
        ]
      },
      {
        "heading": "Career Outcomes",
        "labels": [
          "Plenty of Entry-Level Roles",
          "A Strong Career Foundation",
          "Increased Chances for Growth",
          "Opportunity for More Education",
          "More Exposure to the Industry",
          "Option for Freelance or Self-Entrepreneurship"
        ]
      },
      {
        "heading": "Career Assistance",
        "labels": [
          "Resume Writing Workshops",
          "Mock Interview",
          "LinkedIn Masterclass",
          "End-to-End Placement Support"
        ]
      }
    ],
    "careers": [
      {
        "role": "Web Developer",
        "salary": "₹3 LPA"
      },
      {
        "role": "Software Developer",
        "salary": "₹5 LPA"
      },
      {
        "role": "System Administrator",
        "salary": "₹4 LPA"
      },
      {
        "role": "Network Administrator",
        "salary": "₹4 LPA"
      },
      {
        "role": "Technical Support Engineer",
        "salary": "₹4 LPA"
      },
      {
        "role": "Mobile App Developer",
        "salary": "₹4 LPA"
      },
      {
        "role": "System Analyst",
        "salary": "₹5 LPA"
      }
    ]
  },
  "mca": {
    "source": "https://www.onlinecu.in/online-mca.php",
    "eligibility": "A candidate shall have passed the qualifying examination of BCA/ B.Sc. (Computer Science)/ B.Sc. (IT) / B.E. (CSE)/ B.Tech.(CSE) / B.E. (IT) / B.Tech. (IT) or passed any graduation degree (e.g.: B.E/ B.Tech / B.Sc. / B.Com. / B.A/ B.Voc) with Mathematics, Business Mathematics, Programming or Statistics at 10+2 level or at Graduation level.",
    "stats": [
      "80 Credits",
      "40+ Live Sessions",
      "80+ TA Sessions",
      "20+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Advanced Database Management System",
            "credits": 4
          },
          {
            "name": "Advanced Computer Networks",
            "credits": 4
          },
          {
            "name": "Web Programming",
            "credits": 4
          },
          {
            "name": "Python Programming",
            "credits": 4
          },
          {
            "name": "Network Security and Cryptography",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Advanced Internet Programming",
            "credits": 4
          },
          {
            "name": "Design and Analysis of Algorithms",
            "credits": 4
          },
          {
            "name": "Software Testing",
            "credits": 4
          },
          {
            "name": "Web Application Development",
            "credits": 4
          },
          {
            "name": "Cyber Security",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "5 subjects from your chosen specialisation (see Specialisations)"
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "3 subjects from your chosen specialisation (see Specialisations)"
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "Cloud Computing",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to Cloud Computing",
              "Introduction to Amazon Web Services",
              "Introduction to Microsoft Azure services",
              "Cloud Programming",
              "Cloud Virtualization"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Introduction to Google Cloud services",
              "Introduction to IBM Cloud Services",
              "Capstone Project (Specialization-Based)(with Live Industry Project)"
            ]
          }
        ]
      },
      {
        "name": "Full Stack Development",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "HTML, CSS and Javascript",
              "User Interface, Experience, Design",
              "DevOps -1 (GIT, Jenkins, Docker)",
              "Software Architecture",
              "Prototyping"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Web Services- Rest API, ReactJS, NodeJS Development",
              "DevOps-2 (Ansible, Puppet, Nagios)",
              "Capstone Project (Specialization-Based)(with Live Industry Project)"
            ]
          }
        ]
      },
      {
        "name": "Data Analytics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Data Analytics Using Python",
              "SQL for Data Analytics",
              "Web Analytics",
              "Digital Media Analytics",
              "IOT and Data Analytics"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Data Analytics using R",
              "Data Analytics for Decision Making",
              "Capstone Project (Specialization-Based)(with Live Industry Project)"
            ]
          }
        ]
      },
      {
        "name": "Artificial Intelligence and Machine Learning",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Machine Learning in Python",
              "Statistics and Python in Machine Learning",
              "Business Application of Machine Learning",
              "Deep Learning and NLP",
              "Web, Social Analytics and Visualization"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Big Data Hadoop",
              "AI for Enterprise",
              "Capstone Project (Specialization-Based)(with Live Industry Project)"
            ]
          }
        ]
      },
      {
        "name": "Agentic AI",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Advanced NLP & Language Model",
              "Agentic AI & Multi-Agent Systems",
              "RAG Systems & Knowledge Engineering",
              "Large Language Model Engineering",
              "AI for FinTech : fraud Detection, UPI/India Stack agents, DPDP Compliance"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "AI Governance, Ethics & Research Methods",
              "AI Product Management : Strategy, Road Mapping, Go-to-market",
              "Capstone Project (Specialization-Based)(with Live Industry Project)"
            ]
          }
        ]
      }
    ],
    "sections": [
      {
        "heading": "Key Highlights",
        "labels": [
          "UGC-Entitled Degree",
          "Five Specialization Options",
          "Practical Learning",
          "Flexible Online Learning",
          "Career Support"
        ]
      },
      {
        "heading": "Why Choose CU Online?",
        "labels": [
          "UGC Entitled Online MCA Degree",
          "Choose Your Specialisation",
          "Learn by Doing",
          "Leadership Skills with Harvard ManageMentor",
          "Career Support and Hiring Network"
        ]
      },
      {
        "heading": "Ideal Candidates",
        "labels": [
          "Fresh Graduates",
          "Working Professionals",
          "Career Changers",
          "Entrepreneurs",
          "Academicians",
          "International Students"
        ]
      },
      {
        "heading": "Documents Required",
        "labels": [
          "Identity Proof",
          "Photograph",
          "Educational Certificates",
          "Other Documents"
        ]
      },
      {
        "heading": "Benefits & Advantages",
        "labels": [
          "You study on your own time",
          "Costs less overall",
          "Degree carries the same weight",
          "No need to relocate",
          "Keep earning while you learn",
          "Stays relevant to what the industry wants"
        ]
      },
      {
        "heading": "Teaching Methodology",
        "labels": [
          "Live Interactive Classes",
          "Recorded Lectures",
          "Digital Learning Platform",
          "Industry-Specific Sessions",
          "Project-Based Learning"
        ]
      },
      {
        "heading": "Career Outcomes",
        "labels": [
          "Jobs in Software",
          "Jobs in Data",
          "Jobs in Cloud",
          "Jobs in IT and Networking",
          "Further Education"
        ]
      },
      {
        "heading": "Career Assistance",
        "labels": [
          "Resume Writing Workshops",
          "Mock Interviews",
          "LinkedIn Masterclass",
          "Career Coaching",
          "Internship Support",
          "300+ Hiring Partners"
        ]
      }
    ],
    "careers": [
      {
        "role": "Software Engineer",
        "salary": "₹6 LPA"
      },
      {
        "role": "Full Stack Developer",
        "salary": "₹5 LPA"
      },
      {
        "role": "Data Analyst",
        "salary": "₹6 LPA"
      },
      {
        "role": "Cloud Engineer",
        "salary": "₹4 LPA"
      },
      {
        "role": "Network Engineer",
        "salary": "₹5 LPA"
      },
      {
        "role": "Database Programmer",
        "salary": "₹5 LPA"
      },
      {
        "role": "Software Consultant",
        "salary": "₹6 LPA"
      }
    ]
  },
  "mca-microsoft": {
    "source": "https://www.onlinecu.in/online-mca-ms.php",
    "eligibility": "A candidate shall have passed the qualifying examination of BCA/ B.Sc. (Computer Science)/ B.Sc. (IT) / B.E. (CSE)/ B.Tech.(CSE) / B.E. (IT) / B.Tech. (IT) or passed any graduation degree (e.g.: B.E/ B.Tech / B.Sc. / B.Com. / B.A/ B.Voc) with Mathematics, Business Mathematics, Programming or Statistics at 10+2 level or at Graduation level.",
    "stats": [
      "80 Credits",
      "40+ Live Sessions",
      "80+ TA Sessions",
      "20+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Advanced Database Management System",
            "credits": 4
          },
          {
            "name": "Advanced Computer Networks",
            "credits": 4
          },
          {
            "name": "Web Programming",
            "credits": 4
          },
          {
            "name": "Python Programming",
            "credits": 4
          },
          {
            "name": "GitHub Foundations & Copilot (GH900 & GH300)",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Advanced Internet Programming",
            "credits": 4
          },
          {
            "name": "Design and Analysis of Algorithms",
            "credits": 4
          },
          {
            "name": "Software Testing",
            "credits": 4
          },
          {
            "name": "Azure Fundamentals (AZ-900)",
            "credits": 4
          },
          {
            "name": "Cyber Security",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "5 subjects from your chosen specialisation (see Specialisations)"
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "3 subjects from your chosen specialisation (see Specialisations)"
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "Cloud Computing",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Introduction to Cloud Computing",
              "Introduction to Amazon Web Services",
              "Azure Administrator Associate (AZ 104)",
              "Cloud Programming",
              "Cloud Virtualization"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Introduction to Google Cloud services",
              "Introduction to IBM Cloud Services",
              "Major Project"
            ]
          }
        ]
      },
      {
        "name": "Full Stack Development",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "HTML, CSS and Javascript",
              "User Interface, Experience, Design",
              "DevOps -1 (GIT, Jenkins, Docker)",
              "Software Architecture",
              "Azure Developer Associate (AZ-204)"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Web Services- Rest API, ReactJS, NodeJS Development",
              "DevOps-2 (Ansible, Puppet, Nagios)",
              "Major Project"
            ]
          }
        ]
      },
      {
        "name": "Data Analytics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Data Analytics Using Python",
              "SQL for Data Analytics",
              "Web Analytics",
              "Power BI Data Analyst Associate (PL-300)",
              "IOT and Data Analytics"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Data Analytics using R",
              "Data Analytics for Decision Making",
              "Major Project"
            ]
          }
        ]
      },
      {
        "name": "Artificial Intelligence and Machine Learning",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Machine Learning in Python",
              "Statistics and Python in Machine Learning",
              "Business Application of Machine Learning",
              "Deep Learning and NLP",
              "Azure AI Fundamentals (AI-900)"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Big Data Hadoop",
              "IOT Cloud and Watson Analytics",
              "Major Project"
            ]
          }
        ]
      }
    ],
    "sections": [
      {
        "heading": "Key Highlights",
        "labels": [
          "UGC-Entitled Degree",
          "Four Specialization Options",
          "Practical Learning",
          "Flexible Online Learning",
          "Career Support"
        ]
      },
      {
        "heading": "Why Choose CU Online?",
        "labels": [
          "UGC Entitled Online MCA Degree",
          "Microsoft Certifications Built In",
          "Choose Your Specialisation",
          "Learn by Doing",
          "Leadership Skills with Harvard ManageMentor",
          "Career Support and Hiring Network"
        ]
      },
      {
        "heading": "Ideal Candidates",
        "labels": [
          "Fresh Graduates",
          "Working Professionals",
          "Career Changers",
          "Entrepreneurs",
          "Academicians",
          "International Students"
        ]
      },
      {
        "heading": "Documents Required",
        "labels": [
          "Identity Proof",
          "Photograph",
          "Educational Certificates",
          "Other Documents"
        ]
      },
      {
        "heading": "Benefits & Advantages",
        "labels": [
          "You study on your own time",
          "Costs less overall",
          "Degree carries the same weight",
          "No need to relocate",
          "Keep earning while you learn",
          "Stays relevant to what the industry wants"
        ]
      },
      {
        "heading": "Teaching Methodology",
        "labels": [
          "Live Interactive Classes",
          "Recorded Lectures",
          "Digital Learning Platform",
          "Industry-Specific Sessions",
          "Project-Based Learning"
        ]
      },
      {
        "heading": "Career Outcomes",
        "labels": [
          "Jobs in Software",
          "Jobs in Data",
          "Jobs in Cloud",
          "Jobs in IT and Networking",
          "Further Education"
        ]
      },
      {
        "heading": "Career Assistance",
        "labels": [
          "Resume Writing Workshops",
          "Mock Interviews",
          "LinkedIn Masterclass",
          "Career Coaching",
          "Internship Support",
          "300+ Hiring Partners"
        ]
      }
    ],
    "careers": [
      {
        "role": "Software Engineer",
        "salary": "₹6 LPA"
      },
      {
        "role": "Full Stack Developer",
        "salary": "₹5 LPA"
      },
      {
        "role": "Data Analyst",
        "salary": "₹6 LPA"
      },
      {
        "role": "Cloud Engineer",
        "salary": "₹4 LPA"
      },
      {
        "role": "Network Engineer",
        "salary": "₹5 LPA"
      },
      {
        "role": "Database Programmer",
        "salary": "₹5 LPA"
      },
      {
        "role": "Software Consultant",
        "salary": "₹6 LPA"
      }
    ]
  },
  "ba-jmc": {
    "source": "https://www.onlinecu.in/ba-journalism-and-mass-communication.php",
    "eligibility": "10+2 or equivalent examination in any stream conducted by a recognized Board / University / Council.",
    "stats": [
      "120 Credits",
      "50+ Live Sessions",
      "200+ TA Sessions"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Introduction to Mass Communication",
            "credits": 4
          },
          {
            "name": "Communication Skills",
            "credits": 4
          },
          {
            "name": "Current Affairs",
            "credits": 4
          },
          {
            "name": "Print Media Reporting and Editing",
            "credits": 4
          },
          {
            "name": "History of Print and Broadcasting",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Specialized Reporting",
            "credits": 4
          },
          {
            "name": "Digital Media",
            "credits": 4
          },
          {
            "name": "Introduction to Film Studies",
            "credits": 4
          },
          {
            "name": "Media Laws and Ethics",
            "credits": 4
          },
          {
            "name": "Mass Media Industry & Management",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "Media Literacy & Critical Thinking",
            "credits": 4
          },
          {
            "name": "Storytelling",
            "credits": 4
          },
          {
            "name": "Television Journalism & Programming",
            "credits": 4
          },
          {
            "name": "Radio Programming",
            "credits": 4
          },
          {
            "name": "Media and Society",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "Fundamentals of Public Relations",
            "credits": 4
          },
          {
            "name": "Fundamentals of Advertising",
            "credits": 4
          },
          {
            "name": "Event Management",
            "credits": 4
          },
          {
            "name": "Digital Media Writing & Content",
            "credits": 4
          },
          {
            "name": "Development Communication",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 5",
        "credits": 20,
        "subjects": [
          {
            "name": "Creative Advertising & Reputation Management",
            "credits": 4
          },
          {
            "name": "Investigative Journalism",
            "credits": 4
          },
          {
            "name": "Specialisation elective 1",
            "credits": 4
          },
          {
            "name": "Specialisation elective 2",
            "credits": 4
          },
          {
            "name": "Media Research",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 6",
        "credits": 20,
        "subjects": [
          {
            "name": "AI for All",
            "credits": 4
          },
          {
            "name": "Corporate & Crisis Communication",
            "credits": 4
          },
          {
            "name": "Capstone Project (with Live Industry Project)",
            "credits": 12
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "Print & Digital",
        "electives": [
          {
            "sem": "5th",
            "subjects": [
              "Print Design & Visualization",
              "Social Media Content & Marketing"
            ]
          }
        ]
      },
      {
        "name": "TV & Radio",
        "electives": [
          {
            "sem": "5th",
            "subjects": [
              "Television Programming & Production",
              "Radio Programming & Production"
            ]
          }
        ]
      }
    ],
    "sections": [],
    "careers": [
      {
        "role": "Content Writer",
        "salary": "₹2.4 LPA"
      },
      {
        "role": "HR Assistant",
        "salary": "₹3 LPA"
      },
      {
        "role": "Journalist",
        "salary": "₹3 LPA"
      },
      {
        "role": "PR Executive",
        "salary": "₹3 LPA"
      },
      {
        "role": "Social Media Manager",
        "salary": "₹3 LPA"
      }
    ]
  },
  "ma-english": {
    "source": "https://www.onlinecu.in/ma-english.php",
    "eligibility": "To apply for the top online MA program, candidates must meet the following basic requirements.",
    "stats": [
      "80 Credits",
      "40+ Live Sessions",
      "80+ TA Sessions",
      "20+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Literary Criticism and Critical Approaches- I",
            "credits": 4
          },
          {
            "name": "British Poetry Till 17th Century",
            "credits": 4
          },
          {
            "name": "British Drama - I",
            "credits": 4
          },
          {
            "name": "Early British Fiction",
            "credits": 4
          },
          {
            "name": "English Language",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Literary Criticism and Critical Approaches- II",
            "credits": 4
          },
          {
            "name": "British Poetry of 19th and 20th Century",
            "credits": 4
          },
          {
            "name": "British Drama - II (19th and 20th Century)",
            "credits": 4
          },
          {
            "name": "British Novel of 19th and 20th Century",
            "credits": 4
          },
          {
            "name": "Indian Writing in English",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "Literary Theory – I",
            "credits": 4
          },
          {
            "name": "Indian Writing in Translation",
            "credits": 4
          },
          {
            "name": "Autobiography",
            "credits": 4
          },
          {
            "name": "Post-Colonial Theory",
            "credits": 4
          },
          {
            "name": "Post-Colonial Novel",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "Literary Theory – II",
            "credits": 4
          },
          {
            "name": "Dalit Literature",
            "credits": 4
          },
          {
            "name": "Women's Writing",
            "credits": 4
          },
          {
            "name": "Post Colonial Drama",
            "credits": 4
          },
          {
            "name": "Post Colonial Poetry",
            "credits": 4
          }
        ]
      }
    ],
    "specialisations": [],
    "sections": [
      {
        "heading": "Why Choose CU Online?",
        "labels": [
          "UGC Entitled, NAAC A+ Accredited",
          "Choice of 3 Specializations",
          "On Demand Examinations",
          "Experienced Faculty and Industry Sessions",
          "Strong LMS Support",
          "Placement Assistance",
          "Flexible Fees"
        ]
      }
    ],
    "careers": [
      {
        "role": "Content Writer",
        "salary": "₹2.4 LPA"
      },
      {
        "role": "Communications Specialist",
        "salary": "₹5 LPA"
      },
      {
        "role": "Language Trainer",
        "salary": "₹2.4 LPA"
      }
    ]
  },
  "ma-economics": {
    "source": "https://www.onlinecu.in/ma-economics.php",
    "eligibility": "To apply for the top online MA program, candidates must meet the following basic requirements.",
    "stats": [
      "80 Credits",
      "40+ Live Sessions",
      "80+ TA Sessions",
      "20+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Micro Economic Analysis",
            "credits": 4
          },
          {
            "name": "Macro Economic Analysis",
            "credits": 4
          },
          {
            "name": "Mathematics for Economics",
            "credits": 4
          },
          {
            "name": "Indian Economy",
            "credits": 4
          },
          {
            "name": "Professional Business Communication",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Advanced Micro Economic Analysis",
            "credits": 4
          },
          {
            "name": "Advanced Macro Economic Analysis",
            "credits": 4
          },
          {
            "name": "Statistics for Economics",
            "credits": 4
          },
          {
            "name": "Agriculture Economics",
            "credits": 4
          },
          {
            "name": "Economics of Growth and Development",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "International Economics",
            "credits": 4
          },
          {
            "name": "Research Methodology",
            "credits": 4
          },
          {
            "name": "Industrial Economics",
            "credits": 4
          },
          {
            "name": "Specialisation elective 1",
            "credits": 4
          },
          {
            "name": "Specialisation elective 2",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "Labour Economics",
            "credits": 4
          },
          {
            "name": "Public Economics",
            "credits": 4
          },
          {
            "name": "Behavioural Economics",
            "credits": 4
          },
          {
            "name": "Environmental Economics and Sustainable Development",
            "credits": 4
          },
          {
            "name": "History of Economic Thought",
            "credits": 4
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "Econometrics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Advanced Econometrics",
              "Data Analysis Using SPSS"
            ]
          }
        ]
      },
      {
        "name": "Public Policy and Governance",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Economics of Public Policy",
              "Public Policy Analysis and Evaluation"
            ]
          }
        ]
      }
    ],
    "sections": [
      {
        "heading": "Why Choose CU Online?",
        "labels": [
          "UGC Entitled, NAAC A+ Accredited",
          "Choice of 3 Specializations",
          "On Demand Examinations",
          "Experienced Faculty and Industry Sessions",
          "Strong LMS Support",
          "Placement Assistance",
          "Flexible Fees"
        ]
      }
    ],
    "careers": [
      {
        "role": "Market Research Analyst",
        "salary": "₹4 LPA"
      },
      {
        "role": "Financial Analyst",
        "salary": "₹5 LPA"
      },
      {
        "role": "Policy Analyst",
        "salary": "₹5 LPA"
      }
    ]
  },
  "ma-jmc": {
    "source": "https://www.onlinecu.in/ma-journalism-and-mass-communication.php",
    "eligibility": "To apply for the top online MA program, candidates must meet the following basic requirements.",
    "stats": [
      "80 Credits",
      "40+ Live Sessions",
      "80+ TA Sessions",
      "20+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Print Journalism: Reporting and Editing",
            "credits": 4
          },
          {
            "name": "Communication Theories & Models",
            "credits": 4
          },
          {
            "name": "Professional Business Communication",
            "credits": 4
          },
          {
            "name": "National & International Issues & Affairs",
            "credits": 4
          },
          {
            "name": "Mass Media : History and Contemporary Scenario",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Media Literacy & Critical Thinking",
            "credits": 4
          },
          {
            "name": "Television Journalism",
            "credits": 4
          },
          {
            "name": "Radio Journalism",
            "credits": 4
          },
          {
            "name": "Media Laws and Ethics",
            "credits": 4
          },
          {
            "name": "Introduction to Film Studies",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "Public Relations Campaign",
            "credits": 4
          },
          {
            "name": "Fundamentals of Advertising",
            "credits": 4
          },
          {
            "name": "Media Research",
            "credits": 4
          },
          {
            "name": "Digital Media & Marketing",
            "credits": 4
          },
          {
            "name": "Storytelling",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "Corporate & Crisis Communication",
            "credits": 4
          },
          {
            "name": "Event Management: Principles & Practices",
            "credits": 4
          },
          {
            "name": "Capstone Project (with Live Industry Project)",
            "credits": 12
          }
        ]
      }
    ],
    "specialisations": [],
    "sections": [
      {
        "heading": "Why Choose CU Online?",
        "labels": [
          "UGC Entitled, NAAC A+ Accredited",
          "Choice of 3 Specializations",
          "On Demand Examinations",
          "Experienced Faculty and Industry Sessions",
          "Strong LMS Support",
          "Placement Assistance",
          "Flexible Fees"
        ]
      }
    ],
    "careers": [
      {
        "role": "Journalist",
        "salary": "₹3 LPA"
      },
      {
        "role": "PR Executive",
        "salary": "₹3 LPA"
      },
      {
        "role": "Social Media Manager",
        "salary": "₹3 LPA"
      }
    ]
  },
  "msc-maths": {
    "source": "https://www.onlinecu.in/msc-mathematics.php",
    "eligibility": "Bachelor's degree with Mathematics as a compulsory subject from a recognised Board / University.",
    "stats": [
      "80 Credits",
      "40+ Live Sessions",
      "80+ TA Sessions",
      "20+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Real Analysis",
            "credits": 4
          },
          {
            "name": "Linear Algebra",
            "credits": 4
          },
          {
            "name": "Differential Equations",
            "credits": 4
          },
          {
            "name": "Complex Analysis",
            "credits": 4
          },
          {
            "name": "Statistical Methods",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Functional Analysis",
            "credits": 4
          },
          {
            "name": "Abstract Algebra",
            "credits": 4
          },
          {
            "name": "Integral Equations and Calculus of Variations",
            "credits": 4
          },
          {
            "name": "Numerical Analysis",
            "credits": 4
          },
          {
            "name": "Topology",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "Optimization Techniques",
            "credits": 4
          },
          {
            "name": "AI for All",
            "credits": 4
          },
          {
            "name": "Specialisation elective 1",
            "credits": 4
          },
          {
            "name": "Specialisation elective 2",
            "credits": 4
          },
          {
            "name": "Specialisation elective 3",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "Fundamentals of LaTeX",
            "credits": 4
          },
          {
            "name": "Specialisation elective 1",
            "credits": 4
          },
          {
            "name": "Specialisation elective 2",
            "credits": 4
          },
          {
            "name": "Specialisation elective 3",
            "credits": 4
          },
          {
            "name": "Specialisation elective 4",
            "credits": 4
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "Computational Mathematics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Theory of Computation",
              "Optimal Control Theory",
              "Software Engineering",
              "Combinatorial Optimization"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Fuzzy Set Theory & Applications",
              "Evolutionary Algorithms and Numerical Optimization",
              "Advanced Financial Modelling",
              "Graph Theory and Applications",
              "Information Theory",
              "Design and Analysis of Algorithms"
            ]
          }
        ]
      },
      {
        "name": "Applied Mathematics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Solid Mechanics",
              "Advanced Partial Differential Equations",
              "Finite Element Methods",
              "Bio-Mechanics"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Advanced Numerical Analysis",
              "Applied Solid Mechanics",
              "Advance Optimization Techniques",
              "Computational Fluid Dynamics",
              "Viscous Fluid Dynamics",
              "Bio-Fluid Dynamics"
            ]
          }
        ]
      },
      {
        "name": "Pure Mathematics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Number Theory",
              "Advanced Complex Analysis",
              "Actuarial Mathematics-I",
              "Coding Theory"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Operator Theory",
              "Cryptography",
              "Advanced Topology",
              "Actuarial Mathematics-II",
              "Measure Theory",
              "Riemannian Manifolds"
            ]
          }
        ]
      }
    ],
    "sections": [],
    "careers": []
  },
  "msc-data-science": {
    "source": "https://www.onlinecu.in/msc-data-science.php",
    "eligibility": "Bachelor's degree in B.A. / BCA / B.Sc. (Statistics, Mathematics or Computer Science) / B.E. / B.Tech., or an equivalent degree with Computer Science, Mathematics or Statistics as a subject.",
    "stats": [
      "80 Credits",
      "30+ Live Sessions",
      "60+ TA Sessions",
      "12+ Case Studies & Projects"
    ],
    "curriculum": [
      {
        "title": "Semester 1",
        "credits": 20,
        "subjects": [
          {
            "name": "Fundamentals of Programming-Python",
            "credits": 4
          },
          {
            "name": "Database Management System",
            "credits": 4
          },
          {
            "name": "Design and Analysis of Algorithms",
            "credits": 4
          },
          {
            "name": "Evolutionary Algorithms and Numerical Optimization",
            "credits": 4
          },
          {
            "name": "Statistical Methods",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 2",
        "credits": 20,
        "subjects": [
          {
            "name": "Software Engineering for Data Science",
            "credits": 4
          },
          {
            "name": "Data Visualization",
            "credits": 4
          },
          {
            "name": "Big Data",
            "credits": 4
          },
          {
            "name": "Machine Learning",
            "credits": 4
          },
          {
            "name": "Statistical Inference",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 3",
        "credits": 20,
        "subjects": [
          {
            "name": "Deep Learning",
            "credits": 4
          },
          {
            "name": "Specialisation elective 1",
            "credits": 4
          },
          {
            "name": "Specialisation elective 2",
            "credits": 4
          },
          {
            "name": "Specialisation elective 3",
            "credits": 4
          },
          {
            "name": "Specialisation elective 4",
            "credits": 4
          }
        ]
      },
      {
        "title": "Semester 4",
        "credits": 20,
        "subjects": [
          {
            "name": "Specialisation elective 1",
            "credits": 4
          },
          {
            "name": "Specialisation elective 2",
            "credits": 4
          },
          {
            "name": "Capstone Project (with Live Industry Project)",
            "credits": 12
          }
        ]
      }
    ],
    "specialisations": [
      {
        "name": "Data Analytics",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "RAG Systems & Knowledge Engineering",
              "Pattern Recognition",
              "Regression Analysis",
              "Information Retrieval"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Bayesian Data Analysis",
              "Multivariate Analysis",
              "Time Series Analysis"
            ]
          }
        ]
      },
      {
        "name": "Agentic AI",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Advanced NLP & Language Model Applications",
              "RAG Systems & Knowledge Engineering",
              "AI & Multi-Agent Systems",
              "Large Language Model Engineering"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "AI Systems Design & MLOps",
              "AI Governance, Ethics & Responsible AI",
              "AI Product Management: Strategy, Roadmapping, Go-to-Market"
            ]
          }
        ]
      },
      {
        "name": "Applied AI",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "Applied Deep Learning",
              "Natural Language Processing & Large Language Models",
              "Computer Vision & Image Intelligence",
              "Reinforcement Learning & Decision Intelligence"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "AI Systems Engineering & MLOps",
              "Responsible & Ethical AI Systems",
              "RAG Systems & Knowledge Engineering"
            ]
          }
        ]
      },
      {
        "name": "Generative AI",
        "electives": [
          {
            "sem": "3rd",
            "subjects": [
              "RAG Systems & Knowledge Engineering",
              "Large Language Models and Transformer Architectures",
              "Prompt Engineering and LLM Applications",
              "Large Language Model Engineering"
            ]
          },
          {
            "sem": "4th",
            "subjects": [
              "Advanced Generative Models and Multimodal AI",
              "LLM Engineering, RAG and AI Agents",
              "Responsible Generative AI and Deployment"
            ]
          }
        ]
      }
    ],
    "sections": [],
    "careers": []
  }
};

cuProgrammes["bba-microsoft"] = cuProgrammes.bba;
cuProgrammes["bca-microsoft"] = cuProgrammes.bca;
cuProgrammes["mba-capm-pwc"] = cuProgrammes.mba;

/** Total credits of a course, where the university publishes them. */
export const creditsFor = (uniSlug: string, courseId: string) =>
  uniSlug === "cu-online" ? parseInt(cuProgrammes[courseId]?.stats.find((s) => /credits/i.test(s)) ?? "", 10) || undefined : undefined;
