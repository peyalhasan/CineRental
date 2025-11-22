import { useContext, useState } from "react";
import { getImgUrl } from "../utils/cine-utility";
import Rating from "./Rating";
import MovieDetails from "./MovieDetails";
import { MovieContext } from "../Context/index";
import { toast } from "react-toastify";



const MovieCard = ({ movie }) => {
    const { cover, title, genre, rating, price } = movie;
    const [showModal, setShowModal] = useState(false);
    const [selectedMovie, setSelctdMovie] = useState(null);

    const {state, dispatch} = useContext(MovieContext);

    function handleAddToCart (event,movie){
        event.stopPropagation();
        const found = state.cartData.find(item => {
            return item.id === movie.id;
        })
        if(!found){
            dispatch({
                type: "ADD_TO_CART",
                payload: {
                    ...movie
                }
            })

            toast.success(`Movie ${movie.title} added successfully`, {
                position: "bottom-right"
            })
        }
        else{
           toast.error(`Movie ${movie.title} has been added to the card already`, {
                position: "bottom-right"
            })
        }


    }

    function handleModalClose() {
        setSelctdMovie(null)
        setShowModal(false)
    }
    function handleMovieSelection(movie){
        setSelctdMovie(movie);
        setShowModal(true)
    }
    return (
        <>
            {showModal && <MovieDetails
                movie={selectedMovie}
                onClose={handleModalClose}
                onCartAdd={handleAddToCart} />}
            <figure className="p-4 border border-black/10 shadow-sm dark:border-white/10 rounded-xl">
            <a href="#" onClick={()=>handleMovieSelection(movie)}>
                <img className="w-full object-cover" src={getImgUrl(cover)} alt={title} />
                <figcaption className="pt-4">
                    <h3 className="text-xl mb-1"> {title} </h3>
                    <p className="text-[#575A6E] text-sm mb-2">{genre}</p>
                    <div className="flex items-center space-x-1 mb-5">
                        <Rating value={rating} />
                    </div>
                    <button className="bg-primary rounded-lg py-2 px-5 flex items-center justify-center gap-2 text-[#171923] font-semibold text-sm"
                        href="#"
                        onClick={(e)=> handleAddToCart(e,movie)}
                    >
                        <img src="./assets/tag.svg" alt="" />
                        <span >${price} | Add to Cart </span>
                    </button>
                </figcaption>
            </a>
            </figure>
        </>
    );
};

export default MovieCard;