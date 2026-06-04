import myVideo from './assets/video.mp4'

function VideoComponent(){
    return(
     <div>
       <video src={myVideo} alt="video.mp4" /> 
     </div>
    )
}


export default VideoComponent;