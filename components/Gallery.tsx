'use client'
import React from 'react'
import AudioEmbed from './AudioEmbed'

function readStorage() {
  try {
    return JSON.parse(localStorage.getItem('pv_media') || '[]')
  } catch { return [] }
}

export default function Gallery({ user, onLogout }: { user: any, onLogout: () => void }) {
  const [items, setItems] = React.useState(() => readStorage())
  const [caption, setCaption] = React.useState('')
  const [file, setFile] = React.useState<File | null>(null)
  const [modalOpen, setModalOpen] = React.useState(false)

  React.useEffect(() => {
    localStorage.setItem('pv_media', JSON.stringify(items))
  }, [items])

  const handleAdd = async () => {
    if (!file) return alert('Escolha um arquivo (imagem, áudio ou vídeo)')
    const validTypes = ['image/', 'audio/', 'video/']
    if (!validTypes.some(t => file.type.startsWith(t))) return alert('Tipo de arquivo não suportado')
    if (file.size > 50 * 1024 * 1024) return alert('Arquivo muito grande (máx 50MB)')
    const reader = new FileReader()
    reader.onload = () => {
      const src = reader.result as string
      const next = [{ src, caption, id: Date.now(), author: user.user, type: file.type }, ...items]
      setItems(next)
      setCaption('')
      setFile(null)
      setModalOpen(false)
    }
    reader.readAsDataURL(file)
  }

  const handleDelete = (id: number) => {
    const item = items.find(i => i.id === id)
    if (!item) return
    // allow delete only to author
    if (item.author !== user.user) return alert('Sem permissão para remover este item')
    setItems(items.filter(i => i.id !== id))
  }

  const initials = (u: string) => u ? u.slice(0,1).toUpperCase() : '?'

  return (
    <div className="gallery-root">
      <header className="topbar">
        <div className="logoWrap"><img src="/pngpv.png" alt="logo" /></div>
        <div className="profileRight">
          <div style={{textAlign:'right',marginRight:8}}><div style={{fontSize:13,color:'var(--subtext)'}}>Olá,</div><strong style={{fontSize:15}}>{user.user}</strong></div>
          <div className="avatar" title={user.user}>{initials(user.user)}</div>
        </div>
      </header>

      <div className="panel">
        <AudioEmbed />

        <main className="grid" style={{marginTop:8}}>
          {items.length === 0 && <p style={{padding:18,color:'var(--subtext)'}}>Nenhuma mídia ainda — use o botão + para adicionar lembranças.</p>}
          {items.map(it => (
            <article key={it.id} className="card" tabIndex={0}>
              <div className="mediaWrap">
                {it.type.startsWith('image/') && <img src={it.src} alt={it.caption} />}
                {it.type.startsWith('video/') && (
                  <video controls src={it.src} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                )}
                {it.type.startsWith('audio/') && (
                  <audio controls src={it.src} style={{width:'100%'}} />
                )}
              </div>
              <div className="caption">
                <p>{it.caption}</p>
                <div className="meta"><span>por {it.author}</span><span><button className="btnSmall" onClick={()=>handleDelete(it.id)}>Remover</button></span></div>
              </div>
            </article>
          ))}
        </main>
      </div>

      {/* floating add button */}
      <button className="fab" onClick={()=>setModalOpen(true)}>+</button>

      {modalOpen && (
        <div className="modalBack" onClick={()=>setModalOpen(false)}>
          <div className="modal" onClick={(e)=>e.stopPropagation()}>
            <h3>Adicionar mídia</h3>
            <div style={{marginTop:12}}>
              <div className="uploaderRow">
                <input type="file" accept="image/*,audio/*,video/*" onChange={e=>setFile(e.target.files?e.target.files[0]:null)} />
                <input type="text" placeholder="Legenda..." value={caption} onChange={e=>setCaption(e.target.value)} />
                <button className="btnSmall" onClick={handleAdd}>Enviar</button>
              </div>
              <p style={{marginTop:10,color:'var(--subtext)'}}>Tamanhos grandes podem demorar. Máx 50MB.</p>
            </div>
            <div style={{marginTop:12,textAlign:'right'}}><button className="btnSmall" onClick={()=>setModalOpen(false)}>Fechar</button></div>
          </div>
        </div>
      )}

    </div>
  )
}
