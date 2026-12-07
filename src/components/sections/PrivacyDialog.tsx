import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { fullAddress, site } from '../../config/site'

const hash = '#privacy'

export function PrivacyDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const open = () => {
      const dialog = dialogRef.current
      if (dialog && !dialog.open) dialog.showModal()
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.(`a[href="${hash}"]`)
      if (!link) return
      event.preventDefault()
      open()
    }
    if (window.location.hash === hash) open()
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const onClose = () => {
    if (window.location.hash === hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="privacy-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
      className="m-auto max-h-[88dvh] w-[min(42rem,calc(100vw-2rem))] border border-line bg-coal p-0 text-paper"
    >
      <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-line bg-coal px-6 py-5 sm:px-8">
        <h2 id="privacy-title" className="text-xl font-semibold">
          Политика за поверителност
        </h2>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Затвори"
          className="grid size-10 place-items-center border border-line transition-colors hover:border-gold hover:text-gold-soft"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="space-y-5 px-6 py-6 leading-relaxed text-mist sm:px-8">
        {site.demoMode && (
          <p className="border border-gold/40 bg-gold/5 p-4 text-paper">
            Това е примерен текст. Преди публикуване на реалния сайт политиката трябва да бъде съобразена с
            дейността на бизнеса и прегледана от юрист.
          </p>
        )}
        <p>
          {site.name} ({fullAddress}) обработва личните данни, които ни предоставяте чрез формата за контакт, по телефон
          или имейл, единствено за да отговорим на запитването ви и да организираме посещението ви в студиото.
        </p>
        <p>
          Обработваме име, телефон, имейл и информацията, която сами включите в съобщението. Не предоставяме данните
          на трети лица за маркетингови цели и ги съхраняваме само толкова дълго, колкото е необходимо за изпълнение на
          заявката или според изискванията на закона.
        </p>
        <p>
          Имате право на достъп, коригиране и изтриване на данните си, както и право на възражение срещу
          обработването им. Можете да упражните правата си, като ни пишете на{' '}
          <a href={`mailto:${site.contact.email}`} className="text-paper underline decoration-gold/60 underline-offset-4">
            {site.contact.email}
          </a>
          . Имате право и на жалба до Комисията за защита на личните данни.
        </p>
      </div>
    </dialog>
  )
}
