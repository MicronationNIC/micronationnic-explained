import fs from 'fs';
import { deduplicateListItems, mergeLists } from './util.ts';
import express from 'express';

export default class Localisation {
    private maindir = '';
    private maindir_established = false;
    constructor(maindir: string) {
        if (this.maindir_established) throw new Error();
        this.maindir = maindir;
        this.maindir_established = true;
        this.refreshLangFiles();
    }
    
    public loc_global: Record<string, Record<string, string>> = {};
    public refreshLangFiles() {
        this.loc_global['eng'] = JSON.parse(fs.readFileSync('./resource/locale/eng.json').toString());
        this.loc_global['esp'] = JSON.parse(fs.readFileSync('./resource/locale/esp.json').toString());
        this.loc_global['qck'] = JSON.parse(fs.readFileSync('./resource/locale/qck.json').toString());
        this.loc_global['zho'] = JSON.parse(fs.readFileSync('./resource/locale/zho.json').toString());
        
        if (fs.existsSync(this.maindir + 'locale-overrides/eng.json')) {
            this.loc_global['eng'] = mergeLists(true,
                JSON.parse(fs.readFileSync(this.maindir + 'locale-overrides/eng.json').toString()), this.loc_global['eng']);
        }
        if (fs.existsSync(this.maindir + 'locale-overrides/esp.json')) {
            this.loc_global['esp'] = mergeLists(true,
                JSON.parse(fs.readFileSync(this.maindir + 'locale-overrides/esp.json').toString()), this.loc_global['esp']);
        }
        if (fs.existsSync(this.maindir + 'locale-overrides/qck.json')) {
            this.loc_global['qck'] = mergeLists(true,
                JSON.parse(fs.readFileSync(this.maindir + 'locale-overrides/qck.json').toString()), this.loc_global['qck']);
        }
        if (fs.existsSync(this.maindir + 'locale-overrides/zho.json')) {
            this.loc_global['zho'] = mergeLists(true,
                JSON.parse(fs.readFileSync(this.maindir + 'locale-overrides/zho.json').toString()), this.loc_global['zho']);
        }
    }

    public getUserLocales(req: express.Request) {
        let locale = [];
        // Browser (priority 1)
        let browser_locale_str = req.headers['accept-language'] || '';
        let appropriate_browser_locale_found = false;
        
        browser_locale_str.replaceAll(' ','');
        let browser_locale = browser_locale_str.split(',');
        let locale_list = []
        if (req.session?.lang) {
            locale_list = [...req.session?.lang, ...browser_locale, 'en'];
        } else {
            locale_list = [...browser_locale, 'en'];
        }
        
        for (let lang of locale_list) {
            lang = lang.split(';')[0];
            switch (lang) {
                // qck
                case "qck":
                    locale.push('qck');
                    appropriate_browser_locale_found = true;
                    break;
                    
                // English
                case "eng":
                    locale.push('eng');
                    appropriate_browser_locale_found = true;
                    break;
                case "en":
                    locale.push('eng');
                    appropriate_browser_locale_found = true;
                    break;
                case "en-GB":
                    locale.push('eng');
                    appropriate_browser_locale_found = true;
                    break;
                case "en-CA":
                    locale.push('eng');
                    appropriate_browser_locale_found = true;
                    break;
                case "en-AU":
                    locale.push('eng');
                    appropriate_browser_locale_found = true;
                    break;
                case "en-US":
                    locale.push('eng');
                    appropriate_browser_locale_found = true;
                    break;
                
                // Spanish
                case "es":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-419":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-ES":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-US":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-MX":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-AR":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-CO":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-CL":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-PE":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-VE":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-BO":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-CR":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-DO":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-EC":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-SV":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-GQ":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-GT":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-HN":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-NI":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-PA":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-PY":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-PR":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                case "es-UY":
                    locale.push('esp');
                    appropriate_browser_locale_found = true;
                    break;
                    
                // Chinese (simplified)
                case "zho":
                    locale.push('zho');
                    appropriate_browser_locale_found = true;
                    break;
                case "zh":
                    locale.push('zho');
                    appropriate_browser_locale_found = true;
                    break;
                case "zh-Hans":
                    locale.push('zho');
                    appropriate_browser_locale_found = true;
                    break;
                case "zh-CN":
                    locale.push('zho');
                    appropriate_browser_locale_found = true;
                    break;
                case "zh-SG":
                    locale.push('zho');
                    appropriate_browser_locale_found = true;
                    break;
            }
        }
        
        return deduplicateListItems(locale);
    }

    // public siteHeader = fs.readFileSync('./nav.html').toString();
    public loadWebpage(filename: string, req: express.Request, data: Record<string, string>) {
        let webpage = fs.readFileSync(filename).toString();
        
        // Add header
        // webpage = webpage.replace('<!--HEADER-->', siteHeader);

        // Insert data
        for (let key of Object.keys(data)) {
            webpage = webpage.replaceAll('<!--'+key+'-->', data[key]);
        }

        // Get correct locale
        let locale = this.getUserLocales(req);

        // Localise
        webpage = this.translate(webpage, locale);

        // Insert post-translation data
        for (let key of Object.keys(data)) {
            webpage = webpage.replaceAll('<!--?'+key+'-->', data[key]);
        }

        // Return final webpage
        return webpage;
    }

    public translate_simple(key: string, langlist: string[]) {
        for (let language of langlist) {
            let loc = this.loc_global[language];
            let val = loc?.[key];
            if (val) {
                return val;
            } 
        }
        return '\\!!' + key + '!!\\';
    }

    public translate(text: string, langlist: string[]) {
        const loc_default = Object.keys(this.loc_global['eng']);
        
        // Insert data
        for (let key of loc_default) {
            text = text.replaceAll('\\!!' + key + '!!\\', this.translate_simple(key, langlist));
        }
        
        // Remove Blanks
        text = text.replaceAll('\\!!BLANK!!\\', '');
        
        // Return translated text
        return text;
    }
}