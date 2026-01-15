import React from 'react';
import './sidebarMenu.scss';
import { TTabInfo } from './tSidebarMenu';
import { Box, List, ListItem, ListItemButton } from '@mui/material';
import classNames from 'classnames';

type TSidebarMenu<T> = {
    activeTab: T | null;
    onChangeTab: (abbreviation: T) => void;
    options: () => Array<TTabInfo<T>>;
    menuItemNode: (tab: TTabInfo<T>) => React.ReactNode;
    sidebarClassName?: string;
};

const SidebarMenu = <T,>({ activeTab, onChangeTab, options, menuItemNode, sidebarClassName = '' }: TSidebarMenu<T>) => {
    return (
        <Box className={classNames('sidebar-menu', sidebarClassName)}>
            <List disablePadding={true}>
                {options().map((tab) => {
                    const { abbr, isEnabled: enabled, isPermanentState } = tab;
                    return (
                        <ListItem
                            key={tab.abbr as string}
                            onClick={() => enabled && onChangeTab(abbr)}
                            className={classNames(
                                'sidebar-menu__item',
                                { 'sidebar-menu__item_active': activeTab === abbr },
                                { 'sidebar-menu__item_permanent': isPermanentState },
                            )}
                            disablePadding
                        >
                            <ListItemButton disabled={!enabled}>{menuItemNode(tab)}</ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
        </Box>
    );
};

export default SidebarMenu;
