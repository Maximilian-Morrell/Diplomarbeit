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
import { Link } from '@mui/material';

export default function PlaceCard({ Place, onClick, selected, isMini = false }) {


    return (
        <Card sx={{ width: 400, m: 0.1, display: 'flex', flexDirection: "column" }} variant='elevation'>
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

                <CardContent sx={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0, width: "100%", boxSizing: "border-box" }}>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', fontSize: 12 }}>{Place.category || "Category"}</Typography>
                    <Typography variant='h4' component="div" sx={{
                        fontWeight: "bold",
                        fontSize: "1.25rem"
                    }}>{Place.name || "Name"}</Typography>
                    <Typography variant='subtitle2'>{Place.brand}</Typography>
                    <Typography variant='subtitle2'>{Place.suburb}</Typography>
                    {Place.website != null ? (
                        <Link href={Place.website} underline='hover' >{Place.name} Website</Link>
                    ) : (
                        <></>
                    )}
                    <Typography variant='caption' sx={{ color: 'text.secondary' }} >{Place.address || "Address"}  </Typography>

                </CardContent>
            </CardActionArea>
        </Card>
    )
}