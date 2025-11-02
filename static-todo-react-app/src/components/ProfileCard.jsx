function ProfileCard(props) {
    return (
        <>
            <p style={{textAlign: "left"}}>Name: {props.name}</p>
            <p style={{textAlign: "left", color: "red"}}>Age: {props.age}</p>
            <p style={{textAlign: "left"}}>Bio: {props.bio}</p>
        </>
    )
}

export default ProfileCard;