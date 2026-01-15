import React from 'react';
import Image from 'next/image';
import './footer.scss';
import Typography from '@mui/material/Typography';

const Footer: React.FC = () => {
    return (
        <footer className="page-footer">
            <Typography variant="body2">
                © All Rights Reserved.
                <br />
                Singularis Programming, LLС.
                <br />
                info@singularis-lab.com
            </Typography>
            <div>
                <Image src="/img/general/footer-logo.png" alt="Logo" width={120} height={30} />
            </div>
            <Typography variant="body2" className="page-footer__company-contacts">
                Zhandosova street, 1/1, Almaty, Kazakhstan
                <br />
                Phone: +7 705 890 25 81
                <br />
                E-mail:{' '}
                <span className="text-underline">
                    <a href="mailto:sales@singularis-lab.com">sales@singularis-lab.com</a>
                </span>
            </Typography>
        </footer>
    );
};

export default Footer;
