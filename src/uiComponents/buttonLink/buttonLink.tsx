import React from 'react';
import './buttonLink.scss';
import Link from 'next/link';
import Box from '@mui/material/Box';

type TButtonLink = {
    buttonText: string;
    link: string;
    width: string;
};

const ButtonLink: React.FC<TButtonLink> = ({ buttonText, link, width }) => {
    return (
        <Box className="button-link" textAlign="center" width={width}>
            <Link href={link} style={{ width: '100%' }}>
                {buttonText}
            </Link>
        </Box>
    );
};

export default ButtonLink;
