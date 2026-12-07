// Contact channels shared across the site.

export const EMAIL = 'castrostevenyc@gmail.com'
export const EMAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(
  'Engagement inquiry — the KPI we want to move',
)}`

// WhatsApp: digits only, with country code.
export const WHATSAPP_NUMBER = '19297074303'
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hi Steven, I found you on castroai.com. The KPI we want to move is…',
)}`

// Google Calendar appointment schedule (Google Meet).
export const BOOKING_URL = 'https://calendar.app.google/uWSaFVg8H9w3X1d9A'
// Full schedule URL with ?gv=true — the only form Google allows inside an iframe.
export const BOOKING_EMBED_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2eSG-Hp5MKr5zUnzzlOpB72s5_30z00CZWct-Kdh1SNRr7Nas7yukssbFmrtyCcBV93fdFRpfa?gv=true'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/castrosteven/'
export const X_URL = 'https://x.com/castroaillc'

export const SOCIALS = [
  { name: 'LinkedIn', href: LINKEDIN_URL },
  { name: 'X', href: X_URL },
] as const
