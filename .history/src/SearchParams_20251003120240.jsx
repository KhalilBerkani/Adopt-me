import { useState } from "react";

const SearchParams = () => {
    const [locaiton , setLocation] = useState("");
    return (
        <div className="search-params">
            <form>
                <label htmlFor="location">Location>
                <input id = "location" value = {locaiton} placeholder="Location" />
                </label>
            </form>
        </div>
}
export default SearchParams;