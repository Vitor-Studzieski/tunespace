import '../styles/reset.css'
import '../styles/globals.css'

export const metadata = {
  title: 'TuneSpace',
  description: 'Seu streaming de música',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        {children}
      </body>
    </html>
  )
}