import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '',
  headers: { 'Content-Type': 'application/json' },
})

// Custom event for no active model
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 404) {
      window.dispatchEvent(new CustomEvent('no-active-model'))
    }
    return Promise.reject(err)
  }
)

export default api
