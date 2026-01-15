import React from 'react';
import { useSearchParamsState } from '@/src/hooks/useSearchParams';
import { StyleDto } from '@/src/dto/style/styleDto';
import FormButton from '@/src/uiComponents/formButton/formButton';
import { requestsForGetGenerationSettings } from '@/src/featureComponents/editor/urls/generationSettings';
import ListSettingsWrapper from '../listSettingsWrapper/listSettingsWrapper';

type TStyleStep = {
    selectedStyleID: string | null;
    onSelectedStyleIDChange: (styleId: string) => void;
    requestGenerateImage: () => void;
};

const StyleStep: React.FC<TStyleStep> = ({ selectedStyleID, onSelectedStyleIDChange, requestGenerateImage }) => {
    const { setQueryString } = useSearchParamsState();
    const urlRequestGetListItems = setQueryString([{ name: 'isAvailable', value: 'true' }], requestsForGetGenerationSettings.getListStyles);

    const onClickButton = (_: React.MouseEvent<HTMLElement>) => {
        requestGenerateImage();
    };

    const onClickStyleCard = (event: React.MouseEvent<HTMLElement>, itemId: string) => {
        onSelectedStyleIDChange(itemId);
    };

    return (
        <>
            <ListSettingsWrapper<StyleDto>
                selectedItemID={selectedStyleID}
                urlRequestGetListItems={urlRequestGetListItems}
                urlRequestGetItemImage={requestsForGetGenerationSettings.getStyleImage}
                onClickItem={onClickStyleCard}
            />
            <FormButton
                buttonText="Сгенерировать"
                buttonColor="secondary"
                buttonClassName="step-button"
                disabled={!selectedStyleID}
                onClickButton={onClickButton}
            />
        </>
    );
};

export default StyleStep;
