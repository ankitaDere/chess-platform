import axios from 'axios'

const API_BASE = (import.meta as any).env?.VITE_API_URL || '/api'
const client = axios.create({ baseURL: API_BASE })

export async function listTraps() {
  const res = await client.get('/traps')
  return res.data
}

export async function getTrap(id: number) {
  const res = await client.get(`/traps/${id}`)
  return res.data
}
