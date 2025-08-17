import { Share } from '../share/Share';
import './feed.css';
import Post from '../post/Post';
import {Posts} from "../../dummyData";

export default function feed() {
  return ( 
    <div className='feed'>
      <div className="feedbarappear">
       <Share/> 
       {Posts.map((p)=> {
        <Post key={p.id} post={p}/>
       })}
       <Post/>
      </div>  
      </div>
  )
} 
 