import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import EditorImage from '../editorImage/editorImage';
import GenerationStepContent from '../generationStepContent/generationStepContent';
import { GenerationStepsAbbr, GenerationStepsNum } from '../../const/generationSteps';
import { GenerateInteriorDto } from '@/src/dto/interior/generateInteriorDto';
import LoaderOnPage from '@/src/uiComponents/loaderOnPage/loaderOnPage';
import { imageGenerateRequests } from '../../urls/generateImage';
import { useSignalR } from '@/src/hooks/useSignalR';
import { GenerationStatusDto } from '@/src/dto/enums/generationStatusDto';
import { InteriorStatusDto } from '@/src/dto/interior/interiorStatusDto';
import { useFetch } from '@/src/hooks/useFetch';

type TGenerationMainWindow = {
    step: GenerationStepsAbbr;
    onAccessibleStepChange: (stepId: number) => void;
    onStepChange: (stepName: GenerationStepsAbbr) => void;
};

const GenerationMainWindow: React.FC<TGenerationMainWindow> = ({ step, onStepChange, onAccessibleStepChange }) => {
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [selectedStyleID, setSelectedStyleID] = useState<string | null>(null);
    const [selectedInteriorObjectID, setSelectedInteriorObjectID] = useState<string | null>(null);
    const [isFileUploadedError, setIsFileUploadedError] = useState(false);
    const [imageMask, setImageMask] = useState<File | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [sendingOnServer, setSendingOnServer] = useState(false);
    const [generatedInteriorsID, setGeneratedInteriorsID] = useState<string | null>(null);
    const [generatedImageID, setGeneratedImageID] = useState<string | null>(null);
    const [imageGeneratedError, setImageGeneratedError] = useState<string | null>(null);
    const fetchData = useFetch();

    const onImageGeneratedErrorChange = (errorText: string | null) => {
        setImageGeneratedError(errorText);
    };

    const onHandlerGeneratedImage = ({ interiorImageId: imageId, status }: InteriorStatusDto) => {
        onImageGeneratedErrorChange(null);
        setGeneratedImageID(null);
        switch (status) {
            case GenerationStatusDto.Finished:
                setGeneratedImageID(imageId!);
                break;
            case GenerationStatusDto.Canceled:
            case GenerationStatusDto.Error:
                onImageGeneratedErrorChange('В процессе генерации произошла ошибка. Пожалуйста, попробуйте ещё раз');
                break;
        }
    };

    const { signalrConnectionRef } = useSignalR<InteriorStatusDto>(imageGenerateRequests.generateImageSignalr, 'ReceiveStatus', onHandlerGeneratedImage);

    const onUploadedImageDelete = (event: React.MouseEvent<HTMLElement>) => {
        setUploadedImage(null);
        onAccessibleStepChange(GenerationStepsNum.loading);
        onStepChange(GenerationStepsAbbr.loading);
        setSelectedStyleID(null);
        setSelectedInteriorObjectID(null);
    };

    const onUploadedImageChange = (file: File) => {
        setImageFile(file);
        setUploadedImage(URL.createObjectURL(file));
        onAccessibleStepChange(GenerationStepsNum.style);
    };

    const onIsFileUploadedErrorChange = (isError: boolean) => {
        setIsFileUploadedError(isError);
    };

    const onSelectedStyleIDChange = (styleId: string) => {
        setSelectedStyleID(styleId);
        onAccessibleStepChange(GenerationStepsNum.object);
    };

    const onSelectedInteriorObjectIDChange = (objectId: string) => {
        setSelectedInteriorObjectID(objectId);
    };

    const onImageMaskChange = (image: File) => {
        setImageMask(image);
    };

    const requestGenerateImage = async () => {
        setSendingOnServer(true);
        try {
            const formData = new FormData();
            formData.append('file', imageFile!);
            let response = await fetchData(imageGenerateRequests.sendImage, 'POST', {}, formData);

            const imageId: string = await response.json();

            const interiorsGenerationObject: GenerateInteriorDto = {
                styleId: selectedStyleID!,
                imageId: imageId,
            };

            if (selectedInteriorObjectID && imageMask) {
                formData.set('file', imageMask!);
                response = await fetchData(imageGenerateRequests.sendMask, 'POST', {}, formData);

                const maskId: string = await response.json();
                interiorsGenerationObject.objectId = selectedInteriorObjectID;
                interiorsGenerationObject.maskId = maskId;
            }

            response = await fetchData(
                imageGenerateRequests.generateInteriors,
                'POST',
                {
                    'Content-type': 'application/json',
                },
                JSON.stringify(interiorsGenerationObject),
            );

            const newGenerateInteriorsId: string = await response.json();
            setGeneratedInteriorsID(newGenerateInteriorsId);
            signalrConnectionRef.current!.invoke('JoinGroupAsync', newGenerateInteriorsId);
        } catch (error) {
            onImageGeneratedErrorChange('Сервер временно недоступен, пожалуйста, попробуйте позже');
        }
    };

    useEffect(() => {
        if (imageGeneratedError || generatedImageID) {
            signalrConnectionRef.current?.invoke('LeaveGroupAsync', generatedInteriorsID);
            onAccessibleStepChange(GenerationStepsNum.result);
            onStepChange(GenerationStepsAbbr.result);
            setSendingOnServer(false);
        }
    }, [imageGeneratedError, generatedImageID]);

    return (
        <>
            <div className="editor-page__main-window">
                <EditorImage
                    step={step}
                    uploadedImage={uploadedImage}
                    onUploadedImageDelete={onUploadedImageDelete}
                    isObjectSelected={!!selectedInteriorObjectID}
                    onImageMaskChange={onImageMaskChange}
                    isFileUploadedError={isFileUploadedError}
                    generatedImageID={generatedImageID}
                />
                <Box className="editor-page__image-generation-information">
                    <GenerationStepContent
                        step={step}
                        uploadedImage={uploadedImage}
                        selectedStyleID={selectedStyleID}
                        selectedInteriorObjectID={selectedInteriorObjectID}
                        imageGeneratedError={imageGeneratedError}
                        onUploadedImageChange={onUploadedImageChange}
                        onIsFileUploadedErrorChange={onIsFileUploadedErrorChange}
                        onSelectedStyleIDChange={onSelectedStyleIDChange}
                        onSelectedInteriorObjectIDChange={onSelectedInteriorObjectIDChange}
                        requestGenerateImage={requestGenerateImage}
                        onUploadedImageDelete={onUploadedImageDelete}
                    />
                </Box>
            </div>
            {sendingOnServer && <LoaderOnPage />}
        </>
    );
};

export default GenerationMainWindow;
