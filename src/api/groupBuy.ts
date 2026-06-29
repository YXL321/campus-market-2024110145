import http from './http'

export interface GroupBuy {
  id: number
  type: string
  title: string
  targetCount: number
  currentCount: number
  deadline: string
  location: string
  publisher: string
  description: string
  price: number
  status: 'open' | 'closed' | 'done'
}

export function getGroupBuys(): Promise<GroupBuy[]> {
  return http.get('/groupBuys').then((res) => res.data)
}
