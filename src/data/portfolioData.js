// ============================================================================
// CENTRALIZED PORTFOLIO DATA
// Edit this file to update your bio, education, skills, projects, links, and
// contact preferences without touching any React components.
// ============================================================================

export const portfolioData = {
  profile: {
    name: 'Aniket Bhondve',
    monogram: 'AB',
    location: 'Pune, Maharashtra, India',
    targetRole: 'Data Analyst',
    roleFocus: 'Entry-Level Data Analyst',
    longTermGoal: 'Data Scientist',
    coreStackHighlight: ['Data Analytics', 'SQL', 'Python', 'Power BI'],
    tagline: 'Turning curiosity into capability.',
    resumeUrl: './resume.pdf', // Place your actual PDF at public/resume.pdf
    resumeFileName: 'Aniket_Bhondve_Resume.pdf',
    summary:
      'Computer Science graduate and MCA student in Pune specializing in Data Analytics, SQL, Python, and Power BI. Focused on turning raw operational tables into clean exploratory analysis and decision-ready dashboards.',
    heroHighlights: [
      { label: 'MCA CET', value: '98.27%ile', numeric: 98.27, decimals: 2, suffix: '%ile' },
      { label: 'B.Sc. Computer Science', value: '80.6%', numeric: 80.6, decimals: 1, suffix: '%' },
      { label: 'Primary Focus', value: 'SQL · Python · Power BI' },
    ],
  },

  about: {
    sceneCode: '02 // BACKGROUND',
    headline: 'Computer Science roots. Analytical focus.',
    narrative: [
      'I hold a B.Sc. in Computer Science from Balbhim College, Beed (80.6%) and am currently pursuing my Master of Computer Applications (MCA) at JSPM\'s Rajarshi Shahu College of Engineering, Tathawade, Pune after scoring 98.27 percentile in the MCA CET.',
      'My career objective is to start as an Entry-Level Data Analyst—applying SQL, Python, Excel, Power BI, and Tableau to solve business and operational questions—while steadily building the statistical and machine learning depth needed to grow into a Data Scientist.',
    ],
    education: [
      {
        period: '2026 — Present',
        degree: 'Master of Computer Applications (MCA)',
        institution: "JSPM's Rajarshi Shahu College of Engineering, Tathawade, Pune",
        highlight: 'MCA CET: 98.27 Percentile',
      },
      {
        period: 'Undergraduate',
        degree: 'B.Sc. Computer Science',
        institution: 'Balbhim College, Beed',
        highlight: 'Aggregate: 80.6%',
      },
    ],
    pillars: [
      {
        index: '01',
        title: 'Clean & Query',
        detail: 'Structuring messy multi-table records with SQL/MySQL queries and Pandas workflows.',
      },
      {
        index: '02',
        title: 'Analyze & Model',
        detail: 'Performing exploratory data analysis and building baseline models with scikit-learn.',
      },
      {
        index: '03',
        title: 'Visualize & Communicate',
        detail: 'Creating scannable Power BI, Tableau, and Excel reports built for business clarity.',
      },
    ],
  },

  skills: {
    sceneCode: '03 // CAPABILITY MATRIX',
    headline: 'Analytical Toolkit',
    subtitle:
      'Core data analytics tools organized by category and self-assessed proficiency tier—without arbitrary percentage scores.',
    tierScale: ['Foundational', 'Working', 'Intermediate', 'Advanced'],
    categories: [
      {
        category: 'Database & Querying',
        items: [
          {
            name: 'SQL / MySQL',
            level: 'Intermediate',
            tierIndex: 3, // 3 out of 4 on tierScale
            focus: 'Joins, aggregations, filtering, subqueries, and KPI extraction',
            tags: ['MySQL', 'Relational Schemas', 'Joins & Aggregations'],
          },
        ],
      },
      {
        category: 'Programming & Data Analysis',
        items: [
          {
            name: 'Python Data Stack',
            level: 'Intermediate',
            tierIndex: 3,
            focus: 'Data cleaning, EDA, statistical summaries, plotting, and baseline ML',
            tags: ['Pandas', 'NumPy', 'Matplotlib', 'scikit-learn'],
          },
        ],
      },
      {
        category: 'BI & Spreadsheet Reporting',
        items: [
          {
            name: 'Power BI',
            level: 'Intermediate',
            tierIndex: 3,
            focus: 'Data modeling, interactive report views, and KPI dashboards',
            tags: ['Data Modeling', 'Interactive Dashboards', 'DAX Basics'],
          },
          {
            name: 'Excel',
            level: 'Intermediate',
            tierIndex: 3,
            focus: 'Pivot tables, lookups, formula workflows, and structured summaries',
            tags: ['Pivot Tables', 'Lookups', 'Data Cleaning'],
          },
          {
            name: 'Tableau',
            level: 'Intermediate',
            tierIndex: 3,
            focus: 'Comparative charts, regional breakdowns, and visual storytelling',
            tags: ['Visual Analytics', 'Dashboards', 'Calculated Fields'],
          },
        ],
      },
    ],
    secondaryLabel: 'General Technical Experience (Supporting Background)',
    secondary: [
      {
        category: 'Web & Databases',
        items: ['MongoDB', 'MERN Full-Stack Web Development', 'React'],
        note: 'General technical experience',
      },
      {
        category: 'Academic Programming',
        items: ['Java', 'C', 'C++'],
        note: 'Academic coursework',
      },
    ],
  },

  projects: [
    {
      id: 'retail-sales-intelligence',
      sceneCode: '04 // CASE STUDY 01',
      status: 'Core Analysis Completed · Links Pending',
      statusType: 'completed',
      title: 'Retail Sales Intelligence & Demand Forecasting',
      subtitle: 'Inventory clarity, margin protection, and seasonal demand analysis.',
      tools: ['MySQL', 'Python', 'Pandas', 'Power BI', 'scikit-learn'],
      datasetSource: 'Retail sales & SKU transaction dataset (source link pending — update in portfolioData.js)',
      problem:
        'What are we selling, why are we selling it, what will we sell next, and how much inventory should we maintain?',
      approach: [
        { step: '01', label: 'Data Cleaning', desc: 'Standardized SKU records, pricing, and transaction timestamps.' },
        { step: '02', label: 'SQL Analysis', desc: 'Evaluated category revenue, discount bands, and profit margins.' },
        { step: '03', label: 'Forecasting Model', desc: 'Applied scikit-learn baseline to examine seasonal demand patterns.' },
        { step: '04', label: 'Power BI Dashboard', desc: 'Structured executive views for inventory and margin tracking.' },
      ],
      findingsHeading: 'Observed Key Insights',
      insights: [
        {
          tag: 'Sales Trends',
          text: 'Sales increase significantly during festive seasons.',
        },
        {
          tag: 'Product Performance',
          text: 'A small percentage of products contribute most of the revenue.',
        },
        {
          tag: 'Discount Analysis',
          text: 'Excessive discounts can increase sales volume but reduce profit margins.',
        },
        {
          tag: 'Profitability',
          text: 'High-revenue products are not necessarily the most profitable.',
        },
      ],
      screenshots: [], // Add image paths like './screenshots/retail-1.png' when available
      links: {
        // Replace '#' with your actual GitHub repository and live dashboard / screenshot URLs
        github: '#',
        githubLabel: 'GitHub Repository (Pending)',
        dashboard: '#',
        dashboardLabel: 'Dashboard / Screenshots (Pending)',
      },
      previewChart: {
        badge: 'Illustrative Structure Preview (Not Actual Dataset Output)',
        disclaimer:
          'Conceptual Chart.js wireframe illustrating the metrics analyzed in this case study. Add real dashboard screenshots or exported CSV aggregates to display live project numbers.',
        charts: [
          {
            id: 'demand',
            tabLabel: 'Seasonal Trend (Mockup)',
            type: 'line',
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
              {
                label: 'Sample Sales Pattern',
                data: [48, 44, 52, 55, 58, 54, 60, 66, 78, 118, 132, 92],
                borderColor: '#f3efe6',
                backgroundColor: 'rgba(243, 239, 230, 0.08)',
                tension: 0.35,
                fill: true,
                pointRadius: 3,
                pointBackgroundColor: '#f3efe6',
              },
              {
                label: 'Sample Forecast Line',
                data: [46, 47, 50, 54, 57, 56, 61, 68, 80, 114, 126, 95],
                borderColor: '#c81018',
                borderDash: [6, 4],
                backgroundColor: 'transparent',
                tension: 0.35,
                pointRadius: 3,
                pointBackgroundColor: '#c81018',
              },
            ],
          },
          {
            id: 'discount',
            tabLabel: 'Discount vs. Margin (Mockup)',
            type: 'bar',
            labels: ['0% Disc', '5–10%', '11–20%', '21–30%', '30%+ Disc'],
            datasets: [
              {
                label: 'Sample Volume Index',
                data: [42, 61, 78, 92, 105],
                backgroundColor: 'rgba(243, 239, 230, 0.85)',
                borderColor: '#f3efe6',
                borderWidth: 1,
              },
              {
                label: 'Sample Margin (%)',
                data: [34, 29, 22, 12, 4],
                backgroundColor: 'rgba(200, 16, 24, 0.9)',
                borderColor: '#c81018',
                borderWidth: 1,
              },
            ],
          },
        ],
      },
    },
    {
      id: 'ev-mobility-analytics',
      sceneCode: '05 // CASE STUDY 02',
      status: 'In Development',
      statusType: 'in-development',
      title: 'EV Mobility Analytics Dashboard',
      subtitle: 'Centralizing EV adoption trends, manufacturer share, and charging infrastructure readiness.',
      tools: ['Power BI', 'Python', 'Pandas', 'NumPy', 'MySQL'],
      datasetSource: 'Public EV registration, vehicle specification, and charging station datasets (source links pending)',
      problem:
        'The rapid growth of electric vehicles (EVs) has created challenges in understanding adoption patterns, market trends, manufacturer performance, and charging infrastructure availability without centralized analysis.',
      approach: [
        { step: '01', label: 'Data Collection', desc: 'Combine EV registration, OEM, specification, and charger datasets.' },
        { step: '02', label: 'Python & SQL EDA', desc: 'Clean tables and explore growth patterns with Pandas, NumPy, and MySQL.' },
        { step: '03', label: 'Power BI Dashboard', desc: 'Visualize adoption, regional distribution, market share, and charger density.' },
        { step: 'PLANNED', label: 'Adoption Forecasting', desc: 'Optional predictive modeling to estimate future EV uptake trends.' },
      ],
      findingsHeading: 'Project Scope & Target Insights',
      insightsList: [
        {
          tag: 'OEM & Categories',
          text: 'Designed to identify leading EV manufacturers and top-adopted vehicle categories.',
        },
        {
          tag: 'High-Growth States',
          text: 'Maps high-growth states and regional adoption trajectories over time.',
        },
        {
          tag: 'Infrastructure Gaps',
          text: 'Compares registered EV volume against charging station availability by region.',
        },
        {
          tag: 'Decision Support',
          text: 'Supports infrastructure planners and policymakers in locating underserved corridors.',
        },
      ],
      screenshots: [], // Add image paths like './screenshots/ev-1.png' when available
      links: {
        // Replace '#' with your actual GitHub repository and live dashboard / screenshot URLs
        github: '#',
        githubLabel: 'GitHub Repository (Pending)',
        dashboard: '#',
        dashboardLabel: 'Dashboard / Screenshots (Pending)',
      },
      previewChart: {
        badge: 'Illustrative Structure Preview (In Development)',
        disclaimer:
          'Conceptual Chart.js wireframe showing the planned regional comparison layout. No fabricated dataset results are claimed while this dashboard is in development.',
        charts: [
          {
            id: 'adoption',
            tabLabel: 'EV vs. Chargers (Mockup)',
            type: 'bar',
            labels: ['Region A', 'Region B', 'Region C', 'Region D', 'Region E'],
            datasets: [
              {
                label: 'Sample EV Density',
                data: [94, 82, 71, 56, 44],
                backgroundColor: 'rgba(243, 239, 230, 0.85)',
                borderColor: '#f3efe6',
                borderWidth: 1,
              },
              {
                label: 'Sample Charger Readiness',
                data: [78, 49, 58, 30, 22],
                backgroundColor: 'rgba(200, 16, 24, 0.9)',
                borderColor: '#c81018',
                borderWidth: 1,
              },
            ],
          },
          {
            id: 'trend',
            tabLabel: 'Adoption Curve (Mockup)',
            type: 'line',
            labels: ['Period 1', 'Period 2', 'Period 3', 'Period 4', 'Period 5'],
            datasets: [
              {
                label: 'Sample 2W EV Share',
                data: [18, 32, 58, 88, 124],
                borderColor: '#c81018',
                backgroundColor: 'rgba(200, 16, 24, 0.14)',
                tension: 0.35,
                fill: true,
                pointRadius: 3,
                pointBackgroundColor: '#c81018',
              },
              {
                label: 'Sample 4W EV Share',
                data: [10, 19, 34, 52, 74],
                borderColor: '#f3efe6',
                backgroundColor: 'rgba(243, 239, 230, 0.06)',
                tension: 0.35,
                fill: true,
                pointRadius: 3,
                pointBackgroundColor: '#f3efe6',
              },
            ],
          },
        ],
      },
    },
  ],

  contact: {
    sceneCode: '06 // CONNECT',
    headline: "Let's turn data into decisions.",
    subtext:
      'Open to Entry-Level Data Analyst roles, internships, and analytics projects in Pune or remote.',
    email: 'aniketb1407@gmail.com',
    showPhone: true, // Set to false to hide your phone number publicly
    phone: '9403228740',
    linkedin: 'https://www.linkedin.com/in/aniket-bhondve-695200338',
    linkedinDisplay: 'linkedin.com/in/aniket-bhondve-695200338',
    github: 'https://github.com/Aniket-098',
    githubDisplay: 'github.com/Aniket-098',
  },
};
