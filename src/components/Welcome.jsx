import { useEffect } from "react";

function Welcome()
{
    useEffect(() => {
    document.title = "Student Dashboard | Welcome";
    }, []);

    return(
        <h2>Welcome!</h2>
    )
}

export default Welcome