import React from 'react';
import Image from 'next/image';
import Typography from '@mui/material/Typography';
import { generateNumbersSequence } from '@/src/helpers/generateNumbersSequence';
import './workExamplesSection.scss';
import CustomMuiContainer from '@/src/uiComponents/customMuiContainer/customMuiContainer';
import { Box } from '@mui/material';

const WorkExamplesSection: React.FC = () => {
    const examplesArray = generateNumbersSequence(4);
    return (
        <section className="section-work-examples">
            <Box className="section-work-examples__wrapper">
                <CustomMuiContainer>
                    <Typography variant="h1">Примеры работ AI Interiors</Typography>
                    <Typography variant="h2">Ваш дизайн может быть обновлен в таких же стилях</Typography>
                </CustomMuiContainer>
                <div className="section-work-examples__slider">
                    {examplesArray.map((exampleNumber) => {
                        const exampleSrc = `/img/mainPage/example${exampleNumber + 1}.png`;
                        const altText = `Example ${exampleNumber + 1}`;
                        return <Image key={exampleNumber} src={exampleSrc} alt={altText} width={390} height={320} />;
                    })}
                </div>
            </Box>
        </section>
    );
};

export default WorkExamplesSection;
