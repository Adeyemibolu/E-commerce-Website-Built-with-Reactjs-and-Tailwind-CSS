import Topbar from "../../Components/topbar/Topbar";
import Sidebar from "../../Components/sidebar/Sidebar";
import Feed from "../../Components/feed/feed";
import Rightbar from "../../Components/rightbar/Rightbar";
import './home.css';

export default function Home() {
  return (
    <>
     <Topbar/>
     <div className="container">
      <Sidebar/>
      <Feed/>
      <Rightbar/>
     </div>
    </>
     
  )
}
