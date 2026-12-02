import { createContext, useContext } from 'react';
import defaultSiteData from 'components/data/siteData.json';

const SiteDataContext = createContext(defaultSiteData);

export function SiteDataProvider({ initialData, children }) {
    return (
        <SiteDataContext.Provider value={initialData || defaultSiteData}>
            {children}
        </SiteDataContext.Provider>
    );
}

export function useSiteData() {
    return useContext(SiteDataContext);
}
