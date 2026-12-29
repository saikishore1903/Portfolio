// Edit everything here. Empty links stay hidden or greyed out.
export const me = { name:"Sai Kishore", email:"saisarvepalli2004@gmail.com", linkedin:"https://www.linkedin.com/in/sai-kishore-9a6096268/", github:"https://github.com/saikishore1903", resume:"/Sai_Kishore_Resume.pdf" };
export const nav = [["Home","/"],["About","/about"],["Experience","/experience"],["Projects","/projects"],["Skills","/skills"],["Education","/education"],["Certifications","/certifications"],["Contact","/contact"]];
export const intro = "I am a Software Engineer at Capgemini with a background in Computer Science Engineering, specializing in Big Data Analytics. My experience includes enterprise application development, .NET, C#, SQL Server, Azure services, Angular and backend development.";
export const timeline = [
 ["2021","🎓","Started B.Tech at SRMIST","Computer Science and Engineering, specializing in Big Data Analytics."],
 ["2024","🤖","Developed FinAssist","LLM-powered financial analytics chatbot using LLaMA-3, LangChain and Hugging Face."],
 ["2025","🛠️","KPIT NOVA technical programme","Three months covering C Programming, C++ and CMake."],
 ["2025","📄","Completed B.Tech and published SafeWeb","Research work published in NCETEEE 2025 conference proceedings."],
 ["2025","💼","Joined Capgemini","Software Engineer from 16 September 2025."],
 ["2026","📘","Started master’s at IISER Tirupati","Professional Master’s Programme in Data Science and AI."],
 ["2026","🏦","RBC banking-domain project","SQL Server development, database operations and maintenance at Capgemini."]];
export const projects = [
 {id:"safeweb",title:"SafeWeb: phishing URL detection",when:"Jan 2025 – May 2025",tech:["Python","Machine Learning","Streamlit","Scikit-learn"],
  desc:"A Streamlit application that identifies phishing and legitimate URLs using multiple machine learning classifiers.",
  problem:"Telling phishing URLs apart from legitimate ones.",points:["Built the phishing URL detection application","Implemented multiple classification algorithms","Achieved over 95% accuracy","Presented results through an easy-to-understand Streamlit interface","Published in NCETEEE 2025 conference proceedings"],repo:"",demo:""},
 {id:"finassist",title:"Finance Pulse: financial insights chatbot",when:"Oct 2024 – Jan 2025",tech:["Python","LLaMA-3","LangChain","Hugging Face","Streamlit"],
  desc:"An LLM-powered chatbot that generates insights from organizational financial datasets.",
  problem:"Getting meaningful insights from financial datasets through plain questions.",points:["Built the chatbot using fine-tuned LLaMA-3","Integrated LangChain and Hugging Face","Enabled conversational financial queries","Generated company-level insights and summaries","Developed an interactive Streamlit interface"],repo:"",demo:""},
 {id:"object-tracking",title:"Object tracking and surveillance",when:"Mar 2024 – May 2024",tech:["Python","OpenCV","Computer Vision"],
  desc:"A real-time object tracking tool for surveillance applications.",problem:"Tracking objects in real time for surveillance.",points:["Built real-time tracking with OpenCV","Worked on computer vision and image processing","Achieved 92%+ text extraction accuracy from low-resolution images"],repo:"",demo:""},
 {id:"student-dbms",title:"Student database management system",when:"May 2024 – Aug 2024",tech:["SQL","DBMS","UML"],
  desc:"A relational database for student records.",problem:"Storing student data with integrity and good performance.",points:["Designed schemas using UML diagrams","Implemented CRUD operations","Normalized up to 3NF","Used triggers and indexes for integrity and performance"],repo:"",demo:""}];
export const skills:Record<string,string> = {
 "Programming languages":"C,C++,Python,C#,SQL,JavaScript,HTML,CSS",
 "Backend":".NET,ASP.NET Core Web API,Entity Framework Core,LINQ,REST APIs",
 "Frontend":"Angular,HTML5,CSS3,JavaScript,Streamlit",
 "Databases":"Microsoft SQL Server,MySQL,Stored Procedures,Relational Database Design,Database Normalization",
 "Cloud and DevOps":"Microsoft Azure,Azure DevOps,Git,GitHub,CI/CD,Deployment Workflows",
 "AI and data science":"Machine Learning,Deep Learning,LLaMA-3,LangChain,Hugging Face,Scikit-learn,OpenCV,Data Analytics,Data Visualization",
 "Tools":"Visual Studio,VS Code,Jupyter Notebook,Power BI,Alteryx,Streamlit"};
export const links:Record<string,string> = {"Microsoft Azure":"https://azure.microsoft.com/",GitHub:"https://github.com/",Angular:"https://angular.dev/",".NET":"https://dotnet.microsoft.com/",Python:"https://www.python.org/",OpenCV:"https://opencv.org/","Hugging Face":"https://huggingface.co/",LangChain:"https://www.langchain.com/",Streamlit:"https://streamlit.io/"};
// [issuer, name, certificate file or verification URL]
export const certs = [["Microsoft","Azure Data Fundamentals",""],["Microsoft","Career Essentials in Generative AI",""],["AWS","Academy Machine Learning Foundations",""],["AWS","Academy Cloud Foundations",""],["AWS","Academy Data Analytics",""],["Cisco","Introduction to Cyber Security",""],["Celonis","Process Mining Certifications",""],["Alteryx","Micro-Credentials",""]];
