import { assetUrl } from "../services/databaseService";

const Audio = ({ info }) => {
    const path = info.path
    const caption = info.caption
    console.log(caption)
    // TODO: add caption in database for audio's content jsonb column
    // including chinese text, pinyin text, and english text

    return (
        <div className='audio-container'>
            <audio controls src={assetUrl(path)} alt={caption}></audio>
            <div className='caption'>
                <div className='chinese-text'>{caption.text}</div>
                <div className='pinyin-text'>{caption.pinyin}</div>
                <div className='english-text'>{caption.translation}</div>
            </div>
        </div>
    )

}


export default Audio;