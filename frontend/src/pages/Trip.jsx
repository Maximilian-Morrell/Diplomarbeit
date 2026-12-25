import { Box, CardMedia, Typography } from "@mui/material"
import MainHeader from "../Components/Header/MainHeader"
import { useSearchParams } from "react-router-dom"
import React from "react";
import { GetTrip } from "../API/ApiClient";
import CityCard from "../components/UI/Cards/CityCard";

export default function Trip() {

    const [searchParams] = useSearchParams();

    const tripId = searchParams.get('id');
    const [tripData, setTripData] = React.useState(null);
    const [city, setCity] = React.useState(null);

    React.useEffect(() => {
        loadData();
    }, [])

    const loadData = async () => {
        const Trip = await GetTrip(tripId)
        setTripData(Trip)
        const city = Trip.city;
        setCity(city);
    }

    return (
        <Box sx={{width: "100%", height: "100%", display: "flex", backgroundColor: "gray"}}>
            <Box sx={{p: 1, flex: 1, height: "100%"}}>
                <CardMedia
                    component="img"
                    sx={{ height: 500, flexShrink: 0 }}
                    image={"/api/" + city?.picture_url}
                    title="Kitz">

                </CardMedia>
                <Typography>{city.name}</Typography>
            </Box>
            <Box sx={{p: 1, flex: 1}}>

            </Box>
            <Typography>{tripData?.name}</Typography>
        </Box>
    )
}