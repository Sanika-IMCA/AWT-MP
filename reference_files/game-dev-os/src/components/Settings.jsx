import React from 'react';

export default function Settings({ currentTheme, setTheme }) {
  const [tempName, setTempName] = React.useState(localStorage.getItem('os_username') || 'USER_STATION');

  const themes = [
    { id: 'matrix', name: 'MATRIX_V1', class: 'bg-black text-green-500', border: 'border-green-500' },
    { id: 'blood', name: 'RED_DAWN', class: 'bg-black text-red-600', border: 'border-red-600' },
    { id: 'ghost', name: 'NEON_ICE', class: 'bg-black text-cyan-400', border: 'border-cyan-400' }
  ];

  const updateIdentity = () => {
    const formatted = tempName.toUpperCase().replace(/\s/g, '_');
    localStorage.setItem('os_username', formatted);
    window.location.reload(); // Hard refresh to sync all network components
  };

  return (
    <div className="space-y-6 font-mono p-2">
      <section>
        <h3 className="text-[10px] text-white opacity-50 mb-2 underline uppercase">System_Identity</h3>
        <div className="flex gap-2">
          <input 
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            className="bg-transparent border border-green-900 p-2 text-xs text-white flex-1 outline-none focus:border-green-500"
          />
          <button 
            onClick={updateIdentity}
            className="border border-green-500 px-3 text-[10px] hover:bg-green-500 hover:text-black"
          >
            APPLY
          </button>
        </div>
      </section>

      <section>
        <h3 className="text-[10px] text-white opacity-50 mb-2 underline uppercase">Visual_Kernel</h3>
        <div className="grid grid-cols-1 gap-2">
          {themes.map(t => (
            <button 
              key={t.id}
              onClick={() => setTheme(t)}
              className={`p-2 border text-left text-xs ${currentTheme.id === t.id ? 'bg-green-500 text-black' : 'border-green-900 text-green-500'}`}
            >
              {t.name} {currentTheme.id === t.id && ' (ACTIVE)'}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
