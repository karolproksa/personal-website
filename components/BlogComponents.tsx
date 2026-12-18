import React from 'react'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

interface TextI {
	children?: React.ReactNode
}

type hrefType = { href: string; externalHref?: never }
type externalHrefType = { href?: never; externalHref: string }

type LinkI = TextI & (hrefType | externalHrefType)

interface ImgI {
	src: StaticImageData | string
	alt: string
}

// The page's one h1. The components below keep their names; H1 to H3 render h2 to h4.
const TITLE = ({ children }: TextI) => {
	return (
		<h1 className='article__title' data-load>
			{children}
		</h1>
	)
}

const BYLINE = ({ children }: TextI) => {
	return (
		<p className='article__byline' data-load style={{ '--i': 2 } as React.CSSProperties}>
			{children}
		</p>
	)
}

const H1 = ({ children }: TextI) => {
	return (
		<h2 className='heading' data-enter>
			{children}
		</h2>
	)
}

const H2 = ({ children }: TextI) => {
	return <h3 data-enter>{children}</h3>
}

const H3 = ({ children }: TextI) => {
	return <h4>{children}</h4>
}

const P = ({ children }: TextI) => {
	return <p className='article__p'>{children}</p>
}

const I = ({ children }: TextI) => {
	return <span className='italic'>{children}</span>
}

const Q = ({ children }: TextI) => {
	return (
		<blockquote className='article__quote'>
			<p>{children}</p>
		</blockquote>
	)
}

const A = ({ children, href, externalHref }: LinkI) => {
	if (href) {
		return (
			<Link href={href} className='link'>
				{children}
			</Link>
		)
	}
	return (
		<a className='link' href={externalHref} target='_blank' rel='noreferrer'>
			{children}
		</a>
	)
}

const IMG = ({ src, alt }: ImgI) => {
	return (
		<figure className='article__figure' data-enter='settle'>
			<Image src={src} alt={alt} />
		</figure>
	)
}

const CODE = ({ children }: TextI) => {
	return (
		<div className='article__code'>
			<div>
				<code className='font-mono'>{children}</code>
			</div>
			<button
				type='button'
				className='article__copy'
				onClick={() =>
					navigator.clipboard.writeText(children?.toString() || '')
				}
			>
				COPY
			</button>
		</div>
	)
}

const INLINECODE = ({ children }: TextI) => {
	return <code className='article__inline font-mono'>{children}</code>
}

const UL = ({ children }: TextI) => {
	return <ul className='article__list'>{children}</ul>
}

const LI = ({ children }: TextI) => {
	return <li>{children}</li>
}

export { TITLE, BYLINE, H1, H2, H3, P, I, Q, A, IMG, CODE, INLINECODE, UL, LI }
