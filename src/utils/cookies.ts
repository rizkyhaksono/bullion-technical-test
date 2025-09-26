/**
 * Cookie utility functions for managing browser cookies
 */

export interface CookieOptions {
  expires?: number | Date
  path?: string
  domain?: string
  secure?: boolean
  sameSite?: 'strict' | 'lax' | 'none'
}

/**
 * Set a cookie with the given name, value, and options
 */
export const setCookie = (name: string, value: string, options: CookieOptions = {}): void => {
  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`

  // Set expiration
  if (options.expires) {
    if (typeof options.expires === 'number') {
      // If number, treat as days from now
      const date = new Date()
      date.setTime(date.getTime() + (options.expires * 24 * 60 * 60 * 1000))
      cookieString += `; expires=${date.toUTCString()}`
    } else {
      // If Date object
      cookieString += `; expires=${options.expires.toUTCString()}`
    }
  }

  // Set path (default to root)
  cookieString += `; path=${options.path || '/'}`

  // Set domain if specified
  if (options.domain) {
    cookieString += `; domain=${options.domain}`
  }

  // Set secure flag
  if (options.secure) {
    cookieString += '; secure'
  }

  // Set SameSite attribute (default to 'lax')
  cookieString += `; sameSite=${options.sameSite || 'lax'}`

  document.cookie = cookieString
}

/**
 * Get a cookie value by name
 */
export const getCookie = (name: string): string | null => {
  const nameEQ = encodeURIComponent(name) + '='
  const cookies = document.cookie.split(';')

  for (const cookie of cookies) {
    const trimmedCookie = cookie.trim()
    if (trimmedCookie.indexOf(nameEQ) === 0) {
      return decodeURIComponent(trimmedCookie.substring(nameEQ.length))
    }
  }

  return null
}

/**
 * Remove a cookie by name
 */
export const removeCookie = (name: string, options: Omit<CookieOptions, 'expires'> = {}): void => {
  setCookie(name, '', {
    ...options,
    expires: new Date(0) // Set to past date to delete
  })
}

/**
 * Check if cookies are enabled in the browser
 */
export const areCookiesEnabled = (): boolean => {
  try {
    const testCookie = 'test_cookie'
    setCookie(testCookie, 'test', { expires: 1 })
    const enabled = getCookie(testCookie) === 'test'
    if (enabled) {
      removeCookie(testCookie)
    }
    return enabled
  } catch {
    return false
  }
}

/**
 * Get all cookies as an object
 */
export const getAllCookies = (): Record<string, string> => {
  const cookies: Record<string, string> = {}

  if (document.cookie) {
    document.cookie.split(';').forEach(cookie => {
      const [name, value] = cookie.trim().split('=')
      if (name && value) {
        cookies[decodeURIComponent(name)] = decodeURIComponent(value)
      }
    })
  }

  return cookies
}