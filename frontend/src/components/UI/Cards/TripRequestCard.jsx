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
import { Icon } from '@mui/material';
import DeleteForeverRoundedIcon from '@mui/icons-material/DeleteForeverRounded';
import { DeleteTripRequest } from '../../../API/apiClient';

export default function TripRequestCard({ tripRequest, onClick, selected, handleChange }) {

    const depDate = new Date(tripRequest.depature);
    const formDepDate = depDate.toLocaleDateString('de-AT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })

    const arrDate = new Date(tripRequest.arrival);
    const formArrDate = arrDate.toLocaleDateString('de-AT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })

    const year = depDate.getFullYear();
    const month = depDate.toLocaleDateString('de-AT', {
        month: 'long'
    })

    const handleDelete = async () => {
        await DeleteTripRequest(tripRequest.id)
        handleChange()
    }

    return (
        <Card sx={{ width: 500, m: 0.1, display: 'flex', flexDirection: "column" }} variant='elevation'>
            <CardActionArea
                onClick={onClick}
                sx={{
                    flex: 1,
                    zIndex: 0,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    overflow: "hidden",
                    backgroundColor: selected
                        ? 'action.selected'
                        : 'transparent',

                    '&:hover': {
                        backgroundColor: selected
                            ? 'action.selectedHover'
                            : 'action.hover',
                    },
                }}
            >
                <CardMedia
                    sx={{ height: 200, flexShrink: 0 }}
                    image={"/api/" + tripRequest.cityPicture}
                    title="Kitz">

                </CardMedia>
                <CardContent sx={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0, width: "100%", boxSizing: "border-box" }}>
                    <Typography variant='h4' component="div" sx={{
                        fontWeight: "bold",
                        fontSize: tripRequest.cityName?.length > 25
                            ? '1.25rem'
                            : tripRequest.cityName?.length > 18
                                ? '1.5rem'
                                : tripRequest.cityName?.length > 12
                                    ? '1.75rem'
                                    : '2.125rem',
                        lineHeight: 1.2,
                        minHeight: '2.55rem',
                    }}>{tripRequest.cityName + " " + month + " " + year || "Name"}</Typography>
                    <Box sx={{ display: "flex" }}>
                        <Typography sx={{ color: 'text.secondary' }}>{ formArrDate || "Country"} - {formDepDate || "Region"}  </Typography>
                    </Box>

                </CardContent>
            </CardActionArea>
            <Button color='error' variant='contained' onClick={() => handleDelete()}><DeleteForeverRoundedIcon></DeleteForeverRoundedIcon> Delete</Button>
        </Card>
    )
}