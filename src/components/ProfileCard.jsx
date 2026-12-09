import PropTypes from "prop-types";

function ProfileCard(props)
{
    return(
        <div className="profile-card">
            <h1>Student Profile</h1>
            <h2>{props.name}</h2>
            <p>{props.course}</p>
            <p>{props.college}</p>
            <p>{props.semester}</p>
        </div>
    )
}

export default ProfileCard;