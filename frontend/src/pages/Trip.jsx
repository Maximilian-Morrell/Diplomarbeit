import { Box, Button, ButtonGroup, Card, CardActionArea, CardContent, CardMedia, Checkbox, Collapse, List, ListItem, ListItemButton, ListItemText, ListSubheader, Paper, Stack, TextField, Typography } from "@mui/material"
import MainHeader from "../Components/Header/MainHeader"
import { useSearchParams } from "react-router-dom"
import React from "react";
import { getCity, getCountries, getCountry, getGeoCategories, getPlaces, getPlacesByCityAndCategory, getRegion, GetTrip, UpdateTrip } from "../API/ApiClient";
import CityCard from "../components/UI/Cards/CityCard";
import { DatePicker } from "@mui/x-date-pickers";
import Map from "../Components/Map";
import dayjs from "dayjs";
import { RichTreeView } from "@mui/x-tree-view";
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

export default function Trip() {

    const [searchParams] = useSearchParams();

    const tripId = searchParams.get('id');
    const [tripData, setTripData] = React.useState({});
    const [city, setCity] = React.useState(null);
    const [region, setRegion] = React.useState(null);
    const [country, setCountry] = React.useState(null);
    const [markers, setMarkers] = React.useState([]);
    const [activities, setActivities] = React.useState([]);
    const [centerOfMap, setCenterOfMap] = React.useState([0.0000, 0.0000]);
    const [selectedDay, setSelectedDay] = React.useState(-1);
    const [selectedDayData, setSelectedDayData] = React.useState(null);
    const [places, setPlaces] = React.useState([]);
    const [selectedPlaces, setSelectedPlaces] = React.useState([]);
    const [selectedPlaceData, setSelectedPlaceData] = React.useState([]);

    const handleSave = async () => {
        tripData.days.map(day => {
            day.date = dayjs(day.date).format("YYYY-MM-DD");
        })
        const saveResult = await UpdateTrip(tripData);
        if (saveResult == 200) {
        }
    }

    React.useEffect(() => {
        loadData();
    }, [])

    React.useEffect(() => {
    }, [selectedPlaces])

    const loadData = async () => {
        const Trip = await GetTrip(tripId)
        setTripData(Trip)

        const cityData = await getCity(Trip.tripReq[0].city_id)
        setCity(cityData);
        const regionData = await getRegion(cityData.region_id);
        setRegion(regionData);
        const countryData = await getCountry(regionData.country_id);
        setCountry(countryData);
        const geoData = [];
        const categories = await getGeoCategories();
        for (const cat of categories) {
            const placeData = await getPlacesByCityAndCategory(cityData.id, cat.id)
            const placeDataFinal = [];
            placeData.filter(p => p.name != "").map(pp => {
                placeDataFinal.push(pp);
            });
            const data = {
                category: cat,
                places: placeDataFinal,
                isOpen: false
            }
            geoData.push(data);
        }
        const finalGeoData = []
        geoData.filter(d => d.places.length != 0).map(data => {
            finalGeoData.push(data);
        });
        setPlaces(finalGeoData);
        loadMarkersDefault(Trip, cityData);
    }

    const loadMarkersDefault = async (trip, cityData) => {
        try {
            const coordinates = [Number(cityData?.latitude), Number(cityData?.longitude)]
            setCenterOfMap(coordinates);

            console.error(trip)
            const markerTemp = [];
            const markerTempFinal = [];
            for (const day of trip?.days) {
                for (const act of day.activities) {
                    markerTemp.push(act.Activity);
                }
            }

            for (const item of markerTemp) {
                const marker = {
                    id: item.id,
                    name: item.name,
                    lon: item.longitude,
                    lat: item.latitude
                }
                markerTempFinal.push(marker);
            }
            setMarkers(markerTempFinal)
        } catch (err) {
            console.error(err);
        }

    }

    const handleChange = (event) => {
        const { name, value } = event.target;
        setTripData((previous) => ({ ...previous, [name]: value }))
    }

    const handleDayChange = (event) => {
        const { name, value } = event.target;

        setSelectedDayData((previous) => ({ ...previous, [name]: value }))
    }

    const checkElevation = (index) => {
        if (index === -1) {
            return 2;
        }
        else if (index === selectedDay) {
            return 10;
        }
        else {
            return 2;
        }
    }

    const handleSelectDay = (index) => {
        if (index === selectedDay) {
            setSelectedDay(-1)
            setSelectedDayData(null);

            const markerTemp = [];
            const markerTempFinal = [];
            for (const day of tripData?.days) {
                for (const act of day.activities) {
                    markerTemp.push(act.Activity);
                }
            }

            for (const item of markerTemp) {
                const marker = {
                    id: item.id,
                    name: item.name,
                    lon: item.longitude,
                    lat: item.latitude
                }
                markerTempFinal.push(marker);
            }
            setMarkers(markerTempFinal)
            setSelectedPlaces([]);
        }
        else {
            setSelectedDay(index);
            const dayData = tripData?.days[index];
            setSelectedDayData(dayData);

            const markerTemp = [];
            const markerTempFinal = [];
            const tempSelectedPlace = [];
            const tempSelectedPlaceData = [];

            for (const act of dayData.activities) {
                markerTemp.push(act.Activity)
                tempSelectedPlace.push(act.Activity.id);
                tempSelectedPlaceData.push(act.Activity);
            }
            setSelectedPlaces(tempSelectedPlace);
            setSelectedPlaceData(tempSelectedPlaceData);

            for (const item of markerTemp) {
                const marker = {
                    id: item.id,
                    name: item.name,
                    lon: item.longitude,
                    lat: item.latitude
                }
                markerTempFinal.push(marker);
            }
            setMarkers(markerTempFinal)
        }

    }

    const handleUpdateDay = () => {
        const Activities = [];
        for (const activity of selectedDayData.activities) {
            if (selectedPlaces.findIndex(ID => ID === activity.Activity.id) != -1) {
                const act = {
                    Activity: activity.Activity,
                    Reason: activity.Reason
                }
                Activities.push(act);
                selectedPlaces.splice(selectedPlaces.findIndex(ID => ID === activity.Activity.id), 1);
            }
        }
        for (const activity of selectedPlaces) {
            const Activity = selectedPlaceData.find(a => a.id === activity);
            const act = {
                Activity: Activity,
                Reason: "User selected"
            }

            Activities.push(act);
        }

        selectedDayData.activities = Activities;
        tripData.days[selectedDay] = selectedDayData;
        setTripData(tripData)
        setSelectedDay(-1)
        setSelectedDayData(null);
    }

    const [updatePlacesListTrigger, setUpdatePlacesListTrigger] = React.useState(-100);

    const handleOpenCat = (index) => {
        places[index].isOpen = !places[index].isOpen

        setUpdatePlacesListTrigger(updatePlacesListTrigger + 1)
    }

    React.useEffect(() => {
        setPlaces(places)
    }, [updatePlacesListTrigger])

    const checkIfActivityIsSelected = (id) => {
        return selectedPlaces.findIndex(ID => ID === id) != -1
    }

    const changeActivityOfDay = (id, placeData) => {
        if (selectedPlaces.findIndex(ID => ID === id) != -1) {
            selectedPlaces.splice(selectedPlaces.findIndex(ID => ID === id), 1);
            selectedPlaceData.splice(selectedPlaceData.findIndex(p => p.id === id), 1)
        }
        else {
            selectedPlaces.push(id);
            selectedPlaceData.push(placeData)
        }
        setSelectedPlaces(selectedPlaces)
        setUpdatePlacesListTrigger(updatePlacesListTrigger + 1)
    }

    return (
        <Box sx={{ height: "90dvh", display: "flex", flexDirection: "column" }}>
            <Box sx={{ width: "100%", height: "97%", flex: 1, display: "flex" }}>
                <Box sx={{ p: 1, flex: 1, height: "100%", display: "flex", gap: 1 }}>
                    <Box sx={{ display: "flex", flex: 1.1, flexDirection: "column", gap: 1 }}>
                        <Card sx={{ p: 1, flex: 2, display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography sx={{ fontWeight: "bold" }} variant="h5">General Trip Settings</Typography>
                            <TextField name="name" fullWidth onChange={handleChange} value={tripData?.name}></TextField>
                            <TextField name="description" multiline minRows={5} maxRows={5} fullWidth onChange={handleChange} value={tripData?.description}></TextField>
                        </Card>
                        <Card sx={{ flex: 4, minHeight: 0, minWidth: 0, display: "flex", flexDirection: "column" }}>
                            <CardContent sx={{ display: "flex", flexDirection: "column", minHeight: 0, flex: 1 }}>
                                <Typography variant="overline">{city?.type}</Typography>
                                <Typography sx={{ fontWeight: "bold" }} variant="h4">{city?.name}</Typography>
                                <Typography variant="h6">{region?.name} - {country?.name}</Typography>
                            </CardContent>
                            <Box sx={{ display: "flex", flex: 4 }}>
                                <Map centerOfMap={centerOfMap} markers={markers} zoom={11} sx={{ flex: 1 }}></Map>
                            </Box>
                        </Card>


                    </Box>

                    <Box sx={{ display: "flex", flex: 1, flexDirection: "column", gap: 1 }}>
                        <Card sx={{ p: 1, flex: 1.5, gap: 2, flexDirection: "column", minHeight: 0, display: "flex" }}>
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                <Typography variant="h5" sx={{ fontWeight: "bold", flex: 5 }}>Day Planner</Typography>
                            </Box>

                            <Box sx={{ minHeight: 0, overflow: "auto" }}>
                                {tripData?.days?.map((day, index) => (
                                    <Card elevation={checkElevation(index)} sx={{ m: 1 }}>
                                        <CardActionArea onClick={() => handleSelectDay(index)}>
                                            <CardContent>
                                                <Typography variant="overline">{dayjs(day.date).format("DD.MM.YYYY")}</Typography>
                                                <Typography sx={{ fontWeight: "bold" }} variant="h6">{day.name}</Typography>
                                                <Typography variant="body2">{day.activities.map(activity => activity.Activity.name).join(", ")}</Typography>
                                            </CardContent>
                                        </CardActionArea>

                                    </Card>
                                ))}
                            </Box>

                        </Card>
                    </Box>
                    <Box sx={{ display: "flex", flex: 1, flexDirection: "column", gap: 1 }}>
                        <Card sx={{ p: 1, flex: 1, display: "flex", flexDirection: "column", gap: 1 }}>
                            <Typography variant="h5" sx={{ fontWeight: "bold", flex: 5 }}>Edit Day</Typography>
                            <TextField fullWidth name="name" value={selectedDayData?.name || ""} disabled={selectedDay === -1} onChange={handleDayChange}></TextField>
                            <Box sx={{ flex: 1, display: "flex" }}>
                                <Card sx={{ flex: 1, maxHeight: 700 }}>
                                    <List
                                        sx={{ width: "100%", bgcolor: 'background.paper', overflow: "scroll", maxHeight: 650, height: 650 }}
                                        component="nav"
                                        subheader={
                                            <ListSubheader component="div">Activities</ListSubheader>
                                        }
                                        dense
                                    >
                                        {places.map((place, index) => (
                                            <>
                                                <ListItemButton onClick={() => handleOpenCat(index)}>
                                                    <ListItemText primary={place.category.name}></ListItemText>
                                                    {place.isOpen ? <ExpandLess /> : <ExpandMore />}
                                                </ListItemButton>
                                                <Collapse in={place.isOpen} timeout="auto" unmountOnExit>
                                                    <List component="div" dense>
                                                        {place.places.map(p => (
                                                            <ListItem
                                                                key={p.id}
                                                                secondaryAction={
                                                                    <Checkbox edge="end" checked={checkIfActivityIsSelected(p.id)} onChange={() => changeActivityOfDay(p.id, p)}></Checkbox>
                                                                }
                                                            >
                                                                <ListItemButton>
                                                                    <ListItemText primary={p.name}></ListItemText>
                                                                </ListItemButton>
                                                            </ListItem>

                                                        ))}
                                                    </List>
                                                </Collapse>
                                            </>


                                        ))}
                                    </List>
                                </Card>

                            </Box>

                            <Button disabled={selectedDay === -1} onClick={handleUpdateDay} variant="contained" >Update Day</Button>
                        </Card>
                    </Box>
                </Box>
            </Box>
            <Button sx={{ ml: 1, mr: 1 }} variant="contained" color="success" onClick={handleSave}>Save</Button>
        </Box>

    )
}