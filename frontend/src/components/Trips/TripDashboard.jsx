import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography';
import * as React from 'react';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import List from '../UI/List';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import Button from '@mui/material/Button'
import Backdrop from '@mui/material/Backdrop';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import CreateTrip from '../UI/CreateTrip';
import { getCity, getIntersts, getTripRequests, GetTripsByUser, getUser } from '../../API/ApiClient';
import { useAuth } from '../../AuthContext';
import Tooltip from '@mui/material/Tooltip';
import TripRequestCard from '../UI/Cards/TripRequestCard';
import TripCardFinal from '../UI/Cards/TripCardFinal';



export default function TripDashboard() {

    document.title = "Holidai: Dashboard"
    const [value, setValue] = React.useState('0');
    const { user } = useAuth();
    const [tripRequests, setTripRequests] = React.useState([]);
    const [activeTripRequest, setActiveTripRequest] = React.useState(null);
    const [refreshTrigger, setRefreshTrigger] = React.useState(-100);
    const [plannedTrips, setPlannedTrips] = React.useState([]);

    const handleChange = (event, newValue) => {
        setValue(newValue);

    };

    const [open, setOpen] = React.useState(false);
    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleSelectTripRequest = (tripRequest) => {
        console.log(tripRequest)
        setActiveTripRequest(tripRequest)
        setOpen(true);
    };

    const handleClose = (value) => {
        setOpen(false);
        console.log("Test")
        setActiveTripRequest(null)
    };

    const RefreshTripRequests = async () => {
        const loadedtripRequests = await getTripRequests();

        for (const tripRequest of loadedtripRequests) {
            const city = await getCity(tripRequest.city_id)
            console.log(city);
            tripRequest.cityPicture = city.picture_url;
            tripRequest.cityName = city.name;
        }

        setTripRequests(loadedtripRequests);

        console.log(loadedtripRequests)
    }

    const RefreshPlannedTrips = async () => {
        const Trips = await GetTripsByUser();
        setPlannedTrips(Trips);
    }

    React.useEffect(() => {
        RefreshTripRequests();
        RefreshPlannedTrips();
    }, [refreshTrigger])

    const handleDelete = () => {
        setRefreshTrigger(refreshTrigger + 1)
    }


    return (
        <Box >
            <Typography variant='h1' sx={{ fontWeight: '700', fontSize: 60 }}>Trips</Typography>
            <TabContext value={value}>
                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                    <TabList
                        onChange={handleChange}
                        aria-label="tabs"
                        sx={{ borderColor: 'divider', flexGrow: 1 }}>
                        <Tab label="Planned" value="0"></Tab>
                        <Tab label="Saved Requests" value="1"></Tab>
                        <Tab label="Trip history" value="2"></Tab>
                    </TabList>
                    <Tooltip describeChild title={!user.emailVerified ? "Verify your E-Mail" : "Test"}>
                        <span>
                            <Button onClick={handleClickOpen} disabled={!user.emailVerified}>
                                <AddRoundedIcon></AddRoundedIcon>
                                <Typography>New Trip</Typography>
                            </Button>
                        </span>
                    </Tooltip>
                </Box>
                <Box>
                    <TabPanel value="0" tabIndex={0} sx={{ height: '750px', overflowY: 'auto', boxSizing: 'border-box' }}>
                        <Box>
                            {plannedTrips.filter(t => t.trips.length > 0).map(trip => (
                                <Box elevation={3} sx={{p: 0.5}}>
                                    <Typography sx={{fontWeight: "bold"}} variant='h2'>{trip.city.name + " "} 
                                        {new Date(trip.tripReq.depature).toLocaleDateString('de-AT', {
                                            month: 'long'
                                        }) + " "} 
                                        {new Date(trip.tripReq.depature).getFullYear()}
                                    </Typography>
                                    <List>
                                        {trip.trips.map(tripData => (
                                            <TripCardFinal city={trip.city} TripData={tripData} TripReq={trip.tripReq}></TripCardFinal>
                                        ))}
                                    </List>
                                </Box>
                            ))}
                        </Box>
                    </TabPanel>
                    <TabPanel value="1" tabIndex={0} sx={{ height: '750px', overflowY: 'auto', boxSizing: 'border-box' }}>
                        <List Type={1} >
                            {tripRequests.map(tripRequest => (
                                <TripRequestCard tripRequest={tripRequest} onClick={() => handleSelectTripRequest(tripRequest)} handleChange={handleDelete}></TripRequestCard>
                            ))}
                        </List>
                    </TabPanel>
                    <TabPanel value="2" tabIndex={0} sx={{ height: '750px', overflowY: 'auto', boxSizing: 'border-box' }}>
                        <List Type={2} />
                    </TabPanel>
                </Box>
            </TabContext>
            <CreateTrip open={open} onClose={handleClose} tripRequest={activeTripRequest} setActiveTripRequest={setActiveTripRequest} saveTrip={handleDelete}></CreateTrip>
        </Box>
    );
}