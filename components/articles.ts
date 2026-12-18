export interface Article {
    name: string
    date: string
    href: string
}

// Newest first.
export const articles: Article[] = [
    {
        name: "The Shitcoin Thesis",
        date: "31 Jul 2024",
        href: "/blog/the-shitcoin-thesis",
    },
    {
        name: "Using LLMs for Super High Level Programming",
        date: "15 Sep 2023",
        href: "/blog/using-llms-for-super-high-level-programming",
    },
]
