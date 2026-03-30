import React from 'react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Mentoring', href: '#teaching' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-[78%] min-w-[900px] items-center justify-between">
        <a href="#home" className="text-lg font-semibold tracking-tight text-slate-900">
          June
        </a>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500 transition-colors duration-200 hover:text-slate-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;