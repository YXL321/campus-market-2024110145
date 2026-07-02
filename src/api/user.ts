import http from './http'

export interface User {
  id?: number
  username: string
  password: string
  name: string
  college: string
  grade: string
  avatar: string
  bio: string
}

/** 查询全部用户 */
export function getUsers() {
  return http.get<User[]>('/users')
}

/** 注册新用户 */
export function createUser(data: User) {
  return http.post<User>('/users', data)
}
