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

export function getLostFounds(): Promise<LostFound[]> {
  return http.get('/lostFounds').then((res) => res.data)
}
