import React from 'react';
import './stepsDesignGenerateSection.scss';
import Container from '@mui/material/Container';
import Image from 'next/image';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Stack from '@mui/material/Stack';
import ButtonLink from '@/src/uiComponents/buttonLink/buttonLink';

const StepsDesignGenerateSection: React.FC = () => {
    const stepNames = [
        'Загрузите фотографию комнаты',
        'Выберите новый стиль',
        'Добавьте предмет интерьера',
        'ИИ преобразует вашу комнату',
        'Сохраните себе результат',
        'Зарегистрируйтесь, чтобы сохранить историю генераций',
    ];
    return (
        <section className="section-steps">
            <Container className="section-steps__wrapper">
                <Typography variant="h1">Шаги для генерации дизайна</Typography>
                <Stack className="section-steps__container-cards" rowGap={{ sm: '54px', lg: '20px' }}>
                    <Grid className="section-steps__cards-wrapper" container rowGap={{ xs: '10px', md: '36px', lg: '20px' }} columns={24}>
                        {stepNames.map((stepName, stepIndex) => {
                            const imgSrc = `/img/mainPage/step${stepIndex + 1}.png`;
                            const altText = `Step ${stepIndex + 1}`;
                            return (
                                <Grid
                                    className="section-steps__card-wrapper"
                                    sm={10}
                                    smOffset={2}
                                    md={5}
                                    mdOffset={stepIndex % 3 === 0 ? 2 : 3}
                                    key={stepIndex}
                                >
                                    <Stack>
                                        <Image src={imgSrc} alt={altText} width={48} height={48} />
                                        <Typography variant="h2">{stepName}</Typography>
                                    </Stack>
                                </Grid>
                            );
                        })}
                    </Grid>
                    <Stack alignItems="center">
                        <ButtonLink buttonText="Попробовать" link="/editor" width="234px" />
                    </Stack>
                </Stack>
            </Container>
        </section>
    );
};

export default StepsDesignGenerateSection;
