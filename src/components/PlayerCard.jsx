import React from 'react'
import { mensTeam } from '../../constants'

const PlayerCard = () => {
  return (
    <>
        {mensTeam.map((player) => {
        <div id='player-card' key={player.number}>
            <a>
                <div id='player-text'>
                    <div id='player-name'>
                        <h4>
                            {player.name}
                        </h4>
                        <div className='flex'>
                            <p>
                                #{player.numberm}
                            </p>
                            <p>
                                {player.height}
                            </p>
                            <p>
                                {player.position}
                            </p>
                            <p>
                                {player.sponsor}
                            </p>
                        </div>
                    </div>

                </div>
                <div id='player-image'>
                    <img src={player.image} alt={player.name}/>
                </div>
            </a>
        </div>
        })}
    </>
  )
}

export default PlayerCard