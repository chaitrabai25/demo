function Child(Props){
    return(
        <div>
            <h1> Chaild Component</h1>
            <p> Name: {Props.name}</p>
            <p>Age: {Props.age}</p>
        </div>
    )
}
export default Child