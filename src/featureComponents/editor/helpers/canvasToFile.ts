export const canvasToFile = (canvas: HTMLCanvasElement, name: string, type = 'image/jpeg'): Promise<File> => {
    return new Promise((resolve) => {
        canvas.toBlob((blob) => {
            const file = new File([blob!], name, { type });
            resolve(file);
        }, type);
    });
};
