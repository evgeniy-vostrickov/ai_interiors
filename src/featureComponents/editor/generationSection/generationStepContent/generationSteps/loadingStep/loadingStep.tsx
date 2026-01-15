import React from 'react';
import Typography from '@mui/material/Typography';
import Input from '@mui/material/Input';
import Button from '@mui/material/Button';
import { fileValidation } from '@/src/helpers/fileValidation';

type TLoadingStep = {
    uploadedImage: string | null;
    onUploadedImageChange: (imageFile: File) => void;
    onIsFileUploadedErrorChange: (isError: boolean) => void;
};

const LoadingStep: React.FC<TLoadingStep> = ({ uploadedImage, onUploadedImageChange, onIsFileUploadedErrorChange }) => {
    const handlerFileLoading = async (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const maxFileSize = 10;
        const element = event.target as HTMLInputElement;
        const fileList = element?.files;
        const resultFileValidation = await fileValidation(fileList!, maxFileSize, ['png', 'jpg', 'jpeg'], { width: 512, height: 512 });
        if (resultFileValidation instanceof File) {
            onUploadedImageChange(resultFileValidation);
            onIsFileUploadedErrorChange(false);
        } else {
            onIsFileUploadedErrorChange(true);
        }
    };
    return (
        <>
            <Typography variant="body2">
                Загрузите изображение интерьера, которое Вы бы хотели изменить.
                <br /> Изображение должно быть:
                <br /> - формата .png или .jpeg,
                <br /> - разрешением не менее 512х512 пкс,
                <br /> - размером не более 10 Мбайт.
            </Typography>
            <Button className="step-button" variant="contained" color="secondary" component="label" disabled={!!uploadedImage}>
                <Input
                    value=""
                    onChange={(event) => handlerFileLoading(event)}
                    type="file"
                    inputProps={{ accept: '.png,.jpg,.jpeg' }}
                    sx={{ position: 'absolute', zIndex: -1, opacity: 0, display: 'block', width: 0, height: 0 }}
                />
                Загрузить
            </Button>
        </>
    );
};

export default LoadingStep;
