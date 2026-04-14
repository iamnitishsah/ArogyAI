const STORAGE_KEYS = {
  AUTH_USER: "arogyai.auth.user",
  AUTH_SESSION: "arogyai.auth.session",
  REPORTS: "arogyai.reports",
  ANALYSIS: "arogyai.reports.analysis",
}

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function getStoredUser() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.AUTH_USER), null)
}

export function setStoredUser(user) {
  localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user))
}

export function setStoredSession(session) {
  localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(session))
}

export function getStoredReports() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.REPORTS), [])
}

export function setStoredReports(reports) {
  localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports))
}

export function getStoredAnalysis() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.ANALYSIS), null)
}

export function setStoredAnalysis(analysis) {
  localStorage.setItem(STORAGE_KEYS.ANALYSIS, JSON.stringify(analysis))
}

export function clearStoredAnalysis() {
  localStorage.removeItem(STORAGE_KEYS.ANALYSIS)
}
