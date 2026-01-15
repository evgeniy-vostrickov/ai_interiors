import React from 'react';
import './page.scss';
import PreviewSection from '@/src/featureComponents/mainPage/previewSection/previewSection';
import WorkExamplesSection from '@/src/featureComponents/mainPage/workExamplesSection/workExamplesSection';
import StepsDesignGenerateSection from '@/src/featureComponents/mainPage/stepsSection/stepsDesignGenerateSection';
import FeedbackSection from '@/src/featureComponents/mainPage/feedbackSection/feedbackSection';
import BottomNavigationBar from '@/src/featureComponents/mainPage/bottomNavigationBar/bottomNavigationBar';

export default function Home() {
    return (
        <>
            <PreviewSection />
            <WorkExamplesSection />
            <StepsDesignGenerateSection />
            <FeedbackSection />
            <BottomNavigationBar />
        </>
    );
}
