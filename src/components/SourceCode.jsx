import React, { useState } from 'react'

export default function SourceCode() {
  const snippets = {
    'PlayerController.cs': `void Update() {\n  float move = Input.GetAxis("Vertical");\n  rb.AddForce(transform.forward * move * speed);\n}`,
    'Shader.hlsl': `float4 frag (v2f i) : SV_Target {\n  float4 col = tex2D(_MainTex, i.uv);\n  return col * _EmissionColor;\n}`
  }
  const [active, setActive] = useState('PlayerController.cs')

  return (
    <div className="flex h-full font-mono text-[10px]">
      <div className="w-1/3 border-r border-green-900 p-2 space-y-2">
        {Object.keys(snippets).map(name => (
          <div key={name} onClick={() => setActive(name)} className={`cursor-pointer ${active === name ? 'text-white' : 'text-green-800'}`}>
            {name}
          </div>
        ))}
      </div>
      <div className="w-2/3 p-2 bg-black/50 overflow-hidden">
        <pre className="text-green-400"><code>{snippets[active]}</code></pre>
      </div>
    </div>
  )
}
