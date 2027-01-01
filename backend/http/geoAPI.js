import express from "express";
import { AddPlace, GetCity, GetCountry, GetGeoCategoryByTag, GetPlace, GetPlacesByCity, GetPlacesForList, GetRegion, GetSuburb, GetSuburbByNameAndCityID } from "../db/dbServer.js";


const router = express.Router();

router.get('/AutoComplete', async (req, res) => {
    const searchQuery = req.query.searchQuery;
    const type = req.query.type;

    const response = await fetch(
        `https://api.geoapify.com/v1/geocode/autocomplete?text=${searchQuery}&type=${type}&format=json&apiKey=${process.env.GEOAPIFY_API_KEY}`
    )

    const data = await response.json();
    const results = data.results;
    const responseData = []
    for (var result of results) {
        const resultObject = {
            name: result.name,
            country: result.country,
            state: result.state,
            geoID: result.place_id
        }
        responseData.push(resultObject);
    }
    res.json(responseData);
})

router.post("/LoadPlaces", async (req, res) => {
    try {
        const suburbID = req.query.suburbID;
        const { categories } = req.body;

        const offset = Math.max(0, Number(req.body.offset) || 0);
        const limit = 250;

        if (!suburbID || !categories) {
            return res.status(400).json({
                message: "Suburb ID and categories are required."
            });
        }

        // Get suburb, city, region and country
        const suburb = await GetSuburb(suburbID);

        if (!suburb) {
            return res.status(404).json({
                message: "Suburb not found."
            });
        }

        const city = await GetCity(suburb.city_id);
        const region = await GetRegion(city.region_id);
        const country = await GetCountry(region.country_id);


        // Fetch places within suburb
        const placesResponse = await fetch(
            `https://api.geoapify.com/v2/places?apiKey=${process.env.GEOAPIFY_API_KEY}&categories=${encodeURIComponent(categories)}&filter=place:${suburb.geoID}&limit=${limit}&offset=${offset}`
        );

        if (!placesResponse.ok) {
            throw new Error("Failed to retrieve places from Geoapify.");
        }

        const placesData = await placesResponse.json();
        const features = placesData.features || [];

        // Insert places
        const category = await GetGeoCategoryByTag(categories);

        for (const place of features) {
            const {
                name,
                address_line2,
                opening_hours,
                website,
                brand,
                place_id,
                lon,
                lat
            } = place.properties;
            if (name === undefined) {
                console.log("Empty Name");
            }
            else {
                console.log(name);
                await AddPlace(
                    name,
                    address_line2,
                    opening_hours,
                    brand,
                    website,
                    place_id,
                    city.id,
                    suburb.name,
                    suburb.id,
                    category.id,
                    lon,
                    lat
                );
            }

        }

        const updatedPlaceList = await GetPlacesForList();

        return res.status(200).json({
            places: updatedPlaceList,
            nextOffset: offset + features.length,
            hasMore: features.length === limit,
            loadedCount: features.length
        });

    } catch (err) {
        console.error("LoadPlaces error:", err);

        return res.status(500).json({
            message: "An error occurred while processing the request."
        });
    }
});



export default router;