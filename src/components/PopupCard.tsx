'use client'

import { useId, useState } from 'react'
import { Modal } from './Modal'

/**
 * A clickable card that opens a popup. Both the card and the popup body are
 * rendered on the server and passed in, so only the open/close state is client-side.
 */
export function PopupCard({
  card,
  popup,
  label,
  className,
}: {
  card: React.ReactNode
  popup: React.ReactNode
  label: string
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <>
      <button type="button" className={`popup-card ${className ?? ''}`} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={label}>
        {card}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} labelledBy={id}>
        <div id={id} className="modal__label-anchor" />
        {popup}
      </Modal>
    </>
  )
}
