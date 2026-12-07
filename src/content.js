// Everything the site says about you lives in this file.

export const person = {
  firstName: 'Saumya',
  lastName: 'Malhotra',
  intro: 'I build AI features that work inside real products: LLM agents, document search with sources, and predictive models.',
  email: 'saumyamalhotra2005@gmail.com',
  timeZone: 'Asia/Kolkata',
  city: 'Delhi',
  // Put resume.pdf in /public and set this to '/resume.pdf' to show the button.
  resume: '',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/saumyamalhotra22/' },
    { label: 'GitHub', url: 'https://github.com/SaumyaMalhotra' },
  ],
}

// The hero board is 18 letters wide. On phones it is 10, and lines wrap at spaces.
export const board = {
  roles: ['AI engineer', 'Data scientist', 'LLM agent builder'],
  message: 'Based in Delhi',
}

export const about = {
  lead: 'I am a final-year computer science student and a data scientist at CSK Technologies, where I build AI features for a production CRM.',
  body: [
    'My work there covers data enrichment, predictive models, and MCP tools that let LLM agents work with CRM data. I also debug and stabilise a live product, which has taught me as much as building new ones.',
    'On my own time I built a fully local RAG system that answers questions from PDF and Word documents with page-level citations, then used an LLM as a judge to check its answers.',
  ],
  facts: [
    { label: 'Based in', value: 'Delhi, India' },
    { label: 'Working at', value: 'CSK Technologies, Noida' },
    { label: 'Studying', value: 'B.Tech CSE, class of 2027' },
    { label: 'Looking for', value: 'An AI Engineer role' },
  ],
}

// Newest first. line: 'work' or 'study'
export const journey = [
  {
    line: 'work', when: 'Sep 2026 to now', title: 'Data Scientist', place: 'CSK Technologies Pvt. Ltd., Noida',
    text: 'Building data enrichment, lead prediction, business analytics and MCP tools for Axel CRM, and stabilising DataGrabify, a lead-extraction Chrome extension.',
  },
  {
    line: 'study', when: '2023 to 2027', title: 'B.Tech, Computer Science & Engineering',
    place: 'Indraprastha Institute of Information Technology and Management (IIITM), Delhi',
    text: 'Coursework in machine learning, probability and statistics, database management systems, and object oriented programming.',
  },
  {
    line: 'study', when: '2023', title: 'Senior Secondary (CBSE), Science', place: 'Sukriti World School, Delhi',
    text: 'Finished school in the science stream.',
  },
]

// Up to 8 stops per line. A skill name must match the names used in projects below.
export const skillLines = [
  { name: 'Generative AI', colour: 'red', stops: ['LangChain', 'Ollama', 'ChromaDB', 'RAG', 'LLM agents', 'MCP tools', 'Gemini', 'Guardrails'] },
  { name: 'ML models', colour: 'blue', stops: ['scikit-learn', 'LSTM', 'TensorFlow', 'Embeddings', 'Prediction', 'Evaluation', 'LLM as a judge'] },
  { name: 'Data', colour: 'green', stops: ['Python', 'pandas', 'SQL', 'EDA', 'A/B testing', 'Tableau', 'Matplotlib', 'Seaborn'] },
  { name: 'Engineering', colour: 'yellow', stops: ['FastAPI', 'REST APIs', 'Streamlit', 'React', 'JavaScript', 'Laravel', 'Firebase', 'MySQL'] },
]

// poster: 'garden' | 'hills' | 'city' | 'coast' | 'desert', used when a project has no image.
// image: a file in /public, with its real width and height.
// live and code take a URL each and show a button when filled in.
export const projects = [
  {
    id: 'petals', title: 'Petals', year: '2026', status: 'Live', poster: 'garden',
    image: { src: '/projects/petals.png', width: 571, height: 767, alt: 'Petals showing a cycle ring and a chart of hormone levels' },
    summary: 'A web app that helps people with PCOS manage it day to day, from tracking their cycle to meals, medicines and guided yoga.',
    detail: 'A short quiz finds a likely PCOS pattern, and Gemini builds a meal and movement plan around it. Gemini also reads photos of lab reports and prescriptions, so nobody has to type them in. I built it in React and TypeScript, with Firebase rules that keep each person\'s data private to them and a PDF summary to take to the doctor.',
    stack: ['React', 'Firebase', 'Gemini'], live: 'https://petals-harmonize.vercel.app/', code: '',
  },
  {
    id: 'knowledge-assistant', title: 'AI Knowledge Assistant', year: '2026', status: 'Complete', poster: 'city',
    image: { src: '/projects/ai-knowledge-assistant.png', width: 500, height: 638, alt: 'AI Knowledge Assistant chat with a sidebar of uploaded documents' },
    summary: 'A chatbot that answers questions from your PDF and Word documents and cites the page, running entirely on your own machine.',
    detail: 'Llama 3.1 runs through Ollama, so it needs no external API keys. I added telemetry logging, prompt injection guardrails, and an automated LLM-as-a-judge harness that scores faithfulness and answer relevance. A pytest suite covers the full pipeline.',
    stack: ['Python', 'FastAPI', 'Streamlit', 'Ollama', 'ChromaDB', 'RAG', 'LLM as a judge', 'Guardrails'],
    live: '', code: 'https://github.com/SaumyaMalhotra/AI-knowledge-assistant',
  },
  {
    id: 'axel-crm', title: 'Axel CRM', year: '2026', status: 'Live', poster: 'coast',
    image: { src: '/projects/axel-crm.png', width: 527, height: 481, alt: 'Axel CRM dashboard with tasks and appointments' },
    summary: 'AI features for a production CRM, built as part of my work at CSK Technologies.',
    detail: 'I built MCP tools that expose CRM data and actions to LLM agents through tool calling, developed the lead prediction and business health analytics features, and contributed to the data enrichment that fills in lead and customer records.',
    stack: ['MCP tools', 'LLM agents', 'Prediction'], live: 'https://axelcrm.com/', code: '',
  },
  {
    id: 'datagrabify', title: 'DataGrabify', year: '2026', status: 'Live', poster: 'hills',
    image: { src: '/projects/datagrabify.png', width: 516, height: 637, alt: 'DataGrabify leads table with search and filters' },
    summary: 'A Chrome extension that extracts leads from Google Maps, with a Laravel backend. I joined to debug and stabilise it.',
    detail: 'I fixed extraction failures and added diagnostics that report what the page was showing when a run fails. I also enforced monthly plan limits during lead sync, and improved the inputs, filters and bulk selection in the extension and dashboard.',
    stack: ['JavaScript', 'Laravel'], live: 'https://datagrabify.com/', code: '',
  },
  {
    id: 'stock-lstm', title: 'Stock Price Prediction', year: '2026', status: 'Live', poster: 'desert',
    image: { src: '/projects/stock-prediction.png', width: 502, height: 507, alt: 'Stock prediction app with a candlestick chart of Apple shares' },
    summary: 'An LSTM model that predicts the next day\'s closing price for Apple stock, with a Streamlit app to try it.',
    detail: 'I analysed historical price and volume data, turned it into 60-day sequences, and trained the model with TensorFlow and Keras. I evaluated it with RMSE, MAE, MAPE and R².',
    stack: ['Python', 'pandas', 'TensorFlow', 'LSTM', 'Prediction', 'Evaluation', 'Streamlit'],
    live: 'https://stock-lstm1.streamlit.app/', code: '',
  },
]

// Shown as passport stamps. year and url are optional; a url makes the stamp open the certificate.
export const stamps = [
  { title: 'Data Visualisation', issuer: 'Tata, on Forage', year: 'April 2026', url: '/certificates/tata-data-visualisation.pdf' },
  { title: 'Deep Learning with TensorFlow and PyTorch', issuer: 'Simplilearn', year: 'June 2026', url: '/certificates/deep-learning-tensorflow-pytorch.pdf' },
  { title: 'Deep Learning', issuer: 'Simplilearn', year: 'July 2024', url: '/certificates/deep-learning.pdf' },
  { title: 'SIH 2026', issuer: 'Hackathon' },
  { title: 'SIH-25', issuer: 'Hackathon' },
  { title: 'Matrix 2.0', issuer: 'Hackathon' },
  { title: 'Matrix 1.0', issuer: 'Hackathon' },
  { title: 'Model United Nations', issuer: 'Conference', year: '2023' },
]

export const contactReasons = ['A job', 'A project', 'Just saying hi']
