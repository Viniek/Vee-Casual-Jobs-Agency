import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";

function Header(){
    return(
        <>
       
        {/* Header */}
        <section className="Header"> 

            <div className="HeaderTitle"> <h1>Vee Casual Jobs </h1></div>           
   <section className="HeaderContent">
             <div className="HeaderRole">
                <h4>Applicant</h4>
            </div>
        <div className="HeaderList">
               <Link to="/">Home</Link>
           <Link to="/Jobs">Available Jobs</Link>
           <Link to="/Applications">My Applications</Link>
           <Link to="Ratings">My Ratings</Link>
           <Link to="/Profile">My Profile</Link>
           {/* <Link to="/LogOut">Log Out</Link> */}
           <button>Log Out</button>
        </div>
   </section>
        </section>
        </>
    )
}


export default Header;