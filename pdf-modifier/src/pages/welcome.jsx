import flower from '../assets/flower.jpg'
import './welcome.css'

function Welcome() {
    return (

        <>
    

            <head>
                <link rel="stylesheet" href="welcome.css" />
            </head>



            <img src={flower} alt="flower" ></img>


            <h1> welcome to flowershop</h1>
            <button type='submit'>submit</button>
            <button type='submit'>go back
            </button>


        </>
    )
}

export default Welcome

