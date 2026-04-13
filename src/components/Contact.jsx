import React from 'react'

export default function Contact() {
  const links = [
    { label: 'GITHUB', url: 'https://github.com/yourusername', icon: '🔗' },
    { label: 'LINKEDIN', url: 'https://linkedin.com/in/yourusername', icon: '👤' },
    { label: 'EMAIL', url: 'mailto:sanika@example.com', icon: '✉️' }
  ]

  return (
    <div className="space-y-6 p-2">
      <p className="text-xs text-green-700 animate-pulse">{"==> UPLINK_AVAILABLE"}</p>
      {links.map((link, i) => (
        <a 
          key={i} 
          href={link.url} 
          target="_blank" 
          className="flex items-center justify-between border-b border-green-900 pb-2 hover:text-white transition-colors group"
        >
          <span>{link.icon} {link.label}</span>
          <span className="opacity-0 group-hover:opacity-100 text-[10px]">EXECUTE {"->"}</span>
        </a>
      ))}
    </div>
  )
}
