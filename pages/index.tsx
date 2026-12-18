import type { NextPage } from "next"
import Head from "next/head"
import Image from "next/image"
import BlogFeed from "../components/BlogFeed"
import card from "../public/milady-card.jpg"

const elsewhere = [
    { name: "X", href: "https://x.com/kar888l" },
    { name: "Forbes", href: "https://www.forbes.pl/biznes/dwoch-22-latkow-z-polski-podbija-doline-krzemowa-nawet-nie-wyrzucalismy-smieci/l9xpn0e" },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/karolproksa/",
    },
    
    {
        name: "Superteam Poland",
        href: "https://x.com/superteampol",
    },
]

const Home: NextPage = () => {
    return (
        <div className='stage'>
            <Head>
                <title>Karol Proksa's blog</title>
                <meta
                    name='description'
                    content='Read my blog articles about technology, economics and fun experiments I do with these two.'
                />
            </Head>

            {/* The half that never moves */}
            <figure className='stage__picture'>
                <div className='stage__frame'>
                    <Image
                        src={card}
                        alt="Karol's milady: a chibi figure in a brown cap with a pom-pom and a green blazer, on a pitch at night"
                        fill
                        style={{ objectFit: "cover", objectPosition: "50% 30%" }}
                        sizes='(min-width: 900px) 47vw, 100vw'
                        placeholder='blur'
                        priority
                    />
                </div>
            </figure>

            <main className='stage__column'>
                <header className='hero'>
                    <h1 className='hero__name'>
                        <span className='block' data-load>
                            Karol Proksa
                        </span>
                    </h1>
                    <div className='hero__body'>
                        {/*
                          INTRO TEXT: write your own here. One short paragraph
                          (about 40 to 60 words) fits best. Links and the
                          highlighted phrase are optional.
                        */}
                        <p
                            className='hero__intro'
                            data-load
                            style={{ "--i": 2 } as React.CSSProperties}>
                            My name is Karol. I'm the co-founder and CEO of{" "}
                            <a
                                className='link'
                                href='https://derpetual.com'
                                target='_blank'
                                rel='noreferrer'>
                                Derpetual
                            </a>
                            , where I'm trying to{" "}
                            <span className='marker'>solve bad luck</span> 
                            <br /><br />
                            Memecoin trader turned magic internet market maker.
                            <br /><br />
                            {"⋆｡°✩"} 888 {"✩°｡⋆"}
                        </p>
                        <div className='hero__lists'>
                            <BlogFeed />
                            <section
                                className='list'
                                data-load
                                style={{ "--i": 7 } as React.CSSProperties}>
                                <h2 className='list__heading'>As seen in</h2>
                                <ul className='links'>
                                    {elsewhere.map(({ name, href }, i) => (
                                        <li
                                            key={href}
                                            data-load
                                            style={
                                                { "--i": 8 + i } as React.CSSProperties
                                            }>
                                            <a
                                                className='links__link'
                                                href={href}
                                                target='_blank'
                                                rel='noreferrer'>
                                                {name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>
                    </div>
                </header>

            </main>
        </div>
    )
}

export default Home
