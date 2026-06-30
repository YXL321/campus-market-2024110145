import http from './http'

export interface LostFound {
  id: number
  type: 'lost' | 'found'
  title: string
  itemName: string
  location: string
  time: string
  contact: string
  description: string
  reward: number
  status: 'open' | 'closed'
}

export interface LostFoundForm {
  title: string
  type: 'lost' | 'found'
  itemName: string
  location: string
  contact: string
  description: string
  reward: number
}

export function getLostFounds(): Promise<LostFound[]> {
  return http.get('/lostFounds').then((res) => res.data)
}

export function createLostFound(data: LostFoundForm): Promise<LostFound> {
  const now = new Date()
  const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  return http
    .post('/lostFounds', {
      ...data,
      time: timeStr,
      status: 'open',
    })
    .then((res) => res.data)
}
