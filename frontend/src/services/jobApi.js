import api from '../utils/api.js'

export async function fetchCategories() {
  const { data } = await api.get('/jobs/categories')
  return data.categories
}

export async function fetchRoles(category) {
  const { data } = await api.get('/jobs/roles', { params: { category } })
  return data.roles
}

export async function analyzeRoleRequirements(roleId, resume) {
  const body = resume ? new FormData() : { roleId }
  if (resume) {
    body.append('roleId', roleId)
    body.append('resume', resume)
  }
  const { data } = await api.post('/jobs/analyze', body)
  return data
}
