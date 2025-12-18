import React from "react";

function LightSwitch({ isLightOn, toggleLight }) {
    return (
        <button onClick={toggleLight}>
            {isLightOn ? "Turn off" : "Turn on"} 
        </button>
    );
}

export default LightSwitch;