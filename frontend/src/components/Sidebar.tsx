const menu = [
  { label: 'Home', active: true },
  { label: 'AI Chat' },
  { label: 'Image Studio' },
  { label: 'Video Studio' },
  { label: 'Voice Studio' },
  { label: 'Documents' },
  { label: 'Developer Tools' },
  { label: 'My Workspace' },
  { label: 'Subscriptions' },
  { label: 'Settings' },
  { label: 'Help & Support' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-[#0A1030] border-r border-white/10 flex flex-col p-4">
      <div className="flex items-center gap-2 px-2 py-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center font-bold">S</div>
        <div>
          <p className="font-bold leading-none">SnapLumi AI</p>
          <p className="text-[11px] text-white/50">Ideas. Intelligence. Innovation.</p>
        </div>
      </div>

      <nav className="mt-4 space-y-1 flex-1">
        {menu.map((item) => (
          <button
            key={item.label}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm ${
              item.active
                ? 'bg-violet-600 text-white font-semibold'
                : 'text-white/70 hover:bg-white/5 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="border-t border-white/10 pt-4">
        <div className="flex items-center gap-2 px-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center font-bold text-sm">A</div>
          <div>
            <p className="text-sm font-semibold leading-none">AfiZa_Zenior</p>
            <p className="text-[11px] text-white/50">Founder</p>
          </div>
        </div>
        <button className="mt-3 w-full bg-gradient-to-r from-violet-600 to-blue-500 py-2.5 rounded-xl text-sm font-semibold">
          Upgrade to Pro
        </button>
        <button className="mt-2 w-full py-2 text-sm text-white/60 hover:text-white">Logout</button>
      </div>
    </aside>
  )
}