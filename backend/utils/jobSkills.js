export const roleSkills = {
  'software engineer': ['javascript', 'typescript', 'python', 'java', 'react', 'node.js', 'sql', 'git', 'api design', 'aws', 'docker', 'testing'],
  'frontend developer': ['javascript', 'typescript', 'react', 'vue', 'angular', 'html', 'css', 'accessibility', 'vite', 'testing', 'git', 'responsive design'],
  'backend developer': ['node.js', 'express', 'python', 'java', 'api design', 'rest', 'sql', 'mongodb', 'postgresql', 'docker', 'aws', 'authentication'],
  'data analyst': ['sql', 'excel', 'tableau', 'power bi', 'python', 'statistics', 'data visualization', 'etl', 'reporting', 'pandas'],
  'data scientist': ['python', 'machine learning', 'statistics', 'sql', 'pandas', 'numpy', 'tensorflow', 'pytorch', 'scikit-learn', 'data visualization'],
  'product designer': ['figma', 'prototyping', 'wireframing', 'user research', 'usability testing', 'accessibility', 'design systems', 'interaction design', 'visual design'],
  'product manager': ['roadmapping', 'product strategy', 'analytics', 'user research', 'prioritization', 'agile', 'stakeholder management', 'experimentation', 'sql'],
  'project manager': ['project planning', 'risk management', 'budgeting', 'agile', 'scrum', 'stakeholder management', 'jira', 'resource planning', 'communication'],
  'marketing specialist': ['seo', 'sem', 'content strategy', 'analytics', 'campaigns', 'email marketing', 'social media', 'copywriting', 'google analytics', 'a/b testing'],
  'financial analyst': ['financial modeling', 'forecasting', 'excel', 'gaap', 'budgeting', 'variance analysis', 'financial reporting', 'sql', 'accounting'],
  'sales representative': ['crm', 'salesforce', 'prospecting', 'negotiation', 'pipeline management', 'lead generation', 'account management', 'communication'],
  'human resources specialist': ['recruiting', 'talent acquisition', 'employee relations', 'hris', 'onboarding', 'performance management', 'labor law', 'communication'],
  'devops engineer': ['linux', 'aws', 'azure', 'docker', 'kubernetes', 'terraform', 'ci/cd', 'monitoring', 'scripting', 'networking'],
  'cybersecurity analyst': ['siem', 'incident response', 'vulnerability assessment', 'network security', 'risk assessment', 'compliance', 'linux', 'penetration testing'],
}

const roleAliases = {
  'software engineer': ['software engineer', 'software developer', 'full stack developer', 'full-stack developer'],
  'frontend developer': ['frontend developer', 'front-end developer', 'front end developer', 'frontend engineer'],
  'backend developer': ['backend developer', 'back-end developer', 'back end developer', 'backend engineer'],
  'data analyst': ['data analyst', 'business analyst'],
  'data scientist': ['data scientist', 'machine learning engineer'],
  'product designer': ['product designer', 'ux designer', 'ui designer', 'user experience designer'],
  'product manager': ['product manager'],
  'project manager': ['project manager', 'program manager'],
  'marketing specialist': ['marketing specialist', 'marketing manager', 'growth marketer'],
  'financial analyst': ['financial analyst', 'accountant', 'finance analyst'],
  'sales representative': ['sales representative', 'account executive', 'sales manager'],
  'human resources specialist': ['human resources', 'hr specialist', 'recruiter', 'talent acquisition'],
  'devops engineer': ['devops engineer', 'site reliability engineer', 'sre'],
  'cybersecurity analyst': ['cybersecurity analyst', 'security analyst', 'information security analyst'],
}

export const skillAliases = {
  'react.js': 'react',
  'reactjs': 'react',
  'node': 'node.js',
  'nodejs': 'node.js',
  'amazon web services': 'aws',
  'google analytics': 'google analytics',
  'powerbi': 'power bi',
  'ci cd': 'ci/cd',
  'continuous integration': 'ci/cd',
  'continuous delivery': 'ci/cd',
  'user experience research': 'user research',
}

export function normalizeSkill(value) {
  const skill = String(value || '').toLowerCase().replace(/\s+/g, ' ').trim()
  return skillAliases[skill] || skill
}

export function getRoleSkillProfile(jobRole) {
  const role = String(jobRole || '').toLowerCase().replace(/\s+/g, ' ').trim()
  for (const [profile, aliases] of Object.entries(roleAliases)) {
    if (aliases.some((alias) => role.includes(alias))) {
      return { profile, skills: roleSkills[profile] }
    }
  }
  return { profile: '', skills: [] }
}

export function getSkillCatalog() {
  return [...new Set(Object.values(roleSkills).flat())].sort((a, b) => b.length - a.length)
}