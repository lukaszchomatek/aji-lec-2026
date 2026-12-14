import { createHttpClient } from './httpClient'

const httpClient = createHttpClient(
    'http://localhost:3000/api', true
)

export const elementApi = {
    async getAll() {
        const { data } = await httpClient.get('/elements')
        return data
    },

    async getById(id) {
        const { data } = await httpClient.get(`/elements/${id}`)
        return data
    },

    async create(element) {
        const { data } = await httpClient.post('/elements', element)
        return data
    },

    async update(id, element) {
        const { data } = await httpClient.put(`/elements/${id}`, element)
        return data
    },

    async remove(id) {
        await httpClient.delete(`/elements/${id}`)
    }
}