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

export interface GroupBuyForm {
  title: string
  type: string
  targetCount: number
  deadline: string
  location: string
  description: string
  price: number
}

export function getGroupBuys(): Promise<GroupBuy[]> {
  return http.get('/groupBuys').then((res) => res.data)
}

export function createGroupBuy(data: GroupBuyForm, publisherName?: string): Promise<GroupBuy> {
  return http
    .post('/groupBuys', {
      ...data,
      currentCount: 1,
      publisher: publisherName || '当前用户',
      status: 'open',
    })
    .then((res) => res.data)
}
