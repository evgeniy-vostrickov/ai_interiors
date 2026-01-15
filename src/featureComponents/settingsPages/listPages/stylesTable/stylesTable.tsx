'use client';
import React from 'react';
import '../listPages.scss';
import ManageItemsSettings from '../controlSettings/manageItemsSettings/manageItemsSettings';
import { requestsForGetGenerationSettings } from '@/src/featureComponents/editor/urls/generationSettings';

const StylesTable = () => {
    return (
        <ManageItemsSettings
            urlGetListItems={requestsForGetGenerationSettings.getListStyles}
            urlChangeVisibilityList={requestsForGetGenerationSettings.changeVisibilityListStyles}
            listKey="stylesEnablingList"
            columnName="Стиль"
        />
    );
};

export default StylesTable;
