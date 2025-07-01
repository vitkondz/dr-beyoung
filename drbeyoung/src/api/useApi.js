import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
const serverUrl = import.meta.env.VITE_SERVER_URL

export function useApi({ url, method = 'get', body = null, headers = {}, skip = false }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios({
        method,
        url: `${serverUrl}${url}`,
        data: body,
        headers,
        withCredentials: true // dùng nếu API cần cookie
      })
      setData(res.data)
    } catch (err) {
      setError(err.response?.data || err.message)
    } finally {
      setLoading(false)
    }
  }, [url, method, body, headers])

  useEffect(() => {
    if (!skip) fetchData()
  }, [url, skip])

  return { data, loading, error, refetch: fetchData }
}
