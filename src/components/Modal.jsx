import { createPortal } from 'react-dom'

// Окно рендерим прямо в <body>, а не внутри страницы. Иначе на iPhone прокручиваемый
// .main (с -webkit-overflow-scrolling) запирает окно в своём слое, и нижнее меню
// оказывается поверх окна и закрывает кнопку «Сохранить».
export default function Modal({ onClose, children, wide }) {
  return createPortal(
    <div className="ov" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={'md' + (wide ? ' wide' : '')}>{children}</div>
    </div>,
    document.body
  )
}
