import React from 'react';
import './formCheckbox.scss';
import Checkbox from '@mui/material/Checkbox';
import { ReactComponent as CheckboxIcon } from '@/public/img/general/check_box.svg';
import { ReactComponent as CheckedCheckboxIcon } from '@/public/img/general/check_box_checked.svg';
import { FieldValues, useController, UseControllerProps } from 'react-hook-form';

type TFormCheckbox<T extends FieldValues> = UseControllerProps<T> & {
    checkboxColor?: 'white' | 'black';
};

const FormCheckbox = <T extends FieldValues>({ checkboxColor = 'black', ...props }: TFormCheckbox<T>) => {
    const { field } = useController(props);
    return (
        <Checkbox
            checked={field.value}
            icon={<CheckboxIcon className={`fill-${checkboxColor}`} />}
            checkedIcon={<CheckedCheckboxIcon className={`fill-${checkboxColor}`} />}
            className="form__checkbox-field"
            disableRipple
            {...field}
        />
    );
};

export default FormCheckbox;
