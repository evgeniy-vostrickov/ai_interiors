import React, { useState } from 'react';
import { ReactDispatch } from '@/app/global';
import './sliderSizes.scss';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { defaultBrushSize, maxBrushSize } from '@/src/featureComponents/editor/const/defaultBrushSize';

type TSidebarSizes = {
    brushSize: number;
    setBrushSize: ReactDispatch<number>;
};

const SliderSizes: React.FC<TSidebarSizes> = ({ brushSize, setBrushSize }) => {
    const [sliderValue, setSliderValue] = useState(brushSize);
    const marks = [
        {
            value: defaultBrushSize,
            label: `${defaultBrushSize}px`,
        },
        {
            value: maxBrushSize,
            label: `${maxBrushSize}px`,
        },
    ];
    const onChangeSlider = (_: React.SyntheticEvent | Event, value: number | number[]) => {
        setBrushSize(value as number);
    };
    const onChangeTest = (_: React.SyntheticEvent | Event, value: number | number[]) => {
        setSliderValue(value as number);
    };
    return (
        <Box className="editor-slider__slider-sizes">
            <span className="editor-slider__slider-sizes-title">Размер</span>
            <Slider
                color="info"
                size="small"
                min={defaultBrushSize}
                defaultValue={defaultBrushSize}
                value={sliderValue}
                aria-label="Small"
                valueLabelDisplay="auto"
                marks={marks}
                onChangeCommitted={onChangeSlider}
                onChange={onChangeTest}
            />
        </Box>
    );
};

export default SliderSizes;
