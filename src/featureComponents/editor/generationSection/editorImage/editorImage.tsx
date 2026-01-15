import React, { useState, useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import EditorImageCanvas from './editorImageCanvas/editorImageCanvas';
import { GenerationStepsAbbr } from '../../const/generationSteps';
import { TImageElement } from './tImageElement';
import { TExternalFunctionsImageCanvas } from './editorImageCanvas/tEditorImageCanvas';
import { Typography } from '@mui/material';
import { ReactComponent as Basket } from '@/public/img/editorPage/basket.svg';
import { ReactComponent as Download } from '@/public/img/editorPage/download.svg';
import FullImage from '@/src/uiComponents/fullImage/fullImage';
import GeneratedImage from './generatedImage/generatedImage';
import { imageGenerateRequests } from '../../urls/generateImage';
import ImageControl from '../../../../uiComponents/imageControl/imageControl';

type TEditorImage = {
    step: GenerationStepsAbbr;
    uploadedImage: string | null;
    onUploadedImageDelete: (event: React.MouseEvent<HTMLElement>) => void;
    isObjectSelected: boolean;
    onImageMaskChange: (image: File) => void;
    isFileUploadedError: boolean;
    generatedImageID: string | null;
};

const EditorImage: React.FC<TEditorImage> = ({
    uploadedImage,
    onUploadedImageDelete,
    step,
    isObjectSelected,
    onImageMaskChange,
    isFileUploadedError,
    generatedImageID,
}) => {
    const [imageElement, setImageElement] = useState<TImageElement>({
        img: null,
        aspectRatio: 0.8,
        naturalWidth: 500,
        naturalHeight: 400,
        changedHeight: 200,
        changedWidth: 250,
    });
    const canvasParentRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<TExternalFunctionsImageCanvas>(null);
    const [isSelectedArea, setIsSelectedArea] = useState(false);
    const linkForDownload = useRef<HTMLAnchorElement>(null);

    const onCreatingNewMask = () => {
        setIsSelectedArea(true);
    };

    useEffect(() => {
        const getMaskFile = async () => {
            if (isSelectedArea) {
                const file = await canvasRef.current?.getMask();
                if (file) onImageMaskChange(file);
                setIsSelectedArea(false);
            }
        };
        getMaskFile();
    }, [isSelectedArea]);

    useEffect(() => {
        if (uploadedImage) {
            const img = new Image();
            img.src = uploadedImage;
            img.onload = () => {
                const { height: parentHeight, width: parentWeight } = canvasParentRef.current!.getBoundingClientRect();
                const aspectRatio = Math.round((img.width / img.height) * 100) / 100;
                const changedImageHeight = parentHeight;
                const changedImageWidth = Math.round(changedImageHeight * aspectRatio);
                setImageElement({
                    img,
                    aspectRatio,
                    changedHeight: changedImageHeight,
                    changedWidth: changedImageWidth,
                    naturalHeight: img.height,
                    naturalWidth: img.width,
                });
            };
        }
    }, [uploadedImage]);

    const onGeneratedImageDownload = (generatedImageID: string) => {
        if (linkForDownload.current) {
            linkForDownload.current.href = imageGenerateRequests.getGeneratedImage(generatedImageID);
            linkForDownload.current.click();
        }
    };

    const renderSwitch = (step: GenerationStepsAbbr) => {
        switch (step) {
            case GenerationStepsAbbr.object:
                return (
                    <EditorImageCanvas imageElement={imageElement} isObjectSelected={isObjectSelected} onCreatingNewMask={onCreatingNewMask} ref={canvasRef} />
                );
            case GenerationStepsAbbr.loading:
                if (isFileUploadedError) {
                    return (
                        <Typography className="editor-page__error-message">
                            Загруженное изображение не соответствует требованиям. <br /> Изображение должно быть в формате .png или .jpeg,
                            <br /> с разрешением не менее 512х512 пкс и размером не более 10 Мбайт
                        </Typography>
                    );
                } else if (uploadedImage) {
                    const toolbar = [[{ icon: <Basket />, onClickEventHandler: onUploadedImageDelete, isVisible: true }]];
                    return (
                        <ImageControl wrapperWidth={imageElement.changedWidth} wrapperHeight={imageElement.changedHeight} toolbar={toolbar}>
                            <FullImage imageSrc={uploadedImage} />
                        </ImageControl>
                    );
                }
                return <FullImage />;
            case GenerationStepsAbbr.result:
                if (generatedImageID) {
                    const toolbar = [
                        [
                            {
                                icon: <Download />,
                                onClickEventHandler: (event: React.MouseEvent<HTMLElement>) => {
                                    onGeneratedImageDownload(generatedImageID);
                                },
                                isVisible: true,
                            },
                        ],
                    ];
                    return (
                        <ImageControl wrapperWidth={imageElement.changedWidth} wrapperHeight={imageElement.changedHeight} toolbar={toolbar}>
                            <GeneratedImage receivedImageID={generatedImageID} />
                        </ImageControl>
                    );
                }
            /* falls through */
            default:
                return <FullImage imageSrc={uploadedImage!} />;
        }
    };

    return (
        <>
            <div className="editor-page__image-generation">
                <Box ref={canvasParentRef} className="editor-page__image-generation-wrapper">
                    {renderSwitch(step)}
                </Box>
            </div>
            <a ref={linkForDownload}></a>
        </>
    );
};

export default EditorImage;
