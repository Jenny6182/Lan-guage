import NavItem from "./NavItem";


// Nav bar for going through a stack
// shows all cards (within a range, for example the 5 cards centering around current card)
// change current one to next one when click right arrow or clicked that one
// change the current card to the one that's clicked in nav

// not sure how to pass props properly here
// but this component should receive all cards' info in an array + current card id

// and then just use map to make the corresponding NavItems (current card, -2, -1, +1, +2)
const StackNav = ({ allCards, currentID }) => {
    // remember, props passing is NOT positional, you gotta use the same name as what it's called when passed
    const cardArray = allCards;
    const endID = (cardArray.length - 1);
    const centerCardID = Number(currentID);
    const rangedCards = getRangedCards(centerCardID);

    function getRangedCards(current) {
        let rangedCards = [];
        let ids = [current-3, current-2, current-1, current, current+1, current+2, current+3];

        for (const id of ids) {
            // check that the id is within range
            if ((0 <= id) && (id <= endID)) {
                console.log("YES in range")
                rangedCards.push(cardArray[id]) // if it is, add it to rangedCards
            } else (console.log("card id not in range")) // else, don't do anything
        };

        return rangedCards;
    }

    return ( 
        // give classname to the div surrounding the inner component
        <div className="flashcard-nav-items-container">
            {rangedCards.map((card) => (
                <NavItem key={card.id} info={card}/>
            ))}           
        </div> 
     );
}

export default StackNav;