import React from 'react';
import './formCheckboxField.scss';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { useController } from 'react-hook-form';
import { UseControllerProps } from 'react-hook-form';
import { TFormInputs } from '../tFeedbackForm';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormCheckbox from '@/src/uiComponents/formCheckbox/formCheckbox';
import classNames from 'classnames';

type TFormCheckboxField = UseControllerProps<TFormInputs> & { isDisabled: boolean };

const FormCheckboxField: React.FC<TFormCheckboxField> = ({ isDisabled, ...props }) => {
    const { fieldState } = useController(props);
    return (
        <FormControl disabled={isDisabled} className="feedback-form__checkbox-field checkbox-field">
            <Stack flexDirection="row" justifyContent="space-between" alignItems="center">
                <FormCheckbox checkboxColor="white" {...props} />
                <Typography variant="body2" className={classNames({ 'Mui-disabled': isDisabled })}>
                    Я прочитал{' '}
                    <a href="files/Privacy_policy.pdf" download aria-label="Скачать политику конфиденциальности">
                        <span className="text-underline">политику конфиденциальности</span>
                    </a>{' '}
                    и даю согласие{' '}
                    <a href="files/Data_processing.pdf" download aria-label="Скачать согласие на обработку данных">
                        <span className="text-underline">на обработку своих данных</span>
                    </a>
                </Typography>
            </Stack>
            <FormHelperText>{fieldState.error?.message}</FormHelperText>
        </FormControl>
    );
};

export default FormCheckboxField;
