import { getCookie } from '@/lib/cookies'
import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

api.interceptors.request.use(
    config => {
        const token = getCookie('authToken')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

api.interceptors.response.use(
    response => {
        return response
    },
    error => {
        console.error('API Error:', error)

        if (error.response?.status === 401) {
            window.location.href = '/login'
        }

        return Promise.reject(error)
    }
)

const apiClient = {
    get: (url: string, params?: any) => api.get(url, { params }),
    post: (url: string, data: any, config?: any) => api.post(url, data, config),
    put: (url: string, data: any, config?: any) => api.put(url, data, config),
    patch: (url: string, data: any, config?: any) => api.patch(url, data, config),
    delete: (url: string, config?: any) => api.delete(url, config)
}

export default apiClient
