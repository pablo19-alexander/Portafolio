import React from 'react'

// Convierte texto plano con marcadores **negrita** en nodos React.
export function rich(text) {
  const parts = String(text).split(/\*\*(.+?)\*\*/g)
  return parts.map((part, i) =>
    i % 2 === 1
      ? <b key={i}>{part}</b>
      : <React.Fragment key={i}>{part}</React.Fragment>
  )
}
