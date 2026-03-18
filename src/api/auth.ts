import http from './http'

export const login = (data: { username: string; password: string }) => {
  return http.post('/auth/login', data)
}

export const register = (data: { username: string; password: string; email: string }) => {
  return http.post('/auth/register', data)
}

export const logout = () => {
  return http.post('/auth/logout')
}

export const getUserInfo = () => {
  return http.get('/auth/user')
}