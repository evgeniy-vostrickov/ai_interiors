export const getPointsArrayIntoCircle = (context: CanvasRenderingContext2D, x: number, y: number, radius: number) => {
    const opacityPointsArray = [];
    const imageData = context.getImageData(x - radius, y - radius, radius * 2, radius * 2);

    for (let i = 0; i < imageData.data.length; i += 4) {
        const px = (i / 4) % (radius * 2);
        const py = Math.floor(i / 4 / (radius * 2));
        const dx = px - (radius * 2 - 1) / 2;
        const dy = py - (radius * 2 - 1) / 2;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance <= radius) {
            opacityPointsArray.push(i + 3);
        }
    }
    return opacityPointsArray;
};
