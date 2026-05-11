import "./globals.css"

export const metadata = {
  title: "Move & Miam",
  description: "Suivi des repas",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}