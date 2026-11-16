import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('folio.auth.token') || sessionStorage.getItem('folio.auth.token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export async function analyzeResume(resume, jobDescription) {
  const formData = new FormData()
  formData.append('resume', resume)
  formData.append('jobDescription', jobDescription)
  const { data } = await api.post('/analysis', formData)
  return data
}

export async function uploadAndAnalyze(file, jobDescription) {
  const formData = new FormData()
  formData.append('resume', file)
  formData.append('jobDescription', jobDescription)
  const token = localStorage.getItem('folio.auth.token') || sessionStorage.getItem('folio.auth.token')
  const headers = token ? { Authorization: `Bearer ${token}` } : {}
  const { data } = await api.post('/analyze', formData, { headers })
  return data
}

export async function getResumes() {
  const { data } = await api.get('/resumes')
  return data.resumes
}

export async function getResumeById(id) {
  const { data } = await api.get(`/resumes/${encodeURIComponent(id)}`)
  return data.resume
}

export async function deleteResume(id) {
  const { data } = await api.delete(`/resumes/${encodeURIComponent(id)}`)
  return data
}

export async function getSkillGap(analysisId) {
  const { data } = await api.get(`/skill-gap/${encodeURIComponent(analysisId)}`)
  return data.data
}

export async function recomputeSkillGap(analysisId) {
  const { data } = await api.post(`/skill-gap/${encodeURIComponent(analysisId)}/recompute`)
  return data.data
}

export async function getRoadmap(analysisId) {
  const { data } = await api.get(`/skill-gap/${encodeURIComponent(analysisId)}/roadmap`)
  return data.data
}

export async function updateSkillProgress(analysisId, skillId, payload) {
  const { data } = await api.patch(
    `/skill-gap/${encodeURIComponent(analysisId)}/progress/${encodeURIComponent(skillId)}`,
    payload,
  )
  return data.data
}

export async function searchSkills(query, category) {
  const { data } = await api.get('/skills/search', { params: { q: query, ...(category ? { category } : {}) } })
  return data.data
}

export async function getSkillResources(skillId) {
  const { data } = await api.get(`/skills/${encodeURIComponent(skillId)}/resources`)
  return data.data
}

export default api
