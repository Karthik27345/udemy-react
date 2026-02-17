import saleImg from "../assets/images/saleimage.jpg"

function SaleImage(){
    return( <div className="sale-image">
        <img src={saleImg} alt="Falsh Sale"/>
        <div className="saleimage__offer">
            <h1>Udemy Flash sale! 24 hours to save</h1>
            <p>Get the top courses for just 499.Just one day to save but a lifetime to learn </p>
        </div>
    </div>)
}

export default SaleImage