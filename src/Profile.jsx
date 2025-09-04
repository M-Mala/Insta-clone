import { useState,useEffect } from "react";
import axios from "axios";


export default function Profile(){

   const [profile,setProfile] = useState(null);
   const [follower,setFollower] = useState([]);
   const [unFollow,setUnFollow] =useState(0);

   useEffect(() => {
    axios.get('http://localhost:3000/profile')
    .then(data => {setProfile(data.data)
        console.log(data);
        axios.get('http://localhost:3000/Followers')
  .then(data => setFollower(data.data))
  .catch(err => console.log(err))
    })
   },[unFollow])
  
   function HandleOnChange(e)  {
    setProfile(prev => ({
        ...prev,
         [e.target.name] : e.target.value
       
    } ))
   }

   const HandleOnClick = async ()=> {
    axios.put('http://localhost:3000/profile',profile)
    .then(console.log("Updated"))
    .catch(err => console.log(err))
   }

   const HandleUnFollow = async (id) => {
    axios.delete(`http://localhost:3000/Followers/${id}`)
    .then(alert('unfollowed'))
    .then(setUnFollow(!unFollow))
    .catch(err => console.log(err))
   }

    return(
        <>
        <div className="my-5 mx-5">
            { profile ? (
                <div className="d-block ">
                    <img className="profile-pic rounded-circle"  src={profile.profile_pic} alt="Profile-pic" />
                    <h5 className="my-3">{profile.username}</h5>
                    <input type="text"
                           value={profile.username}
                           name="username"
                           className="form-control my-4"
                           onChange={HandleOnChange}
                    />
                    <input type="text" 
                           value={profile.profile_pic}
                           name="profile_pic"
                           className="form-control my-4"
                           onChange={HandleOnChange}
                    />
                    <button className="btn btn-primary my-3"
                            onClick={HandleOnClick}
                     >
                        Update
                    </button>
                </div>
            ):
            
            (<div>Loading...</div>) }

            {follower.length > 0 ?(
                <div>
                    {follower.map((follower) => 
                    (
                        <div key={follower.id} className="profile-follow d-flex ">
                            {follower.username}
                            <button className="suggestion-btn bg-primary ms-auto"
                                    onClick={() =>{HandleUnFollow(follower.id)}}
                            >Unfollow</button>
                        </div>
                        
                    ))
                    }
                </div>
            )
          :
        ( <div>Loading...</div> )    
        
        }
            </div>


        </>
    );
}