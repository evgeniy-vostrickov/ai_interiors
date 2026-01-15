import React, { useState, useEffect } from 'react';
import './formFileField.scss';
import Input from '@mui/material/Input';
import { Controller, ControllerRenderProps } from 'react-hook-form';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { UseControllerProps } from 'react-hook-form';
import { TFormInputs } from '../tFeedbackForm';
import { trimLine } from '@/src/helpers/concatString';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import { fileValidation } from '@/src/helpers/fileValidation';

type TFormFileField = UseControllerProps<TFormInputs> & {
    isResponseOK: boolean | null;
    isDisabled: boolean;
};

const FormFileField: React.FC<TFormFileField> = ({ isResponseOK, isDisabled, ...props }) => {
    const [fileName, setFileName] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const handlerChange = async (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, onChange: ControllerRenderProps['onChange']) => {
        const maxFileSize = 10;
        const element = event.target as HTMLInputElement;
        const fileList = element?.files;
        setErrorMessage('');
        setFileName('');
        onChange('');
        const validationResult = await fileValidation(fileList!, maxFileSize, ['xls', 'doc', 'docx', 'pdf']);
        if (validationResult instanceof File) {
            setFileName(trimLine(validationResult.name, 45, '...'));
            onChange(validationResult);
        } else {
            setErrorMessage(validationResult);
        }
    };

    useEffect(() => {
        if (isResponseOK === true) {
            setFileName('');
            setErrorMessage('');
        }
    }, [isResponseOK]);

    return (
        <FormControl disabled={isDisabled} className="feedback-form__file-fields file-fields">
            <InputLabel shrink>
                <Controller
                    control={props.control}
                    name={props.name}
                    render={({ field: { onChange, ...fieldData } }) => (
                        <Input
                            {...fieldData}
                            value=""
                            onChange={(event) => handlerChange(event, onChange)}
                            type="file"
                            inputProps={{ accept: '.xls,.doc,.docx,.pdf' }}
                        />
                    )}
                />
                <Stack className="file-info" flexDirection="row" justifyContent="center" alignItems="center">
                    <Image src="/img/mainPage/attach_file.svg" alt="A" width={16} height={16} />
                    {fileName ? <span>{fileName}</span> : <span>Прикрепить файл</span>}
                </Stack>
            </InputLabel>
            {errorMessage ? (
                <FormHelperText>{errorMessage}</FormHelperText>
            ) : (
                <Box className="field-info">Можно загрузить один файл размером не более 10 Мб</Box>
            )}
        </FormControl>
    );
};

export default FormFileField;
