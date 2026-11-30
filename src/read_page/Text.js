import {useState} from "react";

const Text = ({ info }) => {
    const speaker = info.content.speaker
    const chinese = info.content.text
    const pinyin = info.content.pinyin
    const english = info.content.translation

    const [show, setShow] = useState(false);

    function showEnglish() {
        setShow(!show)
    }

    return (
        <div className="text">
            <div className="main-text" style={{ display: "flex", gap: "8px" }}>
                <span className='speaker'>{speaker}: </span> 
                <div>
                    <div className='chinese-text'>{chinese}</div>
                    <div className='pinyin-text'>{pinyin}</div>
                    {show && <div className='english-text'>{english}</div>}
                    <button className='show-translation-button' onClick={showEnglish}>
                        {!show && <div>Show translation</div>}
                        {show && <div>Hide translation</div>}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Text;