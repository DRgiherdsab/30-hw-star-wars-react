import {useEffect, useState} from "react";
import {baseURL} from "../utils/constants.js";


const OpeningCrawl = () => {
    const [openingCrawl, setOpeningCrawl] = useState();
    useEffect(() => {
        const epi = Math.floor(Math.random() * 6 + 1)
        fetch(`${baseURL}/v1/films/${epi}`)
            .then(res => res.json())
            .then(data => setOpeningCrawl(data.opening_crawl))
            .catch(() => setOpeningCrawl(`Error`));
        return () => console.log("Opening Crawl was unmounted");
    }, [])
    if (openingCrawl) {
        return (
            <p className="far-galaxy fs-2 lh-2">
                {openingCrawl}
            </p>
        )
    } else {
        return (
            <p className="far-galaxy fs-2 lh-2">
                <span className={'spinner-border'}></span>
                Loading<span className={'spinner-grow spinner-grow-sm'}></span>
            </p>
        )
    }

}

export default OpeningCrawl;