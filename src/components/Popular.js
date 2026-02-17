import c4 from "../assets/images/c4.jpg"
import c1 from "../assets/images/c1.jpg"
import c2 from "../assets/images/c2.jpg"
import c3 from "../assets/images/c3.jpg"
import c5 from "../assets/images/c5.jpg"
import c6 from "../assets/images/c6.jpg"
import c7 from "../assets/images/c7.jpg"



function Popular(){
    return(<>

    <div className="popular">
        <h1>Most Popular</h1>
        <p>Pick the best fit</p>
        <div className="popular-container">
            <div className="course-card">
                <img src={c4} alt="2023 Python Data Visualization Masterclass"/>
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
            <div className="course-card">
                <img src={c3} alt="Web Development bootcamp 2023"/>
                <h3>Web Development bootcamp 2023</h3>
                <p>Col steele</p>
                <p>3.9⭐⭐⭐⭐</p>
                <p>499<del>1999</del></p>
            </div>
            <div className="course-card">
                <img src={c7} alt="UI/UX Designing with figma"/>
                <h3>UI/UX Designing with figma</h3>
                <p>Col steele</p>
                <p>3.0⭐⭐⭐</p>
                <p>499<del>1999</del></p>
            </div>
            <div className="course-card">
                <img src={c5} alt="2023 Python Data Visualization Masterclass"/>
                <h3>2023 Python Data Visualization Masterclass</h3>
                <p>Col steele</p>
                <p>5.0⭐⭐⭐⭐⭐</p>
                <p>499<del>1999</del></p>
            </div>

            <div className="course-card">
                <img src={c6} alt="Basic to advance programming from EMC"/>
                <h3>Basic to advance programming from EMC</h3>
                <p>Col steele</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>499<del>1999</del></p>
            </div>
            <div className="course-card">
                <img src={c7} alt="Web Development bootcamp 2023"/>
                <h3>Web Development bootcamp 2023</h3>
                <p>Col steele</p>
                <p>3.9⭐⭐⭐⭐</p>
                <p>499<del>1999</del></p>
            </div>
            <div className="course-card">
                <img src={c2} alt="UI/UX Designing with figma"/>
                <h3>UI/UX Designing with figma</h3>
                <p>Col steele</p>
                <p>3.0⭐⭐⭐</p>
                <p>499<del>1999</del></p>
            </div>

        </div>
    </div>
    </>)

}

export default Popular