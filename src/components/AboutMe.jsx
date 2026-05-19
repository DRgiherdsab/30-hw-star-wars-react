import {baseURL, itIsATrap} from "../utils/constants.js";
import React, {useEffect} from "react";

const AboutMe = () => {
    const [aboutMe, setAboutMe] = React.useState()
    useEffect(() => {
        const epi = Math.floor(Math.random() * 50 + 1)
        fetch(`${baseURL}/v1/peoples/${epi}`)
            .then(res => res.json())
            .then(info => setAboutMe(info))
            .catch(() => setAboutMe('Error'))
        return () => {
            console.log("About me was unmounted")
        }
    }, [])
    if (aboutMe) {
        return (
            <div className="far-galaxy fs-2">
                <p>Name: {aboutMe.name}</p>
                <p>Created: {aboutMe.created}</p>
                <p>Gender: {aboutMe.gender}</p>
                <p>Hair color: {aboutMe.hair_color}</p>
                <p>Skin color: {aboutMe.skin_color}</p>
                <p>Height: {aboutMe.height} sm</p>
                <p>Eye color: {aboutMe.eye_color}</p>
                <p>Mass: {aboutMe.mass} kg</p>
                <p>Home world: {aboutMe.homeworld}</p>
                <p>Birth year: {aboutMe.birth_year}</p>
                <img className={"col-sm-6 p-1"} src={itIsATrap} alt='lol'/>
            </div>
    )
    } else {
        return (
            <p className="far-galaxy fs-2 lh-2">
                <span className={'spinner-border'}></span>
                <span className={'spinner-grows-sm'}>OOOOpss...</span>
            </p>
        )
        // }
    }
}
export default AboutMe;