
import './globals.css';

export const metadata = {
  title: "Saurav Ghimire Portfolio",
  description: "Robotics • AI • Vision • LLMs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
