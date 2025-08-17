// import { useState } from 'react';
import './post.css'
import { MoreVert } from '@mui/icons-material'

export default function Post({post})  {
   console.log(post)
    // const [like, setLike] = useState(post.like)
    // const [isLiked, setIsLiked] = useState(false);
    // const likeHandler = () => {
    //     setLike(isLiked ? like-1 : like+1)

  return (
    <div className='post'>
        <div className="postWrapper">
            <div className="postTop">
                <div className="postTopLeft">
                    <img className='postImg' src="/assets/Engineers/pic14.jpg" alt="" />
                    <span className="postName">Adeyemi Boluwatife</span>
                    <span className='postDate'>5 mins ago</span>
                </div> 
                <div className="postTopRight">
                    <MoreVert/>
                </div>
            </div>
            <div className="postCenter">
                <span className='postText'></span>
                <img className='postImage' src="/assets/HD/pic8.jpg" alt="" />
            </div>
            
 
             <div className="postBottom">
                <div className="postBottomLeft">
                     <img className='likeIcon' src="/assets/HD/pic18.jpeg" alt="" width="40px"/>
                     <img className='likeIcon' src="/assets/HD/pic20.jpeg" alt="" width="40px"/>
                     <span className="postLikeCounter">32 people like it</span>
                 </div>
                 <div className="postBottomright">
                    <span className="postCommonText">20 comments</span>
                 </div>    
              </div>
                <br /><br />
               </div>
                </div>                

                
  
  )
}
