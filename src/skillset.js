function Skillset() {
    return (<div style={{
        display:"grid",
        gridTemplateColumns:"1fr 1fr",
        gap:"10px",
        marginTop:"10px"


        
    }}>
      <Skills name="HTML 5"/>
      <Skills name="CSS"/>
      <Skills name="JavaScript"/>
      <Skills name="React.js"/>

    </div>)
}

export default Skillset


function Skills (props) {
    return (<div>
        <p style={{
            border:"1px solid black",
            backgroundColor:"darkgoldenrod",
            borderRadius:"3px",
            width:"15vh",
            fontWeight:"bold",
            padding:"2px",
            textAlign:"center"

        }}>{props.name}</p>
    </div>)
}