import React from 'react';
import Typography from '@mui/material/Typography';

type TQueryResult = {
    isResponseOK: boolean | null;
};

const QueryResult: React.FC<TQueryResult> = ({ isResponseOK }) => {
    return (
        <Typography className="feedback-form__response" variant="h3">
            {isResponseOK ? (
                <span>Ваш запрос отправлен. Менеджер свяжется с вами в течение дня</span>
            ) : (
                <span>
                    К сожалению, Ваш запрос не был отправлен. Пожалуйста, попробуйте позже или отправьте свой запрос на почту{' '}
                    <span className="text-underline">
                        <a href="mailto:sales@singularis-lab.com">sales@singularis-lab.com</a>
                    </span>
                </span>
            )}
        </Typography>
    );
};

export default QueryResult;
