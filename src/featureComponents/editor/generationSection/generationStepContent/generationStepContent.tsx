import React from 'react';
import { GenerationStepsAbbr } from '../../const/generationSteps';
import LoadingStep from './generationSteps/loadingStep/loadingStep';
import StyleStep from './generationSteps/styleStep/styleStep';
import ObjectStep from './generationSteps/objectStep/objectStep';
import ResultStep from './generationSteps/resultStep/resultStep';

type TGenerationStepContent = {
    step: GenerationStepsAbbr;
    uploadedImage: string | null;
    selectedStyleID: string | null;
    selectedInteriorObjectID: string | null;
    imageGeneratedError: string | null;
    onUploadedImageChange: (imageFile: File) => void;
    onIsFileUploadedErrorChange: (isError: boolean) => void;
    onSelectedStyleIDChange: (styleId: string) => void;
    onSelectedInteriorObjectIDChange: (objectId: string) => void;
    requestGenerateImage: () => void;
    onUploadedImageDelete: (event: React.MouseEvent<HTMLElement>) => void;
};

const GenerationStepContent: React.FC<TGenerationStepContent> = ({
    step,
    uploadedImage,
    selectedStyleID,
    selectedInteriorObjectID,
    imageGeneratedError,
    onUploadedImageChange,
    onIsFileUploadedErrorChange,
    onSelectedStyleIDChange,
    onSelectedInteriorObjectIDChange,
    requestGenerateImage,
    onUploadedImageDelete,
}) => {
    const generationStepContent = {
        [GenerationStepsAbbr.loading]: (
            <LoadingStep
                uploadedImage={uploadedImage}
                onUploadedImageChange={onUploadedImageChange}
                onIsFileUploadedErrorChange={onIsFileUploadedErrorChange}
            />
        ),
        [GenerationStepsAbbr.style]: (
            <StyleStep selectedStyleID={selectedStyleID} onSelectedStyleIDChange={onSelectedStyleIDChange} requestGenerateImage={requestGenerateImage} />
        ),
        [GenerationStepsAbbr.object]: (
            <ObjectStep
                selectedInteriorObjectID={selectedInteriorObjectID}
                onSelectedInteriorObjectIDChange={onSelectedInteriorObjectIDChange}
                requestGenerateImage={requestGenerateImage}
            />
        ),
        [GenerationStepsAbbr.result]: <ResultStep imageGeneratedError={imageGeneratedError} onUploadedImageDelete={onUploadedImageDelete} />,
    };
    return generationStepContent[step];
};

export default GenerationStepContent;
