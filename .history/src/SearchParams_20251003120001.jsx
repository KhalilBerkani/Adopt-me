import { useState } from "react";

const SearchParams = () => {
    const [locaiton , setLocation] = useState("");
    return (
        <div className="search-params">
            <form>
                <input id = "location" value = {locaiton} placeholder="Location" />
            </form>
        </div>
}
export default SearchParams;