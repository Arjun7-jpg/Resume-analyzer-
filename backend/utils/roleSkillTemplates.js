const roleSkillTemplates = [
  {
    title: 'Frontend Developer',
    aliases: ['front end developer', 'front-end developer', 'frontend dev', 'front end dev', 'frontend engineer'],
    requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
    niceToHaveSkills: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Web Accessibility'],
    coreSkills: ['React', 'JavaScript'],
  },
  {
    title: 'Backend Developer',
    aliases: ['back end developer', 'back-end developer', 'backend dev', 'back end dev', 'backend engineer'],
    requiredSkills: ['Node.js', 'Express.js', 'REST API', 'SQL', 'MongoDB', 'Git'],
    niceToHaveSkills: ['Docker', 'AWS', 'Redis', 'GraphQL'],
    coreSkills: ['Node.js', 'REST API'],
  },
  {
    title: 'Full Stack Developer',
    aliases: ['fullstack developer', 'full-stack developer', 'full stack dev', 'fullstack dev'],
    requiredSkills: ['JavaScript', 'React', 'Node.js', 'REST API', 'SQL', 'Git'],
    niceToHaveSkills: ['TypeScript', 'Docker', 'AWS', 'MongoDB'],
    coreSkills: ['JavaScript', 'React', 'Node.js'],
  },
  {
    title: 'Data Analyst',
    aliases: ['business data analyst', 'data analytics analyst'],
    requiredSkills: ['SQL', 'Python', 'Pandas', 'Power BI', 'Tableau'],
    niceToHaveSkills: ['NumPy', 'Machine Learning', 'Excel', 'Communication'],
    coreSkills: ['SQL', 'Python', 'Power BI'],
  },
  {
    title: 'Data Scientist',
    aliases: ['data science specialist'],
    requiredSkills: ['Python', 'SQL', 'Pandas', 'NumPy', 'Machine Learning', 'Scikit-learn'],
    niceToHaveSkills: ['TensorFlow', 'PyTorch', 'Tableau', 'Power BI'],
    coreSkills: ['Python', 'Machine Learning', 'SQL'],
  },
  {
    title: 'ML Engineer',
    aliases: ['machine learning engineer', 'machine-learning engineer', 'ml developer'],
    requiredSkills: ['Python', 'Machine Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Docker'],
    niceToHaveSkills: ['Kubernetes', 'AWS', 'Pandas', 'NumPy'],
    coreSkills: ['Python', 'Machine Learning', 'TensorFlow'],
  },
  {
    title: 'DevOps Engineer',
    aliases: ['dev ops engineer', 'site reliability engineer', 'sre'],
    requiredSkills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Terraform'],
    niceToHaveSkills: ['Ansible', 'Prometheus', 'Grafana', 'GitHub Actions'],
    coreSkills: ['Linux', 'Docker', 'CI/CD'],
  },
  {
    title: 'Cloud Engineer',
    aliases: ['cloud developer', 'cloud infrastructure engineer'],
    requiredSkills: ['AWS', 'Azure', 'Linux', 'Docker', 'Terraform', 'CI/CD'],
    niceToHaveSkills: ['Kubernetes', 'Ansible', 'GitHub Actions', 'Serverless'],
    coreSkills: ['AWS', 'Linux', 'Terraform'],
  },
  {
    title: 'Mobile Developer',
    aliases: ['mobile app developer', 'mobile application developer'],
    requiredSkills: ['React Native', 'Flutter', 'REST API', 'Git'],
    niceToHaveSkills: ['Kotlin', 'Swift', 'Firebase', 'TypeScript'],
    coreSkills: ['React Native', 'REST API'],
  },
  {
    title: 'Android Developer',
    aliases: ['android app developer', 'android application developer'],
    requiredSkills: ['Kotlin', 'Android Development', 'REST API', 'Git'],
    niceToHaveSkills: ['Java', 'Firebase', 'Docker', 'Unit Testing'],
    coreSkills: ['Kotlin', 'Android Development'],
  },
  {
    title: 'iOS Developer',
    aliases: ['ios app developer', 'ios application developer'],
    requiredSkills: ['Swift', 'iOS Development', 'REST API', 'Git'],
    niceToHaveSkills: ['React Native', 'Firebase', 'Unit Testing', 'Figma'],
    coreSkills: ['Swift', 'iOS Development'],
  },
  {
    title: 'QA Engineer',
    aliases: ['quality assurance engineer', 'qa tester', 'test automation engineer'],
    requiredSkills: ['Unit Testing', 'API Testing', 'Postman', 'Selenium', 'Git'],
    niceToHaveSkills: ['Playwright', 'Cypress', 'Jest', 'CI/CD'],
    coreSkills: ['Unit Testing', 'API Testing', 'Postman'],
  },
  {
    title: 'Software Engineer',
    aliases: ['software developer', 'application developer', 'software dev'],
    requiredSkills: ['JavaScript', 'Python', 'Java', 'Git', 'REST API', 'SQL'],
    niceToHaveSkills: ['Docker', 'Unit Testing', 'System Design', 'CI/CD'],
    coreSkills: ['JavaScript', 'Git', 'REST API'],
  },
  {
    title: 'Java Developer',
    aliases: ['java software developer', 'java engineer'],
    requiredSkills: ['Java', 'Spring Boot', 'REST API', 'SQL', 'Git', 'Unit Testing'],
    niceToHaveSkills: ['Docker', 'Kubernetes', 'PostgreSQL', 'CI/CD'],
    coreSkills: ['Java', 'Spring Boot', 'REST API'],
  },
  {
    title: 'Python Developer',
    aliases: ['python software developer', 'python engineer'],
    requiredSkills: ['Python', 'Django', 'Flask', 'REST API', 'SQL', 'Git'],
    niceToHaveSkills: ['FastAPI', 'Docker', 'PostgreSQL', 'Unit Testing'],
    coreSkills: ['Python', 'REST API', 'SQL'],
  },
  {
    title: 'React Developer',
    aliases: ['react.js developer', 'reactjs developer', 'react engineer'],
    requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS', 'Git', 'Unit Testing'],
    niceToHaveSkills: ['TypeScript', 'Redux', 'Next.js', 'Tailwind CSS'],
    coreSkills: ['React', 'JavaScript'],
  },
  {
    title: 'Node.js Developer',
    aliases: ['node developer', 'nodejs developer', 'node.js engineer'],
    requiredSkills: ['Node.js', 'Express.js', 'JavaScript', 'REST API', 'SQL', 'Git'],
    niceToHaveSkills: ['TypeScript', 'Docker', 'MongoDB', 'Redis'],
    coreSkills: ['Node.js', 'JavaScript', 'REST API'],
  },
]

function normalizeRole(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9+#.]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function editDistance(left, right) {
  const row = Array.from({ length: right.length + 1 }, (_value, index) => index)
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    let previous = row[0]
    row[0] = leftIndex
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      const saved = row[rightIndex]
      row[rightIndex] = Math.min(
        row[rightIndex] + 1,
        row[rightIndex - 1] + 1,
        previous + (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1),
      )
      previous = saved
    }
  }
  return row[right.length]
}

function similarity(left, right) {
  if (left === right) return 1
  const length = Math.max(left.length, right.length)
  return length ? 1 - editDistance(left, right) / length : 0
}

export function matchRoleSkillTemplate(jobRole) {
  const role = normalizeRole(jobRole)
  if (!role) return null

  let bestMatch = null
  let bestScore = 0
  for (const template of roleSkillTemplates) {
    const candidates = [template.title, ...template.aliases].map(normalizeRole)
    let score = 0
    for (const candidate of candidates) {
      if (role === candidate) {
        score = 1
        break
      }
      if (role.includes(candidate) || candidate.includes(role)) {
        score = Math.max(score, Math.min(role.length, candidate.length) / Math.max(role.length, candidate.length))
      } else {
        score = Math.max(score, similarity(role, candidate))
      }
    }
    if (score > bestScore) {
      bestMatch = template
      bestScore = score
    }
  }

  return bestScore >= 0.55 ? { ...bestMatch, matchScore: bestScore } : null
}

export default roleSkillTemplates
