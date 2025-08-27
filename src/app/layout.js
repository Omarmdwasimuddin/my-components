import "./globals.css";
import { Toaster } from 'react-hot-toast'

export function generateMetadata() {
  return {
    title: "Backend API & PRISMA ORM",
    description: "A description of my app",
  };
}


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Toaster position="top-center" toastOptions={{duration:3000, style:{background:'#333',color:'#fff',fontSize:'14px'},}} reverseOrder={false} />
        {children}
      </body>
    </html>
  );
}
