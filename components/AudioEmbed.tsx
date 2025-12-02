'use client'
import React from 'react'

export default function AudioEmbed() {
  const src = '/musicone.mp3'
  return (
    <div style={{maxWidth:720,margin:'6px auto',borderRadius:10,overflow:'hidden'}}>
      <audio controls preload="metadata" style={{width:'100%',background:'transparent'}}>
        <source src={src} type="audio/mpeg" />
        Seu navegador não suporta o elemento de áudio.
      </audio>
    </div>
  )
}
