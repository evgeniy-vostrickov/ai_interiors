import React from 'react';
import { useSearchParamsState } from '@/src/hooks/useSearchParams';
import { InteriorObjectDto } from '@/src/dto/interiorObject/interiorObjectDto';
import FormButton from '@/src/uiComponents/formButton/formButton';
import { requestsForGetGenerationSettings } from '@/src/featureComponents/editor/urls/generationSettings';
import ListSettingsWrapper from '../listSettingsWrapper/listSettingsWrapper';

type TObjectStep = {
    selectedInteriorObjectID: string | null;
    onSelectedInteriorObjectIDChange: (objectId: string) => void;
    requestGenerateImage: () => void;
};

const ObjectStep: React.FC<TObjectStep> = ({ selectedInteriorObjectID, onSelectedInteriorObjectIDChange, requestGenerateImage }) => {
    const { setQueryString } = useSearchParamsState();
    const urlRequestGetListItems = setQueryString([{ name: 'isAvailable', value: 'true' }], requestsForGetGenerationSettings.getListObjects);

    const onClickButton = (_: React.MouseEvent<HTMLElement>) => {
        requestGenerateImage();
    };

    const onClickObjectCard = (event: React.MouseEvent<HTMLElement>, itemId: string) => {
        onSelectedInteriorObjectIDChange(itemId);
    };

    return (
        <>
            <ListSettingsWrapper<InteriorObjectDto>
                selectedItemID={selectedInteriorObjectID}
                urlRequestGetListItems={urlRequestGetListItems}
                urlRequestGetItemImage={requestsForGetGenerationSettings.getObjectImage}
                onClickItem={onClickObjectCard}
            />
            <FormButton
                buttonText="Сгенерировать"
                buttonColor="secondary"
                buttonClassName="step-button"
                disabled={!selectedInteriorObjectID}
                isSending={false}
                onClickButton={onClickButton}
            />
        </>
    );
};

export default ObjectStep;
