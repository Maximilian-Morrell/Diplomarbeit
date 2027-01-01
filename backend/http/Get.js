import express from 'express'
import { GetCities, GetCountries, GetCountry, GetCity, GetUser, newVerificationEMail, GetPermissions, GetPermission, GetRegions, GetRegionsByCountry, GetUsers, GetRegion, GetTypes, GetTypesByID, GetInterests, GetInterest, GetPlacesForList, GetGeoCategories, GetPlacesByCityAndCategory, GetCitiesByRegion, GetTripRequestsByUserId, GetTripsByTripReqID, GetTripByID, GetSuburbsByCity, GetSuburbs, GetSuburb } from '../db/dbServer.js';
import { AuthMiddleware } from '../middleware/authMiddleware.js'
import path from "path";
import crypto from "crypto";
import { mkdirSync, writeFile, writeFileSync } from 'fs';

const router = express.Router();

router.get('/', async (req, res) => {
    res.json({
        message: "Get is working!"
    })
})

router.get('/permissions', async (req, res) => {
    const permissions = await GetPermissions();
    res.json(permissions);
})

router.get('/regions', async (req, res) => {
    const regions = await GetRegions(req.query.countCities);
    for (const region of regions) {
        const country = await GetCountry(region.country_id);
        region.country = country.name;
    }
    res.json(regions);
})

router.get('/regions/country', async (req, res) => {
    const regions = await GetRegionsByCountry(req.query.id);
    for (const region of regions) {
        const country = await GetCountry(region.country_id);
        region.country = country.name;
    }
    res.json(regions);
})

router.get('/types', async (req, res) => {
    const tags = await GetTypes();
    res.json(tags);
})

router.get('/city', async (req, res) => {
    const city = await GetCity(req.query.id);
    res.json(city);
})

router.get('/type', async (req, res) => {
    const id = req.params.id;
    const tags = await GetTypesByID(id);
    res.json(tags);
})

router.get('/countries', async (req, res) => {
    const countries = await GetCountries(req.query.countCities);
    for (const country of countries) {
        country.regions = await GetRegionsByCountry(country.id);
    }
    res.json(countries);
})


router.get('/cities', async (req, res) => {
    const cities = await GetCities();
    for (const city of cities) {
        const region = await GetRegion(city.region_id);
        const country = await GetCountry(region.country_id)
        const permission = await GetPermission(city.permission_id)
        city.permission = permission.name;
        city.region = region.name;
        city.country = country.name;
        city.country_id = country.id;
    }
    res.json(cities);
})

router.get('/cities/region', async (req, res) => {
    const cities = await GetCitiesByRegion(req.query.id);
    for (const city of cities) {
        const region = await GetRegion(city.region_id);
        const country = await GetCountry(region.country_id)
        const permission = await GetPermission(city.permission_id)
        city.permission = permission.name;
        city.region = region.name;
        city.country = country.name;
        city.country_id = country.id;
    }
    res.json(cities);
})

router.get('/suburb', async (req, res) => {
    const suburb = await GetSuburb(req.query.id);
    res.json(suburb);
})

router.get('/suburbs', async (req, res) => {
    const suburbs = await GetSuburbs();
    for (const suburb of suburbs) {
        const city = await GetCity(suburb.city_id);
        const region = await GetRegion(city.region_id);
        const country = await GetCountry(region.country_id)
        suburb.city = city.name;
        suburb.region = region.name;
        suburb.country = country.name;
        suburb.country_id = country.id;
    }
    res.json(suburbs);
})

router.get('/suburbs/city', async (req, res) => {
    const suburbs = await GetSuburbsByCity(req.query.id);
    for (const suburb of suburbs) {
        const city = await GetCity(suburb.city_id);
        const region = await GetRegion(city.region_id);
        const country = await GetCountry(region.country_id)
        suburb.city = city.name;
        suburb.region = region.name;
        suburb.country = country.name;
        suburb.country_id = country.id;
    }
    res.json(suburbs);
})

router.get('/city', async (req, res) => {
    const city = await GetCity(req.query.id);
    const region = await GetRegion(city.region_id);
    city.region = region.name;
    const country = await GetCountry(region.country_id)
    city.country = country.name;
    res.json(city);
})

router.get('/users', AuthMiddleware, async (req, res) => {
    const users = await GetUsers();
    res.json(users)
})

router.get('/user', AuthMiddleware, async (req, res) => {
    const user = await GetUser(req.query.id);
    res.json(user)
})

router.get('/me', AuthMiddleware, async (req, res) => {
    try {
        const user = await GetUser(req.user.id);


        res.json({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            birthDay: user.birthDay,
            username: user.username,
            bio: user.bio,
            TFA_Enabled: Boolean(user.TFA_Enabled),
            emailVerified: Boolean(user.emailVerified),
            permissions: user.permissions
        });
    } catch (error) {
        console.error('Error fetching user data:', error);
        res.status(500).json({
            message: 'Failed to fetch user data'
        })
    }
})

router.get("/me/permissions", AuthMiddleware, async (req, res) => {
    try {
        const user = await GetUser(req.user.id);

        res.json({
            permissions: user.permissions
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to load permissions"
        });
    }
});

router.get("/newVerificationLink", AuthMiddleware, async (req, res) => {
    try {
        newVerificationEMail(req.user.id)
    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Failed to send new verification Link"
        });
    }
})

router.get("/interests", async (req, res) => {
    try {
        const interests = await GetInterests();
        res.json(interests)
    } catch (error) {
        console.error(error)
    }
})

router.get("/interest", async (req, res) => {
    try {
        res.json(await GetInterest(req.query.id))
    } catch (error) {
        console.error(error)
    }
})

router.get("/places", async (req, res) => {
    try {
        res.json(await GetPlaces())
    } catch (error) {
        console.error(error)
    }
})

router.get("/places/list", async (req, res) => {
    try {
        res.json(await GetPlacesForList())
    } catch (error) {
        console.error(error)
    }
})

router.get("/places", async (req, res) => {
    try {
        res.json(await GetPlacesByCity(req.query.city_id))
    } catch (error) {
        console.error(error)
    }
})

router.get("/places/city_cat", async (req, res) => {
    try {
        res.json(await GetPlacesByCityAndCategory(req.query.city_id, req.query.category))
    } catch (error) {
        console.error(error)
    }
})

router.get("/GeoCategories", async (req, res) => {
    try {
        res.json(await GetGeoCategories())
    } catch (error) {
        console.error(error)
    }
})

router.get("/TripRequests", AuthMiddleware, async (req, res) => {
    try {
        res.json(await GetTripRequestsByUserId(req.user.id))
    } catch (error) {
        console.error(error)
    }
})

router.get("/Geo/Admin/Map", async (req, res) => {
    try {
        const uploadDir = process.env.UPLOAD_DIR || "./uploads";
        const long = req.query.long;
        const lat = req.query.lat;
        const name = req.query.name;
        const geoapifyReq = await fetch(`https://maps.geoapify.com/v1/staticmap?style=osm-bright&width=600&height=400&center=lonlat:${long},${lat}&zoom=12&marker=lonlat:${long},${lat};color:%23ff0000;size:42;text:${name}&apiKey=${process.env.GEOAPIFY_API_KEY}`)

        const response = await fetch(geoapifyReq.url);

        const buffer = Buffer.from(await response.arrayBuffer());
        const directory = path.join(uploadDir, "AdminMaps");
        mkdirSync(directory, { recursive: true });
        const filename = crypto.randomUUID() + ".jpg"
        writeFileSync(path.join(directory, filename), buffer)
        res.json({
            url: `/api/uploads/AdminMaps/${filename}`
        });
    } catch (error) {
        console.error(error)
    }
})

router.get("/Trips/me", AuthMiddleware, async (req, res) => {
    try {

        const TripReqs = await GetTripRequestsByUserId(req.user.id);
        const Trips = [];
        for (const tripReq of TripReqs) {
            const trips = await GetTripsByTripReqID(tripReq.id);
            const city = await GetCity(tripReq.city_id);
            const TripReq = {
                tripReq: tripReq,
                trips: trips,
                city: city
            }
            Trips.push(TripReq)
        }

        res.json(Trips)
    } catch (error) {
        console.error(error)
    }
})

router.get("/Trip", AuthMiddleware, async (req, res) => {
    try {
        const trip = await GetTripByID(req.query.id);
        res.json(trip)
    } catch (error) {
        console.error(error)
    }
})

router.get('/region', async (req, res) => {
    const id = req.query.id;

    const region = await GetRegion(id)

    res.json(region);
})

router.get('/country', async (req, res) => {
    const id = req.query.id;

    const region = await GetCountry(id)

    res.json(region);
})

export default router;