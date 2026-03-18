import http from './http'

export const getTemplates = () => {
  return http.get('/templates')
}

export const getTemplate = (id: string) => {
  return http.get(`/templates/${id}`)
}

export const createTemplate = (data: any) => {
  return http.post('/templates', data)
}

export const updateTemplate = (id: string, data: any) => {
  return http.put(`/templates/${id}`, data)
}

export const deleteTemplate = (id: string) => {
  return http.delete(`/templates/${id}`)
}