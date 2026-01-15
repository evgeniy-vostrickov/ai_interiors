import * as yup from 'yup';
import { emailRegex } from '@/src/const/emailRegex';

export const schema = yup.object().shape({
    email: yup
        .string()
        .required('Данное поле обязательно для заполнения')
        .matches(emailRegex, 'Некорректный email адрес')
        .max(255, 'Email должен быть не больше 255 символов')
        .trim(),
    password: yup
        .string()
        .required('Данное поле обязательно для заполнения')
        .max(255, 'Пароль должен быть не больше 255 символов')
        .min(6, 'Пароль должен быть не мешьше 6 символов')
        .trim(),
    repeatPassword: yup
        .string()
        .required('Данное поле обязательно для заполнения')
        .max(255, 'Повтор пароля должен быть не больше 255 символов')
        .min(6, 'Пароль должен быть не мешьше 6 символов')
        .oneOf([yup.ref('password')], 'Повторный пароль не совпадает')
        .trim(),
});
