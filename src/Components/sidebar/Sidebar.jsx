import './sidebar.css'
import {RssFeed} from "@mui/icons-material"
// import {ChatOutlinedIcon} from '@mui/icons-material';
import { PlayCircleFilledOutlined } from '@mui/icons-material';
import {HelpOutline} from "@mui/icons-material";
import {WorkOutline} from "@mui/icons-material";
import { Event } from '@mui/icons-material';
import { School } from '@mui/icons-material';
import { Bookmark } from '@mui/icons-material';
import { Group } from '@mui/icons-material';
// import { CloseFriend } from '../closefriend/CloseFriend';

export default function sidebar() {
  return (
    <div className='sidebar'>
      <div className="sidebarWrapper">
        <ul className="sidebarList">
          <li className="sidebarListItem">
            <RssFeed className='sidebarIcon'/>
            <span className="sidebarListItemText">Feed</span>
          </li>
          {/* <li className="sidebarListItem">
            <ChatOutlinedIcon className='sidebarIcon'/>
            <span className="sidebarListItemText">Chat</span>
          </li> */}
          <li className="sidebarListItem">
            <PlayCircleFilledOutlined className='sidebarIcon'/>
            <span className="sidebarListItemText">Videos</span>
          </li>
          <li className="sidebarListItem">
            <Group className='sidebarIcon'/>
            <span className="sidebarListItemText">Groups</span>
          </li>
          <li className="sidebarListItem">
            <Bookmark className='sidebarIcon'/>
            <span className="sidebarListItemText">Bookmarks</span>
          </li>
          <li className="sidebarListItem">
            <HelpOutline className='sidebarIcon'/>
            <span className="sidebarListItemText">Questions</span>
          </li>
          <li className="sidebarListItem">
            <WorkOutline className='sidebarIcon'/>
            <span className="sidebarListItemText">Jobs</span>
          </li>
          <li className="sidebarListItem">
            <Event className='sidebarIcon'/>
            <span className="sidebarListItemText">Events</span>
          </li>
          <li className="sidebarListItem">
            <School className='sidebarIcon'/>
            <span className="sidebarListItemText">Courses</span>
          </li>
        </ul>
        <button className='sidebarButton'>Show more</button>
        <hr className='sidebarHr'/>

        <ul className="sidebarFriendList">    
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic1.jpg" alt="" />
          <span className="sidebarFriendName">Dawud</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic2.jpg" alt="" />
          <span className="sidebarFriendName">Opeyemi</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic3.jpg" alt="" />
          <span className="sidebarFriendName">Adekunle</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic4.jpg" alt="" />
          <span className="sidebarFriendName">Adesewa</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic5.jpeg" alt="" />
          <span className="sidebarFriendName">Gift</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic6.jpeg" alt="" />
          <span className="sidebarFriendName">Koyum</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic7.jpeg" alt="" />
          <span className="sidebarFriendName">Boluwatife</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic8.jpg" alt="" />
          <span className="sidebarFriendName">Oluwabusayo</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic9.jpg" alt="" />
          <span className="sidebarFriendName">Micheal</span>
         </li>
         <li className="sidebarFriend">
          <img className='sidebarFriendImg' src="/assets/Doctors/pic10.jpg" alt="" />
          <span className="sidebarFriendName">Mbappe</span>
         </li>
        </ul>

        {/* {Users.map(u=>{
              <CloseFriend key={u.id} user={u}/>
            })} */}
      </div>
      </div>
  )
}
