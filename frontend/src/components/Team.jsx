import React from 'react';
import {data} from "../restApi.json";

const Team = () => {
  return (
    <section className='team' id='team'>
     <div className="container">
         <div className="heading_section">
        <h1 className='heading'>OUR TEAM</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellat, reprehenderit sint. Numquam dignissimos porro eos. Alias ut illo aspernatur nemo voluptatum, esse, soluta est dolor obcaecati explicabo, temporibus fugiat consequuntur.</p>
      </div>
      <div className="team_container">
        {
            data[0].team.map(element=>{
                return(
                    <div className="card" key={element.id}>
                        <img src={element.image} alt={element.name}/>
                        <h3>{element.name}</h3>
                        <p>{element.designation}</p>
                    </div>
                )
            })
        }
      </div>
     </div>
    </section>
  )
}

export default Team
