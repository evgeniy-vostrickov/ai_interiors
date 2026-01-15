import React, { useEffect, useState } from 'react';
import './watchImage.scss';
import { useFetch } from '@/src/hooks/useFetch';
import { Box, Stack, Typography } from '@mui/material';
import { InteriorInfoDto } from '@/src/dto/interior/interiorInfoDto';
import { imageGenerateRequests } from '../../editor/urls/generateImage';
import { trimLine } from '@/src/helpers/concatString';
import LoaderOnPage from '@/src/uiComponents/loaderOnPage/loaderOnPage';
import ImageCard from '../imageCard/imageCard';

type TWatchImage = {
    interiorId: string;
    downloadImage: (id: string) => void;
    deleteImage: (interiorId: string) => void;
};

const WatchImage: React.FC<TWatchImage> = ({ interiorId, downloadImage, deleteImage }) => {
    const [imageInfo, setImageInfo] = useState<InteriorInfoDto | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const fetchData = useFetch();

    useEffect(() => {
        const getMyImageInfo = async () => {
            setIsLoading(true);
            try {
                const response = await fetchData(imageGenerateRequests.getImageInfo(interiorId), 'GET', {});
                const arrivedImageInfo: InteriorInfoDto = await response.json();
                arrivedImageInfo.dateCreated = new Date(arrivedImageInfo.dateCreated);
                setImageInfo(arrivedImageInfo);
            } catch (error) {
                console.log('Error connection with server');
            }
            setIsLoading(false);
        };
        getMyImageInfo();
    }, []);

    if (isLoading) {
        return (
            <Box className="watch-image__loader">
                <LoaderOnPage />
            </Box>
        );
    } else if (!imageInfo) {
        return (
            <Box className="watch-image__loader">
                <Typography variant="h4">Сервер временно недоступен!</Typography>
            </Box>
        );
    }

    return (
        <Box className="watch-image">
            <Box className="watch-image__image-wrapper">
                <ImageCard
                    image={{ interiorId: interiorId, imageId: imageInfo!.imageId || '' }}
                    imageClassName="watch-image__image"
                    downloadImage={downloadImage}
                    deleteImage={deleteImage}
                />
            </Box>
            <Stack className="watch-image__image-info" direction="row" justifyContent="space-between">
                <Stack gap="10px">
                    <Typography variant="h4">
                        <span className="watch-image__text-black">Стиль:</span> {imageInfo.style}
                    </Typography>
                    <Typography variant="h4">
                        <span className="watch-image__text-black">Объект:</span> {imageInfo.interiorObject || '-'}
                    </Typography>
                </Stack>
                <Box>
                    <Typography variant="h4">{trimLine(imageInfo.name, 20, '...')}</Typography>
                </Box>
                <Box>
                    <Typography variant="h4">
                        {imageInfo.dateCreated.getDate()}/{imageInfo.dateCreated.getMonth()}/{imageInfo.dateCreated.getFullYear()}
                    </Typography>
                </Box>
            </Stack>
        </Box>
    );
};

export default WatchImage;
