import type { AppType } from "next/app"
import Head from "next/head"
import { Geist } from "next/font/google"
import { ThemeProvider } from "~/components/providers/ThemeProvider"
import { api } from "~/utils/api"

import "~/styles/globals.css"

const geist = Geist({
  subsets: ["latin"],
})

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <Head>
        <meta property="og:title" content="Teach Honcho" />
        <meta property="og:description" content="Upload your ChatGPT conversations to Honcho for AI memory management" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://teach-honcho.brennerspear.com/og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Teach Honcho" />
        <meta name="twitter:description" content="Upload your ChatGPT conversations to Honcho for AI memory management" />
        <meta name="twitter:image" content="https://teach-honcho.brennerspear.com/og.png" />
      </Head>
      <div className={geist.className}>
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
  )
}

export default api.withTRPC(MyApp)
