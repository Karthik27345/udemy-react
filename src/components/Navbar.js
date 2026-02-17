function Navbar(){
    return(  <div className="navbar">
        <div className="navbar__s1">
            <h1 className="navbar__s1__title">Udemy</h1>
        </div>
        <div className="navbar__s2">
            <i className="fa-solid fa-magnifying-glass" style={{color: "#282828"}}></i>
            <input placeholder="Search anything here.Tech,business,Art..."/>
        </div>
        <div className="navbar__s3">
            <p> Trending Courses</p>
           <div className="mylearning">
            <p>My learning</p>
        <div className="mylearning__popup">
            <p>You are not purchase anything yet</p>
        </div>
        </div>
            
            <i class="fa-solid fa-cart-arrow-down" style={{color: "#000000"}}></i>
            <i class="fa-solid fa-bell" style={{color: "#282828"}}></i>
            <i class="fa-solid fa-user" style={{color: "#000000"}}></i>
        </div>
        <div class="navbar__s4">
            <i class="fa-solid fa-bars"></i>
        </div>
    </div>)
}

export default Navbar