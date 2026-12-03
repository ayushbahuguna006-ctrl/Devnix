'use client'
import { usePathname } from 'next/navigation'

import Link from 'next/link'
import { useState } from 'react'
import {
  Code2,
  LayoutDashboard,
  FolderGit2,
  MessageSquare,
  Settings,
  Menu,
  Boxes,
  X,
} from 'lucide-react'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 top-4 z-[60] rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
        aria-label="Toggle sidebar"
      >
        {isOpen ? "" : <Menu  size={22} />}
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

     
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-64 flex-col
          border-r border-white/10 bg-[#0B0D12]
          transition-transform duration-300
          md:static md:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex h-16 items-center gap-3 border-b border-white/10 pl-7">
          <h1 className="text-xl mt-1 font-bold">DEVNIX</h1>
          <Boxes size={25} className='mt-1'/>
        </div>

        <nav className="flex-1 space-y-2 p-4">
          <Link
            href="/dashboard"
            onClick={() => setIsOpen(false)}
         className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition ${
  pathname === '/dashboard'
    ? 'bg-blue-500/10 text-blue-400'
    : 'text-gray-400 hover:bg-white/5 hover:text-white'
}`}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            href="/dashboard/repositories"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition ${
  pathname === '/dashboard/repositories'
    ? 'bg-blue-500/10 text-blue-400'
    : 'text-gray-400 hover:bg-white/5 hover:text-white'
}`}
          >
            <FolderGit2 size={19} />
            Repositories
          </Link>

          <Link
            href="/dashboard/chat"
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition ${
  pathname === '/dashboard/chat'
    ? 'bg-blue-500/10 text-blue-400'
    : 'text-gray-400 hover:bg-white/5 hover:text-white'
}`}
          >
            <MessageSquare size={19} />
             Chat
          </Link>
        </nav>

        <div className="border-t border-white/10 p-4">
          <Link
            href="/dashboard/settings"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-gray-400 hover:bg-white/5 hover:text-white"
          >
            <Settings size={19} />
            Settings
          </Link>
        </div>
      </aside>
    </>
  )
}
