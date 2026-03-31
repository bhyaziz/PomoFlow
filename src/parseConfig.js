import Parse from 'parse/dist/parse.min.js';

const PARSE_APP_ID = process.env.REACT_APP_BACK4APP_APP_ID;
const PARSE_JS_KEY = process.env.REACT_APP_BACK4APP_JS_KEY;
const PARSE_SERVER_URL = 'https://parseapi.back4app.com/';

Parse.initialize(PARSE_APP_ID, PARSE_JS_KEY);
Parse.serverURL = PARSE_SERVER_URL;

export default Parse;
