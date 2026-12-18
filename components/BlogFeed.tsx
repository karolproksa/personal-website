import React from "react"
import Link from "next/link"
import { articles } from "./articles"

const BlogFeed = () => {
    return (
        <section
            id='articles'
            className='list'
            data-load
            style={{ "--i": 4 } as React.CSSProperties}>
            <h2 className='list__heading'>Writings</h2>
            <ul>
                {articles.map(({ name, date, href }, i) => (
                    <li
                        key={href}
                        data-load
                        style={{ "--i": 5 + i } as React.CSSProperties}>
                        <Link href={href} className='row'>
                            <span className='row__name'>{name}</span>
                            <span className='row__value'>{date}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default BlogFeed
