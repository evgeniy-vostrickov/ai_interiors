import React from 'react';
import Image from 'next/image';

type TFullImage = {
    imageSrc?: string;
    objectFit?: 'contain' | 'cover';
};

const FullImage: React.FC<TFullImage> = ({ imageSrc = '/img/editorPage/skeleton.jpg', objectFit = 'contain' }) => {
    return <Image src={imageSrc} alt="Image" priority={false} fill={true} style={{ objectFit }} />;
};

export default FullImage;
