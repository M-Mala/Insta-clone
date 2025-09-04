import React, { useState,useEffect } from "react";
import { Link, useParams, useNavigate} from "react-router-dom";

export default function ViewStory(){

    const {id , tot} = useParams();
    const [story, setStory] = useState(null);

    const navigate = useNavigate();

    useEffect(()=> {
        fetch(`http://localhost:3000/stories/${id}`)
       .then(data => data.json())
       .then(data => setStory(data))
       .catch(err => console.log(err))
    },[id]);

  if ( id > tot || id <= 0){
    navigate('/');
  }

return(<>
<div>
    
    {story ? <div>
        <div className="d-flex justify-content-center align-items-center">
            <Link to={`http://localhost:5173/stories/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-square-fill"></i></Link>
       <img className="vh-100" src={story.image} alt="story-pic"/>
           <Link  to={`http://localhost:5173/stories/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-square-fill"></i></Link>
       </div>
    </div> : <div>Loading....</div>}
    </div>
</>);
}
