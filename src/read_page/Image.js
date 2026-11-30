import { assetUrl } from "../services/databaseService";

const Image = ({ info }) => {
    const path = info.path
    const caption = info.caption
    console.log(caption)

    return (
        <figure className='image-container'>
            <img src={assetUrl(path)} alt={caption} className='image'/>
            <figcaption className='caption'>
                <div className='chinese-text'>{caption.text}</div>
                <div className='pinyin-text'>{caption.pinyin}</div>
                <div className='english-text'>{caption.translation}</div>
            </figcaption>
        </figure>
    )

}

export default Image;
