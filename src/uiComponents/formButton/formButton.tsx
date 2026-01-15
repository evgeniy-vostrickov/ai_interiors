import React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Image from 'next/image';
import { ButtonPaletteType } from '@/app/_theme/theme';
import classNames from 'classnames';

type TFormButton = {
    buttonText: string;
    buttonColor: ButtonPaletteType;
    isSending?: boolean;
    buttonClassName?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    onClickButton?: (event: React.MouseEvent<HTMLElement>) => void;
};

const FormButton: React.FC<TFormButton> = ({
    buttonText,
    buttonColor,
    buttonClassName,
    disabled = false,
    isSending = false,
    fullWidth = true,
    onClickButton,
}) => {
    return (
        <Button
            className={classNames(buttonClassName)}
            variant="contained"
            type="submit"
            color={buttonColor}
            onClick={(event) => onClickButton && onClickButton(event)}
            fullWidth={fullWidth}
            disabled={disabled || isSending}
        >
            <Stack flexDirection="row" justifyContent="center" alignItems="center">
                {isSending ? (
                    <>
                        <span>Идет отправка</span>
                        <Image src="/img/mainPage/autorenew.svg" alt="L" width={20} height={20} />
                    </>
                ) : (
                    <span>{buttonText}</span>
                )}
            </Stack>
        </Button>
    );
};

export default FormButton;
