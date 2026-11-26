import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { Button, Card, CircularProgress, Divider, Paper } from "@mui/material";
import { generateTrip } from "../../../API/ApiClient";
import CityCard from "../Cards/CityCard";
import dayjs from "dayjs";
import React from "react";
import List from "../List";
import PlaceCard from "../Cards/PlaceCard";

export default function CT_Generate(props) {

    const { tripData, onResult } = props;
    const [durration, setDurration] = React.useState(1);

    React.useEffect(() => {

    }, [tripData])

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
                        <List>
                            <Paper elevation={3} sx={{ width: 650, height: 400, p: 1, minHeight: 0, overflow: "auto" }}>
                                <Typography variant="overline" sx={{ fontWeight: "bold" }}>07.08.2027</Typography>
                                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>Beach'n Chill</Typography>
                                <List>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>

                                </List>
                            </Paper>

                            <Paper elevation={3} sx={{ width: 650, height: 400, p: 1, minHeight: 0, overflow: "auto" }}>
                                <Typography variant="overline" sx={{ fontWeight: "bold" }}>07.08.2027</Typography>
                                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>Beach'n Chill</Typography>
                                <List>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>

                                </List>
                            </Paper>
                            <Paper elevation={3} sx={{ width: 650, height: 400, p: 1, minHeight: 0, overflow: "auto" }}>
                                <Typography variant="overline" sx={{ fontWeight: "bold" }}>07.08.2027</Typography>
                                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>Beach'n Chill</Typography>
                                <List>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>

                                </List>
                            </Paper>
                            <Paper elevation={3} sx={{ width: 650, height: 400, p: 1, minHeight: 0, overflow: "auto" }}>
                                <Typography variant="overline" sx={{ fontWeight: "bold" }}>07.08.2027</Typography>
                                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>Beach'n Chill</Typography>
                                <List>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>
                                    <Paper sx={{ display: "flex", width: 300, height: 110, p: 1 }}>
                                        <AutoAwesomeRoundedIcon sx={{fontSize: 50}}></AutoAwesomeRoundedIcon>
                                        <Box sx={{pl: 1}}>
                                            <Typography variant="overline" sx={{lineHeight: 0}}>Beach</Typography>
                                            <Typography sx={{ fontWeight: "bold", lineHeight: 1 }}>Bondi Beach</Typography>
                                            <Typography variant="body2" sx={{lineHeight: 1.2, fontSize: 12}}> 1 Bondi Beach Street, Bondi Junction, Sydney, Australia</Typography>
                                        </Box>

                                    </Paper>

                                </List>
                            </Paper>


                        </List>

                    </Paper>
                </Box>
                <Button variant="contained" sx={{ m: 1 }}>Save Plans</Button>
            </Box>
        </Box>
    )
}