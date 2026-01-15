import React from 'react';
import './selectionCard.scss';
import Box from '@mui/material/Box';
import Typeography from '@mui/material/Typography';
import Image from 'next/image';
import classNames from 'classnames';
import { setCapitalizedWord } from '@/src/helpers/setCapitalizedWord';
import { TSelectionItem } from './tSelectionItem';

type TSelectionCard<T> = {
    item: T;
    isActive: boolean;
    getImage: (id: string) => string;
    onClickItem: (event: React.MouseEvent<HTMLElement>, itemId: string) => void;
};

const SelectionCard = <T extends TSelectionItem>({ item, isActive = false, getImage, onClickItem }: TSelectionCard<T>) => {
    const imageLoader = () => getImage(item.imageId);

    return (
        <Box className={classNames('selection-card', { 'selection-card__active': isActive })} onClick={(event) => onClickItem(event, item.id)}>
            <Image src="img.png" sizes="100%" loader={imageLoader} alt="A" fill={true} />
            <Box className="selection-card__lens"></Box>
            <Typeography variant="h4">{setCapitalizedWord(item.name)}</Typeography>
        </Box>
    );
};

export default SelectionCard;
