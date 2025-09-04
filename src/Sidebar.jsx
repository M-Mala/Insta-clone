import { useNavigate } from "react-router-dom";

export default function Sidebar() {

  const navigate = useNavigate();

    return(
        <div className="m3">
        <div className="position-fixed d-flex flex-column gap-3">
            <img className="logo-name" src="src/img/instagram-text.png" alt="instagram-text" />
            <div ><i className="bi bi-house"></i>Home</div>
            <div><i className="bi bi-search"></i>Search</div>
            <div><i className="bi bi-compass"></i>Explore</div>
            <div><i className="bi bi-play-btn"></i>Reels</div>
            <div><i className="bi bi-chat-dots"></i>Messages</div>
            <div><i className="bi bi-heart"></i>Notifications</div>
            <div><i className="bi bi-plus-square"></i>Create</div>
            <div onClick={() => {navigate('/Profile')}}><i className="bi bi-person"></i>Profile</div> 
        </div>
        <div className="position-fixed bottom-0 d-flex flex-column gap-2 mb-3">
            <div><i className="bi bi-threads"></i>Threads</div>
            <div><i className="bi bi-list"></i>More</div>
        </div>
        </div>
        
    );
}