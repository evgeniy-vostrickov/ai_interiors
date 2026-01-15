import React from 'react';
import './sharedLayout.scss';
import { Box, Typography } from '@mui/material';
import { trimLine } from '@/src/helpers/concatString';
import { setCapitalizedWord } from '@/src/helpers/setCapitalizedWord';
import { TDisplayItem } from '../manageItemsSettings/tManageItemsSettings';

type TSharedLayout<T> = {
    displayItems: Array<T>;
    children: React.ReactNode;
    tableHeader: [string, string];
};

const SharedLayout = <T extends TDisplayItem>({ tableHeader, displayItems, children }: TSharedLayout<T>) => {
    return (
        <Box className="shared-layout">
            <Box className="shared-layout__names-column">
                <Typography className="shared-layout__list-item bold-text" variant="h3">
                    {tableHeader[0]}
                </Typography>
                {displayItems.map((item) => (
                    <Typography className="shared-layout__list-item" variant="h3" key={item.id}>
                        {setCapitalizedWord(trimLine(item.name, 25, '...'))}
                    </Typography>
                ))}
            </Box>
            <Box className="shared-layout__activation-column">
                <Typography className="shared-layout__list-item bold-text" variant="h3">
                    {tableHeader[1]}
                </Typography>
                {children}
            </Box>
        </Box>
    );
};

export default SharedLayout;
