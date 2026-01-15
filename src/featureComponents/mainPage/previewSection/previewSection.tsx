import React from 'react';
import Typography from '@mui/material/Typography';
import ButtonLink from '@/src/uiComponents/buttonLink/buttonLink';
import './previewSection.scss';
import Stack from '@mui/material/Stack';
import CustomMuiContainer from '@/src/uiComponents/customMuiContainer/customMuiContainer';

const PreviewSection: React.FC = () => {
    return (
        <section className="section-preview">
            <CustomMuiContainer className="section-preview__wrapper">
                <Typography variant="h1">
                    Обнови дизайн комнаты с помощью
                    <br /> искусственного интеллекта
                </Typography>
                <Typography variant="h2">
                    AI Interiors поможет найти новые идеи
                    <br /> для обновления вашего интерьера
                    <br /> Изменяй стиль и добавляй новые элементы,
                    <br /> не привлекая дизайнера
                </Typography>
                <Stack alignItems="end">
                    <ButtonLink buttonText="Начать работу" link="/editor" width="234px" />
                </Stack>
            </CustomMuiContainer>
        </section>
    );
};

export default PreviewSection;
