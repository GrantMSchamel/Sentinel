import './globals.css';

export const metadata = {
  title: 'Sentinel — Multi-Client Security Automation',
  description: 'AI-assisted multi-client security automation dashboard for MSSP/consulting teams.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-base-950 text-slate-200 font-sans antialiased">{children}</body>
    </html>
  );
}
