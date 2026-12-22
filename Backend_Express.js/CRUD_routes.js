/*
GET is used to retrieve a response; any data is sent in query strings, which are limited in length, restricted to string data, and visible in the URL.
POST is used to submit data (for creating, writing, or updating); data is sent inside the request body, which supports any type of data and keeps sensitive values like passwords out of the URL.
Express does not parse POST request bodies by default — you must enable express.urlencoded() (for HTML forms) and express.json() (for JSON APIs).
*/

