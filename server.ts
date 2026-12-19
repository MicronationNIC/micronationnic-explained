import 'dotenv/config';
import express from 'express';
const app = express();
import fs from 'fs';
import https from 'https';
import * as yaml from 'js-yaml';
import cookieSession from 'cookie-session';
import translate from './translate.ts';
const maindir = process.env.MAINDIR || '/etc/micronationnic-explained';
const PORT = process.env.PORT || 443;
const tl = new translate(maindir);

var options = {
    key: fs.readFileSync(maindir + 'ssl/privkey.pem', 'utf8'),
    cert: fs.readFileSync(maindir + 'ssl/fullchain.pem', 'utf8')
};

function setNumStrLen(num: number | string, len?: number | undefined) {
    let numstr: string = typeof num === 'string' ? num : num.toString();
    //console.log(numstr, numstr.length);
    if (!len) len = 2;
    if (numstr.length >= len) return numstr;
    while (numstr.length < len) {
        numstr = '0' + numstr;
        //console.log(numstr, numstr.length);
    }
    return numstr;
}

function getTimestamp() {
    let now = new Date();
    return `${now.getUTCFullYear()}-${setNumStrLen(now.getUTCMonth()+1)}-${setNumStrLen(now.getUTCDate())} ${setNumStrLen(now.getUTCHours())}:${setNumStrLen(now.getUTCMinutes())}:${setNumStrLen(now.getUTCSeconds())}.${setNumStrLen(now.getUTCMilliseconds(), 3)} UTC`;
}

// Configure middleware
const sessionMiddleware = cookieSession({
    name: 'session',
    keys: [process.env.SESSION_KEY_1 || 'sk1', process.env.SESSION_KEY_2 || 'sk2'],
    maxAge: 14 * 24 * 60 * 60 * 1000 // 14 days in ms
});
app.use(sessionMiddleware);

// Endpoints
app.get('/', (req, res) => {
    res.status(200).send(tl.loadWebpage('index.html', req, {}));
});

const subnics = yaml.load(fs.readFileSync(maindir + 'subnics/cfg.yaml').toString());
app.get('/subnics-json', (req, res) => {
    res.status(200).json(subnics);
});

const dnscfg = yaml.load(fs.readFileSync(maindir + 'dns/cfg.yaml').toString());
app.get('/dns-json', (req, res) => {
    res.status(200).json(dnscfg);
});

app.get('/ca/current', (req, res) => {
    res.status(200).download(maindir + 'certs/current.crt', 'current-micronationnic-root-ca-public-key.crt');
});

app.get('/ca/previous', (req, res) => {
    if (fs.existsSync(maindir + 'certs/old.key')) {
        res.status(200).download(maindir + 'certs/old.crt', 'previous-micronationnic-root-ca-public-key.crt');
    } else {
        res.status(404).send('404 Not Found');
    }
});

app.get('/style.css', (req, res) => {
    res.status(200).type('text/css').send(fs.readFileSync('./style.css').toString());
});

app.get('/setlang/:lang', (req, res) => {
    if (req.session) req.session.lang = req.params.lang.split(',');
    res.redirect('/');
});

https.createServer(options, app).listen(PORT, () => {
    console.log(`[INFO @ ${getTimestamp()}] Server listening on port ${PORT}.`);
});