import Skill from '../models/Skill.js'

const categoryDetails = {
  language: {
    description: 'Programming language used to build software, automate work, and express application logic.',
    resources: [
      { title: 'freeCodeCamp Interactive Lessons', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/', type: 'course', estimatedHours: 6 },
      { title: 'Developer Learning Roadmaps', provider: 'roadmap.sh', url: 'https://roadmap.sh/', type: 'article', estimatedHours: 3 },
    ],
    relatedSkills: ['Git', 'Problem Solving'],
    resumeSnippet: 'Applied {name} to build and maintain software features, improving delivery of user-facing functionality.',
  },
  frontend: {
    description: 'Frontend technology for building accessible, responsive, and interactive web experiences.',
    resources: [
      { title: 'Learn Web Development', provider: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development', type: 'docs', estimatedHours: 8 },
      { title: 'Frontend Developer Roadmap', provider: 'roadmap.sh', url: 'https://roadmap.sh/frontend', type: 'course', estimatedHours: 6 },
    ],
    relatedSkills: ['JavaScript', 'HTML', 'CSS'],
    resumeSnippet: 'Built responsive user interfaces with {name}, improving usability and consistency across screen sizes.',
  },
  backend: {
    description: 'Backend technology for implementing application services, APIs, and server-side behavior.',
    resources: [
      { title: 'Backend Developer Roadmap', provider: 'roadmap.sh', url: 'https://roadmap.sh/backend', type: 'course', estimatedHours: 8 },
      { title: 'freeCodeCamp Interactive Lessons', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/', type: 'course', estimatedHours: 6 },
    ],
    relatedSkills: ['REST API', 'SQL', 'Git'],
    resumeSnippet: 'Implemented {name} in production services to support reliable application features and integrations.',
  },
  database: {
    description: 'Database technology for storing, querying, and managing application data.',
    resources: [
      { title: 'SQLBolt Interactive Lessons', provider: 'SQLBolt', url: 'https://sqlbolt.com/', type: 'practice', estimatedHours: 4 },
      { title: 'Database Developer Roadmap', provider: 'roadmap.sh', url: 'https://roadmap.sh/', type: 'article', estimatedHours: 4 },
    ],
    relatedSkills: ['SQL', 'Backend Development'],
    resumeSnippet: 'Designed and queried data stores using {name} to support reliable, maintainable application workflows.',
  },
  devops: {
    description: 'DevOps practice or platform for automating software delivery and operating reliable services.',
    resources: [
      { title: 'DevOps Roadmap', provider: 'roadmap.sh', url: 'https://roadmap.sh/devops', type: 'course', estimatedHours: 8 },
      { title: 'Microsoft Learn Training', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/training/', type: 'course', estimatedHours: 6 },
    ],
    relatedSkills: ['Linux', 'CI/CD', 'Cloud'],
    resumeSnippet: 'Used {name} to automate deployment workflows and improve the reliability of application releases.',
  },
  cloud: {
    description: 'Cloud platform or operating environment for deploying and scaling modern applications.',
    resources: [
      { title: 'AWS Skill Builder', provider: 'AWS', url: 'https://skillbuilder.aws/', type: 'course', estimatedHours: 6 },
      { title: 'Microsoft Learn Training', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/training/', type: 'course', estimatedHours: 6 },
    ],
    relatedSkills: ['Linux', 'Docker', 'Networking'],
    resumeSnippet: 'Deployed and operated services with {name}, supporting secure and scalable application delivery.',
  },
  data: {
    description: 'Data tool or method used to prepare, analyze, visualize, or model information.',
    resources: [
      { title: 'Kaggle Learn', provider: 'Kaggle', url: 'https://www.kaggle.com/learn', type: 'course', estimatedHours: 5 },
      { title: 'Machine Learning Crash Course', provider: 'Google', url: 'https://developers.google.com/machine-learning/crash-course', type: 'course', estimatedHours: 8 },
    ],
    relatedSkills: ['Python', 'SQL', 'Statistics'],
    resumeSnippet: 'Applied {name} to analyze data and communicate actionable findings to project stakeholders.',
  },
  mobile: {
    description: 'Mobile platform or framework for developing applications on phones and tablets.',
    resources: [
      { title: 'Mobile Development Roadmaps', provider: 'roadmap.sh', url: 'https://roadmap.sh/', type: 'article', estimatedHours: 5 },
      { title: 'freeCodeCamp Interactive Lessons', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/', type: 'course', estimatedHours: 6 },
    ],
    relatedSkills: ['JavaScript', 'API Design', 'Git'],
    resumeSnippet: 'Developed mobile application features with {name}, integrating data and improving the user experience.',
  },
  testing: {
    description: 'Testing tool or practice for detecting regressions and improving software quality.',
    resources: [
      { title: 'QA Engineer Roadmap', provider: 'roadmap.sh', url: 'https://roadmap.sh/qa', type: 'course', estimatedHours: 6 },
      { title: 'freeCodeCamp Interactive Lessons', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/', type: 'course', estimatedHours: 5 },
    ],
    relatedSkills: ['JavaScript', 'CI/CD', 'TDD'],
    resumeSnippet: 'Created {name} tests to catch regressions and increase confidence in application releases.',
  },
  tools: {
    description: 'Software development tool or engineering practice that supports collaboration and delivery.',
    resources: [
      { title: 'Developer Learning Roadmaps', provider: 'roadmap.sh', url: 'https://roadmap.sh/', type: 'article', estimatedHours: 4 },
      { title: 'freeCodeCamp Interactive Lessons', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/', type: 'course', estimatedHours: 5 },
    ],
    relatedSkills: ['Git', 'Communication', 'Problem Solving'],
    resumeSnippet: 'Used {name} to coordinate engineering work and deliver maintainable software with the team.',
  },
  'soft-skill': {
    description: 'Professional capability that supports clear communication, effective teamwork, and dependable delivery.',
    resources: [
      { title: 'Team Playbook', provider: 'Atlassian', url: 'https://www.atlassian.com/team-playbook', type: 'article', estimatedHours: 3 },
      { title: 'Google re:Work Guides', provider: 'Google', url: 'https://rework.withgoogle.com/', type: 'article', estimatedHours: 3 },
    ],
    relatedSkills: ['Teamwork', 'Communication'],
    resumeSnippet: 'Demonstrated {name} by collaborating across teams to resolve issues and deliver project outcomes.',
  },
}

const categories = {
  language: 'JavaScript|TypeScript|Python|Java|C++|C#|Go|Rust|SQL|HTML|CSS|PHP|Ruby|Bash|PowerShell|R',
  frontend: 'React|Vue.js|Angular|Next.js|Tailwind CSS|Redux|Svelte|HTML5|CSS3|Sass|Bootstrap|Material UI|Zustand|TanStack Query|Storybook|Web Accessibility|Web Components|Responsive Design',
  backend: 'Node.js|Express.js|Django|Flask|Spring Boot|REST API|GraphQL|FastAPI|NestJS|ASP.NET Core|.NET|Ruby on Rails|gRPC|WebSockets|Kafka|Microservices|Authentication|API Design',
  database: 'MongoDB|PostgreSQL|MySQL|Redis|Firebase|Elasticsearch|SQLite|DynamoDB|Cassandra|Supabase|Prisma|Mongoose',
  devops: 'Docker|Kubernetes|CI/CD|Jenkins|GitHub Actions|Terraform|Ansible|Nginx|Helm|Prometheus|Grafana|GitLab CI|GitOps',
  cloud: 'AWS|Azure|GCP|Vercel|Render|Serverless|Linux|Cloudflare',
  data: 'Pandas|NumPy|Machine Learning|TensorFlow|PyTorch|Scikit-learn|Power BI|Tableau|Apache Spark|dbt|Airflow|NLP|Computer Vision|Excel',
  mobile: 'React Native|Flutter|Kotlin|Swift|Android Development|iOS Development',
  testing: 'Jest|Cypress|Selenium|Playwright|Unit Testing|Postman|Vitest|Mocha|React Testing Library|API Testing',
  tools: 'Git|GitHub|Jira|Figma|Agile|Scrum|TDD|System Design|JWT|OAuth|Webpack|Vite|npm|Linux CLI|VS Code|YAML|JSON|OpenAPI|Docker Compose|Make',
  'soft-skill': 'Communication|Leadership|Problem Solving|Teamwork|Time Management|Adaptability|Public Speaking',
}

const defaultMetrics = {
  language: { estimatedHours: 20, difficulty: 'intermediate', demandWeight: 8 },
  frontend: { estimatedHours: 16, difficulty: 'intermediate', demandWeight: 8 },
  backend: { estimatedHours: 20, difficulty: 'intermediate', demandWeight: 8 },
  database: { estimatedHours: 14, difficulty: 'intermediate', demandWeight: 7 },
  devops: { estimatedHours: 20, difficulty: 'intermediate', demandWeight: 8 },
  cloud: { estimatedHours: 18, difficulty: 'intermediate', demandWeight: 8 },
  data: { estimatedHours: 20, difficulty: 'intermediate', demandWeight: 8 },
  mobile: { estimatedHours: 20, difficulty: 'intermediate', demandWeight: 7 },
  testing: { estimatedHours: 12, difficulty: 'beginner', demandWeight: 7 },
  tools: { estimatedHours: 8, difficulty: 'beginner', demandWeight: 6 },
  'soft-skill': { estimatedHours: 8, difficulty: 'beginner', demandWeight: 7 },
}

const skillDetails = {
  JavaScript: { aliases: ['js', 'ecmascript', 'es6'], relatedSkills: ['TypeScript', 'HTML', 'CSS'] },
  TypeScript: { aliases: ['ts'], relatedSkills: ['JavaScript', 'React', 'Node.js'] },
  Python: { aliases: ['py'], relatedSkills: ['Django', 'FastAPI', 'Pandas'] },
  'C++': { aliases: ['cpp', 'cplusplus'] },
  'C#': { aliases: ['csharp', 'c sharp'] },
  '.NET': { aliases: ['dotnet', 'dot net'] },
  Go: { aliases: ['golang'] },
  React: { aliases: ['reactjs', 'react.js'] },
  'Vue.js': { aliases: ['vue', 'vuejs', 'vue.js'] },
  'Next.js': { aliases: ['nextjs', 'next'] },
  'Tailwind CSS': { aliases: ['tailwind', 'tailwindcss'] },
  'Node.js': { aliases: ['node', 'nodejs'] },
  'Express.js': { aliases: ['express', 'expressjs'] },
  MongoDB: { aliases: ['mongo', 'mongodb'] },
  PostgreSQL: { aliases: ['postgres', 'postgresql'] },
  'Scikit-learn': { aliases: ['sklearn', 'scikit learn'] },
  'Power BI': { aliases: ['powerbi'] },
  Excel: { aliases: ['microsoft excel', 'ms excel'] },
  'React Native': { aliases: ['reactnative'] },
  'GitHub Actions': { aliases: ['gh actions'] },
  'CI/CD': { aliases: ['cicd', 'continuous integration', 'continuous delivery'] },
  'REST API': { aliases: ['rest', 'restful api', 'rest apis'] },
  'Web Accessibility': { aliases: ['accessibility', 'a11y'] },
  'System Design': { aliases: ['system architecture'] },
  'Linux CLI': { aliases: ['command line', 'shell'] },
  'Machine Learning': { aliases: ['ml'] },
  'Public Speaking': { aliases: ['presentation skills'] },
  'Problem Solving': { aliases: ['problem-solving'] },
}

const officialResources = {
  JavaScript: ['JavaScript Guide', 'MDN', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', 'docs'],
  TypeScript: ['TypeScript Handbook', 'TypeScript', 'https://www.typescriptlang.org/docs/handbook/intro.html', 'docs'],
  Python: ['Python Tutorial', 'Python', 'https://docs.python.org/3/tutorial/', 'docs'],
  Java: ['Learn Java', 'dev.java', 'https://dev.java/learn/', 'course'],
  'C++': ['Learn C++', 'LearnCpp', 'https://www.learncpp.com/', 'course'],
  'C#': ['C# Documentation', 'Microsoft Learn', 'https://learn.microsoft.com/dotnet/csharp/', 'docs'],
  Go: ['Go Learn', 'Go', 'https://go.dev/learn/', 'course'],
  Rust: ['The Rust Programming Language', 'Rust', 'https://doc.rust-lang.org/book/', 'course'],
  SQL: ['SQLBolt Interactive Lessons', 'SQLBolt', 'https://sqlbolt.com/', 'practice'],
  HTML: ['HTML Learning Area', 'MDN', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content', 'docs'],
  CSS: ['CSS Learning Area', 'MDN', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics', 'docs'],
  PHP: ['PHP Tutorial', 'PHP', 'https://www.php.net/manual/en/tutorial.php', 'docs'],
  Ruby: ['Ruby in Twenty Minutes', 'Ruby', 'https://www.ruby-lang.org/en/documentation/quickstart/', 'course'],
  Bash: ['Bash Reference Manual', 'GNU', 'https://www.gnu.org/software/bash/manual/bash.html', 'docs'],
  PowerShell: ['PowerShell Documentation', 'Microsoft Learn', 'https://learn.microsoft.com/powershell/', 'docs'],
  R: ['R Introduction', 'R Project', 'https://cran.r-project.org/doc/manuals/r-release/R-intro.html', 'docs'],
  React: ['Quick Start', 'React', 'https://react.dev/learn', 'course'],
  'Vue.js': ['Introduction', 'Vue.js', 'https://vuejs.org/guide/introduction.html', 'docs'],
  Angular: ['Angular Tutorials', 'Angular', 'https://angular.dev/tutorials', 'course'],
  'Next.js': ['Learn Next.js', 'Vercel', 'https://nextjs.org/learn', 'course'],
  'Tailwind CSS': ['Installation and Core Concepts', 'Tailwind CSS', 'https://tailwindcss.com/docs/installation', 'docs'],
  Redux: ['Redux Tutorials', 'Redux', 'https://redux.js.org/tutorials/index', 'course'],
  Svelte: ['Svelte Tutorial', 'Svelte', 'https://svelte.dev/tutorial', 'course'],
  HTML5: ['HTML Learning Area', 'MDN', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content', 'docs'],
  CSS3: ['CSS Learning Area', 'MDN', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics', 'docs'],
  'Node.js': ['Learn Node.js', 'Node.js', 'https://nodejs.org/en/learn', 'docs'],
  'Express.js': ['Express Getting Started', 'Express', 'https://expressjs.com/en/starter/installing.html', 'docs'],
  Django: ['Getting Started', 'Django', 'https://www.djangoproject.com/start/', 'course'],
  Flask: ['Quickstart', 'Pallets', 'https://flask.palletsprojects.com/en/stable/quickstart/', 'docs'],
  'Spring Boot': ['Spring Boot Guides', 'Spring', 'https://spring.io/guides', 'course'],
  GraphQL: ['Learn', 'GraphQL', 'https://graphql.org/learn/', 'course'],
  FastAPI: ['Tutorial', 'FastAPI', 'https://fastapi.tiangolo.com/tutorial/', 'docs'],
  NestJS: ['First Steps', 'NestJS', 'https://docs.nestjs.com/first-steps', 'docs'],
  'ASP.NET Core': ['ASP.NET Core Documentation', 'Microsoft Learn', 'https://learn.microsoft.com/aspnet/core/', 'docs'],
  '.NET': ['.NET Documentation', 'Microsoft Learn', 'https://learn.microsoft.com/dotnet/', 'docs'],
  'Ruby on Rails': ['Getting Started', 'Ruby on Rails', 'https://guides.rubyonrails.org/getting_started.html', 'course'],
  gRPC: ['Introduction to gRPC', 'gRPC', 'https://grpc.io/docs/what-is-grpc/introduction/', 'docs'],
  Kafka: ['Introduction', 'Apache Kafka', 'https://kafka.apache.org/intro', 'docs'],
  MongoDB: ['Getting Started', 'MongoDB', 'https://www.mongodb.com/docs/manual/tutorial/', 'docs'],
  PostgreSQL: ['Tutorial', 'PostgreSQL', 'https://www.postgresql.org/docs/current/tutorial.html', 'docs'],
  MySQL: ['MySQL Tutorial', 'MySQL', 'https://dev.mysql.com/doc/mysql-tutorial-excerpt/8.0/en/', 'docs'],
  Redis: ['Redis Quick Start', 'Redis', 'https://redis.io/docs/latest/develop/get-started/', 'docs'],
  Firebase: ['Firebase Documentation', 'Firebase', 'https://firebase.google.com/docs', 'docs'],
  Elasticsearch: ['Getting Started', 'Elastic', 'https://www.elastic.co/guide/en/elasticsearch/reference/current/getting-started.html', 'docs'],
  SQLite: ['Getting Started', 'SQLite', 'https://www.sqlite.org/quickstart.html', 'docs'],
  DynamoDB: ['Getting Started', 'AWS', 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GettingStarted.html', 'docs'],
  Supabase: ['Getting Started', 'Supabase', 'https://supabase.com/docs/guides/getting-started', 'docs'],
  Docker: ['Get Started', 'Docker Docs', 'https://docs.docker.com/get-started/', 'docs'],
  Kubernetes: ['Kubernetes Basics', 'Kubernetes', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', 'course'],
  Jenkins: ['Jenkins Tutorials', 'Jenkins', 'https://www.jenkins.io/doc/tutorials/', 'course'],
  'GitHub Actions': ['Quickstart', 'GitHub Docs', 'https://docs.github.com/en/actions/writing-workflows/quickstart', 'docs'],
  Terraform: ['Terraform Tutorials', 'HashiCorp', 'https://developer.hashicorp.com/terraform/tutorials', 'course'],
  Ansible: ['Getting Started', 'Ansible', 'https://docs.ansible.com/ansible/latest/getting_started/index.html', 'docs'],
  Nginx: ['Beginner’s Guide', 'Nginx', 'https://nginx.org/en/docs/beginners_guide.html', 'docs'],
  Helm: ['Quickstart Guide', 'Helm', 'https://helm.sh/docs/intro/quickstart/', 'docs'],
  Prometheus: ['Getting Started', 'Prometheus', 'https://prometheus.io/docs/prometheus/latest/getting_started/', 'docs'],
  Grafana: ['Get Started', 'Grafana', 'https://grafana.com/docs/grafana/latest/getting-started/', 'docs'],
  AWS: ['AWS Skill Builder', 'AWS', 'https://skillbuilder.aws/', 'course'],
  Azure: ['Azure Fundamentals', 'Microsoft Learn', 'https://learn.microsoft.com/training/azure/', 'course'],
  GCP: ['Google Cloud Training', 'Google Cloud', 'https://cloud.google.com/learn/training', 'course'],
  Vercel: ['Vercel Documentation', 'Vercel', 'https://vercel.com/docs', 'docs'],
  Render: ['Render Docs', 'Render', 'https://render.com/docs', 'docs'],
  Cloudflare: ['Learning Center', 'Cloudflare', 'https://www.cloudflare.com/learning/', 'article'],
  Pandas: ['Getting Started', 'pandas', 'https://pandas.pydata.org/docs/getting_started/index.html', 'docs'],
  NumPy: ['Absolute Beginners', 'NumPy', 'https://numpy.org/doc/stable/user/absolute_beginners.html', 'course'],
  'Machine Learning': ['Machine Learning Crash Course', 'Google', 'https://developers.google.com/machine-learning/crash-course', 'course'],
  TensorFlow: ['Tutorials', 'TensorFlow', 'https://www.tensorflow.org/tutorials', 'course'],
  PyTorch: ['Tutorials', 'PyTorch', 'https://pytorch.org/tutorials/', 'course'],
  'Scikit-learn': ['Getting Started', 'scikit-learn', 'https://scikit-learn.org/stable/getting_started.html', 'docs'],
  'Power BI': ['Power BI Learning', 'Microsoft Learn', 'https://learn.microsoft.com/training/powerplatform/power-bi/', 'course'],
  Excel: ['Excel Help & Learning', 'Microsoft Support', 'https://support.microsoft.com/en-us/excel', 'docs'],
  Tableau: ['Free Training Videos', 'Tableau', 'https://www.tableau.com/learn/training', 'video'],
  'React Native': ['Getting Started', 'React Native', 'https://reactnative.dev/docs/getting-started', 'docs'],
  Flutter: ['Write Your First App', 'Flutter', 'https://docs.flutter.dev/get-started/codelab', 'course'],
  Kotlin: ['Get Started', 'Kotlin', 'https://kotlinlang.org/docs/getting-started.html', 'course'],
  Swift: ['Getting Started', 'Swift', 'https://www.swift.org/getting-started/', 'course'],
  Jest: ['Getting Started', 'Jest', 'https://jestjs.io/docs/getting-started', 'docs'],
  Cypress: ['Getting Started', 'Cypress', 'https://docs.cypress.io/app/get-started/why-cypress', 'docs'],
  Selenium: ['Documentation', 'Selenium', 'https://www.selenium.dev/documentation/', 'docs'],
  Playwright: ['Getting Started', 'Playwright', 'https://playwright.dev/docs/intro', 'docs'],
  Postman: ['First Steps', 'Postman', 'https://learning.postman.com/docs/getting-started/first-steps/', 'course'],
  Git: ['Git Documentation', 'Git', 'https://git-scm.com/doc', 'docs'],
  GitHub: ['Get Started', 'GitHub Docs', 'https://docs.github.com/en/get-started', 'docs'],
  Jira: ['Get Started with Jira', 'Atlassian', 'https://support.atlassian.com/jira-software-cloud/docs/get-started-with-jira/', 'docs'],
  Figma: ['Get Started', 'Figma', 'https://help.figma.com/hc/en-us/categories/360002051613-Get-started', 'docs'],
  Agile: ['Agile Coach', 'Atlassian', 'https://www.atlassian.com/agile', 'course'],
  Scrum: ['Scrum Guide', 'Scrum Guides', 'https://scrumguides.org/scrum-guide.html', 'docs'],
  TDD: ['Test-Driven Development', 'Martin Fowler', 'https://martinfowler.com/bliki/TestDrivenDevelopment.html', 'article'],
  'System Design': ['System Design Primer', 'GitHub', 'https://github.com/donnemartin/system-design-primer', 'course'],
  WebSockets: ['WebSockets API', 'MDN', 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', 'docs'],
  JWT: ['Introduction to JSON Web Tokens', 'JWT.io', 'https://jwt.io/introduction', 'article'],
  OAuth: ['OAuth 2.0', 'OAuth.net', 'https://oauth.net/2/', 'article'],
  Webpack: ['Getting Started', 'Webpack', 'https://webpack.js.org/guides/getting-started/', 'course'],
  Vite: ['Getting Started', 'Vite', 'https://vite.dev/guide/', 'course'],
  npm: ['About npm', 'npm Docs', 'https://docs.npmjs.com/about-npm', 'docs'],
  'Linux CLI': ['The Shell', 'Linux Journey', 'https://linuxjourney.com/lesson/the-shell', 'course'],
  'Docker Compose': ['Quickstart', 'Docker Docs', 'https://docs.docker.com/compose/gettingstarted/', 'docs'],
  'REST API': ['REST API Tutorial', 'RESTfulAPI.net', 'https://restfulapi.net/', 'article'],
  'Web Accessibility': ['Accessibility', 'MDN', 'https://developer.mozilla.org/en-US/docs/Web/Accessibility', 'docs'],
  Microservices: ['Microservices', 'microservices.io', 'https://microservices.io/', 'article'],
  'OpenAPI': ['Learn About OpenAPI', 'OpenAPI Initiative', 'https://learn.openapis.org/', 'docs'],
}

const defaultMetricsBySkill = {
  Docker: { estimatedHours: 12, demandWeight: 9 },
  Kubernetes: { estimatedHours: 32, difficulty: 'advanced', demandWeight: 9 },
  AWS: { estimatedHours: 24, demandWeight: 10 },
  React: { estimatedHours: 18, demandWeight: 10 },
  JavaScript: { estimatedHours: 24, demandWeight: 10 },
  Python: { estimatedHours: 24, demandWeight: 10 },
  SQL: { estimatedHours: 16, demandWeight: 10 },
  Git: { estimatedHours: 8, difficulty: 'beginner', demandWeight: 9 },
}

function normalizedName(name) {
  if (name === 'C++') return 'cplusplus'
  if (name === 'C#') return 'csharp'
  if (name === '.NET') return 'dotnet'
  return name.toLowerCase().replace(/[^a-z0-9]/g, '')
}

function makeResource({ title, provider, url, type, estimatedHours }) {
  return { title, provider, url, type, estimatedHours, isFree: true }
}

function makeSkill(name, category) {
  const categoryInfo = categoryDetails[category]
  const official = officialResources[name]
  const metrics = {
    ...defaultMetrics[category],
    ...(defaultMetricsBySkill[name] || {}),
  }
  const details = skillDetails[name] || {}
  const resources = official
    ? [
        makeResource({ title: official[0], provider: official[1], url: official[2], type: official[3], estimatedHours: 5 }),
        ...categoryInfo.resources.map(makeResource),
      ]
    : categoryInfo.resources.map(makeResource)

  return {
    name,
    normalizedName: normalizedName(name),
    aliases: details.aliases || [],
    category,
    description: `${categoryInfo.description} This skill focuses on ${name}.`,
    resources,
    estimatedHours: metrics.estimatedHours,
    difficulty: metrics.difficulty,
    relatedSkills: details.relatedSkills || categoryInfo.relatedSkills,
    resumeSnippet: categoryInfo.resumeSnippet.replaceAll('{name}', name),
    demandWeight: metrics.demandWeight,
    isActive: true,
  }
}

const skillSeeds = Object.entries(categories).flatMap(([category, names]) =>
  names.split('|').map((name) => makeSkill(name, category)),
)

export async function seedSkills() {
  const normalizedNames = new Set()
  for (const skill of skillSeeds) {
    if (normalizedNames.has(skill.normalizedName)) {
      throw new Error(`Duplicate normalized skill name: ${skill.normalizedName}`)
    }
    normalizedNames.add(skill.normalizedName)
  }

  const batchSize = 20
  for (let index = 0; index < skillSeeds.length; index += batchSize) {
    const batch = skillSeeds.slice(index, index + batchSize)
    await Promise.all(batch.map((skill) => Skill.findOneAndUpdate(
      { normalizedName: skill.normalizedName },
      { $set: skill },
      { returnDocument: 'after', upsert: true, setDefaultsOnInsert: true, runValidators: true },
    )))
  }

  return skillSeeds.length
}
