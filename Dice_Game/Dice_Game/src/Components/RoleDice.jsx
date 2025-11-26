import React from 'react'

import styled from 'styled-components'

const RoleDice = ({roleDice,currentDice}) => {




  return (
    <DiceContainer>
        <div className='dice'
            onClick={roleDice}
        >
           <img src={`/images/dice_${currentDice}.png`} alt="dice_1" />
        </div>
        <p>Click on Dice to Roll</p>
    </DiceContainer>
  )
}

export default RoleDice

const DiceContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    /* margin-top: 40px; */
    p{
        font-size: 24px;
    }
    .dice{
        cursor: pointer;
    }
`