import { ReactNode } from 'react'

type Props = { title: string; icon?: string; children: ReactNode; className?: string }

/** Kartu dengan header judul (ENVIRONMENT, CONTROL SYSTEM, dll). */
export default function Panel({ title, icon, children, className = '' }: Props) {
  return (
    <section className={`panel ${className}`}>
      <header className="panel-head">
        {icon && <span className="ico">{icon}</span>}
        {title}
      </header>
      <div className="panel-body">{children}</div>
    </section>
  )
}
