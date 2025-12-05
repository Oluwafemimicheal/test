import { useState } from "react";
import { ClipLoader } from "react-spinners";



const Spinner = () => {
    return (
        <div>

            <ClipLoader
                size={150}
            />
        </div>
    )
}

export default Spinner;