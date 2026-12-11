// SHARED — owner: Wendy. Use this for every backend call.
const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api'

/** An error from the backend, with its HTTP status (e.g. 401, 409). */
export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('choply_token')

  let res: Response
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    })
  } catch {
    throw new ApiError(0, "Can't reach the server. Check your connection and try again.")
  }

  // Expired or invalid session: drop the token and send the user to log in.
  // Only when a token was sent, so a failed login still shows its own error.
  if (res.status === 401 && token) {
    localStorage.removeItem('choply_token')
    window.location.assign('/login')
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new ApiError(res.status, body?.error ?? `Request failed (${res.status})`)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}