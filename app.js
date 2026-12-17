// Import the express module
import express from 'express';
import mysql2 from 'mysql2';
import dotenv from 'dotenv';
import session from 'express-session';
// environment variables from .env
dotenv.config();

//mysql connection pool
const pool = mysql2.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
}).promise();

// Create an instance of an Express application
const app = express();

// Configure session middleware to manage admin login sessions
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    // Set the session cookie to expire after one hour
    cookie: { maxAge: 1000 * 60 * 60 }
}));

// middleware for routes requiring a login
function requireLogin(req, res, next) {

    res.set('Cache-Control', 'no-store');

    if (req.session.loggedIn) {
        next();
    } else {
        // redirect unauthorized users to login page
        res.redirect('/login');
    }
}


// Define the port number where our server will listen
const PORT = 3007;

// serve static files 
app.use(express.static('pages'));

app.use(express.urlencoded({ extended: true }));

// ejs as the view engine
app.set('view engine', 'ejs');

// Define a default "route" ('/') "home page"
// req: contains information about the incoming request
// res: allows us to send back a response to the client
app.get('/', async (req, res) => {
    try {
        // Fetch all orders from the database, newest first
        const jobs = await pool.query('SELECT * FROM jobs ORDER BY timestamp DESC');
        console.log(jobs[0]);
        res.render('home', { jobs: jobs[0] });



    } catch (err) {

        // to handle database errors
        console.error('Database error:', err);
        res.status(500).send('Database error: ' + err.message);
    }
});

// login page 
app.get('/login', (req, res) => {
    res.render('login', { error: null });

});

// login submission 
app.post('/login', (req, res) => {
    // take in a username and password
    const username = req.body.username;
    const password = req.body.password;
    // if the username and password match, have the user logged in 
    if (username === process.env.ADMIN_USER &&
        password === process.env.ADMIN_PASSWORD) {
        req.session.loggedIn = true;
        // redirect to the job posting form 
        res.redirect('/post-form');
    } else {
        // if the values do not match, display this message and do not log them in 
        res.render('login', { error: 'Invalid username or password.' });
    }
});

// logout 
app.get('/logout', (req, res) => {
    // destroy the session and return to the homepage
    req.session.destroy(() => {
        res.redirect('/');
    });
});

// job posting form route that requires login to be able to access it 
app.get('/post-form', requireLogin, (req, res) => {


    res.render('job-posting-form', { error: null });

});

// confirmation page that requires login 
app.get('/confirmation', requireLogin, (req, res) => {


    res.render('job-posting-form', {error: 'No job form was submitted, please try again'});

});

// submit job route requires login
app.post('/submit-job', requireLogin, async (req, res) => {
    try {

        const job = req.body;
        job['timestamp'] = new Date();
        console.log(job);
        // SQL statement with placeholders for submitted job data
        const sql = `INSERT INTO jobs (jobTitle, companyName, tradeArea, location, method, internMethod, expDate, appUrl)
   VALUES(?, ?, ?, ?, ?, ?, ?, ?)`;

        //CREATE AN ARRAY OF PARAMETERS FROM JOB DATA
        const params = [
            job.jobTitle,
            job.companyName,
            job.tradeArea,
            job.location,
            job.method || '',
            job.internMethod || '',
            job.expDate,
            job.appUrl
        ];
        // execute the sql statement
        const [result] = await pool.execute(sql, params);

        //Display confirmation page with job info
        res.render('confirmation', { job });

    } catch (err) {
        // if errors occur
        console.error('Job was not submitted:', err);
        res.status(500).send('Job was not sumbmitted: ' + err.message);
    }

});


// admin data 
// requires login 
app.get('/admin-data', requireLogin, async (req, res) => {
    try {
        // displays all jobs
        const [jobs] = await pool.query('SELECT * FROM jobs');

        res.render('admin-data', { jobs });
    } catch (err) {
        // if errors occur
        console.error('Database error: ', err);
        res.status(500).send('Database error occured.');
    }

});


// Start the server and listen on the specified port 
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
}); 
