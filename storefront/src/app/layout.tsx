import WhatsAppContactButton from "@modules/common/components/whatsapp-contact-button"
import { getLocale } from "@lib/i18n/server"
import { LocaleProvider } from "@lib/i18n/client"
import "styles/i18n.css"
import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const locale = await getLocale()
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} data-mode="light">
      <body>
        <LocaleProvider locale={locale}>
          <main className="relative">{props.children}</main>
          <WhatsAppContactButton
            label="WhatsApp"
            message="Merhaba, Pip Garden ürünleri hakkında bilgi almak istiyorum."
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-30 h-12 w-12 rounded-full bg-[#087c51] text-white shadow-lg hover:bg-[#056441] small:right-6 small:w-auto small:px-5 [&>span]:hidden small:[&>span]:inline"
          />
        </LocaleProvider>
      </body>
    </html>
  )
}
