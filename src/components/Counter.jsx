import React, {useState} from "react";

function Counter()
{
    const [count,setCount]=useState(0);

    function Increment()
    {
        setCount(count+1);
    }

    function Decrement()
    {
        setCount(count-1);
    }

    function Reset()
    {
        setCount(0);
    }

    return(
        <>
            <p className="count-display">{count}</p>
            <button className="decrease" onClick={Decrement}>Decrease</button>
            <button className="reset" onClick={Reset}>Reset</button>
            <button className="increase" onClick={Increment}>Increase</button>
        </>
    )
}

export default Counter