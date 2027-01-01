import { Box, Card, CardMedia, Divider, List, ListItem, Typography } from "@mui/material"
import MainHeader from "../Components/Header/MainHeader"
import TripCardFinal from "../Components/UI/Cards/TripCardFinal"

export default function Home() {

    document.title = "HolidAI"

    return (
        <Box sx={{ display: "flex", width: "100%", flexDirection: "column", gap: 1 }}>
            <Box sx={{ display: "flex", gap: 5, flexDirection: "row", flex: 1, m: 1 }}>
                <CardMedia
                    sx={{ width: 200, height: 200, flexShrink: 0 }}
                    image={"/api/uploads/Logo.png"}
                    title="Kitz"></CardMedia>
                <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignSelf: "center" }}>
                    <Typography sx={{ fontWeight: "bold" }} variant="h3">HolidAI: Your AI Travel Agent</Typography>
                    <Typography variant="body1">
                        HolidAI is your selfhosted AI travel agent. You can use it to plan your trips, find interesting places in the cities you want to visit and get personalized recommendations. And the best part is that it's completely free and open-source.
                        You can host it on any pc you have lying around. You have full control over your data. You add the cities you want to visit and load the types of activities you're interested in. It's YOUR personal AI travel agent.
                    </Typography>
                </Box>
            </Box>
            <Divider variant="inset"></Divider>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1, flex: 1, p: 2 }}>
                <Typography sx={{ fontWeight: "bold" }} variant="h4">How it works</Typography>
                <Box sx={{ display: "flex", flexDirection: "row", gap: 1, pb: 1 }}>
                    <Card sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1, flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            1. Add the data
                        </Typography>
                        <Typography variant="body2">
                            Add the cities you want to visit and load the types of activities you're interested in. This will allow HolidAI to generate recommendations that are exactly what you want. No more recommendations that have stuff you don't care about. HolidAI will only recommend things that are relevant to you.
                        </Typography>
                    </Card>
                    <Card sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1, flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            2. Enter your trip details
                        </Typography>
                        <Typography variant="body2">
                            Select a city and enter your trip details such as information about your group (number of adults, teens and or children), your travel dates, type of trip, type of activities and additional remarks or information you want to share with HolidAI. This will allow HolidAI to generate a personalized travel plan that suits you and your exact needs.
                        </Typography>
                    </Card>
                    <Card sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1, flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            3. Let HolidAI generate a trip
                        </Typography>
                        <Typography variant="body2">
                            HolidAI will use all the data provided to generate a personalizes travel ittinerary for you. It will take into account your preferences, travel dates, and group information to create a trip that is tailored to your needs.
                            You can even generate multiple trips from one trip plan and compare them to see which one is the best for you. All activities will be from the loaded data so you can be sure that there will not be any bland recommendations that you don't care about.
                        </Typography>
                    </Card>
                </Box>
                <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
                    <Card sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1, flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            4. Customize your trip
                        </Typography>
                        <Typography variant="body2">
                            Once you save your trip, you can view and customize it. You can change the title, description, and the activities. You can add or remove them, change on what day you do what or just browse through available activities.
                        </Typography>
                    </Card>
                    <Card sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1, flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            5. Enjoy your trip
                        </Typography>
                        <Typography variant="body2">
                            Last thing left to do is to enjoy your trip. HolidAI will provide you with a detailed travel plan that you can follow and enjoy your trip without any worries.
                        </Typography>
                    </Card>
                    <Card sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1, flex: 1 }}>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            6. Repeat
                        </Typography>
                        <Typography variant="body2">
                            You can repeat the process as many times as you want. You can plan multiple trips and compare them to see which one is the best for you. You can also add more cities and activities to your data to get even more personalized recommendations.
                        </Typography>
                    </Card>
                </Box>
            </Box>

            <Divider variant="inset"></Divider>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1, flex: 1, p: 2 }}>
                <Typography sx={{ fontWeight: "bold", pt: 1 }} variant="h4">Features </Typography>
                <Typography variant="body1">
                    HolidAI has two main features: Data Administration and Trip Planning. You as the host are responsible for managing the data for the users. By using a vpn or opening a port you can give your friends access to HolidAI and the can use it to plan their trips. You can manage the data and they can use it to plan their trips.
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "row", gap: 1, pt: 1 }}>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1, flex: 1 }}>
                        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                            Trip Planning
                        </Typography>
                        <Typography variant="body2">
                            Trip Planning is the heart of HolidAI. It has been designed to be as simple and intuitive as possible, while using the least amount of data possible to generate personalized recommendations.
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            Entering your trip details
                        </Typography>
                        <Typography variant="body2">
                            To enter your trip details, you need to go to the Trips page and click on New Trip. This will open a dialog where you can enter you trip details. You will be asked to enter the following information:
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Selecting a city
                        </Typography>
                        <Typography variant="body2">
                            To get started, you need to select the city you want to visit. You can select the city from the list of cities you or the admin have added. If the city you want to visit is not in the list then you can ask the admin to add it for you.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Group information
                        </Typography>
                        <Typography variant="body2">
                            Secondly you will be asked to enter the group information. This includes the number of adults, teens and children you are travelling with. This information is important for HolidAI to generate personalized recommendations that are suitable for your group.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Travel dates
                        </Typography>
                        <Typography variant="body2">
                            Thirdly you will be asked to enter your travel dates. This includes the date you arrive at the city and the date you depart from it. This information is important for HolidAI to know how many days you will be in the city and to make sure it generates a plan for every day you are there.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Trip Types
                        </Typography>
                        <Typography variant="body2">
                            Fourthly you will be asked to select the trip types which fit your trip. If you can't find a suitable trip type, you can create one or ask the admin to create one for you. Using the trip types you select, HolidAI will generate recommendations that are suitable for your trip. For example, if you select "Family Trip" then HolidAI will recommend activities that are suitable for families.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Interests - Optional
                        </Typography>
                        <Typography variant="body2">
                            Fifthly you will be asked to select your interests. If you can't find a suitable interest, you can create one or ask the admin to create one for you. Interests are optional but help HolidAI to generate more personalized recommendations for you. For example, if you select "Hiking" then HolidAI will recommend hiking trails and activities that are suitable for hikers.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Additional Information - Optional
                        </Typography>
                        <Typography variant="body2">
                            Lastly, you will be asked to enter any additional information you want to share with HolidAI. This could include special medical conditions, dietary restrictions, special interests or any particular aspects of your trip you want to emphasize. This information helps HolidAI to create a more personalized and suitable travel plan for you.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Finalise
                        </Typography>
                        <Typography variant="body2">
                            After you have entered all the information, you get an overview of your trip details and can go back and change any information you want. Once you are satisfied with your trip details you can click on Generate Trip.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Generate Trip
                        </Typography>
                        <Typography variant="body2">
                            This is the last page of the trip planing dialog. Here you can see an overview all the days and what activities HolidAI has selected for you. It might take a few minutes for HolidAI to generate a trip plan, depending on how many activities are available or how many days you are planing to spend in the citiy.
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            View, edit and delete your trips
                        </Typography>
                        <Typography variant="body2">
                            Once you have generated a trip, you can view it in the Trips page. You can edit it or delete it You can also generate multiple trips from one trip plan.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            View or edit your trip
                        </Typography>
                        <Typography variant="body2">
                            You can view or edit your trip at any time by clicking on the Trip Card. This will lead to a page where you can view your trip and edit it. You can change the title, description, and the activities. You can add or remove them, change on what day you do what or just browse through available activities.
                        </Typography>
                    </Box>
                    <Divider orientation="vertical" variant="middle" flexItem></Divider>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1, flex: 1 }}>
                        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                            Data Administration
                        </Typography>
                        <Typography variant="body2">
                            Data Administration allows you to add and manage the data which HolidAI uses to generate recommendations. You can manage the following types of data:
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Geodata
                        </Typography>
                        <Typography variant="body2">
                            Geodata includes country information, region information city and suburb information. You can add, edit and delete countries, regions and cities. Suburbs are automatically generated from the city information and cannot be managed.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Activities
                        </Typography>
                        <Typography variant="body2">
                            You can load activities from the connected api (geoapify.com). You just select the city and the suburb and the type of activity you want ant it will load the activites from the api.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Types
                        </Typography>
                        <Typography variant="body2">
                            You can add, edit and delete trip types. Trip types are used to categorize the trips and give HolidAI an idea of what kind of trip the user wants to plan. For example, if the user wants to plan a "Family Trip" then HolidAI will recommend activities that are suitable for families or if the user wants to plan a "Culture Trip" then HolidAI will recommend activities that are suitable for culture lovers.
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                            Interests
                        </Typography>
                        <Typography variant="body2">
                            You can add, edit and delete interests. Interests are used to personalize the recommendations and give HolidAI an idea of what the user is interested in. For example, you can add interests such as "Swimming", "Rollercoasters", "Walks", "Shopping", "Museums" or "Seightseeing". HolidAI will use the interests and combine them with the trip type to generate personalized recommendations. For example, if the user wants to plan a "Family Trip" and has the interest "Swimming" then HolidAI will recommend activities that are suitable for families and have swimming as an activity.
                        </Typography>
                    </Box>
                </Box>
            </Box>
            <Divider variant="inset"></Divider>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1, flex: 1, p: 2 }}>
                <Typography sx={{ fontWeight: "bold", pt: 1 }} variant="h4">Example Trip</Typography>
                <TripCardFinal 
                    TripData={{
                    name: "Test",
                    description: "This is a test trip. It has been generated by HolidAI and is used to demonstrate the features of HolidAI. It is not a real trip and should not be used as a reference for planning your own trips.",
                    days: [
                        {
                            date: new Date("2027-07-01"),
                            name: "Day 1",
                            activities: [
                                {
                                    Activity: {
                                        name: "Activity 1"
                                    },
                                },
                                {
                                    Activity: {
                                        name: "Activity 1"
                                    },
                                }
                            ]
                        }
                    ]
                    }} 
                    city={{
                        name: "Test City",
                        picture_url: "uploads/Logo.png"
                    }}
                    TripReq={{
                        arrival: new Date("2027-07-01"),
                        depature: new Date("2027-07-07")
                    }}
                ></TripCardFinal>
            </Box>
        </Box>
    )
}