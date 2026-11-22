import { Autocomplete, Box, Button, FormControlLabel, Switch, TextField } from "@mui/material";
import { AddNewCountry, AutoComplete, UpdateCountry } from "../../API/ApiClient";
import React from "react";

export default function CountryEdit(props) {

    const { country, userMode, formData, setFormData } = props;

    const [countryList, setCountryList] = React.useState([])


    const handleChange = (event, newValue) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ... previous, geoID: countryList[countryList.findIndex(c => c.name === newValue)]?.geoID}))
        setFormData((previous) => ({ ...previous, name: newValue }));
    };

    const handleKeyDown = async (event) => {
        if (event.target.value != "") {
            const results = await AutoComplete("country", event.target.value);
            console.log(results);
            setCountryList(results || [""]);
        }
    }

    const handleSave = async () => {
        console.log("saving")

    };

    const changeLoadRegions = (event) => {
        setFormData((previous) => ({ ...previous, loadRegions: event.target.value }));
    }

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 3}}>
            <Autocomplete
                freeSolo={userMode == "Edit"}
                options={countryList.map((country) => country.name)}
                onKeyDown={handleKeyDown}
                name="name"
                disableClearable
                clearOnBlur={userMode == "Edit"}
                value={formData?.name || ""}
                onChange={handleChange}
                label="Name"
                renderInput={(params) => <TextField {...params} label="Name" />} />
            <FormControlLabel disabled={userMode === "Edit"} control={<Switch defaultChecked />} label="Load Regions" onChange={changeLoadRegions} />
        </Box>
    )
}