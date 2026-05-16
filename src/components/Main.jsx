import StoryText from "./MainComp/StoryText.jsx";
import HeroWalker from "./MainComp/HeroWalker.jsx";
import DTeam from "./MainComp/DTeam.jsx";

const Main = () => {
    return (
        <main className="clearfix">
            <HeroWalker/>
            <DTeam/>
            <StoryText/>
        </main>
    )
}

export default Main;