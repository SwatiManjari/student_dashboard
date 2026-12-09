import React, {useState} from "react";

function Counter()
{
    const [count,setCount]=useState(0);

    function increment()
    {
        setCount(count+1);
    }

    function decrement()
    {
        setCount(count-1);
    }

    function reset()
    {
        setCount(0);
    }

    return (
    <div className="counter">
        <h2>Study Tracker</h2>

        <p className="count-display">{count}</p>

        <div className="counter-buttons">
            <button className="decrease" onClick={decrement}>
                Decrease
            </button>

            <button className="reset" onClick={reset}>
                Reset
            </button>

            <button className="increase" onClick={increment}>
                Increase
            </button>
        </div>
    </div>
);
}

export default Counter