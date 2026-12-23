import NavItem from "./NavItem";
import { useState, useEffect } from "react";

// Nav bar for going through a stack
// shows all cards (within a range, for example the 5 cards centering around current card)
// change current one to next one when click right arrow or clicked that one
// change the current card to the one that's clicked in nav

// not sure how to pass props properly here
// but this component should receive all cards' info in an array + current card id

// and then just use map to make the corresponding NavItems (current card, -2, -1, +1, +2)
const StackNav = ({ allStackCards, currentID, setCurrentID, setCurrentInfo, setCardsArray}) => {
    // remember, props passing is NOT positional, you gotta use the same name as what it's called when passed

    const [rangedCards, setRangedCards] = useState([]);
    let last_pos = allStackCards.length - 1


    // assume allStackCards is always in correct order AND order_in_stack = array position
    function findRangedCards(currentID) {
        const resultArray = []

        const currentCard = findCard(currentID)
        const currentPosition = Number(currentCard.order_in_stack)

        console.log("First stack card: ", allStackCards[0])

        console.log("CURRENT POSITION: ", currentPosition)
        console.log("FIRST POS: ", currentPosition-2)
        console.log("LAST POS: ", currentPosition+2)

        for (let i=currentPosition-2; i<=currentPosition+2 ; i++) {
            
            if (i < 0 || i > last_pos) {
                // don't do anything, out of range
                console.log("INDEX ", i ," IS OUT OF RANGE!")
            } else {
                console.log("position to push: ", i)
                const cardToPush = allStackCards[i]
                resultArray.push(cardToPush)
                console.log("PUSHED CARD: ", cardToPush)
            }
        }

        setRangedCards(resultArray) // set ranged cards to this new array
        console.log("RANGED CARDS: ", resultArray)
    }

    function findCard(id) {
        const card = allStackCards.find(item => item.card_id === currentID);
        return card
    }

    // find current card again every time currentID is changed
    useEffect(() => {
        const current_card = findCard(currentID) // returns stackcard
        setCurrentInfo(current_card.cards) // we set info to only the cards attribute of stackcard
    }, [currentID]);

    // find ranged cards to display in nav bar again every time allStackCards is changed
    // for example, when order of cards in allStackCards is changed
    useEffect(() => {
        findRangedCards(currentID) 
    }, [allStackCards, currentID])  // or should this be called only when order of current stacknav range is changed??


    return ( 
        // give classname to the div surrounding the inner component
        <div className="flashcard-nav-items-container">
            {rangedCards.map((stackCard) => (
                <NavItem key={stackCard.card_id} info={stackCard} 
                setCurrentID={setCurrentID}/>
            ))}           
        </div> 
     );
}





// TODO:
// make clicked card in nav bar the center card V
// finish displaying ranged cards V
// move the center card when clicking other cards V
// check why is it that the number of displayed cards is not 5 when reaching middle card??  V
// (she you) but is 5 when doing the (he you)?? V
// lol it's because the database order_in_stack start with 1 not 0 lol
// figure out how to do reordering/order so we can reorder card
// and then how to add / delete card
// add button to go to next card when want to see more nav item in nav bar
// when we change current card need to flip back the card to front!!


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


export default StackNav;