import { useEffect, useState } from 'react';
import { useSiteData } from 'components/context/SiteDataContext';
import calculateExperience from 'components/utils/calculateExperience';

export default function useExperience() {
    const { site } = useSiteData();
    const [experience, setExperience] = useState(site.defaultExperience);

    useEffect(() => {
        setExperience(calculateExperience(site.experienceStartDate));
    }, [site.experienceStartDate]);

    return experience;
}
