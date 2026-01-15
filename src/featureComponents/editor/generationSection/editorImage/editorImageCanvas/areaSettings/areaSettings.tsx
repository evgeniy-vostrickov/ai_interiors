import React, { useState } from 'react';
import { ReactDispatch } from '@/app/global';
import './areaSettings.scss';
import Box from '@mui/material/Box';
import { AreaSettingsAbbr } from '@/src/featureComponents/editor/const/areaSettings';
import { ReactComponent as BrushIcon } from '@/public/img/editorPage/brush.svg';
import { ReactComponent as ResetIcon } from '@/public/img/editorPage/reset.svg';
import { ReactComponent as SizeIcon } from '@/public/img/editorPage/bounding.svg';
import SliderSizes from './sliderSizes/sliderSizes';
import SidebarMenu from '@/src/uiComponents/sidebarMenu/sidebarMenu';
import { TTabInfo } from '@/src/uiComponents/sidebarMenu/tSidebarMenu';
import { Typography } from '@mui/material';

type TAreaSettings = {
    isSelectionArea: boolean;
    brushSize: number;
    setBrushSize: ReactDispatch<number>;
    setIsSelectionArea: ReactDispatch<boolean>;
    setIsClearCanvasArea: ReactDispatch<boolean>;
};

const AreaSettings: React.FC<TAreaSettings> = ({
    isSelectionArea,
    brushSize,
    setBrushSize,
    setIsSelectionArea,
    setIsClearCanvasArea: setIsClearCanvasArea,
}) => {
    const [selectedSetting, setSelectedSetting] = useState<AreaSettingsAbbr | null>(null);
    const [isOpenSizeChanging, setIsOpenSizeChanging] = useState(false);
    const getAreaSettingsTabs = (): Array<TTabInfo<AreaSettingsAbbr>> => {
        return [
            {
                name: 'Выделить область',
                abbr: AreaSettingsAbbr.selection,
                isEnabled: true,
                iconComponent: <BrushIcon />,
                isPermanentState: isSelectionArea,
            },
            {
                name: 'Очистить область',
                abbr: AreaSettingsAbbr.clear,
                isEnabled: isSelectionArea,
                iconComponent: <ResetIcon />,
            },
            {
                name: 'Размер кисти',
                abbr: AreaSettingsAbbr.size,
                isEnabled: true,
                iconComponent: <SizeIcon />,
            },
        ];
    };

    const onChangeStep = (abbreviation: AreaSettingsAbbr) => {
        switch (abbreviation) {
            case AreaSettingsAbbr.selection:
                setIsSelectionArea((prevState) => !prevState);
                break;
            case AreaSettingsAbbr.size:
                setIsOpenSizeChanging((prevState) => !prevState);
                break;
            case AreaSettingsAbbr.clear:
                setIsClearCanvasArea(true);
                break;
        }
        setSelectedSetting(abbreviation);
    };

    const menuItemNode = (tab: TTabInfo<AreaSettingsAbbr>): React.ReactNode => {
        return (
            <Box className="area-settings__item">
                {tab.iconComponent}
                <Typography variant="h5" className="area-settings__item-title">
                    {tab.name}
                </Typography>
            </Box>
        );
    };

    return (
        <>
            <SidebarMenu<AreaSettingsAbbr>
                activeTab={selectedSetting}
                options={getAreaSettingsTabs}
                onChangeTab={onChangeStep}
                menuItemNode={menuItemNode}
                sidebarClassName="area-settings"
            />
            {isOpenSizeChanging && <SliderSizes brushSize={brushSize} setBrushSize={setBrushSize} />}
        </>
    );
};

export default AreaSettings;
