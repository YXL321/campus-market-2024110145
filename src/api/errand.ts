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

export interface ErrandForm {
  title: string
  taskType: string
  reward: number
  pickupLocation: string
  deliveryLocation: string
  deadline: string
  description: string
  urgency: 'urgent' | 'normal' | 'low'
}

export function getErrands(): Promise<Errand[]> {
  return http.get('/errands').then((res) => res.data)
}

export function createErrand(data: ErrandForm, publisherName?: string): Promise<Errand> {
  return http
    .post('/errands', {
      ...data,
      publisher: publisherName || '当前用户',
      status: 'open',
    })
    .then((res) => res.data)
}
