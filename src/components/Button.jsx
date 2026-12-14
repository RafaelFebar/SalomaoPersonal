import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { LuArrowUpRight } from 'react-icons/lu'
import './Button.css'

gsap.registerPlugin(useGSAP)

const Button = ({ href, children, variant = 'primario', className = '', icone: Icone = LuArrowUpRight, ...props }) => {
  const ref = useRef(null)
  const Tag = href ? 'a' : 'button'

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const el = ref.current
      const moverX = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
      const moverY = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })

      const aoMover = (e) => {
        const { left, top, width, height } = el.getBoundingClientRect()
        moverX((e.clientX - left - width / 2) * 0.25)
        moverY((e.clientY - top - height / 2) * 0.35)
      }
      const aoSair = () => {
        moverX(0)
        moverY(0)
      }

      el.addEventListener('mousemove', aoMover)
      el.addEventListener('mouseleave', aoSair)

      return () => {
        el.removeEventListener('mousemove', aoMover)
        el.removeEventListener('mouseleave', aoSair)
      }
    })
  }, { scope: ref })

  return (
    <Tag
      ref={ref}
      href={href}
      type={href ? undefined : 'button'}
      className={`botao botao--${variant} ${className}`}
      {...props}
    >
      <span className="botao__texto" data-texto={children}>
        <span>{children}</span>
      </span>
      <span className="botao__icone" aria-hidden="true">
        <Icone />
      </span>
    </Tag>
  )
}

export default Button
