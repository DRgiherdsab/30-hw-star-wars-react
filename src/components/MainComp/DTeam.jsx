import {friends} from "../../utils/constants.js";
const DTeam = () => {
    return (
        <div>
            <section className="float-end w-50 row border border-warning rounded-bottom-5 ms-1 me-0">
                <h2 className="text-center">Dream team</h2>
                {friends.map((friend, index) => {
                        let className = "col-sm-4 p-1"
                        if (index === 6) {
                            className += " rounded-bottom-left"
                        }
                        if (index === 8) {
                            className += " rounded-top-right"
                        }
                        return (
                            <img key={index} className={className} src={friend} alt="Friend"/>
                        )
                    }
                )}
            </section>
        </div>

    );
};

export default DTeam;