import c4 from "../assets/images/c4.jpg"
import c1 from "../assets/images/c1.jpg"
import c2 from "../assets/images/c2.jpg"
import c3 from "../assets/images/c3.jpg"


function Recommended(){
    return(
    <>
    <div className="recommended">
        <h1>Recommended for you</h1>
        <p>Pick the best fit</p>
    </div>

    <div className="recommended-container">
        <div className="course-card">
            <img src={c4} alt="Python Data Visualization Masterclass"/>
            <h3>2023 Python Data Visualization Masterclass</h3>
            <p>Col steele</p>
            <p>5.0⭐⭐⭐⭐⭐</p>
            <p>499<del>1999</del></p>
        </div>
        <div className="course-card">
            <img src={c1} alt="Basic to advance programming from EMC"/>
            <h3>Basic to advance programming from EMC</h3>
            <p>Col steele</p>
            <p>4.9⭐⭐⭐⭐</p>
            <p>499<del>1999</del></p>
        </div>
        <div class="course-card">
            <img src={c2} alt="Web Development bootcamp 2023"/>
            <h3>Web Development bootcamp 2023</h3>
            <p>Col steele</p>
            <p>3.9⭐⭐⭐⭐</p>
            <p>499<del>1999</del></p>
        </div>
        <div class="course-card">
            <img src={c3} alt="UI/UX Designing with figma"/>
            <h3>UI/UX Designing with figma</h3>
            <p>Col steele</p>
            <p>3.0⭐⭐⭐</p>
            <p>499<del>1999</del></p>
        </div>
    </div>
    </>
    
    )
}


export default Recommended
