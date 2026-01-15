import { fileToImage } from './fileToImage';

type TFileResolution = {
    width: number;
    height: number;
};

export const fileValidation = async (
    fileList: FileList,
    maxFileSizeMB: number,
    requiredFileFormats = Array<string>(0),
    requiredFileResolution: TFileResolution | null = null,
) => {
    const maxFileSize = maxFileSizeMB * 1024 * 1024;
    if (fileList.length !== 1) {
        return 'Можно загрузить только один файл';
    }

    const file = fileList[0];
    if (file.size > maxFileSize) {
        return `Размер файла должен быть меньше ${maxFileSizeMB}Мб`;
    }

    if (requiredFileFormats.length !== 0) {
        const fileFormat = file.name.split('.').pop()?.toLowerCase() || '';
        if (!requiredFileFormats.includes(fileFormat)) {
            return `Недопустимое расширение файла, должно быть: ${requiredFileFormats.join(', ')}`;
        }
    }

    if (requiredFileResolution !== null) {
        const img = await fileToImage(file);
        if (img.width < requiredFileResolution.width || img.height < requiredFileResolution.height) {
            return `Разрешение должно быть не менее ${requiredFileResolution.width}х${requiredFileResolution.height} пкс`;
        }
    }

    return file;
};
