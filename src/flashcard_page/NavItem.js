
// put nav item code here

const NavItem = ({ info }) => {
    const chinese = info.ch_name;
    const english = info.en_name;

    return ( 
        // but also give individual component a container
        <button className="flashcard-nav-item">
            <h2>{chinese}</h2> 
            <h3>{english}</h3>
        </button>    
     );
}

export default NavItem;