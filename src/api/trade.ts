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

export interface TradeForm {
  title: string
  price: number
  category: string
  condition: string
  location: string
  description: string
}

export function getTrades(): Promise<Trade[]> {
  return http.get('/trades').then((res) => res.data)
}

export function createTrade(data: TradeForm, sellerName?: string): Promise<Trade> {
  const now = new Date()
  const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  return http
    .post('/trades', {
      ...data,
      seller: sellerName || '当前用户',
      publishTime: timeStr,
      image: '',
      status: 'open',
    })
    .then((res) => res.data)
}
