import React from 'react';
import './feedbackSection.scss';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import FeedbackForm from '@/src/featureComponents/mainPage/feedbackForm/feedbackForm';

const FeedbackSection: React.FC = () => {
    return (
        <section className="section-feedback">
            <Container className="section-feedback__wrapper">
                <Typography className="section-feedback__title" variant="h1">
                    Предложить сотрудничество
                </Typography>
                <Typography className="section-feedback__subtitle" variant="h3">
                    Мы можем интегрировать это решение в ваши бизнес-процессы или разработать продукт под вашу задачу.
                    <br /> Оставьте ваши контакты, и наш менеджер свяжется с вами в течение рабочего дня
                </Typography>
                <FeedbackForm />
            </Container>
        </section>
    );
};

export default FeedbackSection;
