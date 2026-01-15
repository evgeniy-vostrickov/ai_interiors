import React, { useEffect, useState } from 'react';
import './listSettingsWrapper.scss';
import { Box } from '@mui/material';
import { TSelectionItem } from '@/src/uiComponents/selectionCard/tSelectionItem';
import DataLoader from './dataLoader/dataLoader';
import LoadingError from './loadingError/loadingError';
import SelectionCard from '@/src/uiComponents/selectionCard/selectionCard';

type TListSettingsWrapper = {
    selectedItemID: string | null;
    urlRequestGetListItems: string;
    urlRequestGetItemImage: (id: string) => string;
    onClickItem: (event: React.MouseEvent<HTMLElement>, itemId: string) => void;
};

const ListSettingsWrapper = <T extends TSelectionItem>({
    selectedItemID,
    urlRequestGetListItems,
    urlRequestGetItemImage,
    onClickItem,
}: TListSettingsWrapper) => {
    const [listItems, setListItems] = useState<Array<T>>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [errorGettingItems, setErrorGettingItems] = useState<string | null>(null);

    useEffect(() => {
        const fetchItems = async () => {
            setIsLoading(true);
            try {
                const response = await fetch(urlRequestGetListItems, {
                    method: 'GET',
                });
                const receivedItems: Array<T> = await response.json();
                if (receivedItems.length) {
                    setListItems(receivedItems);
                } else {
                    setErrorGettingItems('Нет доступного списка настроек');
                }
            } catch (error) {
                setErrorGettingItems('Сервер временно недоступен, пожалуйста, попробуйте позже');
            }
            setIsLoading(false);
        };
        fetchItems();
    }, []);

    return (
        <Box className="generation-settings">
            {isLoading ? (
                <DataLoader />
            ) : (
                listItems.map((item) => (
                    <SelectionCard<T>
                        key={item.id}
                        item={item}
                        isActive={selectedItemID === item.id}
                        getImage={urlRequestGetItemImage}
                        onClickItem={onClickItem}
                    />
                ))
            )}
            {errorGettingItems && <LoadingError errorGettingItems={errorGettingItems} />}
        </Box>
    );
};

export default ListSettingsWrapper;
