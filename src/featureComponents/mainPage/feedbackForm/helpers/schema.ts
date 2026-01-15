import * as yup from 'yup';
import { emailRegex } from '@/src/const/emailRegex';

export const schema = yup.object().shape({
    name: yup.string().required('Данное поле обязательно для заполнения').max(255, 'Имя должно быть не больше 255 символов').trim(),
    company: yup.string().max(255, 'Название компании должно быть не больше 255 символов').optional().trim(),
    position: yup.string().max(255, 'Должность должна быть не больше 255 символов').optional().trim(),
    description: yup.string().required('Данное поле обязательно для заполнения').max(1000, 'Текст задачи должен быть меньшь 1000 символов').trim(),
    email: yup
        .string()
        .required('Данное поле обязательно для заполнения')
        .max(255, 'Email должен быть не больше 255 символов')
        .matches(emailRegex, 'Некорректный email адрес')
        .trim(),
    phone: yup
        .string()
        .required('Данное поле обязательно для заполнения')
        .max(255, 'Телефон должен быть не больше 255 символов')
        .matches(/^[)(\-+\d]+$/, 'Можно использовать только цифры и симовлы: "+", "-", "(", ")"')
        .trim(),
    isPrivacyPolicy: yup.boolean().required().oneOf([true], 'Вы не дали согласие на обработку данных'),
});
