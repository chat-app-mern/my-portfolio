import { useEffect, useState } from 'react';
import siteData from 'components/data/siteData.json';
import calculateExperience from 'components/utils/calculateExperience';

export default function useExperience() {
    const [experience, setExperience] = useState(
        siteData.site.defaultExperience,
    );

    useEffect(() => {
        setExperience(calculateExperience(siteData.site.experienceStartDate));
    }, []);

    return experience;
}
