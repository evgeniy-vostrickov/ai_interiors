import React, { forwardRef, useEffect, useImperativeHandle } from 'react';
import { Box, FormControl } from '@mui/material';
import { useForm } from 'react-hook-form';
import FormCheckbox from '@/src/uiComponents/formCheckbox/formCheckbox';
import { TDisplayItem } from '../manageItemsSettings/tManageItemsSettings';

export type TFormInputs = Record<TDisplayItem['id'], boolean>;

type TActivationForm<T> = {
    displayItems: Array<T>;
    onSubmit: (data: TFormInputs) => void;
    isDisabled?: boolean;
};

export type TExternalFunctionsActivationForm = {
    onFormSubmit: () => void;
    resetForm: () => void;
};

const ActivationForm: React.ForwardRefExoticComponent<
    React.PropsWithoutRef<TActivationForm<TDisplayItem>> & React.RefAttributes<TExternalFunctionsActivationForm>
> = forwardRef(({ displayItems, onSubmit, isDisabled = false }, ref) => {
    const formDefaultValues = displayItems.reduce((initialValue, item) => {
        initialValue[item.id] = item.enabled;
        return initialValue;
    }, {} as TFormInputs);

    const { control, handleSubmit, reset } = useForm<TFormInputs>({
        defaultValues: formDefaultValues,
    });

    useImperativeHandle(ref, () => ({
        onFormSubmit: () => {
            handleSubmit(onSubmit)();
        },
        resetForm: () => {
            reset();
        },
    }));

    useEffect(() => {
        reset(formDefaultValues);
    }, [displayItems, reset]);

    return (
        <form>
            {displayItems.map((item) => (
                <Box className="shared-layout__list-item" key={item.id}>
                    <FormControl disabled={isDisabled}>
                        <FormCheckbox name={item.id} control={control} />
                    </FormControl>
                </Box>
            ))}
        </form>
    );
});

export default ActivationForm;
