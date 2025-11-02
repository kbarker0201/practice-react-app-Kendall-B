import ProfileCard from './ProfileCard'

function ProfileContainer() {
    return (
        <>
        <div style={{padding: "10px", display: "flex", gap: "20px", borderStyle: "solid"}}>
            <ProfileCard name="Kendall" age="27" bio="Paralegal and student"/>
        </div>
        <div style={{padding: "10px", display: "flex", gap: "20px", borderStyle: "solid"}}>
            <ProfileCard name="Jadyn" age="24" bio="Radiology Tech"/>
        </div>
        <div style={{padding: "10px", display: "flex", gap: "20px", borderStyle: "solid"}}>
            <ProfileCard name="Crimson" age="26" bio="Teacher"/>
        </div>
        </>
    )
}

export default ProfileContainer;