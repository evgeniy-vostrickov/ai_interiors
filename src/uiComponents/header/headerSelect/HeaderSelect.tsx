'use client';
import React, { useState } from 'react';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

const HeaderSelect: React.FC = () => {
    const [language, setLanguage] = useState('ru');

    const handleChange = (event: SelectChangeEvent) => {
        setLanguage(event.target.value);
    };
    return (
        <Select
            labelId="language-select-label"
            id="language-select"
            value={language}
            inputProps={{ MenuProps: { disableScrollLock: true } }}
            onChange={handleChange}
        >
            <MenuItem value={'ru'}>Рус</MenuItem>
            <MenuItem value={'en'}>Eng</MenuItem>
        </Select>
    );
};

export default HeaderSelect;
