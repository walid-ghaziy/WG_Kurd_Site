import { useNavigate, useParams } from "react-router-dom"
// import vi from '../MyCv/movie.mp4'
import {cPlass,cSharp,HTML,Accsiss} from './data.js'
import { useState } from "react"
export default function View(){
const {CoursName} = useParams()
const [topic,settopic]=useState(null)

    return(<>
   <div>

{
CoursName == "c1" ?

cSharp.map((e,key)=>{
    return(  <>
      <div id="lessen">
        <h1>{e.name}</h1>
    <img src={e.QR} alt="" />
    <center>
        <b>Join To Cours</b> <br />
         <a href={e.Link}>Link Cours {e.name}  In Telegram</a>
    </center>
    <br /><br />
  
    </div>
       </>)
})
    
:CoursName == "c2" ?

cPlass.map((e,key)=>{
    return(  <>
    <div id="lessen">
        <h1>{e.name}</h1>
    <img src={e.QR} alt="" /><br /><br />
  <center>
        <b>Join To Cours</b> <br />
         <a href={e.Link}>Link Cours {e.name}  In Telegram</a>
    </center>    <br /><br />
  
    </div>
       </>)
})

:CoursName == "HTML" ?

HTML.map((e,key)=>{
    return(  <>
    <div id="lessen">
    <h1>{e.name}</h1>
    <img src={e.QR} alt="" />
  <center>
        <b>Join To Cours</b> <br />
         <a href={e.Link}>Link Cours {e.name}  In Telegram</a>
    </center>    <br /><br />
 
    </div>
       </>)
})
:CoursName == "Access" ?

Accsiss.map((e,key)=>{
    return(  <>
    <div id="lessen">
    <h1>{e.name}</h1>
    <img src={e.QR} alt="" />
  <center>
        <b>Join To Cours</b> <br />
         <a href={e.Link}>Link Cours {e.name}  In Telegram</a>
    </center>   
    <br /><br />
   
    </div>
       </>)
})

:<></>
    
    


}
   




   </div>
    </>)
}