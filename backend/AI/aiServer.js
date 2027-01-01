
import { readFile } from "node:fs/promises";
import { Ollama } from "ollama";

import { Agent, setGlobalDispatcher } from "undici";
import { GetCountry, GetGeoCategoryByID, GetPlace, GetPlacesByCity, GetRegion } from "../db/dbServer.js";

import fs, { readFileSync } from "node:fs";

setGlobalDispatcher(new Agent({
    headersTimeout: 60 * 60 * 1000,
    bodyTimeout: 60 * 60 * 1000
}));

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11435";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "lfm3:latest";

const SYSTEM_PROMPT = await readFile(
    new URL("./masterPrompt.txt", import.meta.url),
    "utf8"
);



export const GenerateTrip = async (tripData) => {
    try {
        const region = await GetRegion(tripData.city.region_id);
        const country = await GetCountry(region.country_id);
        const activities = await GetPlacesByCity(tripData.city.id);

        var fullTripData = {
            tripData: {
                city: {
                    name: tripData.city.name,
                    type: tripData.city.type,
                    description: tripData.city.description,
                    latitude: tripData.city.latitude,
                    longitude: tripData.city.longitude,
                    region: {
                        name: region.name,
                        country: country.name
                    }
                },
                NumberOfAdults: tripData.numberOfAdults,
                NumberOfTeens: tripData.numberOfTeens,
                NumberOfChildren: tripData.numberOfChildren,
                arrival: tripData.arrivalAtDestination,
                depature: tripData.depatureFromDestination,
                Types: tripData.types,
                Interests: tripData.interests,
                Activities: activities.map((activity) => ({
                    id: activity.id,
                    name: activity.name,
                    latitude: activity.latitude,
                    longitude: activity.longitude,
                    address: activity.address,
                    opening_hours: activity.opening_hours,
                    brand: activity.brand,
                    website: activity.website,
                    category: activity.category,
                })),
                AdditionalRemarks: tripData.remarks
            }

        };




        // const jsonData = JSON.stringify(fullTripData, null, 2);

        // fs.writeFile("tripRequest.json", jsonData, 'utf8', (err) => {
        //     if (err) {
        //         console.error('Error writing to file', err);
        //     } else {
        //         console.log('Data written to file');
        //     }
        // })

        // const ollama = new Ollama({ host: OLLAMA_BASE_URL });

        // const prompt = JSON.stringify({ fullTripData });
        // const response = await ollama.chat({
        //     format: {
        //         type: 'object',
        //         properties: {
        //             AIResult: {
        //                 type: 'object',
        //                 properties: {
        //                     TripName: {
        //                         type: 'string'
        //                     },
        //                     Description: {
        //                         type: 'string'
        //                     },
        //                     days: {
        //                         type: 'array',
        //                         items: {
        //                             type: 'object',
        //                             properties: {
        //                                 date: {
        //                                     type: 'string',
        //                                     format: 'date'
        //                                 },
        //                                 name: {
        //                                     type: 'string'
        //                                 },
        //                                 activities: {
        //                                     type: 'array',
        //                                     items: {
        //                                         type: 'object',
        //                                         properties: {
        //                                             activity_id: {
        //                                                 type: 'integer'
        //                                             },
        //                                             reasonForActivity: {
        //                                                 type: 'string'
        //                                             }
        //                                         },
        //                                         required: [
        //                                             'activity_id',
        //                                             'reasonForActivity'
        //                                         ]
        //                                     }
        //                                 }
        //                             },
        //                             required: [
        //                                 'date',
        //                                 'name',
        //                                 'activities'
        //                             ]
        //                         }
        //                     }
        //                 },
        //                 required: [
        //                     'TripName',
        //                     'Description',
        //                     'days'
        //                 ]
        //             }
        //         },
        //         required: ['AIResult']
        //     },
        //     temperature: 0.1,
        //     model: OLLAMA_MODEL,
        //     think: true,
        //     stream: false,
        //     messages: [{
        //         role: "system",
        //         content: SYSTEM_PROMPT
        //     }, {
        //         role: "system",
        //         content: "Generate a detailed travel itinerary based on the provided trip data. Include daily schedules, recommended activities, dining options, and any relevant tips for travelers. Ensure the itinerary is engaging and informative."
        //     }, {
        //         role: "user",
        //         content: prompt
        //     }],
        //     keep_alive: "3h",
        // });

        // const fileContent = await readFile(
        //     new URL("./Response.json", import.meta.url),
        //     "utf8"
        // )

        //const result = JSON.parse(fileContent)

        // AB HIER GILT DER NEUE CODE
        // const AIStatus = await fetch("https://holidai.tailcd5aa7.ts.net/api/ai/status", {
        //     method: "GET",
        //     headers: {
        //         "Content-Type": "application/json",
        //         "X-Api-Key": process.env.Ferdinand_API_KEY,
        //     },
        // })

        // const AIStatusresult = await AIStatus.json();
        // console.log(AIStatusresult);

        // const AIResponse = await fetch("https://holidai.tailcd5aa7.ts.net/api/trips", {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json",
        //         "X-Api-Key": process.env.Ferdinand_API_KEY,
        //     },
        //     body: JSON.stringify(fullTripData),
        // })

        //const result = await AIResponse.json();
        //console.log(result);

        for (var day of result.AIResult.days) {
            console.log(day);
            for (var activity of day.activities) {

                const place = await GetPlace(activity.activity_id);

                const cat = await GetGeoCategoryByID(place.category_id);

                activity.name = place.name;
                activity.type = cat.name;
            }
        }




        return { message: "Trip generated successfully", tripData: fullTripData, aiResponse: result.AIResult };
    } catch (err) {
        console.error("Error generating trip:", err);
        throw err;
    }
};
