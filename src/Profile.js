import Avatar from "./Avatar"
import Profile_info from "./Profile_info"
import "./Profile.css"
import Skillset from "./skillset"
function Profile () {
    return(
    <div className="profile" >
        
        <Avatar/>
        <Profile_info/>
        <Skillset/>
    
    </div>)
}
export default Profile