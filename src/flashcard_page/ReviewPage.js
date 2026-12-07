import Flashcard from "./Flashcard";
import StackNav from "./StackNav";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { fetchCardIDs, fetchCards } from "../services/databaseService";

const ReviewPage = () => {
    const { stackID, stackName } = useParams();
    console.log("stack id: ", stackID);
    console.log("stack name: ", stackName)

    const [cardsInfo, setCards] = useState([]);
    // put the current card's order id in currentCard, which we will use to specify which card it is in cardsInfo
    // need to decide to actually use order_id of card (to add attribute), or not to
    // rn it's in the order of id of cards in this stack i think
    const [currentCard, setCurrentCard] = useState(); // begin with first card of the stack (0th in cardsInfo)
    const [currentCardID, setCurrentCardID] = useState(0);

    // i get all the cards, put them in a list
    // i first set current card to first card (maybe we use id/order number in stack to correspond to list)
    // the nav bar show the next 4 / or next 2
    // nav bar always display current-2, current-1, current, current+1, current+2
    // if current is 0, then don't display current-2 and current-1 (like if it's negative)
    // u can decide the logic, maybe when it's negative, then we show current +3 and +4 instead?
    // navbar display the given cards, review page either pass 5 card info to navbar to display
    // or it pass all cards info to navbar, and a current id

    // useEffect only runs after rendering happens, so if you are using states that gets changed
    // by use effect, you need to deal with the case where the states don't exist yet!
    useEffect(() => {
            async function loadCards() {
                // Get all the card ids corresponding to the stackID that triggered the ReviewPage
                const stackCards = await fetchCardIDs(stackID);

                // Extract each stackCard's card_id, put in an array
                const id_array = stackCards.map(item => item.card_id);

                // Use fetchCards with the ids fetched, get all cards' info
                const data = await fetchCards(id_array);

                // Set the cards state into the array of cards' info
                setCards(data)
                setCurrentCard(data[0])
                setCurrentCardID(0)
            }
            loadCards();
        }, []);

        

    return ( 
        <div className="content">
            <h2>Review Page</h2>
            {/* if it's a lesson stack, put unit, lesson number, and theme as stackname */}
            <h3>Stack: {stackName}</h3> 

            <div className="flashcard-stack-content">
                <div className="current-card">
                    {/* I think something is wrong with this passing info?? */}
                    {console.log("Current card info: ", currentCard)}
                    {currentCard && <Flashcard info={cardsInfo[currentCardID]}></Flashcard>}
                </div>

                <div className="flashcard-nav-panel">
                    {/* should change them to something else that's not flippable
                    but change the current card to clicked card and centering of nav bar to current card
                    when clicked, so should still be button */}
                    {cardsInfo.length > 0 && <StackNav allCards={cardsInfo} currentID={currentCardID}></StackNav>}
                </div> 
            </div>

            <button>Add Card</button>
        </div>
     );
}

export default ReviewPage;

// Notes:
// remember to await an async function's return if u wanna store reuslts in a variable
// otherwise u only get a Promise, not actual data!

// TODO: 12/06 Now that the display for nav bar works, time to make it functional!
// 1. change central card on click
// 2. change central card by arrow
// 3. center the nav bar around the central card
// 4. make the UI for nav bar better V