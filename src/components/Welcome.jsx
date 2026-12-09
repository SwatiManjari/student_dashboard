import { useEffect } from "react";

function Welcome()
{
    useEffect(() => {
    document.title = "Student Dashboard | Welcome";
    }, []);

    return(
        <></>
    )
}

export default Welcome