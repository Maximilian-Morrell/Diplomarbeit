import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { Button, Card, Chip, CircularProgress, Divider, Paper, Skeleton, Stack } from "@mui/material";
import { generateTrip, SaveTripRequest } from "../../../API/ApiClient";
import CityCard from "../Cards/CityCard";
import dayjs, { Dayjs } from "dayjs";
import React from "react";
import List from "../List";
import PlaceCard from "../Cards/PlaceCard";

export default function CT_Generate(props) {

    const { tripData, onResult, setTripData } = props;
    const [loading, setLoading] = React.useState(false);
    const [stay, setStay] = React.useState(1);
    const [generatedTrip, setGeneratedTrip] = React.useState(null);

    React.useEffect(() => {
        handleGenerate();
        setStay(dayjs(tripData.depatureFromDestination).startOf("day").diff(dayjs(tripData.arrivalAtDestination).startOf("day"), "day"));
    }, [tripData])


    const handleGenerate = async () => {
        try {
            setLoading(true)
            console.log("Generating");

            const data = await generateTrip(tripData);
            console.log("Test")
            console.log(data.aiResponse.AIResult)
            setGeneratedTrip(data.aiResponse.AIResult)

            setLoading(false);
        } catch (err) {
            console.error("Error generating trip:", err);
        }

    };

    const loadingDays = [];

    for (let i = 0; i <= stay; i++) {
        loadingDays.push(
            <Paper elevation={3} spacing={1} sx={{ padding: 1, display: "flex", flexDirection: "column", width: "49%" }}>
                {i == 0 ? (
                    <Typography variant="overline">Arrival - {dayjs(tripData.arrivalAtDestination).add(i, "day").format("DD.MM.YYYY")}</Typography>
                ) : i == stay ? (
                    <Typography variant="overline">Depature - {dayjs(tripData.arrivalAtDestination).add(i, "day").format("DD.MM.YYYY")}</Typography>
                ) : (
                    <Typography variant="overline">{dayjs(tripData.arrivalAtDestination).add(i, "day").format("DD.MM.YYYY")}</Typography>
                )}
                <Typography variant="h5" sx={{ fontWeight: "bold" }}>{loading ? <Skeleton /> : generatedTrip?.days[i].name}</Typography>
                {loading ? (
                    <Skeleton variant="rounded" height={150}></Skeleton>
                ) : (
                    generatedTrip?.days[i].activities.map((activity) => (
                        <Paper sx={{ m: 0.5, p: 1 }}>
                            <Typography variant="overline">{activity.type}</Typography>
                            <Typography variant="h6">{activity.name}</Typography>
                            <Typography variant="body1">{activity.reasonForActivity}</Typography>
                        </Paper>

                    ))
                )}
            </Paper>
        );
    }

    return (
        <Box sx={{ display: "flex", flex: 1, minHeight: 0, overflow: "hidden", gap: 2, padding: 1 }}>
            <Box sx={{ width: "100%", display: "flex", flexDirection: "column", p: 1, minHeight: 0, minWidth: 0 }}>
                <Box sx={{ display: "flex" }}>
                    <AutoAwesomeRoundedIcon sx={{ fontSize: 80 }}></AutoAwesomeRoundedIcon>
                    <Box sx={{ ml: 1, display: "flex", flexDirection: "column" }}>
                        <Typography variant="h4" sx={{ fontWeight: "bold" }}>Is that correct?</Typography>
                        <Typography variant="subtitle1" color="textSecondary">Check one final time if all the information is correct, before generating a trip.</Typography>
                    </Box>
                </Box>
                <Box sx={{ display: "flex", flex: 1, minHeight: 0, minWidth: 0, m: 1, gap: 2 }}>
                    <CityCard sx={{ flex: 1 }} city={tripData.city}></CityCard>
                    <Paper sx={{ display: "flex", flexDirection: "column", flex: 1, p: 1, overflow: "auto" }}>
                        <Typography variant="h3" sx={{ fontWeight: "bold" }}>{loading ? <Skeleton /> : generatedTrip?.TripName}</Typography>
                        <Typography variant="subtitle1">{loading ? <Skeleton /> : generatedTrip?.Description}</Typography>
                        <Divider></Divider>
                        <Box sx={{ mt: 1 }}>
                            <List>
                                {loadingDays}
                            </List>
                        </Box>

                    </Paper>
                </Box>
            </Box>
        </Box>
    )
}