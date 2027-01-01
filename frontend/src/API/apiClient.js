export async function getCountries(countCities = false) {
    try {
        const response = await fetch('/api/get/countries?countCities=' + countCities);
        return response.json();
    } catch (error) {
        console.error('Error fetching countries:', error);
        throw error;
    }
}

export async function getTypes() {
    try {
        const response = await fetch('/api/get/types');
        return response.json();
    } catch (error) {
        console.error('Error fetching types:', error);
        throw error;
    }
}

export async function getRegions(countCities = false) {
    try {
        const response = await fetch('/api/get/regions?countCities=' + countCities);
        return response.json();
    } catch (error) {
        console.error('Error fetching regions:', error);
        throw error;
    }
}

export async function getRegionsByCountry(id) {
    try {
        const response = await fetch('/api/get/regions/country?id=' + id);
        return response.json();
    } catch (error) {
        console.error('Error fetching regions:', error);
        throw error;
    }
}

export async function getUsers() {
    try {
        const response = await fetch('/api/get/me', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
            credentials: 'include', // Include cookies in the request

        });
        return response.json();
    } catch (error) {
        console.error('Error fetching regions:', error);
        throw error;
    }
}


export async function getPermissions() {

    try {
        const response = await fetch('/api/get/permissions');
        return response.json();
    } catch (error) {
        console.error('Error fetching permissions:', error);
        throw error;
    }
}

export async function getCities() {
    try {
        const response = await fetch('/api/get/cities');
        return response.json();
    } catch (error) {
        console.error('Error fetching cities:', error);
        throw error;
    }
}

export async function getSuburbs() {
    try {
        const response = await fetch('/api/get/suburbs');
        return response.json();
    } catch (error) {
        console.error('Error fetching cities:', error);
        throw error;
    }
}

export async function getSuburb(id) {
    try {
        const response = await fetch('/api/get/suburb?id=' + id);
        return response.json();
    } catch (error) {
        console.error('Error fetching cities:', error);
        throw error;
    }
}

export async function getCity(id) {
    try {
        const response = await fetch('/api/get/city?id=' + id);
        return response.json();
    } catch (error) {
        console.error('Error fetching cities:', error);
        throw error;
    }
}

export async function getCitiesByRegion(id) {
    try {
        const response = await fetch('/api/get/cities/region?id=' + id);
        return response.json();
    } catch (error) {
        console.error('Error fetching cities:', error);
        throw error;
    }
}

export async function getSuburbsByCity(id) {
    try {
        const response = await fetch('/api/get/suburbs/city?id=' + id);
        return response.json();
    } catch (error) {
        console.error('Error fetching cities:', error);
        throw error;
    }
}

export async function signUp(firstName, lastName, email, birthDay, userName, password) {
    try {
        const response = await fetch('/api/post/sign-up', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ firstName, lastName, email, birthDay, userName, password }),
        });
        return response.json();
    } catch (error) {
        console.error('Error signing up:', error);
        throw error;
    }
}

export async function logIn(email, password) {
    try {
        const response = await fetch('/api/post/log-in', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });
        return response.json();
    } catch (error) {
        console.error('Error signing up:', error);
        throw error;
    }
}

export async function getUserPermissions() {
    const response = await fetch('/api/get/me/permissions', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        credentials: 'include', // Include cookies in the request

    });

    if (!response.ok) {
        throw new Error("Failed to get permissions");
    }

    return await response.json();
}

export async function getUser() {
    const response = await fetch('/api/get/me', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        credentials: 'include', // Include cookies in the request

    });

    if (!response.ok) {
        throw new Error("Failed to get permissions");
    }

    return await response.json();
}

export async function updateUser(firstName, lastName, username, email, bio, birthDay) {
    try {
        const response = await fetch('/api/put/me', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
            credentials: 'include',
            body: JSON.stringify({
                firstName,
                lastName,
                username,
                email,
                bio,
                birthDay
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to update account.');
        }

        return data;
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
}

export async function changePassword(currentPassword, newPassword) {
    try {
        const response = await fetch("/api/put/me/password", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                currentPassword,
                newPassword,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to change password."
            );
        }

        return data;
    } catch (error) {
        console.error("Error changing password:", error);
        throw error;
    }
}

export async function ResendVerificationLink() {
    try {
        await fetch("/api/get/newVerificationLink", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
        });
    } catch (err) {
        console.err(err)
    }
}

export async function AddNewCity(name, type, region, description, permission, file) {
    try {
        const cityResult = await fetch('/api/post/city', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name, type, region, description, permission
            }),
        });
        const result = await cityResult.json();

        if (file != null) {
            const uploadResult = await uploadFile("city", result.city, file)
        }

        return result;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function UpdateCity(id, name, type, region, description, permission) {
    try {
        const cities = await fetch('/api/put/city', {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                id, name, type, region, description, permission
            }),
        });
        return cities;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function DeleteCity(id) {
    try {
        const cities = await fetch('/api/delete/city', {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                id
            }),
        });
        return cities;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function AddNewCountry(name, geoID, loadRegions) {
    try {
        const countries = await fetch('/api/post/country', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name,
                geoID,
                loadStates: loadRegions
            }),
        });
        return countries;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function UpdateCountry(name, id) {
    try {
        const countries = await fetch('/api/put/country', {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name, id
            }),
        });
        return countries;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function DeleteCountry(id) {
    try {
        const countries = await fetch('/api/delete/country', {
            method: "delete",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                id
            }),
        });
        return countries;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function AddNewRegion(name, country_id) {
    try {
        const regions = await fetch('/api/post/region', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name, country_id
            }),
        });
        return regions;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function UpdateRegion(name, id, country_id) {
    try {
        const regions = await fetch('/api/put/region', {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name, id, country_id
            }),
        });
        return regions;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function DeleteRegion(id) {
    try {
        const region = await fetch('/api/delete/region', {
            method: "delete",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                id
            }),
        });
        return region;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function AddNewType(name, description) {
    try {
        const tags = await fetch('/api/post/type', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name, description,
            }),
        });
        return tags;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function UpdateType(name, description, id) {
    try {
        const tags = await fetch('/api/put/type', {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name, description, id
            }),
        });
        return tags;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function DeleteType(id) {
    try {
        const tags = await fetch('/api/delete/type', {
            method: "delete",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                id
            }),
        });
        return tags;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function uploadFile(resourceType, resourceId, file) {
    const formData = new FormData();
    formData.append("file", file);

    const fileType = "." + file.type.substring(file.type.lastIndexOf("/") + 1);
    return await fetch(`/api/files/post/${resourceType}?id=${resourceId}&fileType=${fileType}`, {
        method: "post",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        credentials: "include",
        body: file
    });
}

export async function AddNewInterest(name, description) {
    try {
        const tags = await fetch('/api/post/interest', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name, description,
            }),
        });
        return tags;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function UpdateInterest(name, description, id) {
    try {
        const tags = await fetch('/api/put/interest', {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                name, description, id
            }),
        });
        return tags;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function DeleteInterest(id) {
    try {
        const tags = await fetch('/api/delete/interest', {
            method: "delete",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                id
            }),
        });
        return tags;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function getIntersts() {
    try {
        const interests = await fetch('/api/get/interests', {
            method: "get",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include"
        });
        const interestData = await interests.json();
        return interestData;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function getPlaces() {
    try {
        const places = await fetch('/api/get/places/list', {
            method: "get",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include"
        });
        const placeData = await places.json();
        return placeData;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function getPlacesByCityAndCategory(city_id, cat_id) {
    try {
        const places = await fetch('/api/get/places/city_cat?city_id=' + city_id + "&category=" + cat_id, {
            method: "get",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include"
        });
        const placeData = await places.json();
        return placeData;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function getGeoCategories() {
    try {
        const places = await fetch('/api/get/GeoCategories', {
            method: "get",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include"
        });
        const placeData = await places.json();
        return placeData;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function getPlaceMapForAdmin(place) {
    try {
        const places = await fetch(`/api/get/Geo/Admin/Map?long=${place.longitude}&lat=${place.latitude}&name=${place.name}`, {
            method: "get",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include"
        });
        const placeData = await places.json();
        return placeData.url;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function LoadPlacesFromOpenStreetMap(cityId, categories, offset) {

    try {
        const places = await fetch(`/api/Geo/LoadPlaces?suburbID=${cityId}`, {
            method: "post",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                categories: categories,
                offset: offset
            })
        });
        const placeData = await places.json();
        return { places: placeData.places, nextOffset: placeData.nextOffset, hasMore: placeData.hasMore };
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function UpdatePlace(cityId, categories) {
    try {
        const places = await fetch(`/api/Geo/LoadPlaces?suburbID=${cityId}`, {
            method: "post",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                categories
            })
        });
        const placeData = await places.json();
        return placeData.places;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function DeletePlace(cityId, categories) {
    try {
        const places = await fetch(`/api/Geo/LoadPlaces?suburbID=${cityId}`, {
            method: "post",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                categories
            })
        });
        const placeData = await places.json();
        return placeData.places;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function AutoComplete(type, searchQuery) {
    try {
        const results = await fetch(`/api/Geo/AutoComplete?type=${type}&searchQuery=${searchQuery}`);
        return await results.json();
    } catch (err) {
        console.error(err);
    }
}

export const generateTrip = async (tripData) => {
    try {
        const response = await fetch(`/api/ai/generate-trip`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(tripData),
        });

        const result = await response.json();
        console.log(result);
        return result;
    } catch (err) {
        console.error(err);
    }


};

export async function getTripRequests() {
    try {
        const response = await fetch(`/api/Get/tripRequests`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        const result = await response.json();
        return result;
    } catch (err) {
        console.error(err);
    }


};

export async function SaveTripRequest(tripRequest) {
    try {
        if (tripRequest.id) {
            const response = await fetch('/api/put/tripRequest', {
                method: "put",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify(tripRequest),
            });

            const result = await response.json();
        }
        else {
            const response = await fetch('/api/post/tripRequest', {
                method: "post",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify(tripRequest),
            });

            const result = await response.json();
            return result;
        }
    } catch (err) {
        console.error(err);
    }
}

export async function DeleteTripRequest(id) {
    try {
        const response = await fetch("/api/delete/tripRequest", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify({ id })
        })

        return response;
    } catch (err) {
        console.error(err);
    }
}



export async function SaveTrip(trip) {
    try {
        const response = await fetch('/api/post/trip', {
            method: "post",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(trip),
        });

        const result = await response.json();
        return result;

    } catch (err) {
        console.error(err);
    }
}


export async function GetTripsByUser() {
    try {
        const response = await fetch(`/api/Get/Trips/Me`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        const result = await response.json();
        return result;
    } catch (err) {
        console.error(err);
    }
}

export async function GetTrip(id) {
    try {
        const response = await fetch(`/api/Get/Trip?id=` + id, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        const result = await response.json();
        return result;
    } catch (err) {
        console.error(err);
    }
}

export async function getRegion(id) {
    try {
        const response = await fetch(`/api/Get/Region?id=` + id, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        const result = await response.json();
        return result;
    } catch (err) {
        console.error(err);
    }
}

export async function getCountry(id) {
    try {
        const response = await fetch(`/api/Get/Country?id=` + id, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        const result = await response.json();
        return result;
    } catch (err) {
        console.error(err);
    }
}

export async function UpdateTrip(trip) {
    try {
        const status = await fetch('/api/put/trip', {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify(trip)
        });
        return status.status;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

export async function DeleteTrip(id) {
    try {
        const cities = await fetch('/api/delete/trip', {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            credentials: "include",
            body: JSON.stringify({
                id
            }),
        });
        return cities;
    } catch (err) {
        console.error(err);
        throw err;
    }
}