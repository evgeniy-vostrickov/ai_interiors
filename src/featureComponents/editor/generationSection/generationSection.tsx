'use client';
import React, { useState } from 'react';
import './generationSection.scss';
import Box from '@mui/material/Box';
import EditorSidebar from '@/src/featureComponents/editor/editorSidebar/editorSidebar';
import { GenerationStepsAbbr } from '../const/generationSteps';
import GenerationMainWindow from './generationMainWindow/generationMainWindow';

const GenerationSection = () => {
    const [step, setStep] = useState<GenerationStepsAbbr>(GenerationStepsAbbr.loading);
    const [accessibleStep, setAccessibleStep] = useState<number>(1);

    const onAccessibleStepChange = (stepId: number) => {
        setAccessibleStep(stepId);
    };

    const onStepChange = (stepName: GenerationStepsAbbr) => {
        setStep(stepName);
    };

    return (
        <Box className="editor-page__section-generation">
            <EditorSidebar step={step} onStepChange={onStepChange} accessibleStep={accessibleStep} />
            <GenerationMainWindow step={step} onStepChange={onStepChange} onAccessibleStepChange={onAccessibleStepChange} />
        </Box>
    );
};

export default GenerationSection;
