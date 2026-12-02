import fs from 'fs';
import path from 'path';

export const SITE_DATA_PATH = path.join(
    process.cwd(),
    'src',
    'data',
    'siteData.json',
);

export const readSiteDataFromDisk = () => {
    const raw = fs.readFileSync(SITE_DATA_PATH, 'utf-8');
    return JSON.parse(raw);
};

export const writeSiteDataToDisk = (data) => {
    const formatted = `${JSON.stringify(data, null, 4)}\n`;
    fs.writeFileSync(SITE_DATA_PATH, formatted, 'utf-8');
};
