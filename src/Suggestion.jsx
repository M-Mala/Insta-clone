import axios from "axios";
import React, { useEffect, useState } from "react";



export default function Suggestion() {
    
const [profile, setProfile] = useState(null);
const [suggestion, setSuggestion] = useState([]);

useEffect(() => {
    fetch('http://localhost:3000/profile')
    .then(data => data.json())
    .then(data => setProfile(data))
    .catch(err => console.log(err))

    fetch('http://localhost:3000/suggestions')
    .then(data => data.json())
    .then(data => setSuggestion(data))
    .catch(err => console.log(err))
},[])

const handleFollow = async (id,username) => {
    axios.post('http://localhost:3000/Followers',{"id":id,"username":username})
    .then(alert('followed'))
    .catch(err => console.log(err))
}
    return(
        <div>
            <div className="suggestions w-75 m-3">  {profile ? 
             <div className="user d-flex"> 
                         <img className="dp rounded-circle" src={profile.profile_pic} alt="Profile-picture" />
                         <h5>{profile.username}</h5>
                         <small className="ms-auto text-primary">Switch</small>
                        </div>
             : <p>Loading...</p>
            }
            <div className="d-flex">
            <p>suggested for you</p>
            <b className="ms-auto">See all</b>
            </div>
           
            {suggestion.length > 0 ? (
            <div>
                {suggestion.map((suggestion) => (
                    <div  className="my-3" key={suggestion.id}>
                        <div className="user d-flex">
                         <img className="dp rounded-circle" src={suggestion.profile_pic} alt="Profile-picture" />
                         <h5>{suggestion.username}</h5>
                         <button onClick={() =>{handleFollow(suggestion.id,suggestion.username)}} className="suggestion-btn ms-auto bg-primary">Follow</button>
                        </div>
                       
                    </div>
                ))}
                </div>
        ) :
         (<div>Loading.....</div>)
        }
            </div>
          
        </div>
    );
}