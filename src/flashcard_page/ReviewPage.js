import Flashcard from "./Flashcard";
import StackNav from "./StackNav";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { fetchStackCards } from "../services/databaseService";

const ReviewPage = () => {
    const { stackID, stackName } = useParams();

    const [stackCards, setCards] = useState([]); // all the cards in the current order (order id on load)
    const [currentCardID, setCurrentCardID] = useState([]); // current card id, not order index
    const [currentCardInfo, setCurrentCardInfo] = useState([])

// what is on the screen?
// stacknav with adjacent cards to current card showing, and current card in center

// what should app know?
// which cards are in the stack, what are the cards' content, the order of the cards in the stack
// which card is the current card (id or order_id?)

// what should user be able to change?
// edit a card's content, delete a card, add a card at any position (if it's not a lesson stack)
// change a card's order

// Who needs what information?
// - review page can get all the information so it passes down to stacknav and currentcard
// - review page needs to know which card is current card so it can render a flashcard in center
// - stack nav needs to know which card is current card so it can render a number of nav items with
// current flashcard as the center (for example 3 cards next and before the current card)
// - nav item when clicked, should notify StackNav that it is now the current card
// - stacknav should also be able to change current card when needed, such as during first load?
// - nav item when dragged, will change its order in the stack
// - when nav item is held, option shows to delete it or add a card next or before it
// - when current card is held, option shows to delete it or edit it
// - 
// Who should give who information?
// - nav item: tell stacknav when it is being acted on, stack nav will then decide what to do
// - the flashcard being rendered as current card: tell review page when it's being acted on
// - nav item clicked -> stack nav (see the id of that card and set the current card id to that id)
// -> review page state variable is changed by stack nav and rerender
// 
// review page just in charge of rendering using the order that stack nav tells it?
// stack nav is the setter of the order usually besides the first load where review page sets
// after loading cards
// when nav item is acted on -> tell stack nav, 
// then stack nav update using setter provided by review page
// 
// so the children will tell its direct parent what action happened to it,
// their parent are in charge of setting state using the state setters passed to them

// review page owns the states, stacknav usually sets them
// review page is in charge of rendering only
// stacknav will be in charge of calculating and updating states
// children are in charge of reporting only
// 
// first load vs. other changes?
// just use states anyway, rerender when state change anyway
// 
// States:
// all the cards
// the order of cards
// current card id
// (current card info can just be derived from all the cards and current card id by look up)
// 
// we read it from db once, and then the rest of program can change it
// when it's changed we can save to db the changes before the webpage is changed
// [b, c, a] each card's index in the array of cards should match the actual order ids
// 


    // useEffect only runs after rendering happens, so if you are using states that gets changed
    // by use effect, you need to deal with the case where the states don't exist yet!
    useEffect(() => {
            async function loadCards() {
                // Get all the card ids corresponding to the stackID that triggered the ReviewPage
                const data = await fetchStackCards(stackID); // returns in the order of order_in_stack
    
                // Set the cards state into the array of cards' info
                setCards(data)
                setCurrentCardID(data[0].card_id)
                setCurrentCardInfo(data[0].cards) // the card info object of first card??
            }
            loadCards();
        }, []);

    // add another useEffect, when drop of a card happens, or when allStackCards is changed
    // we reload this updated allStackCards back to database to 
    // update the order of cards in the stack


    return ( 
        <div className="content">
            <h2>Review Page</h2>
            {/* if it's a lesson stack, put unit, lesson number, and theme as stackname */}
            <h3>Stack: {stackName}</h3> 

            <div className="flashcard-stack-content">
                <div className="current-card">
                    {/* I think something is wrong with this passing info?? */}
                    {currentCardID && <Flashcard info={currentCardInfo}></Flashcard>}
                </div>

                <div className="flashcard-nav-panel">
                    {/* should change them to something else that's not flippable
                    but change the current card to clicked card and centering of nav bar to current card
                    when clicked, so should still be button */}
                    {stackCards.length > 0 && 
                        <StackNav allStackCards={stackCards} currentID={currentCardID} 
                            setCurrentID={setCurrentCardID} setCurrentInfo={setCurrentCardInfo}
                            setCardsArray={setCards}>
                        </StackNav>
                    }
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


// i get all the cards, put them in a list
    // i first set current card to first card (maybe we use id/order number in stack to correspond to list)
    // the nav bar show the next 4 / or next 2
    // nav bar always display current-2, current-1, current, current+1, current+2
    // if current is 0, then don't display current-2 and current-1 (like if it's negative)
    // u can decide the logic, maybe when it's negative, then we show current +3 and +4 instead?
    // navbar display the given cards, review page either pass 5 card info to navbar to display
    // or it pass all cards info to navbar, and a current id
