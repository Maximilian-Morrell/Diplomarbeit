import { Box, Button, Card, CardContent, CardMedia, TextField, Typography } from "@mui/material"
import MainHeader from "../Components/Header/MainHeader"
import { useSearchParams } from "react-router-dom"
import React from "react";
import { getCity, getCountries, getCountry, getRegion, GetTrip } from "../API/ApiClient";
import CityCard from "../components/UI/Cards/CityCard";

export default function Trip() {

    const [searchParams] = useSearchParams();

    const tripId = searchParams.get('id');
    const [tripData, setTripData] = React.useState(null);
    const [city, setCity] = React.useState(null);
    const [region, setRegion] = React.useState(null);
    const [country, setCountry] = React.useState(null);

    React.useEffect(() => {
        loadData();
    }, [])

    const loadData = async () => {
        const Trip = await GetTrip(tripId)
        setTripData(Trip)
        const cityData = await getCity(Trip.tripReq[0].city_id)
        setCity(cityData);
        const regionData = await getRegion(cityData.region_id);
        setRegion(regionData);
        const countryData = await getCountry(regionData.country_id);
        setCountry(countryData);
        console.log(countryData);
    }

    return (
        <Box sx={{height: "90dvh", display: "flex", flexDirection: "column"}}>
            <Box sx={{ width: "100%", height: "97%", flex: 1, display: "flex" }}>
                <Box sx={{ p: 1, flex: 1, height: "100%", display: "flex", gap: 1 }}>
                    <Box sx={{ display: "flex", flex: 1, flexDirection: "column", gap: 1 }}>
                        <Card sx={{ flex: 3, minHeight: 0, minWidth: 0, display: "flex", flexDirection: "column" }}>
                            <CardMedia
                                component="img"
                                sx={{ height: 300, flexShrink: 0 }}
                                image={"/api/" + city?.picture_url}
                                title="Kitz">

                            </CardMedia>
                            <CardContent sx={{ display: "flex", flexDirection: "column", minHeight: 0, flex: 2 }}>
                                <Typography variant="overline">{city?.type}</Typography>
                                <Typography sx={{ fontWeight: "bold" }} variant="h4">{city?.name}</Typography>
                                <Typography variant="h6">{region?.name} - {country?.name}</Typography>

                            </CardContent>

                        </Card>
                        <Card sx={{ p: 1, flex: 2.5, display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography sx={{ fontWeight: "bold"}} variant="h6">General Trip Settings</Typography>
                            <TextField variant="filled" fullWidth ></TextField>
                            <TextField variant="filled" sx={{flex: 1}} fullWidth></TextField>
                        </Card>

                    </Box>

                    <Box sx={{ display: "flex", flex: 2, flexDirection: "column", gap: 1 }}>
                        <Card sx={{ p: 1, flex: 2 }}>
                            <Typography>{tripData?.name}</Typography>
                        </Card>
                        <Card sx={{ p: 1, flex: 2 }}>
                            <Typography>{tripData?.name}</Typography>
                        </Card>
                    </Box>
                </Box>
            </Box>
            <Button fullWidth variant="contained" color="success">Save</Button>
        </Box>

    )
}