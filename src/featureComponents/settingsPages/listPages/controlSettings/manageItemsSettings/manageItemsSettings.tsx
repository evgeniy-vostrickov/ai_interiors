import React, { useEffect, useRef, useState } from 'react';
import FormButton from '@/src/uiComponents/formButton/formButton';
import SharedLayout from '../sharedLayout/sharedLayout';
import LoaderOnPage from '@/src/uiComponents/loaderOnPage/loaderOnPage';
import { Box, Stack, Typography } from '@mui/material';
import { useFetch } from '@/src/hooks/useFetch';
import ActivationForm, { TExternalFunctionsActivationForm, TFormInputs } from '../activationForm/activationForm';
import { handleFormData } from '../helpers/handleFormData';
import { TDisplayItem, TListAvailableItems } from './tManageItemsSettings';

type TManageItemsSettings = {
    urlGetListItems: string;
    urlChangeVisibilityList: string;
    listKey: 'stylesEnablingList' | 'interiorObjectsEnablingList';
    columnName: 'Стиль' | 'Объект';
};

const ManageItemsSettings = <T extends TDisplayItem, I extends TListAvailableItems, M>({
    urlGetListItems,
    urlChangeVisibilityList,
    listKey,
    columnName,
}: TManageItemsSettings) => {
    const [isLoading, setIsLoading] = useState(false);
    const [receivedItems, setReceivedItems] = useState<Array<T>>([]);
    const [errorGettingItems, setErrorGettingItems] = useState<string | null>(null);
    const [isSending, setIsSending] = useState(false);
    const fetchData = useFetch();
    const formRef = useRef<TExternalFunctionsActivationForm>(null);

    const onSaveButtonClick = (event: React.MouseEvent<HTMLElement, MouseEvent>) => {
        formRef.current?.onFormSubmit();
    };

    const onCancelButtonClick = (event: React.MouseEvent<HTMLElement, MouseEvent>) => {
        formRef.current?.resetForm();
    };

    const saveData = async (data: TFormInputs) => {
        setIsSending(true);
        try {
            const listAvailableItems = handleFormData<I>(data);
            setReceivedItems((prevState) =>
                prevState.map((item) => {
                    item.enabled = data[item.id];
                    return item;
                }),
            );
            const response = await fetchData(
                urlChangeVisibilityList,
                'POST',
                { 'Content-type': 'application/json' },
                JSON.stringify({ [listKey]: listAvailableItems } as M),
            );
            if (!response.ok) {
                setErrorGettingItems('Ошибка при отправке запроса');
            }
        } catch (error) {
            setErrorGettingItems('Ошибка подключения к серверу');
        }
        setIsSending(false);
    };

    useEffect(() => {
        const fetchItems = async () => {
            setIsLoading(true);
            try {
                const response = await fetchData(`${urlGetListItems}?isAvailable=false`, 'GET', {});
                const receivedItems: Array<T> = await response.json();
                setReceivedItems(receivedItems);
            } catch (error) {
                setErrorGettingItems('Сервер временно недоступен, пожалуйста, попробуйте позже');
            }
            setIsLoading(false);
        };
        fetchItems();
    }, []);

    if (isLoading) {
        return <LoaderOnPage />;
    } else if (!receivedItems.length) {
        return <Typography variant="h3">В базе данных нет стилей</Typography>;
    } else {
        return (
            <Box className="settings-page__main-content">
                <SharedLayout<T> displayItems={receivedItems} tableHeader={[columnName, 'Активен']}>
                    <ActivationForm ref={formRef} displayItems={receivedItems} onSubmit={saveData} isDisabled={isSending} />
                </SharedLayout>
                <Stack justifyContent="left">
                    <Stack direction="row" gap="20px">
                        <FormButton
                            buttonColor="secondary"
                            buttonText="Сохранить"
                            fullWidth={false}
                            buttonClassName="settings-page__control-button"
                            disabled={isSending}
                            onClickButton={onSaveButtonClick}
                        />
                        <FormButton
                            buttonColor="info"
                            buttonText="Отмена"
                            fullWidth={false}
                            buttonClassName="settings-page__control-button"
                            disabled={isSending}
                            onClickButton={onCancelButtonClick}
                        />
                    </Stack>
                </Stack>
            </Box>
        );
    }
};

export default ManageItemsSettings;
