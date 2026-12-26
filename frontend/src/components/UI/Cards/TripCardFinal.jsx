import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CardMedia from '@mui/material/CardMedia';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import CardActionArea from '@mui/material/CardActionArea';
import { useAuth } from '../../../AuthContext';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import dayjs, { Dayjs } from 'dayjs';
import { ButtonGroup, ListItem, ListItemText, Paper } from '@mui/material';
import DeleteForeverRoundedIcon from '@mui/icons-material/DeleteForeverRounded';
import { useNavigate } from 'react-router-dom';
import { DeleteTrip } from '../../../API/ApiClient';

export default function TripCardFinal({ TripData, city, TripReq, onClick, selected, isMini = false, saveTrip }) {

    const navigate = useNavigate();
    const handleEditClick = (tripID) => {
        navigate('/trip?id=' + tripID)
    }

    const handleDeleteClick = async (tripID) => {
        await DeleteTrip(tripID);
        navigate("/trips")
        saveTrip();
    }

    return (
        <Card sx={{ width: 600, height: 600, m: 0.1, mb: 2, display: 'flex', flexDirection: "column" }} variant='elevation'>



            <CardMedia
                sx={{ height: 200, flexShrink: 0 }}
                image={"/api/" + city.picture_url}
                title="">

            </CardMedia>

            <CardContent sx={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0, width: "100%", boxSizing: "border-box" }}>
                <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>{dayjs(TripReq.arrival).format("DD.MM.YYYY")} - {dayjs(TripReq.depature).format("DD.MM.YYYY")}</Typography>
                <Typography variant='h4' component="div" sx={{
                    fontWeight: "bold",
                    fontSize: TripData.name?.length > 25
                        ? '1.25rem'
                        : TripData.name?.length > 18
                            ? '1.5rem'
                            : TripData.name?.length > 12
                                ? '1.75rem'
                                : '2.125rem',
                    lineHeight: 1.2,
                    minHeight: '1.5rem',
                }}>{TripData.name || "Name"}</Typography>
                <Typography variant='body2' >{TripData.description}</Typography>

                <Divider sx={{ mt: 1, mb: -1, zIndex: 1 }}>Days</Divider>

                <Stack sx={{ display: "flex", flexDirection: "column", minHeight: 0, flex: 1, boxSizing: "border-box", overflow: "scroll", gap: 1, zIndex: 0}}>
                    {TripData.days.map(day => (
                        <Paper sx={{ p: 1 }} elevation={3}>
                            <Typography variant='overline'></Typography>
                            <Typography variant='h6' sx={{ fontWeight: "bold" }}>{dayjs(day.date).format("DD.MM")} - {day.name}</Typography>
                            <Typography variant='body2'>
                                {day.activities.map(activity => activity.Activity.name).join(" - ")}
                            </Typography>


                        </Paper>

                    ))}
                </Stack>
                <Divider></Divider>
            </CardContent>

            <ButtonGroup variant='text' fullWidth>
                <Button onClick={() => handleEditClick(TripData.id)}>Edit</Button>
                <Button onClick={() => handleDeleteClick(TripData.id)} color='error'><DeleteForeverRoundedIcon></DeleteForeverRoundedIcon>Delete</Button>
            </ButtonGroup>

        </Card>
    )
}