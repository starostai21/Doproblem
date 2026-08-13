import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata={title:"Обращения — Новые люди Марий Эл",description:"Подготовка обращений жителей Марий Эл",other:{"codex-preview":"development"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ru"><body>{children}</body></html>}
