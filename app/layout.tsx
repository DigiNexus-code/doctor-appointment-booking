import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dr M.tayyab',
  description: 'Created by Mr.Amir',
  developer: 'Mr.Amir',
}

// Monaco Environment configuration
const monacoScript = `
if (typeof window !== 'undefined') {
  window.MonacoEnvironment = {
    getWorkerUrl: function (moduleId, label) {
      return \`data:text/javascript;base64,\${btoa(\`
        self.MonacoEnvironment = { baseUrl: 'https://unpkg.com/monaco-editor@latest/min/' };
        importScripts('https://unpkg.com/monaco-editor@latest/min/vs/base/worker/workerMain.js');
      \`)}\`;
    }
  };
}
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        {/* Monaco Editor Web Worker Script */}
        <script dangerouslySetInnerHTML={{ __html: monacoScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}