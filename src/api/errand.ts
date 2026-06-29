import http from './http'

export interface Errand {
  id: number
  taskType: string
  title: string
  reward: number
  pickupLocation: string
  deliveryLocation: string
  deadline: string
  publisher: string
  description: string
  urgency: 'urgent' | 'normal' | 'low'
  status: 'open' | 'assigned' | 'done'
}

export function getErrands(): Promise<Errand[]> {
  return http.get('/errands').then((res) => res.data)
}
