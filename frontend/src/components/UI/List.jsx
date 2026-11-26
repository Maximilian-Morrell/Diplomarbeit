import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TripCard from './TripCard';
import Pagination from '@mui/material/Pagination';
import * as React from 'react';


export default function List({ Type = "row", children}) {

    const [page, setPage] = React.useState(1);

    return (
        <Box sx={{ width: '100%', display: "flex", flexDirection:Type, flexWrap: "wrap", gap: 1, justifyContent: "space-evenly"}}>
            {children}
        </Box>
    )
}