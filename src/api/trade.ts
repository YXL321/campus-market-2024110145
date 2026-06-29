import http from './http'

export interface Trade {
  id: number
  title: string
  price: number
  category: string
  condition: string
  seller: string
  publishTime: string
  location: string
  image: string
  description: string
  status: 'open' | 'closed' | 'done'
}

export function getTrades(): Promise<Trade[]> {
  return http.get('/trades').then((res) => res.data)
}
