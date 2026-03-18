import http from './http'

export const generateAI = (data: { templateId: string; variables: Record<string, any> }) => {
  return http.post('/ai/generate', data)
}

export const getAITemplates = () => {
  return http.get('/ai/templates')
}