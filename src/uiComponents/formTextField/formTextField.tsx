import React, { useId } from 'react';
import './formTextField.scss';
import { FieldValues, useController } from 'react-hook-form';
import { UseControllerProps } from 'react-hook-form';
import FormHelperText from '@mui/material/FormHelperText';
import { OutlinedInput, Stack, Typography } from '@mui/material';
import classNames from 'classnames';

type TFormTextField<T extends FieldValues> = UseControllerProps<T> & {
    formName: string;
    placeholder: string;
    labelText: string;
    labelColor?: 'white' | 'black';
    multiline?: boolean;
    required?: boolean;
    isDisabled?: boolean;
    type?: 'text' | 'password';
};

const FormTextField = <T extends FieldValues>({
    formName,
    placeholder,
    labelText,
    required,
    multiline,
    isDisabled,
    labelColor = 'black',
    type = 'text',
    ...props
}: TFormTextField<T>) => {
    const { field, fieldState } = useController(props);
    const id = useId();
    const fieldId = `${formName}-${props.name}-${id}`;
    const fieldErrorId = `${formName}-${props.name}-${id}-error`;
    return (
        <>
            <Stack className="form__text-field">
                <Typography
                    variant="body2"
                    component="label"
                    htmlFor={fieldId}
                    className={classNames(`form__text-field__label form__text-field__label-color-${labelColor}`, { 'Mui-disabled': isDisabled })}
                >
                    {labelText}
                    {required && <span className="form__text-field__label-star">*</span>}
                </Typography>
                <OutlinedInput
                    id={fieldId}
                    type={type}
                    className={classNames('form__text-field__input', { 'Mui-disabled': isDisabled })}
                    aria-describedby={fieldErrorId}
                    placeholder={placeholder}
                    multiline={multiline}
                    rows={multiline ? 4 : undefined}
                    disabled={isDisabled}
                    {...field}
                />
                <FormHelperText id={fieldErrorId}>{fieldState.error?.message}</FormHelperText>
            </Stack>
        </>
    );
};

export default FormTextField;
