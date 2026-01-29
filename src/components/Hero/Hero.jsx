import './Hero.css'

const Hero = ({image , title , description , btn}) => {
    return (
        <div className='hero'>
            <img src={image} alt="" />
            <h1>{title}</h1>
            <p>{description}</p>
            {btn && <button>{btn}</button>}
            
        </div>
    )
}

export default Hero
