import React from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { Box } from '@mui/material';
import UserDataView from '@/src/uiComponents/userDataView/userDataView';

const UserDataBlock: React.FC = () => {
    const { userEmail } = useAuth();
    return (
        <Box className="password-replacement-form__user-data">
            <UserDataView listData={[{ name: 'Email', value: userEmail || '-' }]} />
        </Box>
    );
};

export default UserDataBlock;
