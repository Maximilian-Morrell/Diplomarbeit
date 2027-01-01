import { pool } from './dbUtils.js'
import bcrypt from "bcryptjs";
import crypto from 'crypto';
import { AccountUpdate, EmailUpdate, NewVerificationLink, RegisterEMail, UpdateUserPassworMail } from '../mail/mailserver.js';

export async function CheckDB() {
    var con;

    try {
        con = await pool.getConnection();

        await con.query(`
            CREATE TABLE IF NOT EXISTS countries (
            id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name VARCHAR(255) NOT NULL,
            geoID VARCHAR(255))`);
        await con.query(`
            CREATE TABLE IF NOT EXISTS permissions (
            id int AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name varchar(255) NOT NULL UNIQUE)`);

        await con.query(`
            INSERT IGNORE  INTO permissions (name)
            VALUES 
            ('User'), ('PlacesAdmin'), ('UserAdmin'), ('AlphaTester'), ('BetaTester')`);


        await con.query(`
            CREATE TABLE IF NOT EXISTS types (
            id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name varchar(255) NOT NULL UNIQUE,
            description varchar(255))`)

        await con.query(`
            CREATE TABLE IF NOT EXISTS regions (
            id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name varchar(255) NOT NULL UNIQUE,
            country_id INT NOT NULL,
            geoID varchar(255),
            
            FOREIGN KEY (country_id)
                REFERENCES countries(id)
                ON DELETE CASCADE)`)


        await con.query(`
            CREATE TABLE IF NOT EXISTS cities (
            id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name VARCHAR(255) NOT NULL,
            type VARCHAR(25) NOT NULL,
            description text, 
            picture_url VARCHAR(255),
            latitude DECIMAL(10, 8) NOT NULL,
            longitude DECIMAL(11, 8) NOT NULL,
            region_id INT NOT NULL,
            permission_id INT DEFAULT 1,
            geoID VARCHAR(255),
            
            FOREIGN KEY (region_id)
                REFERENCES regions(id)
                ON DELETE CASCADE,
            FOREIGN KEY (permission_id)
                REFERENCES permissions(id)
                ON DELETE SET DEFAULT)`);

        await con.query(`
            CREATE TABLE IF NOT EXISTS suburbs (
            id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name VARCHAR(255) NOT NULL,
            geoID VARCHAR(255) NOT NULL UNIQUE,
            latitude DECIMAL(10, 8) NOT NULL,
            longitude DECIMAL(11, 8) NOT NULL,
            city_id INT NOT NULL,
            
            FOREIGN KEY (city_id)
                REFERENCES cities(id)
                ON DELETE CASCADE
            )`)

        await con.query(`
            CREATE TABLE IF NOT EXISTS users (
            id int AUTO_INCREMENT PRIMARY KEY NOT NULL,
            firstName VARCHAR(255) NOT NULL,
            lastName VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            birthDay DATE NOT NULL,
            username VARCHAR(255) NOT NULL,
            password_hash VARCHAR(255) NOT NULL,
            bio TEXT,
            TFA_ENABLED TINYINT NOT NULL DEFAULT 0,
            emailVerified TINYINT NOT NULL DEFAULT 0,
            emailVerificationToken VARCHAR(255),
            emailVerificationExpires DATETIME
            )`);
        await con.query(`
            CREATE TABLE IF NOT EXISTS interests (
            id int AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name VARCHAR(255) NOT NULL,
            description VARCHAR(255) NOT NULL
            )`)

        await con.query(`
            CREATE TABLE IF NOT EXISTS user_permissions (
            user_id int NOT NULL,
            permission_id int NOT NULL,
            
            UNIQUE (user_id, permission_id),
            
            FOREIGN KEY (user_id) 
                REFERENCES users(id)
                ON DELETE CASCADE,
            FOREIGN KEY (permission_id) 
                REFERENCES permissions(id)
                ON DELETE CASCADE)`);
        await con.query(`
            CREATE TABLE IF NOT EXISTS geocategories (
            id int AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name VARCHAR(255) NOT NULL UNIQUE,
            icon VARCHAR(255),
            geoapify_category VARCHAR(255) NOT NULL
            )`)
        await con.query(`
            INSERT IGNORE INTO geocategories (name, icon, geoapify_category)
            VALUES
                ('Antiques shops', 'Specialty Shops', 'commercial.antiques'),
                ('Art shops', 'Art & Design', 'commercial.art'),
                ('Book shops', 'Books & Literature', 'commercial.books'),
                ('Gift shops', 'Specialty Shops', 'commercial.gift_and_souvenir'),
                ('Hobby shops', 'Specialty Shops', 'commercial.hobby'),
                ('Markets', 'Markets', 'commercial.marketplace'),
                ('Malls', 'Shopping Centres', 'commercial.shopping_mall'),

                ('Bars', 'Bars & Pubs', 'catering.bar'),
                ('Café', 'Cafés', 'catering.cafe'),
                ('Food courts', 'Restaurants & Food Courts', 'catering.food_court'),
                ('Ice cream shops', 'Ice Cream', 'catering.ice_cream'),
                ('Pubs', 'Bars & Pubs', 'catering.pub'),
                ('Restaurants', 'Restaurants & Food Courts', 'catering.restaurant'),

                ('Amusement Arcades', 'Gaming & Entertainment', 'entertainment.amusement_arcade'),
                ('Aquariums', 'Aquatic Attractions', 'entertainment.aquarium'),
                ('Bowling alleys', 'Gaming & Entertainment', 'entertainment.bowling_alley'),
                ('Cinemas', 'Performing Arts & Cinema', 'entertainment.cinema'),
                ('Galleries', 'Art Galleries', 'entertainment.culture.gallery'),
                ('Theatres', 'Performing Arts & Cinema', 'entertainment.theatres'),
                ('Escape rooms', 'Entertainment & Attractions', 'entertainment.escape_game'),
                ('Miniature golf', 'Golf', 'entertainment.miniature_golf'),
                ('Museums', 'Museums & Heritage', 'entertainment.museum'),
                ('Planetarium', 'Museums & Heritage', 'entertainment.planetarium'),
                ('Theme parks', 'Entertainment & Attractions', 'entertainment.theme_park'),
                ('Water parks', 'Swimming & Water Parks', 'entertainment.water_park'),
                ('Zoos', 'Parks & Wildlife', 'entertainment.zoo'),

                ('Heritage sites', 'Museums & Heritage', 'heritage'),

                ('Parks', 'Parks & Wildlife', 'leisure.park'),
                ('Picnics', 'Outdoor Recreation', 'leisure.picnic'),
                ('Playgrounds', 'Entertainment & Attractions', 'leisure.playground'),
                ('Spas', 'Wellness & Fitness', 'leisure.spa'),

                ('Coastal points', 'Coastal Attractions', 'natural.coastal'),
                ('Geysers', 'Aquatic Attractions', 'natural.water.geyser'),
                ('Coral reefs', 'Aquatic Attractions', 'natural.water.reef'),
                ('Springs', 'Aquatic Attractions', 'natural.water.spring'),
                ('National park', 'Parks & Wildlife', 'national_park'),

                ('Tourist attractions', 'Entertainment & Attractions', 'tourism.attraction'),
                ('Tourist sights', 'Tours & Outdoor Activities', 'tourism.sights'),
                ('Beaches', 'Coastal Attractions', 'beach'),

                ('Ski lifts', 'Skiing', 'ski.lift'),

                ('Dive centres', 'Aquatic Attractions', 'sport.dive_centre'),
                ('Fishing spots', 'Fishing', 'sport.fishing'),
                ('Fitness spots', 'Wellness & Fitness', 'sport.fitness'),
                ('Golf courses', 'Golf', 'sport.golf_curse'),
                ('Horse riding places', 'Tours & Outdoor Activities', 'sport.horse_riding'),
                ('Ice rink', 'Ice Skating', 'sport.ice_rink'),
                ('Shooting', 'Entertainment & Attractions', 'sport.shooting'),
                ('Skateboarding', 'Skateboarding', 'sport.skateboard'),
                ('Stadiums', 'Sports Facilities', 'sport.stadium'),
                ('Swimming Pools', 'Swimming & Water Parks', 'sport.swimming_pool'),
                ('Sport tracks', 'Sports Facilities', 'sport.track'),

                ('Memorial sites', 'Museums & Heritage', 'memorial')
`);


        await con.query(`
            CREATE TABLE IF NOT EXISTS places (
            id int AUTO_INCREMENT PRIMARY KEY NOT NULL,
            name VARCHAR(255) NOT NULL,
            latitude DECIMAL(10, 8) NOT NULL,
            longitude DECIMAL(11, 8) NOT NULL,
            address VARCHAR(255) NOT NULL,
            suburb_id INT,
            suburb VARCHAR(255),
            opening_hours VARCHAR(255),
            brand VARCHAR(255),
            website VARCHAR(255),
            place_id VARCHAR(255) UNIQUE,
            city_id int NOT NULL,
            category_id int,

            FOREIGN KEY (city_id) 
                REFERENCES cities(id)
                ON DELETE CASCADE,
            FOREIGN KEY (suburb_id) 
                REFERENCES suburbs(id)
                ON DELETE CASCADE,
            FOREIGN KEY (category_id) 
                REFERENCES geocategories(id)
                ON DELETE SET NULL
            )`)

        await con.query(`
                CREATE TABLE IF NOT EXISTS trip_requests (
                    id int AUTO_INCREMENT PRIMARY KEY NOT NULL,
                    user_id int NOT NULL,
                    city_id int NOT NULL,
                    arrival datetime NOT NULL,
                    depature datetime NOT NULL,
                    number_of_adults int NOT NULL,
                    number_of_teens int NOT NULL,
                    number_of_children int NOT NULL,
                    additional_remarks text,
                    created_at datetime DEFAULT CURRENT_TIMESTAMP,
                    updated_at datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                    FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE CASCADE
                )`)

        await con.query(`
                CREATE TABLE IF NOT EXISTS trip_request_types (
                    trip_request_id int NOT NULL,
                    type_id int NOT NULL,
                    FOREIGN KEY (trip_request_id) REFERENCES trip_requests(id) ON DELETE CASCADE,
                    FOREIGN KEY (type_id) REFERENCES types(id) ON DELETE CASCADE
                )`)

        await con.query(`
                CREATE TABLE IF NOT EXISTS trip_request_interests (
                    trip_request_id int NOT NULL,
                    interest_id int NOT NULL,
                    FOREIGN KEY (trip_request_id) REFERENCES trip_requests(id) ON DELETE CASCADE,
                    FOREIGN KEY (interest_id) REFERENCES interests(id) ON DELETE CASCADE
                )`)

        await con.query(`
            CREATE TABLE IF NOT EXISTS trips (
                id int AUTO_INCREMENT PRIMARY KEY NOT NULL,
                name varchar(255),
                description text,
                tripReq_id int NOT NULL,
                
                FOREIGN KEY (tripReq_id) REFERENCES trip_requests(id) ON DELETE CASCADE
            )`)

        await con.query(`
            CREATE TABLE IF NOT EXISTS tripDays (
                id int AUTO_INCREMENT PRIMARY KEY NOT NULL,
                name varchar(255),
                date DATE NOT NULL,
                trip_id int NOT NULL,
                
                FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
            )`)

        await con.query(`
            CREATE TABLE IF NOT EXISTS tripDay_Place (
                tripDay_id int NOT NULL,
                place_id int NOT NULL,
                reason varchar(255),
                
                FOREIGN KEY (tripDay_id) REFERENCES tripDays(id) ON DELETE CASCADE,
                FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE
            )`)

        con.release();
        console.log("DB Ready!")
    } catch (err) {
        console.error(err)
    }
}

// Gets
export async function GetCountries(countCities) {
    var conn;

    try {
        conn = await pool.getConnection();

        if (countCities) {
            const countries = await conn.query('SELECT countries.*, COUNT(regions.id) AS regions, COUNT(cities.id) AS cities FROM countries LEFT JOIN regions ON regions.country_id = countries.id LEFT JOIN cities ON regions.id = cities.region_id GROUP BY countries.id, countries.name');

            conn.release();
            return countries.map(country => ({
                id: Number(country.id),
                name: country.name,
                regions: Number(country.regions),
                cities: Number(country.cities)
            }));
        }
        const rows = await conn.query('SELECT * FROM countries');

        conn.release();
        return rows;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetPermissions() {
    var conn;

    try {
        conn = await pool.getConnection();
        const rows = await conn.query('SELECT * FROM permissions');

        conn.release();
        return rows;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetPermission(id) {
    var conn;

    try {
        conn = await pool.getConnection();
        const rows = await conn.query('SELECT * FROM permissions WHERE id = ?', [id]);
        conn.release();

        return rows[0];
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetCountry(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM countries WHERE id = ?', [id]);

        conn.release();
        return rows[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetCountryByGeoID(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM countries WHERE geoID = ?', [id]);

        conn.release();
        return rows[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}


export async function GetCities() {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM cities');

        conn.release();
        return rows;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetSuburbs() {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM suburbs');

        conn.release();
        return rows;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetSuburbByNameAndCityID(name, city_id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM suburbs WHERE name = ? AND city_id = ?', [name, city_id]);

        conn.release();
        return rows[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetCitiesByRegion(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM cities WHERE region_id = ?', [id]);

        conn.release();
        return rows;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetSuburbsByCity(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM suburbs WHERE city_id = ?', [id]);

        conn.release();
        return rows;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetCity(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM cities WHERE id = ?', [id]);

        conn.release();
        return rows[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetSuburb(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM suburbs WHERE id = ?', [id]);

        conn.release();
        return rows[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}


export async function AddUser(firstName, lastName, email, birthDay, username, password) {
    var conn;

    try {
        const token = crypto.randomBytes(32).toString("hex");
        const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

        const minutes = 30;
        const expires = new Date(Date.now() + minutes * 60 * 1000)

        conn = await pool.getConnection();

        const hashedPassword = await bcrypt.hash(password, 10);

        const UserResult = await conn.query('INSERT INTO users (firstName, lastName, email, birthDay, username, password_hash, emailVerificationToken, emailVerificationExpires) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [firstName, lastName, email, birthDay, username, hashedPassword, tokenHash, expires]);

        const user = await GetUser(UserResult.insertId);
        const DefaultPermission = await GetPermissionbyID(1); // Default permission is 'User'
        const result = await AddPermissionToUser(user.id, DefaultPermission.id);

        const permissions = await GetPermissionsByUserId(user.id);
        user.permissions = permissions.map(p => p.name);
        RegisterEMail(user, token);
        conn.release();
        return user;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function UpdateUser(userID, newEmail, firstName, lastName, username, email, bio, birthDay, oldEmail) {
    var conn;
    try {
        conn = await pool.getConnection();

        const UserResult = await conn.query(`UPDATE users SET firstName = ?, lastName = ? , username = ?, bio = ?, birthDay = ? WHERE id = ?`, [firstName, lastName, username, bio, birthDay, userID]);
        const newUser = await GetUser(userID);
        AccountUpdate(newUser)
        if (newEmail) {
            const token = crypto.randomBytes(32).toString("hex");
            const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

            const minutes = 30;
            const expires = new Date(Date.now() + minutes * 60 * 1000)
            const EMailResult = await conn.query(`UPDATE users SET email = ?, emailVerified = 0, emailVerificationToken = ?, emailVerificationExpires = ? WHERE id = ?`, [email, tokenHash, expires, userID]);
            const newEmailUser = await GetUser(userID)
            conn.release();
            EmailUpdate(newEmailUser, token, oldEmail)
            return newEmailUser;
        }
        conn.release();
        return newUser;

    } catch (err) {
        console.error(err);
        if (conn) conn.release();
    }
}

export async function newVerificationEMail(userID) {
    var conn;

    try {
        conn = await pool.getConnection();

        const token = crypto.randomBytes(32).toString("hex");
        const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

        const minutes = 30;
        const expires = new Date(Date.now() + minutes * 60 * 1000)
        const EMailResult = await conn.query(`UPDATE users SET emailVerified = 0, emailVerificationToken = ?, emailVerificationExpires = ? WHERE id = ?`, [tokenHash, expires, userID]);
        const user = await GetUser(userID)

        NewVerificationLink(user, token)

        conn.release();
        return 1
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }

}

export async function UpdateUserPassword(id, oldPassword, newPassword) {
    var conn;

    try {
        conn = await pool.getConnection();

        const users = await conn.query(`SELECT * FROM users WHERE id = ?`, [id])
        const user = users[0];
        if (bcrypt.compare(oldPassword, user.password_hash)) {
            await conn.query(`UPDATE users SET password_hash = ? WHERE id = ?`, [newPassword, id])
            conn.release();
            UpdateUserPassworMail(user)
            return "Password change successfull"
        }
        else {
            if (conn) conn.release();
            return "Wrong Password"
        }
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return "Something went wrong with changing the password";
    }
}

export async function GetUserByVerificationToken(token) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query(`Select * FROM users WHERE emailVerificationToken = '${token}'`)
        conn.release();

        return rows[0];

    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function VerifyUser(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        await conn.query("UPDATE users SET emailVerified = 1, emailVerificationToken = NULL, emailVerificationExpires = NULL WHERE id = " + id);
        conn.release();

        return true;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return false;
    }
}


export async function GetUser(id) {

    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM users WHERE id = ?', [id]);

        const user = rows[0];
        const userPermissions = await GetPermissionsByUserId(user.id);
        user.permissions = userPermissions.map(p => p.name);

        conn.release();
        return user;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }
}

export async function GetUsers() {

    var conn;

    try {
        conn = await pool.getConnection();

        const users = await conn.query('SELECT * FROM users');

        for (const user in users) {
            const userPermissions = await GetPermissionsByUserId(user.id);
            user.permissions = userPermissions.map(p => p.name);
        }

        conn.release();
        return users;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }
}

export async function GetPermissionbyID(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM permissions WHERE id = ?', [id]);
        conn.release();
        return rows[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }
}

export async function GetPermissionsByUserId(userId) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM user_permissions WHERE user_id = ?', [userId]);
        const permissions = [];
        for (const row of rows) {
            const permission = await GetPermissionbyID(row.permission_id);
            permissions.push(permission);
        }

        conn.release();
        return permissions;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }
}

export async function GetTripRequestsByUserId(userId) {
    var conn;

    try {
        conn = await pool.getConnection();

        const tripRequests = await conn.query('SELECT * FROM trip_requests WHERE user_id = ?', [userId]);
        for (const tripRequest of tripRequests) {
            const typeIDs = await conn.query('SELECT type_id FROM trip_request_types WHERE trip_request_id = ?', [tripRequest.id]);
            const types = [];
            for (const typeID of typeIDs) {
                const type = await conn.query('SELECT * from types WHERE id = ? ', [typeID.type_id]);
                types.push(type[0]);
            }
            tripRequest.types = types;
            const interestIDs = await conn.query('SELECT interest_id FROM trip_request_interests WHERE trip_request_id = ?', [tripRequest.id]);
            const interests = [];
            for (const interestID of interestIDs) {
                const interest = await conn.query('SELECT * FROM interests WHERE id = ?', [interestID.interest_id]);
                interests.push(interest[0]);
            }
            tripRequest.interests = interests;
        }

        conn.release();
        return tripRequests;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetTripRequestById(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const tripRequest = await conn.query('SELECT * FROM trip_requests WHERE id = ?', [id]);
        const typeIDs = await conn.query('SELECT type_id FROM trip_request_types WHERE trip_request_id = ?', [tripRequest.id]);
        const types = [];
        for (const typeID of typeIDs) {
            const type = await conn.query('SELECT * from types WHERE id = ? ', [typeID]);
            types.push(type);
        }
        tripRequest.types = types;
        const interestIDs = await conn.query('SELECT interest_id FROM trip_request_interests WHERE trip_request_id = ?', [tripRequest.id]);
        const interests = [];
        for (const interestID of interestIDs) {
            const interest = await conn.query('SELECT * FROM interests WHERE id = ?', [interestID]);
            interests.push(interest);
        }
        tripRequest.interests = interests;

        conn.release();
        return tripRequest
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function AddTripRequest(userId, tripRequest) {
    var conn;
    try {
        const arrivalDate = new Date(tripRequest.arrival);

        const sqlArrivalDate = arrivalDate.toISOString()
            .slice(0, 23)
            .replace("T", " ")
            .replace("Z", "");

        const depatureDate = new Date(tripRequest.depature);

        const sqlDepatureDate = depatureDate.toISOString()
            .slice(0, 23)
            .replace("T", " ")
            .replace("Z", "");

        conn = await pool.getConnection();
        const result = await conn.query('INSERT INTO trip_requests (user_id, city_id, arrival, depature, number_of_adults, number_of_teens, number_of_children, additional_remarks) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [userId, tripRequest.city, sqlArrivalDate, sqlDepatureDate, tripRequest.adults, tripRequest.teens, tripRequest.children, tripRequest.remarks]);
        for (const interest of tripRequest.interests) {
            const result1 = await conn.query('INSERT INTO trip_request_interests (trip_request_id, interest_id) VALUES(?, ?)', [result.insertId, interest])
        }
        for (const type of tripRequest.types) {
            const result1 = await conn.query('INSERT INTO trip_request_types (trip_request_id, type_id) VALUES (?, ?)', [result.insertId, type])
        }

        conn.release();
        const trip = await GetTripRequestById(result.insertId);
        return trip[0];
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function UpdateTripRequest(tripRequest) {
    var conn;

    try {
        conn = await pool.getConnection();

        const arrivalDate = new Date(tripRequest.arrival);

        const sqlArrivalDate = arrivalDate.toISOString()
            .slice(0, 23)
            .replace("T", " ")
            .replace("Z", "");

        const depatureDate = new Date(tripRequest.depature);

        const sqlDepatureDate = depatureDate.toISOString()
            .slice(0, 23)
            .replace("T", " ")
            .replace("Z", "");

        const result = await conn.query('UPDATE trip_requests SET city_id = ?, arrival = ?, depature = ?, number_of_adults = ?, number_of_teens = ?, number_of_children = ?, additional_remarks = ? WHERE id = ?', [tripRequest.city, sqlArrivalDate, sqlDepatureDate, tripRequest.adults, tripRequest.teens, tripRequest.children, tripRequest.remarks, tripRequest.id])
        const saved_interests = await conn.query('SELECT interest_id FROM trip_request_interests WHERE trip_request_id = ?', [tripRequest.id]);

        const savedInterestIds = saved_interests.map(i => i.interest_id);

        // Insert new interests
        for (const interest of tripRequest.interests) {
            if (!savedInterestIds.includes(interest)) {
                await conn.query(
                    'INSERT INTO trip_request_interests (trip_request_id, interest_id) VALUES (?, ?)',
                    [tripRequest.id, interest]
                );
            }
        }

        // Delete removed interests
        for (const interest of savedInterestIds) {
            if (!tripRequest.interests.includes(interest)) {
                await conn.query(
                    'DELETE FROM trip_request_interests WHERE trip_request_id = ? AND interest_id = ?',
                    [tripRequest.id, interest]
                );
            }
        }


        // Types
        const saved_types = await conn.query(
            'SELECT type_id FROM trip_request_types WHERE trip_request_id = ?',
            [tripRequest.id]
        );

        const savedTypeIds = saved_types.map(t => t.type_id);

        // Insert new types
        for (const type of tripRequest.types) {
            if (!savedTypeIds.includes(type)) {
                await conn.query(
                    'INSERT INTO trip_request_types (trip_request_id, type_id) VALUES (?, ?)',
                    [tripRequest.id, type]
                );
            }
        }

        // Delete removed types
        for (const type of savedTypeIds) {
            if (!tripRequest.types.includes(type)) {
                await conn.query(
                    'DELETE FROM trip_request_types WHERE trip_request_id = ? AND type_id = ?',
                    [tripRequest.id, type]
                );
            }
        }

        conn.release();

        return result;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function DeleteTripRequest(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query('DELETE FROM trip_requests WHERE id = ?', [id]);

        conn.release();

        return result;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function AddPermissionToUser(userId, permissionId) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query('INSERT INTO user_permissions (user_id, permission_id) VALUES (?, ?)', [userId, permissionId]);
        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }
}

export async function LogIn(email, password) {
    var conn;

    try {
        conn = await pool.getConnection();
        const [user] = await conn.query('SELECT * FROM users WHERE email = ?', [email]);
        if (!user) {
            conn.release();
            return null;
        }
        const passwordMatch = await bcrypt.compare(password, user.password_hash);
        if (!passwordMatch) {
            conn.release();
            return null;
        }
        const permissions = await GetPermissionsByUserId(user.id);
        user.permissions = permissions.map(p => p.name);
        conn.release();
        return user;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }
}

async function getCityLocation(name, countryName) {
    const cityGeoData = await fetch(`https://api.geoapify.com/v1/geocode/search?apiKey=${process.env.GEOAPIFY_API_KEY}&city=${name}&country=${countryName}&format=json`, {
        method: "GET",
        headers: {
            "User-Agent": "HolidayCityPlanerAdmin/1.0"
        }
    })
    const data = await cityGeoData.json();
    const coordinates = [data.results[0].lat, data.results[0].lon]
    const resultData = {
        place_id: data.results[0].place_id,
        coordinates: coordinates
    }
    return resultData;
}

async function addSuburbs(geoID, city_id) {
    var conn;
    try {
        const cityGeoData = await fetch(`https://api.geoapify.com/v1/boundaries/consists-of?id=${geoID}&boundary=administrative&sublevel=1&apiKey=${process.env.GEOAPIFY_API_KEY}`, {
            method: "GET",
            headers: {
                "User-Agent": "HolidayCityPlanerAdmin/1.0"
            }
        })
        conn = await pool.getConnection();
        const data = await cityGeoData.json();
        for (const suburb of data.features) {
            console.log(suburb);
            const result = await conn.query(`INSERT INTO suburbs (name, geoID, latitude, longitude, city_id) VALUES (?, ?, ?, ?, ?)`, [suburb.properties.name_other.short_name || suburb.properties.name, suburb.properties.place_id, suburb.geometry.coordinates[1], suburb.geometry.coordinates[0], city_id]);
        }

        const suburbs = await conn.query('SELECT * FROM suburbs WHERE geoID = ?', [geoID]);
        conn.release();
        return suburbs;
    } catch (err) {
        console.error("Error with saving suburbs!", err);
        if (conn) conn.release();
        return;
    }



}

export async function AddCity(name, type, region, description, permission) {
    var conn;

    const regionO = await GetRegion(region);
    const country = await GetCountry(regionO.country_id);
    const cityData = await getCityLocation(name, country.name)

    try {
        conn = await pool.getConnection();
        const result = await conn.query(`INSERT INTO cities (name, type, description, region_id, permission_id, latitude , longitude, geoID) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [name, type, description, region, permission, cityData.coordinates[0], cityData.coordinates[1], cityData.place_id]);
        const suburbs = await addSuburbs(cityData.place_id, result.insertId);
        conn.release()
        return Number(result.insertId);
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function UpdateCity(name, type, region, description, permission, id) {
    var conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(`Update cities SET name = ?, type = ?, region_id = ?, description = ?, permission_id = ? WHERE id = ?`, [name, type, region, description, permission, id]);
        const cities = await GetCities();
        conn.release()
        return cities;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function AddCountry(name, geoID) {
    var conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(`INSERT INTO countries (name, geoID) VALUES (?, ?)`, [name, geoID]);
        const countries = await GetCountries();
        conn.release()
        return countries;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function UpdateCountry(id, name) {
    var conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(`UPDATE countries SET name  = ? WHERE id = ?`, [name, id]);
        const countries = await GetCountries();
        conn.release()
        return countries;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function DeleteCountry(id) {
    var conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(`DELETE FROM countries WHERE id = ?`, [id]);
        const countries = await GetCountries();
        conn.release()
        return countries;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function DeleteCity(id) {
    var conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(`DELETE FROM cities WHERE id = ?`, [id]);
        const countries = await GetCountries();
        conn.release()
        return countries;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetRegions(countCities) {
    var conn;

    try {
        conn = await pool.getConnection();

        if (countCities) {
            const regions = await conn.query('SELECT regions.*, COUNT(cities.id) AS cities FROM regions LEFT JOIN cities ON regions.id = cities.region_id GROUP BY regions.id, regions.name');
            conn.release();
            return regions.map(region => ({
                id: region.id,
                name: region.name,
                country_id: region.country_id,
                cities: Number(region.cities)
            }));
        }

        const rows = await conn.query('SELECT * FROM regions');

        conn.release();
        return rows;


    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetTypes() {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM types');

        conn.release();
        return rows;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetTypesByID(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM types WHERE id = ?', [id]);

        conn.release();
        return rows[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetRegionsByCountry(countryID) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query('SELECT * FROM regions WHERE country_id = ?', [countryID]);

        conn.release();
        return rows;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function AddRegion(name, country_id, geoID) {
    var conn;

    try {
        conn = await pool.getConnection();
        const result = await conn.query(`INSERT INTO regions (name, country_id, geoID) VALUES (?, ?, ?)`, [name, country_id, geoID]);
        const Regions = await GetRegions();
        conn.release();
        return Regions;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function UpdateRegion(name, id, country_id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query(`UPDATE regions SET name  = ?, country_id = ? WHERE id = ?`, [name, country_id, id]);
        const Regions = await GetRegions();

        conn.release();
        return Regions;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function DeleteRegion(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query(`DELETE FROM regions WHERE id = ?`, [id]);
        const Regions = await GetRegions();

        conn.release();
        return Regions;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}


export async function AddType(name, description) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`INSERT INTO types (name, description) VALUES (?, ?)`, [name, description]);
        const Types = await GetTypes();

        conn.release();
        return Types;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function UpdateType(name, description, id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query(`UPDATE types SET name  = ?, description = ? WHERE id = ?`, [name, description, id]);
        const Types = await GetTypes();

        conn.release();
        return Types;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function DeleteType(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const rows = await conn.query(`DELETE FROM types WHERE id = ?`, [id]);
        const Types = await GetTypes();

        conn.release();
        return Types;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}


export async function GetRegion(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const regions = await conn.query(`SELECT * FROM regions WHERE id = ?`, [id]);

        conn.release();
        return regions[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function hasCityImage(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const picture_url = await conn.query(`SELECT picture_url FROM cities WHERE id = ?`, [id]);

        conn.release();
        return picture_url[0] || null;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}


export async function UpdateCityImage(id, url) {
    var conn;

    try {
        conn = await pool.getConnection();

        const regions = await conn.query(`UPDATE cities SET picture_url = ? WHERE id = ?`, [url, id]);

        conn.release();
        return regions[0];
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function AddInterest(name, description) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`INSERT INTO interests (name, description) VALUES (?, ?)`, [name, description]);

        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function UpdateInterest(id, name, description) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`UPDATE interests SET name = ?, description = ? WHERE id = ?`, [name, description, id]);

        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function DeleteInterest(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`DELETE FROM interests WHERE id = ?`, [id]);

        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetInterests() {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM interests`);
        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetInterest(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM interests WHERE id = ?`, [id]);

        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetPlacesByCity(city_id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM places WHERE city_id = ?`, [city_id]);
        for (const place of result) {
            const category = await GetGeoCategoryByID(place.category_id);
            place.category = category.name;
        }

        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetPlacesByCityAndCategory(city_id, cat_id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM places WHERE city_id = ? AND category_id = ?`, [city_id, cat_id]);
        for (const place of result) {
            const category = await GetGeoCategoryByID(place.category_id);
            place.category = category.name;
        }

        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetPlaces() {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM places`);

        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetPlace(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM places WHERE id = ?`, [id]);
        const place = result[0]
        conn.release();
        return place;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }

    return null;
}

export async function GetPlacesForList() {
    var conn;

    try {
        conn = await pool.getConnection();
        const cities = await GetCities();
        const places = [];
        for (const city of cities) {
            const result = await GetPlacesByCity(city.id);
            const cityPlace = {
                city: city.name,
                city_id: city.id,
                places: result
            }
            places.push(cityPlace)
        }

        conn.release();
        return places;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }
}

export async function AddPlace(name = "", address, opening_hours, brand, website, place_id, city_id, suburb, suburb_id, category_id, long, lat) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`INSERT INTO places (name, address, opening_hours, brand, website, place_id, city_id, suburb, suburb_id, category_id, longitude, latitude) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [name, address, opening_hours, brand, website, place_id, city_id, suburb, suburb_id, category_id, long, lat]);

        conn.release();
        return result;
    } catch (err) {
        console.error(err)
        if (conn) conn.release();
        return null;
    }
}

export async function UpdatePlace(name = "", address, opening_hours, brand, website, place_id, city_id, suburb, category_id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(
            `UPDATE places SET name = ?, address = ?, opening_hours = ?, brand = ?, website = ?, city_id = ?, suburb = ?, category_id = ? WHERE place_id = ?`,
            [name, address, opening_hours, brand, website, city_id, suburb, category_id, place_id]
        );

        conn.release();
        return result;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function DeletePlace(place_id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(
            `DELETE FROM places WHERE place_id = ?`,
            [place_id]
        );

        conn.release();
        return result;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetGeoCategories() {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM geocategories`);

        conn.release();
        return result;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetGeoCategoryByTag(tag) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM geocategories WHERE geoapify_category = ?`, [tag]);

        conn.release();
        return result[0];
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetGeoCategoryByID(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query(`SELECT * FROM geocategories WHERE id = ?`, [id]);

        conn.release();
        return result[0];
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function AddTrip(TripData) {
    var conn;
    try {
        conn = await pool.getConnection();


        const result_trip = await conn.query(`INSERT INTO trips (name, description, tripReq_id) VALUES (?, ?, ?)`, [TripData.tripName, TripData.description, TripData.tripReq_id]);
        const trip_id = result_trip.insertId;

        for (const day of TripData.days) {
            const result_day = await conn.query(`INSERT INTO tripDays (name, date, trip_id) VALUES(?, ?, ?)`, [day.name, day.date, trip_id]);
            const day_id = result_day.insertId;

            for (const place of day.activities) {
                const result_place = await conn.query(`INSERT INTO tripDay_Place (tripDay_id, place_id, reason) VALUES (?, ?, ?)`, [day_id, place.activity_id, place.reasonForActivity]);
            }
        }

        const trip = await conn.query('SELECT * FROM trips WHERE id = ?', [trip_id]);
        conn.release();
        return trip[0];
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function UpdateTrip(TripData) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result_trip = await conn.query(`UPDATE trips SET name = ?, description = ? WHERE id = ?`, [TripData.tripName, TripData.description, TripData.id]);

        const RemoveTripDaysResult = await conn.query('DELETE FROM tripDays WHERE trip_id = ?', [TripData.id])

        for (const day of TripData.days) {
            const result_day = await conn.query(`INSERT INTO tripDays (name, date, trip_id) VALUES(?, ?, ?)`, [day.name, day.date, TripData.id]);
            const day_id = result_day.insertId;


            for (const place of day.activities) {
                const result_place = await conn.query(`INSERT INTO tripDay_Place (tripDay_id, place_id, reason) VALUES (?, ?, ?)`, [day_id, place.Activity.id, place.Reason]);
            }
        }

        const trip = await conn.query('SELECT * FROM trips WHERE id = ?', [TripData.id]);
        conn.release();
        return trip[0];
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function DeleteTrip(TripID) {
    var conn;

    try {
        conn = await pool.getConnection();

        const result = await conn.query('DELETE FROM trips WHERE ID = ?', [TripID])

        conn.release();
        return result;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetTripByID(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const tripResult = await conn.query('SELECT * FROM trips WHERE id = ?', [id])
        const trip = tripResult[0];

        const tripReq = await GetTripRequestById(trip.tripReq_id);

        const TripDayResult = await conn.query('SELECT * FROM tripDays WHERE trip_id = ?', [trip.id]);
        const days = [];
        for (const tripDay of TripDayResult) {
            const tripDayPlaceResult = await conn.query('SELECT * FROM tripDay_Place WHERE tripDay_id = ?', [tripDay.id]);
            const activities = [];
            for (const tripDayPlace of tripDayPlaceResult) {
                const PlaceResult = await conn.query('SELECT * FROM places WHERE id = ?', [tripDayPlace.place_id]);
                const tripDayPlaceTemp = {
                    Activity: PlaceResult[0],
                    Reason: tripDayPlace.reason
                }

                activities.push(tripDayPlaceTemp)
            }

            const day = {
                name: tripDay.name,
                date: tripDay.date,
                activities: activities
            }
            days.push(day);
        }
        const result = {
            id: id,
            name: trip.name,
            description: trip.description,
            tripReq: tripReq,
            days: days
        }

        conn.release();
        return result;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}

export async function GetTripsByTripReqID(id) {
    var conn;

    try {
        conn = await pool.getConnection();

        const tripResult = await conn.query('SELECT id FROM trips WHERE tripReq_id = ?', [id])

        const trips = [];
        for (const tripID of tripResult) {
            const trip = await GetTripByID(tripID.id);
            trips.push(trip);
        }

        conn.release();
        return trips;
    } catch (err) {
        console.error(err);
        if (conn) conn.release();
        return null;
    }
}
