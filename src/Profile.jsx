import React from 'react'

function Profile({name,gender,age,image}) {

  return (
    <div style = {{border:"1px solid black",width:"300px",margin:"auto",marginTop:"20px",padding:"10px",}}>
        <img src={image} alt={name} style={{width:"100%",height:'100px'}}/>
        <h2>{name}</h2> 
        <h2>{gender}</h2> 
        <h3>{age} years</h3>  

    </div>
  )
}

export default Profile
