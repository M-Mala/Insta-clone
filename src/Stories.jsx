import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Stories(){

    const [stories,setStories] = useState([]);

    const navigate = useNavigate();

 

    useEffect(() => {
        fetch('http://localhost:3000/stories')
        .then(data => data.json())
        .then(data => setStories(data))
        .catch(err => console.log(err))
    },[])
    return(<>
       <div className="story d-flex ">
          <div  onClick={()=>{ navigate('/Profile')}}>click me</div>
        {stories.length > 0 ? (
              
            stories.map((story) => (
            <div key={story.id} className="mx-1">

           
                <div className="gradient-border"  >
                <img src={story.user.profile_pic}  alt="dp" className="story-dp rounded-circle"/>
                </div>
                <p className="text-truncate" style={{width:"40px"}} >{story.user.username}</p>
                </div>
            ))
              
        ) : (
            <p>Loading...</p>
        )}
       </div>
    </>)
}