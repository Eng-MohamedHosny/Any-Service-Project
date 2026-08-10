import { Link } from 'react-router-dom'

function ArrowIcon() {
  return (
    <svg className="h-[1.8rem] w-[1.8rem] text-text-secondary transition-colors duration-200 group-hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  )
}

export default function ServiceCard({ title, description, image, to, onClick }) {
  const cardClassName = 'group flex cursor-pointer flex-col rounded-lg border border-border bg-white p-[2rem] text-right transition-all duration-300 hover:-translate-y-[5px] hover:border-border-hover hover:shadow-xl'
  const content = (
    <>
      <div className="mb-[1.6rem] flex h-[14rem] w-full items-center justify-center">
        <img
          src={image || '/images/placeholder.png'}
          alt={title}
          className="max-w-full max-h-full object-contain"
          onError={(event) => { event.currentTarget.src = '/images/placeholder.png' }}
          loading="lazy"
        />
      </div>
      <div className="flex flex-col flex-1">
        <h3 className="mb-[0.6rem] text-right font-suisse text-[1.7rem] font-bold text-text-primary">{title}</h3>
        <p className="mb-[1.6rem] flex-1 text-right text-[1.35rem] leading-[1.6] text-text-secondary">{description}</p>
        <span className="flex h-[3.6rem] w-[3.6rem] items-center justify-center self-start rounded-full border border-border bg-white transition-all duration-200 group-hover:border-brand group-hover:bg-brand" aria-hidden="true"><ArrowIcon /></span>
      </div>
    </>
  )

  if (to) return <Link to={to} className={cardClassName}>{content}</Link>

  return (
    <button type="button" onClick={onClick} className={cardClassName}>
      {content}
    </button>
  )
}
