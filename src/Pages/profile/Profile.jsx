import "./profile.css";
import Topbar from "../../Components/topbar/Topbar";
import Sidebar from "../../Components/sidebar/Sidebar";
import Feed from "../../Components/feed/feed";
import Rightbar from "../../Components/rightbar/Rightbar";
// import './home.css';

export const Profile = () => {
  return (
      <>
         <Topbar/>
         <div className="profile">
          <Sidebar/>
          <div className="profileRight">
            <div className="profileRightTop">Engineer Tife</div>
            <div className="profileRightBottom">
            <Feed/>
             <Rightbar/>
            </div>
         </div>
         </div>
        </>
  )
}
