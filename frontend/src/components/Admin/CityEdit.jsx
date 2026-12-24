import { Autocomplete, Box, Button, CardMedia, Divider, FormControlLabel, MenuItem, Switch, TextField, Typography } from "@mui/material";
import { AddNewCountry, AutoComplete, getPermissions, UpdateCountry } from "../../API/ApiClient";
import BackupRoundedIcon from '@mui/icons-material/BackupRounded';
import React from "react";

export default function CityEdit(props) {

    const { city, userMode, formData, setFormData, setSelectedFile, selectedFile } = props;

    const [cityList, setCountryList] = React.useState([])
    const typeOfCities = ["Village", "Town", "Small Town", "Town", "City", "Metropolitan City", "Capital City"]
    const [permissions, setPermissions] = React.useState([])
    const uploadRef = React.useRef(null);
    const [imgData, setImgData] = React.useState(null);

    React.useEffect(() => {
        const loadData = async () => {
            const permissionData = await getPermissions();
            setPermissions(permissionData);
            setImgData(formData.img)
        }

        loadData()
    }, [])


    const handleChange = (event, newValue) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
    };

    const handleKeyDown = async (event) => {
        if (event.target.value != "") {
            const results = await AutoComplete("city", event.target.value);
            console.log(results);
            setCountryList(results || [""]);
        }
    }

    function handlePictureUploadBtn(event) {
        const file = event.target.files[0];
        
        console.log(URL.createObjectURL(file))
        setImgData(URL.createObjectURL(file));
        setSelectedFile(file);
        console.log(file)

        if (!file) return;
    }

    const handleSave = async () => {
        console.log("saving")

    };

    const changeLoadRegions = (event) => {
        setFormData((previous) => ({ ...previous, loadRegions: event.target.value }));
    }

    return (
        <Box sx={{display: "flex"}}>
            <Box sx={{ flex: 1, minHeight: 0, m: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Autocomplete
                    options={cityList ?? []}
                    freeSolo
                    inputValue={formData.name}
                    getOptionLabel={(option) =>
                        typeof option === "string" ? option : option.name ?? ""
                    }
                    onInputChange={(event, newValue) => {
                        setFormData(previous => ({ ...previous, name: newValue }));
                    }}
                    onChange={(event, newValue) => {
                        setFormData(previous => ({
                            ...previous,
                            name: typeof newValue === "string" ? newValue : newValue?.name ?? ""
                        }));
                    }}
                    onKeyDown={handleKeyDown}
                    renderOption={(props, option) => (
                        <li {...props}>
                            <Box>
                                <Typography>{option.name}</Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {option.state}, {option.country}
                                </Typography>
                            </Box>
                        </li>
                    )}
                    renderInput={(params) => <TextField {...params} label="Name" />}
                />
                <TextField name="type" value={formData.type} onChange={handleChange} label="Type" defaultValue="Village" select>{typeOfCities.map((typeOfCity) => (
                    <MenuItem key={typeOfCity} value={typeOfCity}>{typeOfCity}</MenuItem>
                ))}</TextField>
                <TextField name="description" value={formData.description} onChange={handleChange} label="Description" multiline minRows="4" maxRows="6"></TextField>
                <Divider></Divider>
                <TextField name="permission" value={formData.permission} onChange={handleChange} label="Permission" select>{permissions.map((permission) => (
                    <MenuItem key={permission.id} value={permission.id}>{permission.name}</MenuItem>
                ))}</TextField>
                <>
                    <input
                        ref={uploadRef}
                        type="file"
                        hidden
                        accept="image/jpg,image/png/image/webp"
                        onChange={handlePictureUploadBtn}
                    />
                    <Button startIcon={<BackupRoundedIcon></BackupRoundedIcon>} variant="contained" onClick={() => uploadRef.current.click()}>Upload Picture</Button>
                </>
            </Box>
            <Box sx={{flex: 0.5, minWidth: 0, justifyContent: "center", alignItems: "center", display: "flex"}}>
                <img src={ imgData } style={{
                    maxWidth: "100%",
                    maxHeight: "350px",
                    width: "auto",
                    height: "auto",
                    objectFit: "contain",
                    borderRadius: "10px",
                    justifyContent: "center",
                    alignContent: "center"
                }}>

                </img>
            </Box>
        </Box>
    )
}