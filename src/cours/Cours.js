import { useNavigate } from 'react-router-dom';
import im from '../componet/572c31288bf28db1672258d493bfba8b.jpg'
import './cours.css'
import csh from './image/c#.png'
import cpl from './image/c++.png'
import html from './image/html.png'
import Access from './image/Access.png'
import javascript from './image/javascript.png'
import php from './image/php.png'
import network from './image/network.png'
import react from './image/react.png'
import nodejs from './image/nodejs.png'
import mysql from './image/mysql.png'
export default function Cours(){
const path = useNavigate()
    return(<>
    <div style={{paddingBottom:"200px"}}>
        <center><h1>Basic Cours IT</h1></center>
        
        <div id="Box-cours">
            <img src={csh} alt="" />
            <div id='info-cours'>
            <h3>C#</h3><span>6 Lissen</span><br />
            <button value={"c1"} onClick={(e)=>{
                // alert("لده مه كئ نيزيك")
                path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        <div id="Box-cours">
            <img src={cpl} alt="" />
            <div id='info-cours'>
            <h3>C++</h3><span>3 Lissen</span><br />
            <button value={"c2"} onClick={(e)=>{
                // alert("لده مه كئ نيزيك")
                path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        <div id="Box-cours">
            <img src={html} alt="" />
            <div id='info-cours'>
            <h3>HTML</h3><span>8 Lissen</span><br />
            <button value={"HTML"} onClick={(e)=>{
                // alert("لده مه كئ نيزيك")
                path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        <div id="Box-cours">
            <img src={Access} alt="" />
            <div id='info-cours'>
            <h3>Access Database</h3><span>6 Lissen</span><br />
            <button value={"Access"} onClick={(e)=>{
                // alert("لده مه كئ نيزيك")
                path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>

        <div id="Box-cours">
            <img src={javascript} alt="" />
            <div id='info-cours'>
            <h3>Javascript</h3><span>--Lissen</span><br />
            <button value={"Javascript"} onClick={(e)=>{
                alert("لده مه كئ نيزيك")
                // path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        
        <div id="Box-cours">
            <img src={php} alt="" />
            <div id='info-cours'>
            <h3>PHP</h3><span>--Lissen</span><br />
            <button value={"PHP"} onClick={(e)=>{
                alert("لده مه كئ نيزيك")
                // path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        <div id="Box-cours">
            <img src={network} alt="" />
            <div id='info-cours'>
            <h3>Network</h3><span>--Lissen</span><br />
            <button value={"Network"} onClick={(e)=>{
                alert("لده مه كئ نيزيك")
                // path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        <div id="Box-cours">
            <img src={react} alt="" />
            <div id='info-cours'>
            <h3>React js</h3><span>--Lissen</span><br />
            <button value={"React"} onClick={(e)=>{
                alert("لده مه كئ نيزيك")
                // path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        <div id="Box-cours">
            <img src={nodejs} alt="" />
            <div id='info-cours'>
            <h3>Node js</h3><span>--Lissen</span><br />
            <button value={"Node js"} onClick={(e)=>{
                alert("لده مه كئ نيزيك")
                // path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        <div id="Box-cours">
            <img src={mysql} alt="" />
            <div id='info-cours'>
            <h3>My SQL</h3><span>--Lissen</span><br />
            <button value={"Node js"} onClick={(e)=>{
                alert("لده مه كئ نيزيك")
                // path(`View/${e.target.value}`)
            }}>View Cors</button>   
            </div>
        </div>
        
    </div>
    </>)
}
