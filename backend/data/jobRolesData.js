const roleGroups = [
  {
    category: 'Technology',
    roles: [
      ['Frontend Developer', ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'REST APIs', 'Git'], ['Next.js', 'GraphQL', 'Testing Library', 'Accessibility', 'Vite']],
      ['Backend Developer', ['Node.js', 'Express', 'REST APIs', 'SQL', 'MongoDB', 'Authentication', 'Git'], ['Docker', 'AWS', 'Redis', 'Testing', 'GraphQL']],
      ['Full Stack Developer', ['JavaScript', 'React', 'Node.js', 'REST APIs', 'SQL', 'Git'], ['TypeScript', 'Docker', 'AWS', 'Testing', 'GraphQL']],
      ['Mobile App Developer', ['Kotlin', 'Swift', 'React Native', 'REST APIs', 'Git'], ['Flutter', 'Firebase', 'App Store deployment', 'Accessibility']],
      ['DevOps Engineer', ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Terraform'], ['Python', 'Monitoring', 'Networking', 'GitOps']],
      ['QA Automation Engineer', ['Test Automation', 'Selenium', 'JavaScript', 'API Testing', 'Git'], ['Playwright', 'Cypress', 'Jest', 'CI/CD']],
      ['Cloud Solutions Architect', ['AWS', 'Cloud Architecture', 'Networking', 'Security', 'Terraform'], ['Azure', 'Kubernetes', 'Cost Optimization', 'Disaster Recovery']],
      ['UX Engineer', ['JavaScript', 'HTML', 'CSS', 'Accessibility', 'Figma'], ['React', 'Design Systems', 'Prototyping', 'Testing Library']],
      ['Systems Administrator', ['Linux', 'Networking', 'Windows Server', 'PowerShell', 'Security'], ['AWS', 'Active Directory', 'Monitoring', 'Automation']],
      ['Software Engineering Manager', ['Technical Leadership', 'Agile', 'Architecture', 'Mentoring', 'Delivery Management'], ['Hiring', 'Cloud Architecture', 'Budgeting', 'Product Strategy']],
    ],
  },
  {
    category: 'Marketing',
    roles: [
      ['Digital Marketing Manager', ['SEO', 'Google Analytics', 'Content Strategy', 'Paid Search', 'Social Media', 'Email Marketing', 'Campaign Analytics'], ['Google Ads', 'Marketing Automation', 'A/B Testing', 'Copywriting']],
      ['Content Marketing Specialist', ['Content Strategy', 'Copywriting', 'SEO', 'Editorial Planning', 'Analytics', 'Social Media'], ['Email Marketing', 'WordPress', 'A/B Testing', 'Marketing Automation']],
      ['SEO Specialist', ['SEO', 'Keyword Research', 'Technical SEO', 'Google Search Console', 'Analytics'], ['Content Strategy', 'Schema Markup', 'Link Building', 'Python']],
      ['Social Media Manager', ['Social Media', 'Content Strategy', 'Copywriting', 'Community Management', 'Analytics'], ['Paid Social', 'Video Editing', 'Influencer Marketing', 'A/B Testing']],
      ['Performance Marketing Manager', ['Paid Search', 'Paid Social', 'Google Ads', 'Campaign Analytics', 'A/B Testing'], ['Marketing Automation', 'Attribution', 'SQL', 'Landing Page Optimization']],
      ['Email Marketing Specialist', ['Email Marketing', 'Copywriting', 'Segmentation', 'Marketing Automation', 'Analytics'], ['HTML', 'A/B Testing', 'CRM', 'Deliverability']],
      ['Product Marketing Manager', ['Product Marketing', 'Positioning', 'Market Research', 'Go-to-Market Strategy', 'Messaging'], ['Competitive Analysis', 'Sales Enablement', 'Analytics', 'Product Strategy']],
      ['Marketing Analyst', ['Google Analytics', 'SQL', 'Excel', 'Campaign Analytics', 'Data Visualization'], ['Python', 'Tableau', 'Attribution', 'A/B Testing']],
      ['Brand Manager', ['Brand Strategy', 'Market Research', 'Campaign Management', 'Copywriting', 'Analytics'], ['Design Systems', 'Public Relations', 'Budgeting', 'Social Media']],
      ['Growth Marketing Manager', ['Growth Marketing', 'A/B Testing', 'Analytics', 'Paid Search', 'Lifecycle Marketing'], ['SQL', 'Python', 'Product Analytics', 'Marketing Automation']],
    ],
  },
  {
    category: 'Data Science',
    roles: [
      ['Data Analyst', ['SQL', 'Excel', 'Python', 'Data Visualization', 'Statistics', 'Data Cleaning', 'Tableau'], ['Power BI', 'Pandas', 'ETL', 'A/B Testing', 'Communication']],
      ['Data Scientist', ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Pandas', 'Data Visualization'], ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Deep Learning', 'Experiment Design']],
      ['Machine Learning Engineer', ['Python', 'Machine Learning', 'TensorFlow', 'PyTorch', 'Model Deployment', 'SQL'], ['MLOps', 'Kubernetes', 'Feature Engineering', 'Cloud Computing']],
      ['Data Engineer', ['Python', 'SQL', 'ETL', 'Data Modeling', 'Airflow', 'Cloud Computing'], ['Spark', 'Kafka', 'dbt', 'Data Governance']],
      ['Business Intelligence Analyst', ['SQL', 'Tableau', 'Power BI', 'Data Modeling', 'Excel'], ['Looker', 'DAX', 'Data Warehousing', 'Python']],
      ['Analytics Engineer', ['SQL', 'dbt', 'Data Modeling', 'Data Warehousing', 'Git'], ['Python', 'Airflow', 'Looker', 'Data Governance']],
      ['Statistician', ['Statistics', 'R', 'Experimental Design', 'Probability', 'Data Analysis'], ['Python', 'SAS', 'Bayesian Analysis', 'Survey Design']],
      ['AI Research Scientist', ['Machine Learning', 'Python', 'Deep Learning', 'Statistics', 'Research Methods'], ['PyTorch', 'Natural Language Processing', 'Computer Vision', 'Scientific Writing']],
      ['Data Architect', ['Data Architecture', 'SQL', 'Cloud Computing', 'Data Modeling', 'Data Governance'], ['AWS', 'Azure', 'Spark', 'Security']],
      ['Data Quality Analyst', ['SQL', 'Data Quality', 'Data Cleaning', 'Excel', 'Data Governance'], ['Python', 'ETL', 'dbt', 'Data Visualization']],
    ],
  },
  {
    category: 'Design & UX',
    roles: [
      ['Product Designer', ['Figma', 'Prototyping', 'User Research', 'Usability Testing', 'Accessibility', 'Design Systems'], ['Interaction Design', 'Visual Design', 'HTML', 'CSS']],
      ['UX Designer', ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Information Architecture'], ['Figma', 'Accessibility', 'Interaction Design', 'Analytics']],
      ['UI Designer', ['Figma', 'Visual Design', 'Typography', 'Color Theory', 'Design Systems'], ['Prototyping', 'Accessibility', 'CSS', 'Motion Design']],
      ['UX Researcher', ['User Research', 'Usability Testing', 'Research Methods', 'Interviewing', 'Data Analysis'], ['Survey Design', 'Statistics', 'Accessibility', 'Product Analytics']],
      ['Visual Designer', ['Visual Design', 'Typography', 'Figma', 'Color Theory', 'Brand Strategy'], ['Illustration', 'Motion Design', 'Design Systems', 'Photo Editing']],
      ['Interaction Designer', ['Interaction Design', 'Prototyping', 'Figma', 'User Research', 'Accessibility'], ['Motion Design', 'Usability Testing', 'Design Systems', 'HTML']],
      ['Motion Designer', ['Motion Design', 'After Effects', 'Animation', 'Storyboarding', 'Visual Design'], ['Cinema 4D', 'Video Editing', 'Figma', 'Illustration']],
      ['Graphic Designer', ['Visual Design', 'Typography', 'Adobe Illustrator', 'Adobe Photoshop', 'Brand Strategy'], ['InDesign', 'Motion Design', 'Art Direction', 'Figma']],
      ['Design Systems Designer', ['Design Systems', 'Figma', 'Accessibility', 'Interaction Design', 'Documentation'], ['React', 'CSS', 'Component Libraries', 'Visual Design']],
      ['Content Designer', ['Content Design', 'UX Writing', 'User Research', 'Content Strategy', 'Accessibility'], ['Information Architecture', 'Figma', 'Content Testing', 'Analytics']],
    ],
  },
  {
    category: 'Product & Project Management',
    roles: [
      ['Product Manager', ['Product Strategy', 'Roadmapping', 'User Research', 'Analytics', 'Prioritization', 'Stakeholder Management'], ['SQL', 'Agile', 'Experiment Design', 'Financial Modeling']],
      ['Project Manager', ['Project Planning', 'Risk Management', 'Budgeting', 'Stakeholder Management', 'Agile'], ['Scrum', 'Jira', 'Change Management', 'Resource Planning']],
      ['Program Manager', ['Program Management', 'Project Planning', 'Risk Management', 'Executive Communication', 'Budgeting'], ['Agile', 'Change Management', 'Data Analysis', 'Vendor Management']],
      ['Business Analyst', ['Requirements Analysis', 'SQL', 'Process Improvement', 'Stakeholder Management', 'Data Analysis'], ['BPMN', 'Power BI', 'Agile', 'UAT']],
      ['Operations Manager', ['Operations Management', 'Process Improvement', 'Budgeting', 'Team Leadership', 'Data Analysis'], ['Lean Six Sigma', 'Supply Chain', 'Forecasting', 'Change Management']],
      ['Management Consultant', ['Strategic Planning', 'Data Analysis', 'Financial Modeling', 'Presentation Skills', 'Problem Solving'], ['Market Research', 'Change Management', 'Excel', 'Project Management']],
      ['Strategy Consultant', ['Strategic Planning', 'Market Research', 'Financial Modeling', 'Data Analysis', 'Executive Communication'], ['Competitive Analysis', 'SQL', 'Scenario Planning', 'Change Management']],
      ['Product Owner', ['Product Backlog', 'Agile', 'Scrum', 'Requirements Analysis', 'Prioritization'], ['User Stories', 'Jira', 'Product Analytics', 'Stakeholder Management']],
      ['Business Operations Analyst', ['Process Improvement', 'SQL', 'Excel', 'Data Visualization', 'Operations Management'], ['Python', 'Forecasting', 'Project Planning', 'Power BI']],
      ['Change Manager', ['Change Management', 'Stakeholder Management', 'Communication', 'Training', 'Program Management'], ['Organizational Design', 'Data Analysis', 'Project Planning', 'Coaching']],
    ],
  },
  {
    category: 'Finance & Accounting',
    roles: [
      ['Financial Analyst', ['Financial Modeling', 'Excel', 'Forecasting', 'Financial Reporting', 'Variance Analysis'], ['SQL', 'Power BI', 'Budgeting', 'Python']],
      ['Accountant', ['Accounting', 'GAAP', 'Reconciliation', 'Financial Reporting', 'Excel'], ['Tax', 'QuickBooks', 'Audit', 'ERP']],
      ['Auditor', ['Audit', 'Risk Assessment', 'GAAP', 'Internal Controls', 'Data Analysis'], ['SOX', 'SQL', 'Compliance', 'Forensic Accounting']],
      ['Tax Specialist', ['Tax', 'Tax Preparation', 'Tax Compliance', 'Accounting', 'Excel'], ['Tax Research', 'QuickBooks', 'Financial Reporting', 'Client Advisory']],
      ['FP&A Manager', ['Financial Planning', 'Forecasting', 'Budgeting', 'Financial Modeling', 'Variance Analysis'], ['SQL', 'Power BI', 'Scenario Planning', 'Leadership']],
      ['Investment Analyst', ['Investment Analysis', 'Financial Modeling', 'Valuation', 'Excel', 'Portfolio Management'], ['Python', 'Risk Assessment', 'Equity Research', 'Bloomberg Terminal']],
      ['Risk Analyst', ['Risk Assessment', 'Financial Modeling', 'Statistics', 'SQL', 'Regulatory Compliance'], ['Python', 'Credit Risk', 'Power BI', 'Stress Testing']],
      ['Bookkeeper', ['Bookkeeping', 'Reconciliation', 'Accounts Payable', 'Accounts Receivable', 'QuickBooks'], ['Payroll', 'Excel', 'Tax Preparation', 'Xero']],
      ['Financial Controller', ['Financial Reporting', 'GAAP', 'Internal Controls', 'Budgeting', 'Leadership'], ['ERP', 'Audit', 'Tax', 'Forecasting']],
      ['Finance Manager', ['Financial Planning', 'Budgeting', 'Forecasting', 'Financial Reporting', 'Leadership'], ['Financial Modeling', 'ERP', 'Risk Assessment', 'Strategic Planning']],
    ],
  },
  {
    category: 'Sales & Customer Success',
    roles: [
      ['Sales Development Representative', ['Prospecting', 'Lead Generation', 'CRM', 'Communication', 'Qualification'], ['Salesforce', 'Cold Calling', 'Email Marketing', 'Pipeline Management']],
      ['Account Executive', ['Salesforce', 'Negotiation', 'Pipeline Management', 'Presentation Skills', 'Closing'], ['Prospecting', 'Account Management', 'Forecasting', 'SaaS']],
      ['Sales Manager', ['Sales Leadership', 'Forecasting', 'Pipeline Management', 'Coaching', 'CRM'], ['Salesforce', 'Territory Planning', 'Negotiation', 'Data Analysis']],
      ['Customer Success Manager', ['Customer Success', 'Account Management', 'Communication', 'Customer Retention', 'CRM'], ['Data Analysis', 'Onboarding', 'Renewals', 'SaaS']],
      ['Customer Support Specialist', ['Customer Support', 'Communication', 'Troubleshooting', 'CRM', 'Conflict Resolution'], ['Zendesk', 'Technical Support', 'Knowledge Base', 'Customer Success']],
      ['Key Account Manager', ['Account Management', 'Negotiation', 'Customer Retention', 'CRM', 'Strategic Planning'], ['Salesforce', 'Forecasting', 'Presentation Skills', 'Data Analysis']],
      ['Solutions Engineer', ['Technical Sales', 'REST APIs', 'Product Demonstration', 'Solution Architecture', 'Communication'], ['Cloud Computing', 'SQL', 'Discovery', 'Salesforce']],
      ['Sales Operations Analyst', ['Salesforce', 'SQL', 'Excel', 'Pipeline Management', 'Forecasting'], ['Tableau', 'Data Analysis', 'CRM Administration', 'Process Improvement']],
      ['Renewals Manager', ['Renewals', 'Customer Retention', 'Negotiation', 'CRM', 'Forecasting'], ['Customer Success', 'Salesforce', 'Account Management', 'Data Analysis']],
      ['Business Development Manager', ['Business Development', 'Lead Generation', 'Negotiation', 'Strategic Partnerships', 'CRM'], ['Market Research', 'Salesforce', 'Presentation Skills', 'Forecasting']],
    ],
  },
  {
    category: 'Human Resources & Recruiting',
    roles: [
      ['HR Generalist', ['Human Resources', 'Employee Relations', 'HRIS', 'Onboarding', 'Employment Law'], ['Benefits Administration', 'Payroll', 'Recruiting', 'Performance Management']],
      ['Recruiter', ['Recruiting', 'Talent Acquisition', 'Interviewing', 'Candidate Sourcing', 'ATS'], ['LinkedIn Recruiter', 'Employer Branding', 'HRIS', 'Data Analysis']],
      ['Talent Acquisition Manager', ['Talent Acquisition', 'Recruiting', 'Workforce Planning', 'Employer Branding', 'Leadership'], ['ATS', 'People Analytics', 'Interviewing', 'Project Management']],
      ['HR Business Partner', ['Employee Relations', 'Workforce Planning', 'Performance Management', 'Employment Law', 'Coaching'], ['People Analytics', 'Change Management', 'HRIS', 'Organizational Design']],
      ['Learning and Development Specialist', ['Learning and Development', 'Instructional Design', 'Training', 'Learning Management Systems', 'Facilitation'], ['E-learning', 'Needs Assessment', 'Content Development', 'Analytics']],
      ['Compensation and Benefits Analyst', ['Compensation', 'Benefits Administration', 'Excel', 'Data Analysis', 'Employment Law'], ['HRIS', 'Salary Survey', 'Statistics', 'Payroll']],
      ['People Analytics Analyst', ['People Analytics', 'SQL', 'Excel', 'Data Visualization', 'Statistics'], ['Python', 'Power BI', 'HRIS', 'Workforce Planning']],
      ['HR Operations Specialist', ['HR Operations', 'HRIS', 'Employee Records', 'Process Improvement', 'Employment Law'], ['Payroll', 'Benefits Administration', 'Data Analysis', 'Project Management']],
      ['Employer Branding Specialist', ['Employer Branding', 'Content Strategy', 'Social Media', 'Recruiting', 'Analytics'], ['Copywriting', 'Video Editing', 'Candidate Sourcing', 'Campaign Analytics']],
      ['Onboarding Specialist', ['Onboarding', 'Training', 'HRIS', 'Communication', 'Process Improvement'], ['Learning Management Systems', 'Employee Experience', 'Employment Law', 'Project Management']],
    ],
  },
  {
    category: 'Cybersecurity & IT',
    roles: [
      ['Cybersecurity Analyst', ['Security Information and Event Management', 'Incident Response', 'Vulnerability Assessment', 'Network Security', 'Risk Assessment'], ['SIEM', 'Linux', 'Penetration Testing', 'Compliance']],
      ['Security Engineer', ['Network Security', 'Cloud Security', 'Identity and Access Management', 'Python', 'Security Architecture'], ['AWS', 'Kubernetes', 'SIEM', 'Infrastructure as Code']],
      ['SOC Analyst', ['SIEM', 'Incident Response', 'Threat Hunting', 'Network Security', 'Log Analysis'], ['Splunk', 'Python', 'Malware Analysis', 'Cloud Security']],
      ['Penetration Tester', ['Penetration Testing', 'Web Security', 'Network Security', 'Linux', 'Python'], ['OWASP', 'Burp Suite', 'Threat Modeling', 'Cloud Security']],
      ['Cloud Security Engineer', ['Cloud Security', 'AWS', 'Identity and Access Management', 'Security Architecture', 'Terraform'], ['Azure', 'Kubernetes', 'Compliance', 'Incident Response']],
      ['Network Engineer', ['Networking', 'TCP/IP', 'Routing', 'Switching', 'Network Security'], ['Cisco', 'Linux', 'Cloud Networking', 'Automation']],
      ['Systems Administrator', ['Linux', 'Windows Server', 'Networking', 'PowerShell', 'System Monitoring'], ['Active Directory', 'AWS', 'Backup and Recovery', 'Automation']],
      ['IT Support Specialist', ['Technical Support', 'Troubleshooting', 'Windows', 'Networking', 'Customer Support'], ['Active Directory', 'Linux', 'ITIL', 'PowerShell']],
      ['Security Architect', ['Security Architecture', 'Threat Modeling', 'Cloud Security', 'Risk Assessment', 'Identity and Access Management'], ['Zero Trust', 'Compliance', 'Network Security', 'Incident Response']],
      ['Incident Response Analyst', ['Incident Response', 'Digital Forensics', 'SIEM', 'Threat Hunting', 'Malware Analysis'], ['Python', 'Cloud Security', 'Risk Assessment', 'Communication']],
    ],
  },
  {
    category: 'Healthcare & Life Sciences',
    roles: [
      ['Registered Nurse', ['Patient Care', 'Clinical Assessment', 'Medication Administration', 'Electronic Health Records', 'Patient Safety'], ['Critical Care', 'BLS', 'Care Coordination', 'Patient Education']],
      ['Clinical Research Coordinator', ['Clinical Research', 'Good Clinical Practice', 'Clinical Trials', 'Data Collection', 'Regulatory Compliance'], ['Informed Consent', 'EDC Systems', 'Medical Terminology', 'Project Management']],
      ['Health Data Analyst', ['SQL', 'Healthcare Analytics', 'Data Visualization', 'Statistics', 'Electronic Health Records'], ['Python', 'HIPAA', 'Power BI', 'Clinical Data']],
      ['Medical Laboratory Scientist', ['Laboratory Techniques', 'Clinical Chemistry', 'Hematology', 'Quality Control', 'Laboratory Safety'], ['Microbiology', 'Molecular Diagnostics', 'LIS', 'Regulatory Compliance']],
      ['Healthcare Administrator', ['Healthcare Administration', 'Healthcare Operations', 'Budgeting', 'Regulatory Compliance', 'Leadership'], ['Healthcare Analytics', 'Electronic Health Records', 'Quality Improvement', 'Patient Safety']],
      ['Pharmacist', ['Pharmacology', 'Medication Therapy Management', 'Patient Counseling', 'Drug Safety', 'Clinical Assessment'], ['Clinical Research', 'Immunization', 'Healthcare Analytics', 'Regulatory Compliance']],
      ['Public Health Analyst', ['Public Health', 'Epidemiology', 'Statistics', 'Data Analysis', 'Program Evaluation'], ['R', 'Python', 'Health Policy', 'GIS']],
      ['Clinical Data Manager', ['Clinical Data Management', 'Clinical Trials', 'EDC Systems', 'Data Quality', 'Regulatory Compliance'], ['SQL', 'SAS', 'Good Clinical Practice', 'Statistics']],
      ['Medical Coder', ['Medical Coding', 'ICD-10', 'CPT', 'Medical Terminology', 'HIPAA'], ['Auditing', 'Billing', 'Electronic Health Records', 'Compliance']],
      ['Biomedical Engineer', ['Biomedical Engineering', 'Medical Devices', 'Design Controls', 'Quality Management', 'Regulatory Compliance'], ['CAD', 'Signal Processing', 'Clinical Research', 'Python']],
    ],
  },
  {
    category: 'Education & Training',
    roles: [
      ['Curriculum Developer', ['Curriculum Development', 'Instructional Design', 'Learning Objectives', 'Assessment Design', 'Content Development'], ['Accessibility', 'Learning Analytics', 'Standards Alignment', 'Project Management']],
      ['Instructional Designer', ['Instructional Design', 'Articulate Storyline', 'Learning Management Systems', 'Adult Learning', 'Assessment Design'], ['E-learning', 'Accessibility', 'Multimedia Production', 'Learning Analytics']],
      ['K-12 Teacher', ['Lesson Planning', 'Classroom Management', 'Assessment', 'Differentiated Instruction', 'Student Engagement'], ['Educational Technology', 'Special Education', 'Curriculum Development', 'Parent Communication']],
      ['Learning Experience Designer', ['Learning Experience Design', 'Instructional Design', 'User Research', 'Prototyping', 'Learning Analytics'], ['Figma', 'Accessibility', 'E-learning', 'Content Strategy']],
      ['Corporate Trainer', ['Training', 'Facilitation', 'Needs Assessment', 'Adult Learning', 'Communication'], ['Instructional Design', 'Learning Management Systems', 'Coaching', 'Evaluation']],
      ['E-learning Developer', ['E-learning', 'Articulate Storyline', 'HTML', 'CSS', 'Learning Management Systems'], ['JavaScript', 'Accessibility', 'Video Editing', 'Instructional Design']],
      ['Education Program Manager', ['Program Management', 'Education Administration', 'Budgeting', 'Stakeholder Management', 'Program Evaluation'], ['Data Analysis', 'Grant Writing', 'Curriculum Development', 'Leadership']],
      ['Academic Advisor', ['Academic Advising', 'Student Support', 'Communication', 'Career Counseling', 'Case Management'], ['Student Information Systems', 'Program Evaluation', 'Conflict Resolution', 'Data Analysis']],
      ['Instructional Technologist', ['Educational Technology', 'Learning Management Systems', 'Instructional Design', 'Technical Support', 'Faculty Training'], ['Accessibility', 'E-learning', 'HTML', 'Data Analysis']],
      ['Learning Analyst', ['Learning Analytics', 'SQL', 'Data Visualization', 'Statistics', 'Learning Management Systems'], ['Python', 'Program Evaluation', 'Excel', 'Instructional Design']],
    ],
  },
]

const courseLibrary = {
  react: { courseName: 'React - The Complete Guide', platform: 'Udemy', platformRank: 1, rating: 4.8, url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/' },
  javascript: { courseName: 'The Complete JavaScript Course', platform: 'Udemy', platformRank: 1, rating: 4.7, url: 'https://www.udemy.com/course/the-complete-javascript-course/' },
  typescript: { courseName: 'Programming with TypeScript', platform: 'Coursera', platformRank: 1, rating: 4.7, url: 'https://www.coursera.org/learn/typescript' },
  'node.js': { courseName: 'The Complete Node.js Developer Course', platform: 'Udemy', platformRank: 1, rating: 4.7, url: 'https://www.udemy.com/course/the-complete-nodejs-developer-course-2/' },
  sql: { courseName: 'The Complete SQL Bootcamp', platform: 'Udemy', platformRank: 1, rating: 4.7, url: 'https://www.udemy.com/course/the-complete-sql-bootcamp/' },
  python: { courseName: 'Python for Everybody Specialization', platform: 'Coursera', platformRank: 1, rating: 4.8, url: 'https://www.coursera.org/specializations/python' },
  'machine learning': { courseName: 'Machine Learning Specialization', platform: 'Coursera', platformRank: 1, rating: 4.9, url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
  seo: { courseName: 'Search Engine Optimization Specialization', platform: 'Coursera', platformRank: 1, rating: 4.7, url: 'https://www.coursera.org/specializations/seo' },
  figma: { courseName: 'Figma UI UX Design Essentials', platform: 'Udemy', platformRank: 1, rating: 4.7, url: 'https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/' },
  'user research': { courseName: 'UX Research at Scale', platform: 'Interaction Design Foundation', platformRank: 1, rating: 4.7, url: 'https://www.interaction-design.org/courses' },
  'project planning': { courseName: 'Google Project Management Certificate', platform: 'Coursera', platformRank: 1, rating: 4.8, url: 'https://www.coursera.org/professional-certificates/google-project-management' },
  'financial modeling': { courseName: 'Financial Modeling Foundations', platform: 'LinkedIn Learning', platformRank: 1, rating: 4.6, url: 'https://www.linkedin.com/learning/' },
  salesforce: { courseName: 'Salesforce Trailhead Learning Paths', platform: 'Salesforce Trailhead', platformRank: 1, rating: 4.8, url: 'https://trailhead.salesforce.com/' },
  recruiting: { courseName: 'Talent Acquisition Certification', platform: 'AIHR', platformRank: 1, rating: 4.6, url: 'https://www.aihr.com/courses/' },
  'incident response': { courseName: 'Incident Response Learning Path', platform: 'Microsoft Learn', platformRank: 1, rating: 4.6, url: 'https://learn.microsoft.com/training/' },
  'patient care': { courseName: 'Patient Care and Safety Learning', platform: 'Coursera', platformRank: 1, rating: 4.6, url: 'https://www.coursera.org/search?query=patient%20care' },
  'instructional design': { courseName: 'Instructional Design Foundations', platform: 'Coursera', platformRank: 1, rating: 4.7, url: 'https://www.coursera.org/search?query=instructional%20design' },
}

function slug(value) {
  return value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function courseForSkill(skill) {
  const course = courseLibrary[skill.toLowerCase()]
  if (course) return { skill, ...course }
  return {
    skill,
    courseName: `Browse ${skill} courses`,
    platform: 'Coursera search',
    platformRank: 9,
    rating: null,
    url: `https://www.coursera.org/search?query=${encodeURIComponent(skill)}`,
  }
}

const jobRoles = roleGroups.flatMap(({ category, roles }) => {
  const categoryId = slug(category)
  return roles.map(([title, requiredSkills, preferredSkills]) => ({
    roleId: `${categoryId}-${slug(title)}`,
    category,
    title,
    requiredSkills,
    preferredSkills,
    courseRecommendations: [...new Set([...requiredSkills, ...preferredSkills])].map(courseForSkill),
  }))
})

export function getAllCategories() {
  return [...new Set(jobRoles.map((role) => role.category))].sort((a, b) => a.localeCompare(b))
}

export function getRolesByCategory(category) {
  const normalizedCategory = String(category || '').trim().toLowerCase()
  return jobRoles
    .filter((role) => role.category.toLowerCase() === normalizedCategory)
    .map(({ roleId, category: roleCategory, title }) => ({ roleId, category: roleCategory, title }))
}

export function getRoleDetails(roleId) {
  return jobRoles.find((role) => role.roleId === roleId) || null
}

export function getAllRoles() {
  return jobRoles.map((role) => ({ roleId: role.roleId, category: role.category, title: role.title }))
}

export default jobRoles