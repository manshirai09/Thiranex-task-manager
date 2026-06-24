import styled from "styled-components";

export default function Pattern(){

return (
<StyledWrapper>
<div className="container"></div>
</StyledWrapper>
)

}


const StyledWrapper = styled.div`

position:absolute;
inset:0;
overflow:hidden;
z-index:0;


.container{

width:100%;
height:100%;

background:
radial-gradient(circle at 20% 20%,#7c3aed88,transparent 35%),
radial-gradient(circle at 80% 30%,#2563eb88,transparent 35%),
radial-gradient(circle at 50% 90%,#22c55e55,transparent 40%),
#020617;


animation:move 15s infinite alternate;


}


@keyframes move{

from{
transform:scale(1);
}

to{
transform:scale(1.15);
}

}

`;