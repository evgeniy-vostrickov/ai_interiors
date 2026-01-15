import React, { SyntheticEvent, useState } from 'react';
import './imageCard.scss';
import ImageControl from '@/src/uiComponents/imageControl/imageControl';
import Image from 'next/image';
import { imageGenerateRequests } from '../../editor/urls/generateImage';
import { ReactComponent as Kebab } from '@/public/img/imagesPage/kebab.svg';
import { ReactComponent as Download } from '@/public/img/editorPage/download.svg';
import { ReactComponent as Basket } from '@/public/img/editorPage/basket.svg';

const IMAGE_CONTAINER_WIDTH = 813;
const IMAGE_CONTAINER_HEIGHT = 466;

type TImageCard = {
    image: { imageId: string; interiorId: string };
    imageWidth?: string | number;
    imageHeight?: string | number;
    imageClassName?: string;
    downloadImage: (id: string) => void;
    deleteImage: (interiorId: string) => void;
};

const ImageCard: React.FC<TImageCard> = ({ image, imageWidth, imageHeight, imageClassName, deleteImage, downloadImage }) => {
    const [isClickKebab, setIsClickKebab] = useState(false);
    const [calculatedImageHeight, setCalculatedImageHeight] = useState<string | number>('100%');
    const [calculatedImageWidth, setCalculatedImageWidth] = useState<string | number>('100%');
    const { imageId, interiorId } = image;
    const imageLoader = (id: string) => imageGenerateRequests.getGeneratedImage(id);

    const imageToolbar = [
        [
            {
                icon: <Kebab />,
                onClickEventHandler: (event: React.MouseEvent<HTMLElement>) => {
                    event.stopPropagation();
                    setIsClickKebab((prevState) => !prevState);
                },
                isVisible: true,
            },
        ],
        [
            {
                icon: <Download height="20" width="20" viewBox="0 0 24 24" />,
                onClickEventHandler: (event: React.MouseEvent<HTMLElement>) => {
                    event.stopPropagation();
                    downloadImage(imageId);
                    setIsClickKebab(false);
                },
                isVisible: isClickKebab,
            },
            {
                icon: <Basket height="20" width="20" viewBox="0 0 24 24" />,
                onClickEventHandler: (event: React.MouseEvent<HTMLElement>) => {
                    event.stopPropagation();
                    deleteImage(interiorId);
                    setIsClickKebab(false);
                },
                isVisible: isClickKebab,
            },
        ],
    ];

    const handleImageLoad = (event: SyntheticEvent<HTMLImageElement, Event>) => {
        const { naturalWidth, naturalHeight } = event.target as HTMLImageElement;
        if (imageWidth && imageHeight) {
            setCalculatedImageHeight(imageHeight);
            setCalculatedImageWidth(imageWidth);
        } else {
            if (naturalWidth / naturalHeight > IMAGE_CONTAINER_WIDTH / IMAGE_CONTAINER_HEIGHT) {
                setCalculatedImageHeight('fit-content');
                setCalculatedImageWidth(IMAGE_CONTAINER_WIDTH);
            } else {
                setCalculatedImageHeight(IMAGE_CONTAINER_HEIGHT);
                setCalculatedImageWidth('fit-content');
            }
        }
    };

    return (
        <>
            <ImageControl wrapperWidth={calculatedImageWidth} wrapperHeight={calculatedImageHeight} toolbar={imageToolbar}>
                <Image
                    className={imageClassName}
                    loader={() => imageLoader(imageId)}
                    fill={true}
                    src={'/img/editorPage/skeleton.jpg'}
                    priority={false}
                    alt="Image"
                    onLoad={handleImageLoad}
                />
            </ImageControl>
        </>
    );
};

export default ImageCard;
