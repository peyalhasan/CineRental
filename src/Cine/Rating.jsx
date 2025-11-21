
import Star from '../assets/Svgs/star.svg'

const Rating = ({value}) => {
   const stars = Array(value).fill(Star)
    return (
        <div className='flex'>
            {
                stars.map((star, index) => <img 
                src={star} 
                key={index} 
                width='14'
                height='14'
                alt='Star' /> )
            }
        </div>
    );
};

export default Rating;