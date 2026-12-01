// Figures shown in the video, read from the live Oportunidades page on 2026-12-01.
// Update them (and the screenshots in public/) before rendering a new cut.

export const SITE_URL = "v0-student-orcin.vercel.app/oportunidades"
export const REPO = "github.com/Computacion-UPEC/student"
export const AS_OF = "Dec 1, 2026"

export const SOURCES_CHECKED = 17
export const ENTRY_LEVEL_OPEN = 426
export const ENTRY_LEVEL_NEW_THIS_WEEK = 51

export const sectors = [
  { label: "Remote & abroad", count: 198 },
  { label: "Energy", count: 93 },
  { label: "Contractors", count: 68 },
  { label: "Finance", count: 42 },
  { label: "Private companies", count: 24 },
  { label: "Public sector", count: 23 },
  { label: "Tech & software", count: 17 },
]

export const OPEN_LISTINGS = sectors.reduce((sum, sector) => sum + sector.count, 0)

export const sourceNames = ["CELEC EP", "CNT EP", "INEC", "EP Petroecuador", "Encuentra Empleo", "Public contests", "Banks", "Educa Empleo", "Contractors", "Private companies", "Software firms", "Jobs abroad", "Visa sponsors"]
