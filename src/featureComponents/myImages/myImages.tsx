'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useFetch } from '@/src/hooks/useFetch';
import './myImages.scss';
import Grid from '@mui/material/Unstable_Grid2';
import { UserInteriorListDto } from '@/src/dto/interior/userInteriorListDto';
import { UserInteriorDto } from '@/src/dto/interior/userInteriorDto';
import { imageGenerateRequests } from '../editor/urls/generateImage';
import { Box, Typography } from '@mui/material';
import { trimLine } from '@/src/helpers/concatString';
import ImageCard from './imageCard/imageCard';
import BasicModalWindow from '@/src/uiComponents/basicModalWindow/basicModalWindow';
import ConfirmWindow from '@/src/uiComponents/confirmWindow/confirmWindow';
import WatchImage from './watchImage/watchImage';
import LoaderOnPage from '@/src/uiComponents/loaderOnPage/loaderOnPage';

const MyImages: React.FC = () => {
    const [listMyImages, setListMyImages] = useState<UserInteriorDto[]>([]);
    const [activeInteriorId, setActiveInteriorId] = useState<string | null>(null);
    const [isOpenConfirmDeletion, setIsOpenConfirmDeletion] = useState(false);
    const [isOpenImageInfo, setIsOpenImageInfo] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const linkForDownload = useRef<HTMLAnchorElement>(null);
    const fetchData = useFetch();

    const handleConfirmDeletionOpen = (interiorId: string) => {
        setActiveInteriorId(interiorId);
        setIsOpenConfirmDeletion(true);
    };
    const handleConfirmDeletionClose = () => {
        setIsOpenConfirmDeletion(false);
    };

    const deleteImage = async () => {
        try {
            const response = await fetchData(imageGenerateRequests.getGeneratedImage(activeInteriorId!), 'DELETE', {});
            if (response.ok) {
                setListMyImages((listImages) => listImages.filter(({ interiorId }) => interiorId !== activeInteriorId));
            } else {
                console.log('Error in the response from the server');
            }
        } catch (error) {
            console.log('Error connection with server');
        }
        handleConfirmDeletionClose();
        handleImageInfoClose();
    };
    const downloadImage = (id: string) => {
        if (linkForDownload.current) {
            linkForDownload.current.href = imageGenerateRequests.getGeneratedImage(id);
            linkForDownload.current.click();
        }
    };

    const handleImageInfoOpen = (interiorId: string) => {
        setActiveInteriorId(interiorId);
        setIsOpenImageInfo(true);
    };
    const handleImageInfoClose = () => {
        setIsOpenImageInfo(false);
    };

    useEffect(() => {
        const getListMyImages = async () => {
            setIsLoading(true);
            try {
                const response = await fetchData(imageGenerateRequests.getListMyImages, 'GET', {});
                const responseBody: UserInteriorListDto = await response.json();
                setListMyImages(responseBody.interiors);
            } catch (error) {
                console.log('Error connection with server');
            }
            setIsLoading(false);
        };
        getListMyImages();
    }, []);

    if (isLoading) {
        return <LoaderOnPage />;
    }

    return (
        <>
            {listMyImages.length ? (
                <Grid container columns={24} className="list-images">
                    <Grid xs={24} md={20} mdOffset={2}>
                        <Grid container columns={{ xs: 24, md: 20 }} spacing={2.5}>
                            {listMyImages.map((image) => {
                                const { interiorId } = image;
                                return (
                                    <Grid key={interiorId} xs={12} sm={8} md={5} lg={4}>
                                        <Box className="list-images__image-wrapper">
                                            <Box onClick={() => handleImageInfoOpen(interiorId)}>
                                                <ImageCard
                                                    image={image}
                                                    imageClassName="list-images__image"
                                                    imageWidth={183}
                                                    imageHeight={116}
                                                    downloadImage={downloadImage}
                                                    deleteImage={handleConfirmDeletionOpen}
                                                />
                                            </Box>
                                            <Typography variant="body2" className="list-images__image-caption">
                                                {trimLine(image.name, 20, '...')}
                                            </Typography>
                                        </Box>
                                    </Grid>
                                );
                            })}
                        </Grid>
                    </Grid>
                </Grid>
            ) : (
                <Box className="list-images__empty-list">
                    <Typography variant="h3">У вас пока нет ни одного изображения</Typography>
                </Box>
            )}
            <BasicModalWindow
                isOpen={isOpenImageInfo}
                handleClose={handleImageInfoClose}
                crossColor="black"
                modalWindowClassName="watch-image-window-container"
            >
                <WatchImage interiorId={activeInteriorId!} downloadImage={downloadImage} deleteImage={handleConfirmDeletionOpen} />
            </BasicModalWindow>
            <ConfirmWindow
                isOpen={isOpenConfirmDeletion}
                confirmText="Вы действительно хотите удалить изображение?"
                handleClose={handleConfirmDeletionClose}
                confirmAction={deleteImage}
                confirmNameButton="Удалить"
            />
            <a ref={linkForDownload}></a>
        </>
    );
};

export default MyImages;
