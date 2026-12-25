import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";
import Typography from "@mui/material/Typography";
import * as React from 'react'
import PropTypes from 'prop-types';
import Box from "@mui/material/Box";
import { decomposeColor, flex, maxHeight, minHeight } from "@mui/system";
import Button from "@mui/material/Button";
import CT_Two from "./CTPages/CT_Travellers";
import CT_One from "./CTPages/CT_City";
import CT_Three from "./CTPages/CT_Dates";
import CT_Four from "./CTPages/CT_Types";
import { generateTrip, getCities, getIntersts, getTypes, SaveTrip } from "../../API/ApiClient";
import CT_City from "./CTPages/CT_City";
import CT_Travellers from "./CTPages/CT_Travellers";
import CT_Dates from "./CTPages/CT_Dates";
import CT_Type from "./CTPages/CT_Types";
import CT_Activites from "./CTPages/CT_Activities";
import CT_Finalise from "./CTPages/CT_Finalise";
import dayjs from 'dayjs';
import CT_Remarks from "./CTPages/CT_Remarks";
import CT_Generate from "./CTPages/CT_Generate";


const steps = ['Select a City', "Travellers", "Dates", 'Trip Types', 'Activity Types', "Additional Remarks", "Finalise", "Generate Trip"]

export default function CreateTrip(props) {

    const { onClose, selectedValue, open, tripRequest, setActiveTripRequest, saveTrip } = props;

    const handleClose = () => {
        onClose(selectedValue);
        props = null;
    };

    const handleListItemClick = (value) => {
        onClose(value);
    };

    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());
    const [tripData, setTripData] = React.useState(null);
    const [tripReqID, setTripReqID] = React.useState(tripRequest?.id)
    const [tripSaveSuccess, setTripSaveSucces] = React.useState(false);


    const isStepOptional = React.useCallback((step) => {
        return step === 5 || step === 4;
    }, []);

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    const handleNext = async () => {
        if (activeStep === steps.length - 1) {
            console.log("Save")
            console.log(finalTripData)
            const result = await SaveTrip(finalTripData);
            if(result != null) {
                setTripSaveSucces(true);
            }
        }
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1)
    }

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // Check if someone is trying to skip a nonskippable step
            throw new Error("You can't skip this step")
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    }

    const handleReset = () => {
        setActiveStep(0);
    }

    const [selectedCity, setSelectedCity] = React.useState(-1);
    const [cities, setCities] = React.useState([]);

    React.useEffect(() => {
        getCities().then((data) => {
            setCities(data)
            console.log(data)
        });
    }, []);

    const [numberOfAdults, changeNumberOfAdults] = React.useState(1)
    const [numberOfTeens, changeNumberOfTeens] = React.useState(0)
    const [numberOfChildren, changeNumberOfChildren] = React.useState(0)

    const [arrivalDate, setArrivalDate] = React.useState(dayjs());
    const [depatureDate, setDepatureDate] = React.useState(dayjs().add(1, "day"));

    const [types, setTypes] = React.useState([])
    const [selectedTypes, setSelectedTypes] = React.useState([])
    const [isOld, setIsOld] = React.useState(false);

    const [activites, setActivities] = React.useState([]);
    const [selectedActivites, setSelectedActivites] = React.useState([])

    const [remarks, setRemarks] = React.useState("")
    const [finalTripData, setFinalTripData] = React.useState(null);

    const loadActivites = async () => {
        try {
            setActivities(await getIntersts())
        } catch (error) {
            console.error(error)
        }
    }

    const loadTypes = async () => {
        try {
            setTypes(await getTypes())
        } catch (err) {
            console.error(err);
        }
    }

    React.useEffect(() => {
        loadTypes();
        loadActivites();
    }, [])

    React.useEffect(() => {
        if (tripRequest != null) {
            console.log(tripRequest)
            setTripReqID(tripRequest.id)
            setIsOld(true);
            setArrivalDate(dayjs(tripRequest.arrival))
            setDepatureDate(dayjs(tripRequest.depature))
            const ci = cities.findIndex(c => c.id == tripRequest.city_id);
            setSelectedCity(ci)
            const ai = [];
            for (const interest of tripRequest.interests) {
                ai.push(interest.id)
            }
            setSelectedActivites(ai)
            const ti = [];
            for (const type of tripRequest.types) {
                ti.push(type.id)
            }
            setSelectedTypes(ti);
            setRemarks(tripRequest.additional_remarks);
            changeNumberOfAdults(tripRequest.number_of_adults);
            changeNumberOfTeens(tripRequest.number_of_teens);
            changeNumberOfChildren(tripRequest.number_of_children);
            setActiveStep(6)
        }
        else {
            setIsOld(false)
            setArrivalDate(dayjs());
            setDepatureDate(dayjs().add(1, "day"))
            setSelectedCity(-1);
            setSelectedActivites([]);
            setSelectedTypes([]);
            changeNumberOfAdults(1);
            changeNumberOfTeens(0);
            changeNumberOfChildren(0);
            setRemarks("");
            setActiveStep(0)
        }
    }, [tripRequest])

    const [saveGenTripEnabled, setSaveGenTripEnabled] = React.useState(false);

    return (
        <Dialog
            onClose={handleClose}
            open={open}
            sx={{
                '& .MuiDialog-paper': {
                    width: '98vw',
                    height: '97vh',
                    maxWidth: '98vw',
                    maxHeight: '97vh',
                    margin: 0,
                    overflow: 'hidden',
                    display: "flex",
                    flexDirection: "column"
                },
            }}

        >
            <Box sx={{ display: "flex", width: "100%", flexDirection: "row" }}>
                <DialogTitle sx={{flex: 1 }}>
                    New Trip
                </DialogTitle>
                <Button sx={{flex: 0.01 }} color="error" onClick={handleClose}>X</Button>
            </Box>


            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    m: 1,
                    display: 'flex',
                    flexDirection: 'column',
                }}

            >
                {/* Stepper - always visible */}
                <Box sx={{ flexShrink: 0 }}>
                    <Stepper activeStep={activeStep}>
                        {steps.map((label, index) => {
                            const stepProps = {};
                            const labelProps = {};

                            if (isStepOptional(index)) {
                                labelProps.optional = (
                                    <Typography variant="caption">
                                        Optional
                                    </Typography>
                                );
                            }

                            if (isStepSkipped(index)) {
                                stepProps.completed = false;
                            }

                            return (
                                <Step key={label} {...stepProps}>
                                    <StepLabel {...labelProps}>
                                        {label}{index === 0 && selectedCity !== null && selectedCity !== undefined ? ": " + cities[selectedCity]?.name : ""}
                                    </StepLabel>
                                </Step>
                            );
                        })}
                    </Stepper>
                </Box>

                {activeStep === steps.length ? (
                    <Box>
                        <Typography sx={{ mt: 2, mb: 1 }}>
                            All steps completed - you&apos;re finished
                        </Typography>

                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Box sx={{ flex: '1 1 auto' }} />
                            <Button onClick={handleReset}>
                                Reset
                            </Button>
                        </Box>
                    </Box>
                ) : (
                    <Box
                        style={{
                            flex: 1,
                            minHeight: 0,
                            display: 'flex',
                            flexDirection: 'column',
                        }}
                    >
                        {/* ONLY THIS AREA SCROLLS */}
                        <Box
                            sx={{
                                flex: 1,
                                minHeight: 0,
                                overflowY: 'hidden',
                                display: "flex"
                            }}
                        >
                            {activeStep === 0 ? (
                                <CT_City
                                    selectedCity={selectedCity}
                                    setSelectedCity={setSelectedCity}
                                    cities={cities}
                                />
                            ) : activeStep === 1 ? (
                                <CT_Travellers
                                    numberOfAdults={numberOfAdults}
                                    changeNumberOfAdults={changeNumberOfAdults}
                                    numberOfTeens={numberOfTeens}
                                    changeNumberOfTeens={changeNumberOfTeens}
                                    numberOfChildren={numberOfChildren}
                                    changeNumberOfChildren={changeNumberOfChildren}
                                />
                            ) : activeStep === 2 ? (
                                <CT_Dates
                                    city={cities[selectedCity]?.name}
                                    arrivalDate={arrivalDate}
                                    setArrivalDate={setArrivalDate}
                                    depatureDate={depatureDate}
                                    setDepatureDate={setDepatureDate}
                                />
                            ) : activeStep === 3 ? (
                                <CT_Type
                                    types={types}
                                    selectedTypes={selectedTypes}
                                    setSelectedTypes={setSelectedTypes}
                                />
                            ) : activeStep === 4 ? (
                                <CT_Activites
                                    activities={activites}
                                    selectedActivites={selectedActivites}
                                    setSelectedInterests={setSelectedActivites}
                                />
                            ) : activeStep === 5 ? (
                                <CT_Remarks
                                    remarks={remarks}
                                    setRemarks={setRemarks}
                                />
                            ) : activeStep === 6 ? (
                                <CT_Finalise
                                    city={cities[selectedCity]}
                                    numberOfAdults={numberOfAdults}
                                    numberOfTeens={numberOfTeens}
                                    numberOfChildren={numberOfChildren}
                                    arrivalDate={arrivalDate}
                                    depatureDate={depatureDate}
                                    selectedTypes={selectedTypes}
                                    types={types}
                                    activities={activites}
                                    selectedActivites={selectedActivites}
                                    remarks={remarks}
                                    isOld={isOld}
                                    tripRequestID={tripReqID}
                                    setTripReqID={setTripReqID}
                                    saveTrip={saveTrip}
                                />

                            ) : (
                                <CT_Generate
                                    tripData={{
                                        city: cities[selectedCity],
                                        numberOfAdults: numberOfAdults,
                                        numberOfTeens: numberOfTeens,
                                        numberOfChildren: numberOfChildren,
                                        arrivalAtDestination: arrivalDate,
                                        depatureFromDestination: depatureDate,
                                        types: selectedTypes.map(id => ({
                                            name: types.find(type => type.id === id)?.name,
                                            description: types.find(type => type.id === id)?.description
                                        })),
                                        interests: selectedActivites.map(id => ({
                                            name: activites.find(type => type.id === id)?.name,
                                            description: activites.find(type => type.id === id)?.name
                                        })),
                                        remarks: remarks
                                    }}
                                    setTripData={setTripData}
                                    setSaveGenTripEnabled={setSaveGenTripEnabled}
                                    setFinalTripData={setFinalTripData}
                                    tripReq_id={tripReqID}
                                />
                            )}
                        </Box>

                        {/* Buttons - always visible */}
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'row',
                                pt: 2,
                                flexShrink: 0,
                            }}
                        >
                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Back
                            </Button>

                            <Box sx={{ flex: '1 1 auto' }} />

                            {isStepOptional(activeStep) && (
                                <Button
                                    color="inherit"
                                    onClick={handleSkip}
                                    sx={{ mr: 1 }}
                                >
                                    Skip
                                </Button>
                            )}

                            <Button onClick={handleNext} disabled={!saveGenTripEnabled && activeStep === steps.length - 1}>
                                {activeStep === 6
                                    ? 'Generate'
                                    : activeStep === steps.length - 1 && !saveGenTripEnabled
                                        ? "Wait until trip is generated"
                                        : activeStep === steps.length - 1
                                            ? 'Save Generated Trip'
                                            : activeStep === steps.length
                                                ? 'Finish'
                                                : "Next"}
                            </Button>
                        </Box>
                    </Box>
                )}
            </Box>
        </Dialog>
    )
}


CreateTrip.propTypes = {
    onClose: PropTypes.func.isRequired,
    open: PropTypes.bool.isRequired,
    selectedValue: PropTypes.string.isRequired,
};