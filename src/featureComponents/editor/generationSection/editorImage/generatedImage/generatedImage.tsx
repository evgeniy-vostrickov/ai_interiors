import React from 'react';
import { imageGenerateRequests } from '../../../urls/generateImage';
import Image from 'next/image';

type TGeneratedImage = {
    receivedImageID: string;
};

const GeneratedImage: React.FC<TGeneratedImage> = ({ receivedImageID }) => {
    const imageLoader = () => imageGenerateRequests.getGeneratedImage(receivedImageID);
    return <Image src="img.png" alt="Image" sizes="100%" loader={imageLoader} fill={true} priority={false} style={{ objectFit: 'contain' }} />;
};

export default GeneratedImage;
