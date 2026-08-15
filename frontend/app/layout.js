import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pokedex",
  description: "Save your favorite pokemons and view their details",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {/* Barra de Navegación Superior */}
        <header className="navbar">
          <div className="nav-left">
            <Link href="/">
              <div className="logo">PokéApp</div>
            </Link>
            <Link href="/add">
              <span className="plus-btn nav-link">+ Agregar pokemon</span>
            </Link>
          </div>
          <div className="nav-right">
            <span className="nav-link">Opciones</span>
            <div className="user-pill">Entrenador</div>
          </div>
        </header>
        
        {children}
      </body>
    </html>
  );
}
