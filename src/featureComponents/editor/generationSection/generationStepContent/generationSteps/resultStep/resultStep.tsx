import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import FormButton from '@/src/uiComponents/formButton/formButton';

type TResultStep = {
    imageGeneratedError: string | null;
    onUploadedImageDelete: (event: React.MouseEvent<HTMLElement>) => void;
};

const ResultStep: React.FC<TResultStep> = ({ imageGeneratedError, onUploadedImageDelete }) => {
    const onClickButton = (event: React.MouseEvent<HTMLElement>) => {
        onUploadedImageDelete(event);
    };
    return (
        <>
            <Box>
                {!imageGeneratedError ? (
                    <>
                        <Typography mb="20px">Новый дизайн готов</Typography>
                        <Typography variant="body2">
                            Для зарегистрированных пользователей мы храним до 50 сгенерированных изображений в течение 1 года
                        </Typography>
                    </>
                ) : (
                    <Typography>{imageGeneratedError}</Typography>
                )}
            </Box>
            <FormButton buttonText="Попробовать ещё" buttonColor="secondary" buttonClassName="result-button" onClickButton={onClickButton} />
        </>
    );
};

export default ResultStep;
