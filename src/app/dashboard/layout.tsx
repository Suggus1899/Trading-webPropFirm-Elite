'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Mis Cuentas', href: '/dashboard' },
    { name: 'Certificados', href: '/dashboard/certificates' },
    { name: 'Afiliados', href: '/dashboard/affiliates' },
    { name: 'Perfil', href: '/dashboard/profile' },
  ];

  return (
    <div className="min-h-screen bg-bgMain text-textMain flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-borderGlass bg-bgGlass">
        <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-textMain text-transparent bg-clip-text">PropFirm Elite</h2>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-bgGlass border border-borderGlass rounded"
        >
          {isMobileMenuOpen ? 'X' : 'Menu'}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${isMobileMenuOpen ? 'block' : 'hidden'} 
        md:block w-full md:w-64 bg-bgGlass border-r border-borderGlass flex-shrink-0
      `}>
        <div className="hidden md:block p-6 border-b border-borderGlass">
          <h2 className="text-2xl font-extrabold bg-gradient-to-r from-primary to-textMain text-transparent bg-clip-text">PropFirm Elite</h2>
        </div>
        <nav className="p-4 flex flex-col gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary text-black' 
                    : 'text-textMuted hover:bg-bgGlassHover hover:text-textMain'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
