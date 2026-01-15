import React, { useState, useEffect, useRef, useCallback, forwardRef, useImperativeHandle } from 'react';
import './editorImageCanvas.scss';
import AreaSettings from './areaSettings/areaSettings';
import { getPointsArrayIntoCircle } from '../../../helpers/getPointsArrayInCircle';
import { defaultBrushSize } from '../../../const/defaultBrushSize';
import { TImageElement } from '../tImageElement';
import { canvasToFile } from '../../../helpers/canvasToFile';
import { TExternalFunctionsImageCanvas } from './tEditorImageCanvas';

type TEditorImageCanvas = {
    imageElement: TImageElement;
    isObjectSelected: boolean;
    onCreatingNewMask: () => void;
};

const EditorImageCanvas: React.ForwardRefExoticComponent<React.PropsWithoutRef<TEditorImageCanvas> & React.RefAttributes<TExternalFunctionsImageCanvas>> =
    forwardRef(({ imageElement, isObjectSelected, onCreatingNewMask }, ref) => {
        const [brushSize, setBrushSize] = useState(defaultBrushSize);
        const brushSizeRef = useRef(defaultBrushSize);
        const [isSelectionArea, setIsSelectionArea] = useState(false);
        const [isClearCanvasArea, setIsClearCanvasArea] = useState(false);
        const [isDrawing, setIsDrawing] = useState(false);
        const imageCanvasRef = useRef<HTMLCanvasElement>(null);
        const imageMaskCanvasRef = useRef<HTMLCanvasElement>(null);
        const imageSavedMaskRef = useRef<HTMLCanvasElement>(null);
        const imageContextRef = useRef<CanvasRenderingContext2D | null>(null);
        const imageMaskContextRef = useRef<CanvasRenderingContext2D | null>(null);
        const opacityPointsInCircleRef = useRef<Array<number> | null>(null);
        const opacityImageData = useRef<ImageData | null>(null);
        const initialImageData = useRef<ImageData | null>(null);

        useImperativeHandle(ref, () => ({
            getMask: async () => {
                const imageSavedMaskContext = imageSavedMaskRef.current!.getContext('2d');
                imageSavedMaskContext!.drawImage(
                    imageMaskCanvasRef.current!,
                    0,
                    0,
                    imageMaskCanvasRef.current!.width,
                    imageMaskCanvasRef.current!.height,
                    0,
                    0,
                    imageElement.naturalWidth,
                    imageElement.naturalHeight,
                );
                return await canvasToFile(imageSavedMaskRef.current!, 'mask.jpg');
            },
        }));

        const drawCircleWithOpacity = (context: CanvasRenderingContext2D, x: number, y: number) => {
            const radius = brushSizeRef.current;
            const imageData = context.getImageData(x - radius, y - radius, radius * 2, radius * 2);
            for (const point of opacityPointsInCircleRef.current!) {
                imageData.data[point] = 255;
            }
            context.putImageData(imageData, x - radius, y - radius);
        };

        const handlerDrawingEvent = useCallback((event: MouseEvent) => {
            if (imageCanvasRef.current && imageContextRef.current && imageMaskContextRef.current) {
                const { left: offsetLeft, top: offsetTop } = imageCanvasRef.current.getBoundingClientRect();
                const currentX = event.pageX - offsetLeft;
                const currentY = event.pageY - offsetTop;
                imageMaskContextRef.current.fillStyle = 'white';
                imageMaskContextRef.current.beginPath();
                imageMaskContextRef.current.arc(currentX, currentY, brushSizeRef.current + 1, 0, Math.PI * 2, false);
                imageMaskContextRef.current.closePath();
                imageMaskContextRef.current.fill();
                drawCircleWithOpacity(imageContextRef.current, currentX, currentY);
            }
        }, []);

        const handlerDrawingStartEvent = useCallback((event: MouseEvent) => {
            preparingCanvasesForSelection();
            setIsDrawing(true);
            handlerDrawingEvent(event);
        }, []);

        const handlerDrawingEndEvent = useCallback((_: MouseEvent) => {
            setIsDrawing(false);
            onCreatingNewMask();
        }, []);

        const enableMouseEvents = () => {
            imageCanvasRef.current?.addEventListener('mousedown', handlerDrawingStartEvent);
        };

        const unenableMouseEvents = () => {
            if (isSelectionArea === false) {
                imageCanvasRef.current?.removeEventListener('mousedown', handlerDrawingStartEvent);
            }
            imageCanvasRef.current?.removeEventListener('mousemove', handlerDrawingEvent);
            document.querySelector('body')!.removeEventListener('mouseup', handlerDrawingEndEvent);
        };

        const initImageMaskCanvas = () => {
            if (imageMaskContextRef.current) {
                imageMaskContextRef.current.fillStyle = 'black';
                imageMaskContextRef.current.fillRect(0, 0, imageElement.changedWidth, imageElement.changedHeight);
            }
        };

        const initImageCanvas = (imageData: ImageData) => {
            if (imageContextRef.current) {
                imageContextRef.current.putImageData(imageData, 0, 0);
            }
        };

        const preparingCanvasesForSelection = () => {
            if (opacityImageData.current) {
                initImageCanvas(opacityImageData.current);
                initImageMaskCanvas();
            }
        };

        useEffect(() => {
            if (imageCanvasRef.current && imageMaskCanvasRef.current) {
                imageContextRef.current = imageCanvasRef.current.getContext('2d', { willReadFrequently: true });
                imageMaskContextRef.current = imageMaskCanvasRef.current.getContext('2d');
                if (imageContextRef.current) {
                    imageContextRef.current.drawImage(imageElement.img!, 0, 0, imageElement.changedWidth, imageElement.changedHeight);
                    const imageData = imageContextRef.current.getImageData(0, 0, imageElement.changedWidth, imageElement.changedHeight);
                    initialImageData.current = imageData;

                    const newImageData = imageContextRef.current.createImageData(imageData);
                    for (let i = 0; i < imageData.data.length; i++) {
                        newImageData.data[i] = imageData.data[i];
                        if ((i + 1) % 4 === 0) newImageData.data[i] = 120;
                    }
                    opacityImageData.current = newImageData;
                }
            }
            return () => {
                unenableMouseEvents();
            };
        }, []);

        useEffect(() => {
            if (isClearCanvasArea && opacityImageData) {
                preparingCanvasesForSelection();
                setIsClearCanvasArea(false);
            }
        }, [isClearCanvasArea]);

        useEffect(() => {
            if (isDrawing) {
                imageCanvasRef.current?.addEventListener('mousemove', handlerDrawingEvent);
                document.querySelector('body')!.addEventListener('mouseup', handlerDrawingEndEvent);
            } else {
                unenableMouseEvents();
            }
        }, [isDrawing]);

        useEffect(() => {
            if (initialImageData.current) {
                if (isSelectionArea) {
                    preparingCanvasesForSelection();
                    enableMouseEvents();
                } else {
                    initImageCanvas(initialImageData.current);
                    unenableMouseEvents();
                }
            }
        }, [isSelectionArea]);

        useEffect(() => {
            if (imageContextRef.current) {
                const points = getPointsArrayIntoCircle(imageContextRef.current, imageElement.changedWidth / 2, imageElement.changedHeight / 2, brushSize);
                opacityPointsInCircleRef.current = points;
            }
            brushSizeRef.current = brushSize;
        }, [brushSize]);

        return (
            <>
                {isObjectSelected && (
                    <AreaSettings
                        brushSize={brushSize}
                        isSelectionArea={isSelectionArea}
                        setBrushSize={setBrushSize}
                        setIsSelectionArea={setIsSelectionArea}
                        setIsClearCanvasArea={setIsClearCanvasArea}
                    />
                )}

                <canvas width={imageElement.changedWidth} height={imageElement.changedHeight} ref={imageCanvasRef}></canvas>
                <canvas className="canvas-image-mask" width={imageElement.changedWidth} height={imageElement.changedHeight} ref={imageMaskCanvasRef}></canvas>
                <canvas className="canvas-image-mask" width={imageElement.naturalWidth} height={imageElement.naturalHeight} ref={imageSavedMaskRef}></canvas>
            </>
        );
    });

export default EditorImageCanvas;
