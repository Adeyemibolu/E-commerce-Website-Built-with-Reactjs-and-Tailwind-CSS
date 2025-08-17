import './rightbar.css'
// import {Users} from "../dummyData"

export default function rightbar() {
  return (
    <div className='rightbar'>
      <div className="rightbarWrapper">
        <div className="birthdayContainer">
          <img className='birthdayImg' src="/assets/HD/pic1.png" alt=""/>
          <span className="birthdayText">
            <b>Asake</b> and <b>3 other friends have thier birthday today.</b></span>
        </div>
        <img className='rightbarAd' src="/assets/HD/pic5.jpg" alt="" />  
        <h4 className="rightbarTitle">Online Friends</h4>
        <ul className="rightbarFriendList"> 
          
          <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic9.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Tom Cruise</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic3.png" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Chris Brown</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic1.png" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Davido</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic4.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">BurnaBoy</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic5.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Haaland</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic6.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Leo Messi</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic7.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Ronaldo</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic8.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Tope Alabi</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic10.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Neymar Jr</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic11.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Vinicious Junior</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic12.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Benjamin Sesko</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic13.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Burno Fernades</span>
          </li>

           <li className="rightbarFriend">
            <div className="rightbarImgContainer">
             <img className='rightbarProfileImg' src="/assets/HD/pic14.jpg" alt="" /> 
             <span className="rightbarOnline"></span>
            </div>
            <span className="rightbarUsername">Lamine Yamal</span>
          </li>

        </ul>
      </div>
      </div>
  )
}
