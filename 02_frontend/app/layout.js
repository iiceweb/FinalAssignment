import './globals.css';

// กำหนด metadata (optional)
export const metadata = {
  title: '🍰 Cake Shop: Handmade Delights',
  description: 'A minimal showcase of delicious cake data.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* 💡 body มีเพียง {children} เพื่อให้แสดงเนื้อหาจาก page.js */}
      <body>
        {children}
      </body>
    </html>
  );
}