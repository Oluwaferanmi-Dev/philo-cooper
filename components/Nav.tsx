'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/editorial', label: 'Editorial' },
    { href: '/commercial', label: 'Commercial' },
    { href: '/digitals', label: 'Digitals' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 right-0 p-6 sm:p-10 z-40">
      <ul className="flex flex-col items-end gap-3 sm:gap-4 font-mono text-xs sm:text-sm">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <li key={link.href}>
              <Link 
                href={link.href}
                className={`transition-colors duration-300 hover:text-rust ${
                  isActive ? 'text-off-white font-medium' : 'text-mid-gray'
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
