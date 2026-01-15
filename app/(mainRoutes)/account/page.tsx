import React from 'react';
import PersonalAccount from '@/src/featureComponents/account/personalAccount/personalAccount';
import { Container } from '@mui/material';

const Account = () => {
    return (
        <section className="personal-account">
            <Container>
                <PersonalAccount />
            </Container>
        </section>
    );
};

export default Account;
