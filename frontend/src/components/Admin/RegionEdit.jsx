import { Autocomplete, Box, Button, FormControlLabel, Switch, TextField } from "@mui/material";
import { AddNewCountry, AutoComplete, UpdateCountry } from "../../API/ApiClient";
import React from "react";

export default function RegionEdit(props) {

    const { region, userMode, formData, setFormData } = props;

    const [regionList, setCountryList] = React.useState([])


    const handleChange = (event, newValue) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, geoID: regionList[regionList.findIndex(c => c.name === newValue)]?.geoID }))
        setFormData((previous) => ({ ...previous, name: newValue }));
        console.log(newValue)
    };

    const handleKeyDown = async (event) => {
        if (event.target.value != "") {
            const results = await AutoComplete("state", event.target.value);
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
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Autocomplete
                freeSolo={userMode == "Edit"}
                options={regionList.map((region) => region.name)}
                onKeyDown={handleKeyDown}
                name="name"
                disableClearable
                clearOnBlur={userMode == "Edit"}
                value={formData?.name || ""}
                onChange={handleChange}
                label="Name"
                renderInput={(params) => <TextField {...params} label="Name" />} />
        </Box>
    )
}