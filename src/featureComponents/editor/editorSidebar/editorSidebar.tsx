import React from 'react';
import './editorSidebar.scss';
import { GenerationStepsAbbr, GenerationStepsNum } from '@/src/featureComponents/editor/const/generationSteps';
import { ReactComponent as LoadingIcon } from '@/public/img/editorPage/loading.svg';
import { ReactComponent as StyleIcon } from '@/public/img/editorPage/style.svg';
import { ReactComponent as ObjectIcon } from '@/public/img/editorPage/object.svg';
import { ReactComponent as ResultIcon } from '@/public/img/editorPage/result.svg';
import { TTabInfo } from '@/src/uiComponents/sidebarMenu/tSidebarMenu';
import { Box, Typography } from '@mui/material';
import SidebarMenu from '@/src/uiComponents/sidebarMenu/sidebarMenu';

type TEditorSidebar = {
    step: GenerationStepsAbbr;
    onStepChange: (stepName: GenerationStepsAbbr) => void;
    accessibleStep: number;
};

const EditorSidebar: React.FC<TEditorSidebar> = ({ step, onStepChange, accessibleStep }) => {
    const generationNavbarTabs = (): Array<TTabInfo<GenerationStepsAbbr>> => {
        return [
            {
                name: 'Загрузка',
                abbr: GenerationStepsAbbr.loading,
                isEnabled: true,
                iconComponent: <LoadingIcon />,
            },
            {
                name: 'Стиль',
                abbr: GenerationStepsAbbr.style,
                isEnabled: accessibleStep >= GenerationStepsNum.style,
                iconComponent: <StyleIcon />,
            },
            {
                name: 'Объект',
                abbr: GenerationStepsAbbr.object,
                isEnabled: accessibleStep >= GenerationStepsNum.object,
                iconComponent: <ObjectIcon />,
            },
            {
                name: 'Результат',
                abbr: GenerationStepsAbbr.result,
                isEnabled: accessibleStep >= GenerationStepsNum.result,
                iconComponent: <ResultIcon />,
            },
        ];
    };

    const onChangeStep = (abbreviation: GenerationStepsAbbr) => {
        onStepChange(abbreviation);
    };

    const menuItemNode = (tab: TTabInfo<GenerationStepsAbbr>): React.ReactNode => {
        return (
            <Box className="editor-slider__item">
                {tab.iconComponent}
                <Typography variant="h5" className="editor-slider__item-title">
                    {tab.name}
                </Typography>
            </Box>
        );
    };

    return (
        <SidebarMenu<GenerationStepsAbbr>
            activeTab={step}
            options={generationNavbarTabs}
            onChangeTab={onChangeStep}
            menuItemNode={menuItemNode}
            sidebarClassName="editor-slider"
        />
    );
};

export default EditorSidebar;
