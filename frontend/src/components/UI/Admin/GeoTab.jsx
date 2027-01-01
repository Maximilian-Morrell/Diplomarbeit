import { Box, Button, ButtonGroup, CircularProgress, Divider, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { AddNewCity, AddNewCountry, AddNewRegion, DeleteCity, DeleteCountry, DeleteRegion, getCities, getCitiesByRegion, getCountries, getRegionsByCountry, getSuburbs, getSuburbsByCity, UpdateCity, UpdateCountry, UpdateRegion, uploadFile } from "../../../API/ApiClient";
import { RichTreeView, TreeItemCheckbox, TreeItemIconContainer, useRichTreeViewApiRef, useTreeItem, useTreeItemModel } from "@mui/x-tree-view";
import { TreeItemIcon } from '@mui/x-tree-view/TreeItemIcon';
import { TreeItemDragAndDropOverlay } from '@mui/x-tree-view/TreeItemDragAndDropOverlay';
import { getRegions } from "../../../API/ApiClient";
import { styled, alpha } from '@mui/material/styles';
import * as React from "react";
import Collapse from '@mui/material/Collapse';
import { animated, useSpring } from '@react-spring/web';
import { TreeItemLabel, TreeItemProvider } from "@mui/x-tree-view";
import CountryEdit from "../../Admin/CountryEdit";
import RegionEdit from "../../Admin/RegionEdit";
import CityEdit from "../../Admin/CityEdit";



export function CustomLabel({ icon: Icon, expandable, children, ...other }) {
    return (
        <TreeItemLabel
            {...other}
            sx={{ display: "flex", alignItems: 'center' }}>
            {Icon && (
                <Box
                    component={Icon}
                    className="labelIcon"></Box>
            )}
            <TreeItemLabel>{children}</TreeItemLabel>
            {expandable}
        </TreeItemLabel>
    )
}

const CustomCollapse = styled(Collapse)({
    padding: 0,
});

const AnimatedCollapse = animated(CustomCollapse);

export function TransitionComponent(props) {
    const style = useSpring({
        to: {
            opacity: props.in ? 1 : 0,
            transform: `translate3d(0,${props.in ? 0 : 20}px,0)`,
        },
    });

    return <AnimatedCollapse style={style} {...props} />;
}

export const TreeItemContent = styled('div')(({ theme }) => ({
    padding: theme.spacing(0.5),
    paddingRight: theme.spacing(1),
    paddingLeft: `calc(${theme.spacing(1)} + var(--TreeView-itemChildrenIndentation) * var(--TreeView-itemDepth))`,
    width: '100%',
    boxSizing: 'border-box', // prevent width + padding to overflow
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
    flexDirection: 'row-reverse',
    borderRadius: theme.spacing(0.7),
    marginBottom: theme.spacing(0.5),
    marginTop: theme.spacing(0.5),
    fontWeight: 500,
    '&[data-expanded]:not([data-focused], [data-selected]) .labelIcon': {
        color: theme.palette.primary.dark,
        ...theme.applyStyles('light', {
            color: theme.palette.primary.main,
        }),
        '&::before': {
            content: '""',
            display: 'block',
            position: 'absolute',
            left: '16px',
            top: '44px',
            height: 'calc(100% - 48px)',
            width: '1.5px',
            backgroundColor: theme.palette.grey[700],
            ...theme.applyStyles('light', {
                backgroundColor: theme.palette.grey[300],
            }),
        },
    },
    [`&[data-focused], &[data-selected]`]: {
        backgroundColor: theme.palette.primary.dark,
        color: theme.palette.primary.contrastText,
        ...theme.applyStyles('light', {
            backgroundColor: theme.palette.primary.main,
        }),
    },
    '&:not([data-focused], [data-selected]):hover': {
        backgroundColor: alpha(theme.palette.primary.main, 0.1),
        color: 'white',
        ...theme.applyStyles('light', {
            color: theme.palette.primary.main,
        }),
    },
}));

export const TreeItemRoot = styled('li')(({ theme }) => ({
    listStyle: 'none',
    margin: 0,
    padding: 0,
    outline: 0,
    color: theme.palette.grey[400],
    ...theme.applyStyles('light', {
        color: theme.palette.grey[800],
    }),
}));

const CustomTreeItem = React.forwardRef(function CustomTreeItem(props, ref) {
    const { id, itemId, label, children, ...other } = props;

    const isSuburb = itemId.startsWith("S-");

    const { getContextProviderProps, getRootProps, getContentProps, getIconContainerProps, getCheckboxProps, getLabelProps, getGroupTransitionProps, getDragAndDropOverlayProps, status } = useTreeItem({ id, itemId, children, label, disabled: isSuburb, rootRef: ref });

    const item = useTreeItemModel(itemId);

    let icon;
    if (item.icon) {
        icon = getIconFromIconTXT(item.icon)
    }

    return (
        <TreeItemProvider {...getContextProviderProps()}>
            <TreeItemRoot {...getRootProps(other)}>
                <TreeItemContent {...getContentProps()}
                sx={{...(isSuburb && {
                    pointerEvents: "none",
                    
                    cursor: "default",
                    opacity: 0.8
                })}}>
                    <TreeItemIconContainer {...getIconContainerProps()}>
                        <TreeItemIcon status={status} />
                    </TreeItemIconContainer>
                    <TreeItemCheckbox {...getCheckboxProps()}/>
                    <CustomLabel
                        {...getLabelProps({
                            icon,
                            expandable: status.expandable && status.expanded,
                        })}
                    />
                    <TreeItemDragAndDropOverlay {...getDragAndDropOverlayProps()} />
                </TreeItemContent>
                {children && <TransitionComponent {...getGroupTransitionProps()} />}
            </TreeItemRoot>
        </TreeItemProvider>
    )
})

export default function GeoTab(props) {

    const apiRef = useRichTreeViewApiRef();

    const [mode, setMode] = React.useState("Country")
    const [userMode, setUserMode] = React.useState("Create")
    const [selectedItemType, setSelectedItemType] = React.useState("")
    const [bigList, setBigList] = React.useState([]);
    const [countries, setCountries] = React.useState([]);
    const [regions, setRegions] = React.useState([]);
    const [cities, setCities] = React.useState([])
    const [suburbs, setSuburbs] = React.useState([])
    const [selectedItem, setSelectedItem] = React.useState(null);
    const [loading, setLoading] = React.useState(false);

    const [lastSelectedItem, setLastSelectedItem] = React.useState([])
    const [parentCountryID, setParentCountryID] = React.useState("")
    const [parentRegionID, setParentRegionID] = React.useState("");

    const [saveTrigger, setSaveTrigger] = React.useState(0)

    const [formData, setFormData] = React.useState({ name: "", loadRegions: true, geoID: "" });

    const handleItemSelectionToggle = async (event, itemId = "", isSelected) => {
        if (isSelected && itemId.startsWith("C")) {
            setMode("Country")
            setSelectedItemType("Country")
            setUserMode("Edit")
            var ids = itemId.substring(2).split(',')
            setParentCountryID(ids)
            const selectedCountry = countries[countries.findIndex(c => c.id == ids)];
            setSelectedItem(selectedCountry)
            setFormData({ name: selectedCountry.name, loadRegions: true, geoID: selectedCountry.geoID })
            setLastSelectedItem(ids);

            try {

            } catch (error) {
                console.error(error);
            }
        }
        else if (isSelected && itemId.startsWith("R")) {
            setMode("Region")
            const ids = itemId.substring(2).split(',')
            setSelectedItemType("Region")
            setUserMode("Edit")
            setParentRegionID(ids)
            setParentCountryID(apiRef.current.getParentId(itemId).substring(2).split(','));
            setLastSelectedItem(ids);
            const selectedRegion = regions[regions.findIndex(r => r.id == ids)]
            setFormData({ name: selectedRegion.name, geoID: selectedRegion.geoID })
            setSelectedItem(selectedRegion)

            try {

            } catch (error) {
                console.error(error);
            }
        } else if (isSelected && itemId.startsWith("c")) {
            setMode("City")
            setUserMode("Edit")
            const ids = itemId.substring(2).split(',')
            const regionParent = apiRef.current.getParentId(itemId);
            setParentCountryID(apiRef.current.getParentId(regionParent).substring(2).split(','));
            setParentRegionID(regionParent.substring(2).split(','))
            setSelectedItemType("City")
            setLastSelectedItem(ids);
            const selectedCity = cities[cities.findIndex(r => r.id == ids)];
            setSelectedItem(selectedCity)
            setFormData({ name: selectedCity.name, type: selectedCity.type, description: selectedCity.description, permission: selectedCity.permission_id, img: "/api/" + selectedCity.picture_url })

            try {

            } catch (error) {
                console.error(error);
            }
        } else if(isSelected && itemId.startsWith("S")) {
            const cityParent = apiRef.current.getParentId(itemId);
            apiRef.current.setItemSelection({
                itemId: cityParent,
                keepExistingSelection: false,
                shouldBeSelected: false
            })
        };
    }

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const countriesData = await getCountries();

                await Promise.all(countriesData.map(async (country) => {
                    const regions = await getRegionsByCountry(country.id);

                    await Promise.all(regions.map(async (region) => {
                        const cities = await getCitiesByRegion(region.id);
                        
                        await Promise.all(cities.map(async (city) => {

                            const suburbs = await getSuburbsByCity(city.id);
                            suburbs.map(suburb => {
                                suburb.label = suburb.name;
                                suburb.oldID = suburb.id;
                                suburb.id = "S-" + suburb.id;
                            })
                            city.label = city.name;
                            city.oldID = city.id;
                            city.id = "c-" + city.id;
                            city.children = suburbs;
                        }))
                        region.label = region.name;
                        region.oldID = region.id;
                        region.id = "R-" + region.id;
                        region.children = cities;
                    }));

                    country.oldID = country.id;
                    country.id = "C-" + country.id;
                    country.label = country.name;
                    country.children = regions;
                }));
                setBigList(countriesData);
                const countr = await getCountries();
                const regio = await getRegions();
                const citie = await getCities();
                const suburb = await getSuburbs();

                
                setCountries(countr);
                setRegions(regio);
                setCities(citie);
                setSuburbs(suburb);

            } catch (err) {
                console.error(err);
            }
        };

        loadData();
    }, [saveTrigger]);


    const handleCreateNew = () => {
        setSelectedItem(null)
        setLastSelectedItem("")
        setUserMode("Create");
    }

    const handleAddCountryBtnClick = () => {
        setMode("Country");
        setFormData({ name: "", loadRegions: true, geoID: "" })
        apiRef.current.setItemSelection([])
        handleCreateNew();
    }

    const handleAddRegionBtnClick = () => {
        const countryID = parentCountryID || lastSelectedItem;
        apiRef.current.setItemSelection({
            itemId: "C-" + countryID,
            shouldBeSelected: true
        })
        setFormData({ name: "", geoID: "" })
        setMode("Region")
        handleCreateNew()
    }

    const handleAddCityBtnClick = () => {
        const regionID = parentRegionID || lastSelectedItem;
        apiRef.current.setItemSelection({
            itemId: "R-" + regionID,
            shouldBeSelected: true
        })
        setFormData({ name: "", type: "", region: "", description: "", country: "", permission: "" })
        setMode("City")
        handleCreateNew()
    }

    const handleSaveBtn = async () => {
        switch (mode) {
            case "Country":
                await handleSaveCountry();
                break;
            case "Region":
                await handleSaveRegion();
                break;
            case "City":
                await handleSaveCity();
                break;

        }
        setSaveTrigger(saveTrigger + 1);
    }

    const handleSaveCountry = async () => {
        try {
            setLoading(true)
            if (selectedItem === null) {
                const countries = await AddNewCountry(formData.name, formData.geoID, formData.loadRegions);
                if (!countries) return;
                setFormData({ name: "", geoID: "", loadRegions: true })
                setCountries(countries)
            }
            else {
                const countries = await UpdateCountry(formData.name, selectedItem.id)
                if (!countries) return;
                setFormData({ name: "", geoID: "", loadRegions: true })
            }

            setLoading(false)
        } catch (error) {
            console.error("Failed to create Country:", error);
        }
    }

    const handleSaveRegion = async () => {
        try {

            if (selectedItem === null) {
                const regions = await AddNewRegion(formData.name, parentCountryID);
                if (!regions) return;
                setFormData({ name: "", geoID: "" })
            }
            else {
                const regions = await UpdateRegion(formData.name, selectedItem.id, parentCountryID)
                if (!regions) return;
                setFormData({ name: "", geoID: "" })
            }
            setFormData({ name: "", country: "" })

        } catch (error) {
            console.error("Failed to create Region:", error);
        }
    }

    const [selectedFile, setSelectedFile] = React.useState(null);
    const handleSaveCity = async () => {
        try {

            if (selectedItem) {
                const cities = await UpdateCity(selectedItem.id, formData.name, formData.type, parentRegionID, formData.description, formData.permission);

                if (selectedFile != null) {
                    uploadFile("city", selectedItem.id, selectedFile)
                }
                if (!cities) return;
            }
            else {
                const cities = await AddNewCity(formData.name, formData.type, parentRegionID, formData.description, formData.permission, selectedFile);
                if (!cities) return;
            }

            setFormData({ name: "", type: "", region: "", description: "", country: "", permission: "" })
        } catch (error) {
            console.error("Failed to create city:", error);
        }
    }

    const handleDeleteBtn = async () => {
        try {
            switch (mode) {
                case "Country":
                    await handleDeleteCountry();
                    break;
                case "Region":
                    await handleDeleteRegion();
                    break;
                case "City":
                    await handleDeleteCity();
                    break;
            }
            setMode("Country");
            setFormData({ name: "", loadRegions: true, geoID: "" })
            setUserMode("Create");
        } catch (err) {
            console.error(err);
        }
    }

    const handleDeleteCountry = async () => {
        try {

            await DeleteCountry(lastSelectedItem)
            setSaveTrigger(saveTrigger + 1)
        } catch (err) {
            console.error(err);
        }
    }

    const handleDeleteRegion = async () => {
        try {

            await DeleteRegion(lastSelectedItem)
            setSaveTrigger(saveTrigger + 1)
        } catch (err) {
            console.error(err);
        }
    }

    const handleDeleteCity = async () => {
        try {

            await DeleteCity(lastSelectedItem);

            setSaveTrigger(saveTrigger + 1)
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <Box sx={{ flex: 1, minHeight: 0, height: '95%', m: 1, display: 'flex', flexDirection: 'row', gap: 1 }}>
            <Paper elevation={3} sx={{ display: "flex", flex: 0.5, p: 1, minHeight: 0, flexDirection: "column" }}>
                <RichTreeView
                    items={bigList}
                    loading={loading}
                    getItemId={(item) => item.id}
                    slots={{ item: CustomTreeItem }}
                    sx={{ minHeight: 0, flex: 1, overflowY: 'auto' }}
                    onItemSelectionToggle={handleItemSelectionToggle}
                    domStructure="nested"
                    apiRef={apiRef}
                    isItemDisabled={(item) => item.id.startsWith("S-")}
                ></RichTreeView>
                <Divider orientation="horizontal"></Divider>
                <ButtonGroup fullWidth variant="outlined" sx={{ p: 1 }}>
                    <Button onClick={handleAddCountryBtnClick}>Add new Country</Button>
                    <Button onClick={handleAddRegionBtnClick} disabled={selectedItemType === ""}>Add new Region</Button>
                    <Button onClick={handleAddCityBtnClick} disabled={selectedItemType === "" || selectedItemType === "Country"}>Add new City</Button>
                </ButtonGroup>
            </Paper>
            <Paper elevation={3} sx={{ display: "flex", flex: 1, p: 1, minHeight: 0, flexDirection: "column" }}>
                <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                    {loading ? (
                        <Box sx={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center", alignItems: "center" }}>
                            <CircularProgress size={65}></CircularProgress>
                            <Typography variant="overline">Adding Regions to country</Typography>
                        </Box>
                    ) : (
                        <>
                            <Typography variant="h6" >{userMode} {mode}</Typography>
                            <Box sx={{ flex: 1 }}>
                                {mode === "Country" ? (
                                    <CountryEdit country={selectedItem} userMode={userMode} formData={formData} setFormData={setFormData} />
                                ) : mode === "Region" ? (
                                    <RegionEdit region={selectedItem} userMode={userMode} formData={formData} setFormData={setFormData} />
                                ) : (
                                    <CityEdit city={selectedItem} userMode={userMode} formData={formData} setFormData={setFormData} setSelectedFile={setSelectedFile} selectedFile={selectedFile} />
                                )}
                            </Box>
                            <ButtonGroup fullWidth variant="contained">
                                <Button onClick={handleSaveBtn}>{userMode}</Button>
                                <Button disabled={userMode === "Create"} color="error" onClick={handleDeleteBtn}>Delete</Button>
                            </ButtonGroup>
                        </>
                    )}
                </Box>
            </Paper >
        </Box >
    )
}