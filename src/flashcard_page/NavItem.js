
// put nav item code here

const NavItem = ({ info, setCurrentID }) => {
    const chinese = info.cards.ch_name;
    const english = info.cards.en_name;

    const handleClick = () => {
        setCurrentID(info.card_id)
    }

    return ( 
        // but also give individual component a container
        <button className="flashcard-nav-item" onClick={handleClick}>
            <h2>{chinese}</h2> 
            <h3>{english}</h3>
        </button>    
     );
}

export default NavItem;